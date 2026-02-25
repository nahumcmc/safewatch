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
import { IncidentsService } from './incidents.service';
import { CreateIncidentDto } from './dto/create-incident.dto';
import { IncidentQueryDto } from './dto/incident-query.dto';
import { Request } from 'express';

@ApiTags('incidents')
@Controller('incidents')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class IncidentsController {
  constructor(private readonly incidentsService: IncidentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create incident (panic trigger)' })
  @ApiResponse({ status: 201, description: 'Incident created' })
  async create(@Req() req: Request, @Body() dto: CreateIncidentDto) {
    const user = req.user as { userId: string };
    return this.incidentsService.create(user.userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List own incident history (paginated)' })
  @ApiResponse({ status: 200, description: 'Incident list returned' })
  async findAll(@Req() req: Request, @Query() query: IncidentQueryDto) {
    const user = req.user as { userId: string };
    return this.incidentsService.findAllByUser(user.userId, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get single incident detail' })
  @ApiResponse({ status: 200, description: 'Incident detail returned' })
  @ApiResponse({ status: 404, description: 'Incident not found' })
  async findOne(@Param('id') id: string) {
    return this.incidentsService.findById(id);
  }

  @Patch(':id/resolve')
  @ApiOperation({ summary: 'Mark incident resolved' })
  @ApiResponse({ status: 200, description: 'Incident resolved' })
  async resolve(@Param('id') id: string) {
    return this.incidentsService.resolve(id);
  }

  @Post(':id/media')
  @ApiOperation({ summary: 'Get presigned S3 upload URL for incident media' })
  @ApiResponse({ status: 200, description: 'Presigned URL returned' })
  async getMediaUploadUrl(@Param('id') id: string) {
    return this.incidentsService.getMediaUploadUrl(id);
  }
}
