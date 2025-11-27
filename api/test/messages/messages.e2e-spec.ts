import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { MessagesController } from '../../src/messages/messages.controller.js';
import { OutgoingHttpHeaders } from 'http2';
import { NestFastifyApplication } from '@nestjs/platform-fastify';
import { TestingModule } from '@nestjs/testing';
import { createNestApplication, createTestingModuleBuilder } from '../__helpers/index.js';
import { MessagesModule } from '../../src/messages/index.js';

describe(`${MessagesController.name} (e2e)`, () => {
	const headers: OutgoingHttpHeaders = {
		'x-api-key': 'a122a799-9bb9-4431-9db5-d772788509cc'
	};
	let app: NestFastifyApplication;

	beforeAll(async () => {
		const moduleRef: TestingModule = await createTestingModuleBuilder(
			MessagesModule
		).compile();

		app = await createNestApplication(moduleRef);
	});

	afterAll(async () => {
		await app?.close();
	});

	describe('GET /get-messages', () => {
		const url = '/get-messages';

		it('Must get messages with the appropriate response shape.', async () => {
			const response = await app.inject({
				method: 'GET',
				url: url,
				headers: headers
			});

			// --- Assert
			const responseJson = response.json();
			expect(response.statusCode).toEqual(200);
			expect(responseJson).toMatchObject({
				messages: expect.arrayContaining([
					expect.objectContaining({
						id: expect.any(String),
						title: expect.any(String),
						body: expect.any(String),
						createdAt: expect.any(Number)
					})
				])
			});
		});
	});
});
