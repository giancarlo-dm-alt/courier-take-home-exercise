import { useCallback, useEffect, useMemo, useState } from 'react';

import { ApiResponse, FetchHook } from '../common/models.js';
import { parseJsonResponse } from '../common/parseJsonResponse.js';
import { Message } from './models.js';

/**
 * Fetches messages.
 * @param apiKey The api key used for auth.
 * @param onError Custom error handler. You receive 2 arguments: the error and a callback to
 *  continue error handling with the default error handler.
 */
export function useGetMessages(apiKey: string, onError?: OnErrorCb): FetchHook<Messages> {

	const headers: Headers = useMemo(
		() => ({ 'x-api-key': apiKey }),
		[apiKey]
	);
	const [isLoading, setIsLoading] = useState(false);
	const [value, setValue] = useState<Messages>({ messages: [] });
	const [error, setError] = useState<Error|undefined>(undefined);

	const loadData = useCallback(
		(abortSignal: AbortSignal, headers: Headers) => {
			setIsLoading(true);
			setError(undefined);

			const url = new URL(`http://localhost:3000/get-messages`);

			fetch(url, { method: 'GET', headers: headers, signal: abortSignal })
				.then(async response => {
					const data = await parseJsonResponse<Messages>(response);
					setValue(data ?? { messages: [] });
					setIsLoading(false);
					setError(undefined);
				})
				.catch(e => {
					if (e.name === 'AbortError') {
						return;
					}

					setIsLoading(false);
					setError(e);

					const defaultHandler = () => {
						console.error(e);
					};

					if (onError != undefined) {
						onError(e, defaultHandler);
						return;
					}

					defaultHandler();
				});
		},
		[onError]
	);

	const refresh = useCallback(
		() => {
			const controller = new AbortController();
			loadData(controller.signal, headers);

			return () => controller.abort();
		},
		[headers, apiKey]
	);

	/**
	 * Fetches upon component init or when any of its dependencies changes.
	 */
	useEffect(refresh, [refresh]);

	return useMemo(
		() => ({
			isLoading: isLoading,
			value: value,
			refresh: refresh,
			error: error
		}),
		[isLoading, value, refresh]
	);
}

export default useGetMessages;

export type Messages = ApiResponse<'messages', Array<Message>>;
export type OnErrorCb = (e: Error, defaultHandler: () => void) => void;

type Headers = Record<string, string>;
