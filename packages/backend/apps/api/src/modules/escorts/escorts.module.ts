import { Module } from '@nestjs/common';
import { EscortsController } from './escorts.controller';
import { EscortsService } from './escorts.service';

@Module({
  controllers: [EscortsController],
  providers: [EscortsService],
  exports: [EscortsService],
})
export class EscortsModule {}
