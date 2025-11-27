import { NestFastifyApplication } from '@nestjs/platform-fastify';
import { TestingModule } from '@nestjs/testing';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { OutgoingHttpHeaders } from 'http2';

import { MessagesModule } from '../../src/messages/index.js';
import { createNestApplication, createTestingModuleBuilder } from '../__helpers/index.js';

describe(`Auth (e2e)`, () => {
	const headers: OutgoingHttpHeaders = {
		'x-api-key': 'b3543afc-ebd3-41cd-9b99-b420410b305b'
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

	describe('AUTH', () => {
		const url = '/get-messages';

		it('Must fail with 401 if no API key on headers', async () => {
			const response = await app.inject({
				method: 'GET',
				url: url
			});

			// --- Assert
			const responseJson = response.json();
			expect(response.statusCode).toEqual(401);
			expect(responseJson).toMatchObject({
				statusCode: 401,
				message: "Unauthorized"
			});
		});

		it('Must fail with 401 if invalid key', async () => {
			const response = await app.inject({
				method: 'GET',
				url: url,
				headers: {
					'x-api-key': '89f0ee33-fbca-43a1-aca0-f7bcdd9deb62'
				}
			});

			// --- Assert
			const responseJson = response.json();
			expect(response.statusCode).toEqual(401);
			expect(responseJson).toMatchObject({
				statusCode: 401,
				message: "Unauthorized"
			});
		});

		it('Must return something if valid api key', async () => {
			const response = await app.inject({
				method: 'GET',
				url: url,
				headers: headers
			});

			// --- Assert
			const responseJson = response.json();
			expect(response.statusCode).toEqual(200);
			expect(responseJson).toMatchObject({
				messages: expect.any(Array)
			});
		});
	});
});
