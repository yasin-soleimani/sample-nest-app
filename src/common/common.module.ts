import { Module, Global } from '@nestjs/common';
import { ValidationService } from './services/validation.service';

@Global()
@Module({
  providers: [ValidationService],
  exports: [ValidationService],
})
export class CommonModule {}
