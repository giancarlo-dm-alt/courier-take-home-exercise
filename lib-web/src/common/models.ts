export type ApiResponse<TResource extends string = string, TResponse = unknown> = {
	[K in TResource]: TResponse
}

export interface FetchHook<TValue> {
	isLoading: boolean;
	value: TValue;
	refresh: () => void;
	error?: Error;
}
