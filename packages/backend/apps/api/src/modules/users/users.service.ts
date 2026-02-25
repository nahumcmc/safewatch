import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '@safewatch/database';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(private readonly prisma: PrismaService) {}

  async findById(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        fullName: true,
        phone: true,
        planId: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async update(userId: string, dto: UpdateUserDto) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        ...(dto.fullName && { fullName: dto.fullName }),
        ...(dto.phone && { phone: dto.phone }),
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        phone: true,
        planId: true,
        updatedAt: true,
      },
    });
  }

  /**
   * GDPR right-to-erasure: anonymize all user data and delete account.
   * Incident records are anonymized (userId set to null equivalent) instead of deleted.
   */
  async anonymizeAndDelete(userId: string) {
    // Anonymize incidents (keep for analytics but remove PII)
    await this.prisma.incident.updateMany({
      where: { userId },
      data: { notes: null, address: null, mediaUrl: null },
    });

    // Delete escort usage records
    await this.prisma.escortUsage.deleteMany({
      where: { userId },
    });

    // Delete escort requests
    await this.prisma.escortRequest.deleteMany({
      where: { userId },
    });

    // Delete user
    await this.prisma.user.delete({
      where: { id: userId },
    });

    this.logger.log(`User ${userId} anonymized and deleted (GDPR)`);

    return { message: 'Account deleted and data anonymized' };
  }

  async getUserPlan(userId: string): Promise<string> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { planId: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.planId;
  }
}
