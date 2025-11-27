import { ClsStore } from 'nestjs-cls';

export interface AuthAls extends ClsStore {
	auth?: AuthAlsSlice;
}

export interface AuthAlsSlice {
	apiKey: string;
}
