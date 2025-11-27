import { Message } from '../models.js';

import css from './NotificationItem.module.scss'

export function NotificationItem({ message, index }: { message: Message, index: number }) {
	return <div className={css.container}>
		<div className={css.indexContainer}>
			{index + 1}
		</div>
		<div className={css.messageContainer}>
			<div className={css.title}>
				{message.title}
			</div>
			<div className={css.body}>
				{message.body}
			</div>
		</div>
	</div>;
}

export default NotificationItem;
