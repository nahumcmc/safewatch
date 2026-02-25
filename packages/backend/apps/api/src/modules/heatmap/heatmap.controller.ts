import {
  Controller,
  Get,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { HeatmapService } from './heatmap.service';

@ApiTags('map')
@Controller('map')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class HeatmapController {
  constructor(private readonly heatmapService: HeatmapService) {}

  @Get('officers')
  @ApiOperation({ summary: 'GeoJSON of online officers (snapshot)' })
  @ApiResponse({ status: 200, description: 'Officer GeoJSON returned' })
  async getOfficerMap() {
    return this.heatmapService.getOnlineOfficersGeoJSON();
  }

  @Get('heatmap')
  @ApiOperation({ summary: 'Weighted incident points (bbox + time filter)' })
  @ApiResponse({ status: 200, description: 'Heatmap GeoJSON returned' })
  async getHeatmap(
    @Query('minLng') minLng: number,
    @Query('minLat') minLat: number,
    @Query('maxLng') maxLng: number,
    @Query('maxLat') maxLat: number,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.heatmapService.getHeatmapData(
      minLng, minLat, maxLng, maxLat,
      from ? new Date(from) : undefined,
      to ? new Date(to) : undefined,
    );
  }
}
