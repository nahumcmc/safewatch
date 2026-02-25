import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '@safewatch/database';
import { CreateIncidentDto } from './dto/create-incident.dto';
import { IncidentQueryDto } from './dto/incident-query.dto';
import { IncidentsRepository } from './incidents.repository';

@Injectable()
export class IncidentsService {
  private readonly logger = new Logger(IncidentsService.name);

  // Level multipliers for heatmap weight
  private readonly LEVEL_MULTIPLIERS: Record<number, number> = {
    1: 1.0,
    2: 2.5,
    3: 5.0,
  };

  constructor(
    private readonly prisma: PrismaService,
    private readonly repository: IncidentsRepository,
  ) {}

  /**
   * Create a new incident (panic trigger).
   * Computes initial heatmap weight based on level.
   */
  async create(userId: string, dto: CreateIncidentDto) {
    // Validate level
    if (![1, 2, 3].includes(dto.level)) {
      throw new BadRequestException('Level must be 1, 2, or 3');
    }

    // Compute initial heatmap weight
    const weight = this.LEVEL_MULTIPLIERS[dto.level] || 1.0;

    const incident = await this.prisma.incident.create({
      data: {
        userId,
        level: dto.level,
        status: 'active',
        locationLat: dto.location.lat,
        locationLng: dto.location.lng,
        address: dto.address,
        notes: dto.notes,
        weight,
      },
    });

    this.logger.log(
      `Incident created: ${incident.id} (Level ${dto.level}) by user ${userId}`,
    );

    // TODO: Emit incident:created event via BullMQ / WebSocket Gateway
    // TODO: Find nearby officers via PostGIS ST_DWithin and notify

    return incident;
  }

  /**
   * Find all incidents for a user (paginated).
   */
  async findAllByUser(userId: string, query: IncidentQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = { userId };
    if (query.status) {
      where.status = query.status;
    }
    if (query.from || query.to) {
      where.createdAt = {};
      if (query.from) (where.createdAt as Record<string, unknown>).gte = new Date(query.from);
      if (query.to) (where.createdAt as Record<string, unknown>).lte = new Date(query.to);
    }

    const [incidents, total] = await Promise.all([
      this.prisma.incident.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.incident.count({ where }),
    ]);

    return {
      data: incidents,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Find incident by ID.
   */
  async findById(id: string) {
    const incident = await this.prisma.incident.findUnique({
      where: { id },
      include: {
        user: {
          select: { id: true, fullName: true, email: true },
        },
        assignedOfficer: {
          select: { id: true, fullName: true, badgeNumber: true },
        },
      },
    });

    if (!incident) {
      throw new NotFoundException('Incident not found');
    }

    return incident;
  }

  /**
   * Resolve an incident.
   */
  async resolve(id: string) {
    const incident = await this.prisma.incident.findUnique({
      where: { id },
    });

    if (!incident) {
      throw new NotFoundException('Incident not found');
    }

    const resolved = await this.prisma.incident.update({
      where: { id },
      data: {
        status: 'resolved',
        resolvedAt: new Date(),
      },
    });

    this.logger.log(`Incident resolved: ${id}`);

    // TODO: Emit incident:resolved event
    // TODO: Recalculate heatmap weight in background job

    return resolved;
  }

  /**
   * Generate presigned S3 upload URL for incident media.
   */
  async getMediaUploadUrl(incidentId: string) {
    const incident = await this.prisma.incident.findUnique({
      where: { id: incidentId },
    });

    if (!incident) {
      throw new NotFoundException('Incident not found');
    }

    // TODO: Generate actual presigned URL via MediaService / S3
    const presignedUrl = `https://s3.amazonaws.com/safewatch-media/incidents/${incidentId}/capture.jpg`;

    return {
      uploadUrl: presignedUrl,
      expiresIn: 900, // 15 minutes
    };
  }
}
