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
import { EscortsService } from './escorts.service';
import { CreateEscortDto } from './dto/create-escort.dto';
import { Request } from 'express';

@ApiTags('escorts')
@Controller('escorts')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class EscortsController {
  constructor(private readonly escortsService: EscortsService) {}

  @Post()
  @ApiOperation({ summary: 'Request escort (quota enforced)' })
  @ApiResponse({ status: 201, description: 'Escort request created' })
  @ApiResponse({ status: 403, description: 'Escort quota exceeded' })
  async requestEscort(@Req() req: Request, @Body() dto: CreateEscortDto) {
    const user = req.user as { userId: string };
    return this.escortsService.requestEscort(user.userId, dto);
  }

  @Get('quota')
  @ApiOperation({ summary: 'Get monthly usage vs plan limit' })
  @ApiResponse({ status: 200, description: 'Quota information returned' })
  async getQuota(@Req() req: Request) {
    const user = req.user as { userId: string };
    return this.escortsService.getQuota(user.userId);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancel pending escort request' })
  @ApiResponse({ status: 200, description: 'Escort cancelled' })
  async cancelEscort(@Req() req: Request, @Param('id') id: string) {
    const user = req.user as { userId: string };
    return this.escortsService.cancelEscort(user.userId, id);
  }

  @Get('history')
  @ApiOperation({ summary: 'Paginated escort history' })
  @ApiResponse({ status: 200, description: 'Escort history returned' })
  async getHistory(
    @Req() req: Request,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    const user = req.user as { userId: string };
    return this.escortsService.getHistory(user.userId, page, limit);
  }
}
