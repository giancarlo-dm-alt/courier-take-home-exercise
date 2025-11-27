export type ApiResponse<TResource extends string = string, TResponse = unknown> = {
	[K in TResource]: TResponse
}
