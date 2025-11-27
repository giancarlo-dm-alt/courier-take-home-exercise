import '@courier/courier-take-home-lib-web';
import { defineNotificationFeed } from '@courier/courier-take-home-lib-web';
import { NotificationFeed } from '@courier/courier-take-home-lib-react';
import { useMemo, useState } from 'react';
import * as React from 'react';

import classes from './App.module.scss';

defineNotificationFeed('notification-feed-wc');

export function App() {

	const validApiKeys: Array<string> = useMemo(
		() => [
			'a122a799-9bb9-4431-9db5-d772788509cc',
			'e515ce7f-b944-4979-bfd4-49fa6563b160',
			'b3543afc-ebd3-41cd-9b99-b420410b305b'
		],
		[]
	);

	const [apiKey, setApiKey] = useState('a122a799-9bb9-4431-9db5-d772788509cc');

	return <section>
		<div className={classes.apiKeyContainer}>
			<div>
				<h3 style={{ margin: 0 }}>Valid Api Keys</h3>
				{validApiKeys.map(apiKey => <div key={apiKey}>{apiKey}</div>)}
			</div>
			<div>
				<label style={{ display: 'block', marginBottom: '0.25rem' }}>API Key</label>
				<input
					style={{ width: '20rem'}}
					type="text"
					value={apiKey}
					onChange={e => setApiKey(e.target.value)} />
			</div>
		</div>

		<div className={classes.messagesContainer}>
			<div style={{ width: '50%' }}>
				<h3>Web Component</h3>
				{/* @ts-ignore */}
				<notification-feed-wc apikey={apiKey}></notification-feed-wc>
			</div>
			<div style={{ width: '50%' }}>
				<h3>React Component</h3>
				<NotificationFeed apiKey={apiKey}/>
			</div>
		</div>
	</section>;
}

export default App;
