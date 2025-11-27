import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ClsService } from 'nestjs-cls';
import { FastifyRequest } from 'fastify';

import { AuthAls, AuthAlsSlice } from './models/index.js';
import { AuthService } from './auth.service.js';

@Injectable()
export class AuthGuard implements CanActivate {

	readonly #cls: ClsService<AuthAls>;
	readonly #authService: AuthService;

	readonly #apiKeyHeader = 'x-api-key';

	constructor(cls: ClsService<AuthAls>, authService: AuthService) {
		this.#cls = cls;
		this.#authService = authService;
	}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const request: FastifyRequest = context.switchToHttp().getRequest();
		const apiKey = request.headers[this.#apiKeyHeader];

		if (apiKey == undefined || Array.isArray(apiKey)) {
			throw new UnauthorizedException();
		}

		await this.#authService.checkApiKey(apiKey);

		const authAlsSlice: AuthAlsSlice = { apiKey: apiKey };
		this.#cls.set('auth', authAlsSlice);

		return true;
	}
}
