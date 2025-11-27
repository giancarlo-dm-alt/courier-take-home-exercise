import { randomUUID } from 'node:crypto';
import { DynamicModule, ForwardReference, Provider, Type } from '@nestjs/common';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { Test, TestingModuleBuilder } from '@nestjs/testing';
import { ClsModule } from 'nestjs-cls';
import { FastifyRequest } from 'fastify';

import { AuthGuard, AuthModule } from '../../src/auth/index.js';
import { SerializationInterceptor } from '../../src/common/serialization/index.js';

/**
 * Creates a {@link TestingModuleBuilder} pre-configured with the application requirements while
 * allowing isolation from other feature modules.
 * @param featureModule The feature module you want to test.
 * @param imports Optional additional imports.
 * @param providers Optional additional providers.
 */
export function createTestingModuleBuilder(
	featureModule: Type<any> | DynamicModule | Promise<DynamicModule> | ForwardReference,
	imports: Array<Type<any> | DynamicModule | Promise<DynamicModule> | ForwardReference> = [],
	providers: Array<Provider> = []
): TestingModuleBuilder {
	return Test.createTestingModule({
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
			featureModule,
			...imports
		],
		providers: [
			{
				provide: APP_GUARD,
				useClass: AuthGuard
			},
			{
				provide: APP_INTERCEPTOR,
				useClass: SerializationInterceptor
			},
			...providers
		]
	});
}
