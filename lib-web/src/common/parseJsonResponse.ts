import { HttpException } from './HttpException.js';

export async function parseJsonResponse<TValue>(response: Response): Promise<TValue | undefined> {
	if (response.status === 204) {
		return undefined;
	}

	const text: string = await response.text();
	const contentType: string | null = response.headers.get('Content-Type');
	const json: TValue | object | undefined = contentType?.includes('application/json') &&
		text.length > 0
		? JSON.parse(text)
		: undefined;

	if (!response.ok) {
		throw new HttpException(response.status, response.statusText, json ?? text);
	}

	return (json ?? text) as TValue;
}
