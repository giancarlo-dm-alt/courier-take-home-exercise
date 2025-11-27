export class HttpException<TDetails> extends Error {

	status: number;
	statusText: string;
	details?: TDetails;

	constructor(status: number, statusText: string, details?: TDetails) {
		super(statusText);
		this.status = status;
		this.statusText = statusText;
		this.details = details;
	}
}
