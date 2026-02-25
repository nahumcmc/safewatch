import {
  IsInt,
  Min,
  Max,
  IsObject,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

class GeoPointDto {
  @ApiProperty({ example: 19.4326 })
  @IsNumber()
  lat: number;

  @ApiProperty({ example: -99.1332 })
  @IsNumber()
  lng: number;
}

export class CreateIncidentDto {
  @ApiProperty({ example: 3, description: 'Panic level: 1 (Green), 2 (Yellow), 3 (Red)' })
  @IsInt()
  @Min(1)
  @Max(3)
  level: number;

  @ApiProperty({ type: GeoPointDto })
  @IsObject()
  @ValidateNested()
  @Type(() => GeoPointDto)
  location: GeoPointDto;

  @ApiPropertyOptional({ example: 'Av. Reforma 123, CDMX' })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiPropertyOptional({ example: 'Suspicious activity nearby' })
  @IsOptional()
  @IsString()
  notes?: string;
}
