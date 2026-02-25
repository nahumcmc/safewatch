import { IsObject, IsOptional, IsNumber, ValidateNested } from 'class-validator';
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

export class CreateEscortDto {
  @ApiProperty({ type: GeoPointDto, description: 'Pickup origin point' })
  @IsObject()
  @ValidateNested()
  @Type(() => GeoPointDto)
  origin: GeoPointDto;

  @ApiPropertyOptional({ type: GeoPointDto, description: 'Destination point' })
  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => GeoPointDto)
  destination?: GeoPointDto;
}
