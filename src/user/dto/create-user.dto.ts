import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

export const CreateUserSchema = z.object({
  email: z.string().email('Invalid email format'),
  name: z.string().optional(),
});

export class CreateUserDto extends createZodDto(CreateUserSchema) {}
