import { useMemo } from 'react';
import { HttpException } from '../HttpException.js';

import css from './DisplayError.module.scss';

export function DisplayError({ error }: { error: Error }) {

	const message: string = useMemo(
		() => {
			let message = 'Error: ';

			if (error instanceof HttpException) {
				message += JSON.stringify(error.details, undefined, 2);
			}
			else {
				message += error.message;
			}

			return message;
		},
		[error]
	);

	return <div className={css.message}>
		{message}
	</div>;
}
