import React, { useEffect } from 'react';

import { DisplayError } from '../common/DisplayError/DisplayError.js';
import DisplayLoading from '../common/DisplayLoading/DisplayLoading.js';
import { FetchHook } from '../common/models.js';
import NotificationItem from './NotificationItem/NotificationItem.js';
import { Messages, useGetMessages } from './useGetMessages.js';

import classes from './NotificationFeed.module.scss';

export function NotificationFeed({ apiKey }: NotificationFeedProps) {

	const messages: FetchHook<Messages> = useGetMessages(apiKey);

	useEffect(() => console.log(apiKey), [apiKey]);

	return <div className={classes.container}>
		{messages.error != undefined
			? <DisplayError error={messages.error} />
			: messages.isLoading
				? <DisplayLoading />
				: messages.value.messages
					.map((m, index) => <NotificationItem key={m.id} message={m} index={index} />)
		}
	</div>;
}

export default NotificationFeed;

export interface NotificationFeedProps {
	apiKey: string
}
