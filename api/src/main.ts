import './polyfills.js'
import { randomUUID } from 'node:crypto';
import { IncomingMessage } from 'node:http';
import fastifyCsrf from '@fastify/csrf-protection';
import fastifyCompress from '@fastify/compress';
import fastifyHelmet from '@fastify/helmet';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { useContainer } from 'class-validator';
import * as qs from 'qs';
import { FastifyHttpOptions, RawServerDefault } from 'fastify';

import { AppModule } from './app.module.js';

let app: NestFastifyApplication | undefined = undefined;

process.on('uncaughtException', (error: Error) => {
	console.error('Uncaught Exception:', error);
	console.error('Closing server due to uncaught exception.');

	if (app != undefined) {
		void app?.close()
			.finally(() => process.exit(1));
	}
	else {
		process.exit(1);
	}
});

async function bootstrap(): Promise<void> {
	const baseAdapterOptions: FastifyHttpOptions<RawServerDefault> = {
		trustProxy: true,
		routerOptions: {
			// We use QS because the native one used by Fastify lacks features and flexibility
			querystringParser: (queryStr: string): qs.ParsedQs => qs.parse(
				queryStr,
				{ arrayLimit: 100 }
			)
		},
		// Reuse the request id if supplied as header, allowing chains to be traced together
		genReqId: (req: IncomingMessage): string => {
			return req.headers['x-request-id'] as string ?? randomUUID();
		}
	};

	app = await NestFactory.create<NestFastifyApplication>(
		AppModule,
		new FastifyAdapter(baseAdapterOptions),
		{
			// Raw body buffer on request object. Useful for webhooks
			rawBody: true,
			// Allow CORS requests
			cors: {
				origin: true,
				methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS', 'SEARCH']
			}
		}
	);

	// Allows class-validator to use the Nest's DI container
	useContainer(app.select(AppModule), { fallbackOnErrors: true });

	await app.register(
		fastifyHelmet,
		{
			contentSecurityPolicy: {
				directives: {
					defaultSrc: ['\'self\''],
					styleSrc: ['\'self\'', '\'unsafe-inline\''],
					imgSrc: ['\'self\'', 'data:', 'validator.swagger.io'],
					scriptSrc: ['\'self\'', 'https: \'unsafe-inline\'']
				}
			}
		}
	);
	await app.register(fastifyCsrf);
	await app.register(fastifyCompress, { encodings: ['gzip', 'deflate'] });

	app.enableShutdownHooks();

	const config = new DocumentBuilder()
		.setTitle('Courier Take Home Exercise')
		.setVersion('0.0.1')
		.build();
	const document = SwaggerModule.createDocument(app, config);
	SwaggerModule.setup('api', app, document);

	const port: number = Number(process.env.PORT);
	const nodeEnv: string = process.env.NODE_ENV ?? 'development';

	// Here we could use a YAML file with a Zod schema and a static AppConfigService to load and
	// validate the configs instead of relying on ENV vars and manual validation.
	// There is also an alternative with @nestjs/config, but it is rather limited and not very
	// flexible.
	if (Number.isNaN(port) || !Number.isInteger(port) || port <= 0 || port > 65535) {
		throw new Error('Invalid PORT. Must be an integer and between 0 adn 65535.');
	}

	await app.listen(port, '0.0.0.0');

	console.info(`Courier Take Home Exercise (courier-take-home-api v0.0.1) is listening on port ${port} and on ${nodeEnv} mode.`);
	console.info('==================================================');
}

bootstrap().catch(e => console.error(e));
