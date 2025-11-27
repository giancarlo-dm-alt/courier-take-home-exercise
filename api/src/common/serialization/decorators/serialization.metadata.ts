export interface SerializationMetadata {
	apiResource?: string;
}

export const metadataKeys: Record<keyof SerializationMetadata, string> = Object.freeze({
	apiResource: 'common:serialization:apiResource'
});
