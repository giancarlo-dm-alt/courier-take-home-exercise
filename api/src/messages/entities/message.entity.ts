import { Expose, Transform } from 'class-transformer';

import { timestampZonedDateTimeTransformer } from '../../common/serialization/index.js';

export class Message {

	@Expose()
	readonly id: string;

	@Expose()
	title: string;

	@Expose()
	body: string;
	/**
	 * We serialize as epoch milliseconds, but on the application we work with
	 * Temporal.ZonedDateTime for better Dev Experience.
	 */
	@Expose()
	@Transform(timestampZonedDateTimeTransformer)
	readonly createdAt: Temporal.ZonedDateTime;

	constructor(
		uuid: string,
		title: string,
		body: string,
		createdAt: Temporal.ZonedDateTime = Temporal.Now.zonedDateTimeISO()) {
		this.id = `msg_${uuid}`;
		this.title = title;
		this.body = body;
		this.createdAt = createdAt;
	}
}
