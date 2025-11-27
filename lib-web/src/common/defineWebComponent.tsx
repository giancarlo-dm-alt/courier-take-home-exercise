import React from 'react';
import ReactDOM, { Root } from 'react-dom/client';

export function defineWebComponent(tag: string, componentLoader: ComponentLoader): void {
	if (customElements.get(tag) != undefined) {
		return;
	}

	class WebComponent extends HTMLElement {
		static observedAttributes = ['apikey'];

		static #component?: React.ComponentClass<any> | React.FunctionComponent<any>;
		static #css?: string;

		#root?: Root;
		#loaded: boolean = false;

		constructor() {
			super();
		}

		async connectedCallback(): Promise<void> {
			if (this.#loaded) {
				return;
			}

			this.#loaded = true;

			if (WebComponent.#component == undefined) {
				try {
					WebComponent.#component = (await componentLoader()).default;
				}
				catch (e) {
					this.#loaded = false;
					return;
				}

			}

			const shadow: ShadowRoot = this.attachShadow({ mode: 'open' });
			const mountPoint = document.createElement('div');

			// Vite bundler does not load the component css automatically into the shadow dom
			if (WebComponent.#css == undefined) {
				const componentName: string = WebComponent.#component.name;
				const cssUrl: string = new URL(
					/* @vite-ignore */`./${componentName}.css?raw`,
					import.meta.url
				).href;

				import(cssUrl)
					.then((m) => {
						const css: string = m?.default ?? '';
						const sheet = new CSSStyleSheet();

						sheet.replaceSync(css);
						shadow.adoptedStyleSheets = [...shadow.adoptedStyleSheets, sheet];
						WebComponent.#css = css;
					})
					.catch(e => {
						console.error('Failed to load css:', e);
					});
			}

			shadow.appendChild(mountPoint);
			this.#root = ReactDOM.createRoot(mountPoint);

			this.#render();
		}

		disconnectedCallback(): void {
			// Unmount React if present
			this.#root?.unmount();
			this.#loaded = false;
		}

		attributeChangedCallback(): void {
			console.log('attributeChangedCallback');
			this.#render();
		}

		#render() {
			const Component = WebComponent.#component;

			if (Component == undefined) {
				return;
			}

			const props = { apiKey: this.getAttribute('apikey') ?? '' };
			this.#root?.render(<Component {...props} />);
		}
	}

	customElements.define(tag, WebComponent);
}

export function defineWebComponentFactory(
	tag: string,
	componentLoader: ComponentLoader
): (tagOverride?: string) => void {
	return (tagOverride?: string): void => defineWebComponent(tagOverride ?? tag, componentLoader);
}

export type ComponentLoader = () => Promise<{
	default: React.ComponentClass<any> | React.FunctionComponent<any>
}>;
