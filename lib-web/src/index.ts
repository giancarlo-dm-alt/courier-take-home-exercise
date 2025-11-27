import { defineWebComponentFactory } from './common/defineWebComponent'
import { NotificationFeedProps } from './NotificationFeed/NotificationFeed.js';

export const defineNotificationFeed = defineWebComponentFactory(
	'notification-feed',
	() => import('./NotificationFeed/NotificationFeed.js')
);

declare module 'react' {
	namespace JSX {
		interface IntrinsicElements {
			'notification-feed': LowercaseKeys<NotificationFeedProps>
		}
	}
}

export type LowercaseKeys<TObject extends Record<string, any>> = {
	[K in keyof TObject as K extends string ? Lowercase<K> : K]: TObject[K];
};
