import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { IncidentsModule } from './modules/incidents/incidents.module';
import { EscortsModule } from './modules/escorts/escorts.module';
import { OfficersModule } from './modules/officers/officers.module';
import { BillingModule } from './modules/billing/billing.module';
import { MediaModule } from './modules/media/media.module';
import { HeatmapModule } from './modules/heatmap/heatmap.module';
import { PrismaModule } from '@safewatch/database';

@Module({
  imports: [
    // Environment configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // Database
    PrismaModule,

    // Domain modules
    AuthModule,
    UsersModule,
    IncidentsModule,
    EscortsModule,
    OfficersModule,
    BillingModule,
    MediaModule,
    HeatmapModule,
  ],
})
export class AppModule {}
