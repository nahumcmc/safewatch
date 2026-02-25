import { IsNumber, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateLocationDto {
  @ApiProperty({ example: 19.4326 })
  @IsNumber()
  lat: number;

  @ApiProperty({ example: -99.1332 })
  @IsNumber()
  lng: number;

  @ApiPropertyOptional({ example: 45.0, description: 'Heading in degrees (0-360)' })
  @IsOptional()
  @IsNumber()
  heading?: number;
}
