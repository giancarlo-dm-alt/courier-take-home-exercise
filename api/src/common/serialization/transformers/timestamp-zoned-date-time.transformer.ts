import { TransformationType, TransformFnParams } from 'class-transformer';
import { BadRequestException } from '@nestjs/common';

/**
 * Transformer for {@link Temporal.ZonedDateTime} that converts to UNIX Epoch timestamps instead of
 * ISO strings.
 */
export function timestampZonedDateTimeTransformer(
	params: TransformFnParams
): Temporal.ZonedDateTime | number | null | undefined {
	const value: Temporal.ZonedDateTime | number | null | undefined = Reflect.get(
		params.obj,
		params.key
	);

	if (value == undefined) {
		return value;
	}

	if (params.type === TransformationType.CLASS_TO_PLAIN) {
		return (value as Temporal.ZonedDateTime).epochMilliseconds;
	}
	if (params.type === TransformationType.PLAIN_TO_CLASS) {
		try {
			return Temporal.Instant.fromEpochMilliseconds(value as number)
				.toZonedDateTimeISO(Temporal.Now.zonedDateTimeISO());
		}
		catch {
			throw new BadRequestException({
				property: params.key,
				value: value,
				errors: {
					timestampZonedDateTime: `Value ${value} must be a UNIX Epoch timestamp`
				}
			});
		}
	}

	return Temporal.ZonedDateTime.from(value as Temporal.ZonedDateTime);
}
