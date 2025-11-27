import { randomUUID } from 'node:crypto';
import { Module } from '@nestjs/common';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ClsModule } from 'nestjs-cls';
import { FastifyRequest } from 'fastify';

import { AuthGuard, AuthModule } from './auth/index.js';
import { MessagesModule } from './messages/index.js';
import { SerializationInterceptor } from './common/serialization/index.js';

@Module({
	imports: [
		// 3rd Party
		ClsModule.forRoot({
			global: true,
			guard: {
				mount: false,
				idGenerator: () => randomUUID()
			},
			interceptor: { mount: false },
			middleware: {
				mount: true,
				generateId: true,
				idGenerator: (req: FastifyRequest) => req.id
			}
		}),
		// Features
		AuthModule,
		MessagesModule
	],
	providers: [
		{
			provide: APP_GUARD,
			useClass: AuthGuard
		},
		{
			provide: APP_INTERCEPTOR,
			useClass: SerializationInterceptor
		}
	]
})
export class AppModule {

}
