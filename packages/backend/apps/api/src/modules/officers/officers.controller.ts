import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard, Roles } from '../auth/guards/roles.guard';
import { OfficersService } from './officers.service';
import { UpdateLocationDto } from './dto/update-location.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { Request } from 'express';

@ApiTags('officers')
@Controller('officers')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('access-token')
export class OfficersController {
  constructor(private readonly officersService: OfficersService) {}

  @Get('nearby')
  @ApiOperation({ summary: 'Officers within X km radius (GeoJSON)' })
  @ApiResponse({ status: 200, description: 'GeoJSON FeatureCollection of nearby officers' })
  async getNearbyOfficers(
    @Query('lat') lat: number,
    @Query('lng') lng: number,
    @Query('radiusKm') radiusKm?: number,
  ) {
    return this.officersService.findNearby(lat, lng, radiusKm || 5);
  }

  @Patch('me/location')
  @Roles('OFFICER')
  @ApiOperation({ summary: 'Update own GPS position' })
  @ApiResponse({ status: 200, description: 'Location updated' })
  async updateLocation(@Req() req: Request, @Body() dto: UpdateLocationDto) {
    const user = req.user as { userId: string };
    return this.officersService.updateLocation(user.userId, dto);
  }

  @Patch('me/status')
  @Roles('OFFICER')
  @ApiOperation({ summary: 'Toggle online/offline' })
  @ApiResponse({ status: 200, description: 'Status updated' })
  async updateStatus(@Req() req: Request, @Body() dto: UpdateStatusDto) {
    const user = req.user as { userId: string };
    return this.officersService.updateStatus(user.userId, dto);
  }

  @Get('incidents/queue')
  @Roles('OFFICER')
  @ApiOperation({ summary: 'Pending incidents for dispatch' })
  @ApiResponse({ status: 200, description: 'Incident queue returned' })
  async getIncidentQueue(@Req() req: Request) {
    const user = req.user as { userId: string };
    return this.officersService.getIncidentQueue(user.userId);
  }

  @Post('incidents/:id/accept')
  @Roles('OFFICER')
  @ApiOperation({ summary: 'Accept dispatch' })
  @ApiResponse({ status: 200, description: 'Dispatch accepted' })
  async acceptDispatch(@Req() req: Request, @Param('id') incidentId: string) {
    const user = req.user as { userId: string };
    return this.officersService.acceptDispatch(user.userId, incidentId);
  }
}
