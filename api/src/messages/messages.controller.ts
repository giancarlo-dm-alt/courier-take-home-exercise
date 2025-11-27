import { Controller, Get } from '@nestjs/common';
import { Message } from './entities/message.entity.js';
import { ApiResource } from '../common/serialization/index.js';
import { MessagesService } from './messages.service.js';

@Controller()
@ApiResource('messages')
export class MessagesController {

	readonly messagesService: MessagesService;

	constructor(messagesService: MessagesService) {
		this.messagesService = messagesService;
	}

	@Get('get-messages')
	getMessages(): Promise<Array<Message>> {
		return this.messagesService.getMessages();
	}
}
