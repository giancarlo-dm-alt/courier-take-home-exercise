import css from './DisplayLoading.module.scss';

export function DisplayLoading() {

	return <div className={css.message}>
		Loading...
	</div>;
}

export default DisplayLoading;
