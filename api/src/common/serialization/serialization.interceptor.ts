import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { delay, map, Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { metadataKeys, SerializationMetadata } from './decorators/index.js';
import { ApiResponse } from './models/index.js';
import { instanceToPlain } from 'class-transformer';

@Injectable()
export class SerializationInterceptor implements NestInterceptor {

	readonly #reflector: Reflector;

	constructor(reflector: Reflector) {
		this.#reflector = reflector;
	}

	intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse | unknown> {
		return next
			.handle()
			.pipe(
				delay(1500), // to simulate slow API
				map((data: unknown) => {
					// We use the class-transformer serialized because not all types can be
					// represented in JSON, and thus we need a "transformer" or we want to customize
					// the serialized shape, like converting Temporal.ZonedDateTime to a unix epoch
					// milliseconds instead of a ISO string.
					// If we were using an ORM library like MikroORM we would use their own
					// serializers instead.
					const dataPlain = instanceToPlain(data, { enableCircularCheck: true });
					const resourceMetadata: SerializationMetadata['apiResource'] | undefined = this
						.#reflector
						.getAllAndOverride(
							metadataKeys.apiResource,
							[context.getHandler(), context.getClass()]
						);

					if (resourceMetadata == undefined) {
						return dataPlain;
					}

					return { [resourceMetadata]: dataPlain };
				})
			);
	}
}
