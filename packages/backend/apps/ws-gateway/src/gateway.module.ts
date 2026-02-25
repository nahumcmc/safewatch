import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { IncidentGateway } from './gateways/incident.gateway';
import { OfficerMapGateway } from './gateways/officer-map.gateway';
import { VoipGateway } from './gateways/voip.gateway';
import { EscortGateway } from './gateways/escort.gateway';
import { PresenceService } from './services/presence.service';
import { DispatchService } from './services/dispatch.service';
import { PrismaModule } from '@safewatch/database';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    PrismaModule,
  ],
  providers: [
    IncidentGateway,
    OfficerMapGateway,
    VoipGateway,
    EscortGateway,
    PresenceService,
    DispatchService,
  ],
})
export class GatewayModule {}
