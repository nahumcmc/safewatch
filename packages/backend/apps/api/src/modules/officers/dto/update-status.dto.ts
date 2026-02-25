import { IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateStatusDto {
  @ApiProperty({ example: true, description: 'Whether officer is online' })
  @IsBoolean()
  isOnline: boolean;
}
