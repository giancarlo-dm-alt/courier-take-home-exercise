import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import { Message } from './entities/message.entity.js';

@Injectable()
export class MessagesService {

	readonly #messages: Array<Message> = [
		new Message(
			randomUUID(),
			'Lorem ipsum dolor sit amet',
			'Morbi ac gravida ligula. Suspendisse potenti. Maecenas dictum lacus sit amet neque scelerisque viverra.'
		),
		new Message(
			randomUUID(),
			'Donec faucibus urna fringilla erat porttitor',
			'Suspendisse porta luctus turpis a commodo. Nulla non posuere arcu, quis sagittis purus.'
		),
		new Message(
			randomUUID(),
			'Duis ligula orci, suscipit a magna vitae',
			' Donec erat risus, efficitur eu rutrum vitae, ultricies varius tellus. Cras gravida pretium nisi eu cursus. Nam venenatis erat nibh, vel efficitur diam cursus varius. Nullam elementum mattis posuere.'
		),
		new Message(
			randomUUID(),
			'Aenean vel mollis urna, a consequat nisi. ',
			'Suspendisse ornare, magna in sagittis lacinia, dolor neque semper nisi, vel suscipit lectus lectus volutpat justo. Donec id dui sit amet diam consequat pharetra.'
		),
		new Message(
			randomUUID(),
			'Mauris fringilla tempus nisi fermentum vestibulum',
			'Proin imperdiet eros est, a tincidunt lacus euismod eu.'
		)
	];

	async getMessages(): Promise<Array<Message>> {
		// This is just a hardcoded value, here we would fetch from a Database using an ORM like
		// MikroORM or any other data source or ORM/Driver.
		return this.#messages;
	}
}
