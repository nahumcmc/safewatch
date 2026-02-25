import {
  Controller,
  Post,
  Get,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { MediaService } from './media.service';

@ApiTags('media')
@Controller('media')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post('upload-url')
  @ApiOperation({ summary: 'Get presigned S3 upload URL' })
  @ApiResponse({ status: 200, description: 'Presigned upload URL returned' })
  async getUploadUrl(
    @Query('filename') filename: string,
    @Query('contentType') contentType: string,
  ) {
    return this.mediaService.getPresignedUploadUrl(filename, contentType);
  }

  @Get(':key')
  @ApiOperation({ summary: 'Get presigned S3 download URL' })
  @ApiResponse({ status: 200, description: 'Presigned download URL returned' })
  async getDownloadUrl(@Param('key') key: string) {
    return this.mediaService.getPresignedDownloadUrl(key);
  }
}
