import { metadataKeys } from './serialization.metadata.js';

/**
 * [ClassDecorator]
 * On a Controller, defines which resource it is managing. Will be used on the serialization process
 * to wrap the response in an object with the `resource` as key.
 */
export function ApiResource(resource: string): ClassDecorator {
	return function (target) {
		Reflect.defineMetadata(metadataKeys.apiResource, resource, target);
	};
}
