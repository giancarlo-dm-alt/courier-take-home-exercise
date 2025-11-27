import { defineNotificationFeed } from '@courier/courier-take-home-lib-web';

defineNotificationFeed();

export function NotificationFeed({ apiKey }: NotificationFeedProps) {
	return <notification-feed apikey={apiKey}></notification-feed>;
}

export interface NotificationFeedProps {
	apiKey: string
}
