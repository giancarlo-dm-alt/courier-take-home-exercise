import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { TestingModule } from '@nestjs/testing';
import { useContainer } from 'class-validator';
import { IncomingMessage } from 'node:http';
import { Http2ServerRequest } from 'node:http2';
import * as qs from 'qs';

/**
 * Creates and boots the NestJS application using Fastify Adapter.
 * @param moduleRef The TestingModule to use.
 */
export async function createNestApplication(
	moduleRef: TestingModule
): Promise<NestFastifyApplication> {
	const app = moduleRef.createNestApplication<NestFastifyApplication>(new FastifyAdapter({
		trustProxy: true,
		genReqId: (req: IncomingMessage | Http2ServerRequest): string => {
			return req.headers['x-request-id'] as string ?? 'f9550469-633a-4768-ac15-40ddd8929590';
		},
		querystringParser: queryStr => qs.parse(queryStr, { arrayLimit: 100 })
	}));
	await app.init();
	await app.getHttpAdapter().getInstance().ready();

	// Allows class-validator to use the Nest's DI container
	useContainer(app, { fallbackOnErrors: true });

	return app;
}
