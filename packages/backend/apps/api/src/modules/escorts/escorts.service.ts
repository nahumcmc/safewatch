import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '@safewatch/database';
import { PLAN_ESCORT_QUOTA, PlanId } from '@safewatch/shared-types';
import { CreateEscortDto } from './dto/create-escort.dto';
import { format } from 'date-fns';

@Injectable()
export class EscortsService {
  private readonly logger = new Logger(EscortsService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Request an escort with quota enforcement.
   * Quota is checked against the user's plan before creating the request.
   */
  async requestEscort(userId: string, dto: CreateEscortDto) {
    const plan = await this.getUserPlan(userId);
    const quota = PLAN_ESCORT_QUOTA[plan as PlanId];

    if (quota !== null) {
      // null = unlimited
      const monthKey = format(new Date(), 'yyyy-MM');
      const usage = await this.getMonthlyUsage(userId, monthKey);

      if (usage >= quota) {
        throw new ForbiddenException({
          code: 'ESCORT_QUOTA_EXCEEDED',
          used: usage,
          limit: quota,
          upgradeUrl: '/billing/plans',
        });
      }

      await this.incrementUsage(userId, monthKey);
    }

    return this.createEscortRequest(userId, dto);
  }

  /**
   * Get the user's current quota status.
   */
  async getQuota(userId: string) {
    const plan = await this.getUserPlan(userId);
    const quota = PLAN_ESCORT_QUOTA[plan as PlanId];
    const monthKey = format(new Date(), 'yyyy-MM');
    const usage = await this.getMonthlyUsage(userId, monthKey);

    return {
      used: usage,
      limit: quota,
      plan,
      remaining: quota !== null ? Math.max(0, quota - usage) : null,
    };
  }

  /**
   * Cancel a pending escort request.
   */
  async cancelEscort(userId: string, escortId: string) {
    const escort = await this.prisma.escortRequest.findUnique({
      where: { id: escortId },
    });

    if (!escort) {
      throw new NotFoundException('Escort request not found');
    }

    if (escort.userId !== userId) {
      throw new ForbiddenException('Not your escort request');
    }

    if (escort.status !== 'pending') {
      throw new BadRequestException('Can only cancel pending escort requests');
    }

    const cancelled = await this.prisma.escortRequest.update({
      where: { id: escortId },
      data: { status: 'cancelled' },
    });

    this.logger.log(`Escort ${escortId} cancelled by user ${userId}`);

    return cancelled;
  }

  /**
   * Get paginated escort history for a user.
   */
  async getHistory(userId: string, page: number = 1, limit: number = 20) {
    const skip = (page - 1) * limit;

    const [escorts, total] = await Promise.all([
      this.prisma.escortRequest.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          officer: {
            select: { id: true, fullName: true, badgeNumber: true },
          },
        },
      }),
      this.prisma.escortRequest.count({ where: { userId } }),
    ]);

    return {
      data: escorts,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // ── Private helpers ───────────────────────────────────────────

  private async getUserPlan(userId: string): Promise<string> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { planId: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.planId;
  }

  private async getMonthlyUsage(userId: string, monthKey: string): Promise<number> {
    const usage = await this.prisma.escortUsage.findUnique({
      where: {
        userId_monthYear: { userId, monthYear: monthKey },
      },
    });

    return usage?.count || 0;
  }

  private async incrementUsage(userId: string, monthKey: string): Promise<void> {
    await this.prisma.escortUsage.upsert({
      where: {
        userId_monthYear: { userId, monthYear: monthKey },
      },
      update: { count: { increment: 1 } },
      create: { userId, monthYear: monthKey, count: 1 },
    });
  }

  private async createEscortRequest(userId: string, dto: CreateEscortDto) {
    const escort = await this.prisma.escortRequest.create({
      data: {
        userId,
        status: 'pending',
        originLat: dto.origin.lat,
        originLng: dto.origin.lng,
        destinationLat: dto.destination?.lat,
        destinationLng: dto.destination?.lng,
      },
    });

    this.logger.log(`Escort request created: ${escort.id} by user ${userId}`);

    // TODO: Emit escort:requested event to nearby officers via WS Gateway

    return escort;
  }
}
