import { IsString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCheckoutDto {
  @ApiProperty({ example: 'standard', enum: ['standard', 'pro', 'enterprise'] })
  @IsString()
  @IsIn(['standard', 'pro', 'enterprise'])
  planId: string;

  @ApiProperty({ example: 'monthly', enum: ['monthly', 'yearly'] })
  @IsString()
  @IsIn(['monthly', 'yearly'])
  interval: 'monthly' | 'yearly';
}
