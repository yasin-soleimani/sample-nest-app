import { Injectable, BadRequestException } from '@nestjs/common';
import { ZodSchema, ZodError } from 'zod';

@Injectable()
export class ValidationService {
  validate<T>(schema: ZodSchema<T>, data: unknown): T {
    try {
      return schema.parse(data);
    } catch (error) {
      if (error instanceof ZodError) {
        throw new BadRequestException({
          message: 'Validation failed',
          errors: error.errors.map((err) => ({
            path: err.path.join('.'),
            message: err.message,
            code: err.code,
          })),
        });
      }
      throw new BadRequestException('Validation failed');
    }
  }

  validateAsync<T>(schema: ZodSchema<T>, data: unknown): Promise<T> {
    return Promise.resolve(this.validate(schema, data));
  }
}
