import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

/**
 * Push notification service using Expo Push API.
 * Sends to FCM (Android) and APNs (iOS) via unified Expo endpoint.
 */
@Injectable()
export class PushService {
  private readonly logger = new Logger(PushService.name);
  private readonly EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send';

  constructor(private readonly configService: ConfigService) {}

  /**
   * Send a push notification to one or more Expo push tokens.
   */
  async sendPushNotification(
    tokens: string[],
    title: string,
    body: string,
    data?: Record<string, unknown>,
    options?: {
      sound?: string;
      priority?: 'default' | 'normal' | 'high';
      channelId?: string;
      categoryId?: string;
    },
  ): Promise<void> {
    const messages = tokens.map((token) => ({
      to: token,
      title,
      body,
      data: data || {},
      sound: options?.sound || 'default',
      priority: options?.priority || 'high',
      channelId: options?.channelId,
      categoryId: options?.categoryId,
    }));

    try {
      const response = await fetch(this.EXPO_PUSH_URL, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(messages),
      });

      const result = await response.json();
      this.logger.log(`Push notifications sent: ${JSON.stringify(result)}`);
    } catch (error) {
      this.logger.error(`Failed to send push notification: ${error}`);
      throw error;
    }
  }

  /**
   * Send a critical panic alert push notification.
   */
  async sendPanicAlert(
    tokens: string[],
    incidentId: string,
    level: number,
    location: { lat: number; lng: number },
  ): Promise<void> {
    const levelLabels: Record<number, string> = {
      1: 'LEVEL 1 - Green Alert',
      2: 'LEVEL 2 - Yellow Alert',
      3: 'LEVEL 3 - RED EMERGENCY',
    };

    await this.sendPushNotification(
      tokens,
      `SafeWatch: ${levelLabels[level] || 'Alert'}`,
      'A user needs immediate assistance. Tap to respond.',
      { incidentId, level, location },
      {
        sound: `alert-level${level}.mp3`,
        priority: 'high',
        channelId: 'panic-alerts',
        categoryId: 'incident',
      },
    );
  }
}
