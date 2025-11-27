import { Injectable, UnauthorizedException } from '@nestjs/common';
import { isUUID } from 'class-validator';

@Injectable()
export class AuthService {

	readonly #validApiKeys = new Set([
		'a122a799-9bb9-4431-9db5-d772788509cc',
		'e515ce7f-b944-4979-bfd4-49fa6563b160',
		'b3543afc-ebd3-41cd-9b99-b420410b305b'
	]);

	/**
	 * Check if the supplied API key is valid.
	 * @throws UnauthorizedException If the supplied API key is invalid.
	 */
	async checkApiKey(apiKey: string): Promise<void> {
		// We check format in order to prevent a lookup that would always yield false.
		const valid: boolean = isUUID(apiKey, '4');

		if (!valid || !this.#validApiKeys.has(apiKey)) {
			throw new UnauthorizedException();
		}
	}
}
