import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Twilio } from 'twilio';

/**
 * SMS service using Twilio SMS.
 * Used for OTP verification and panic alert SMS to emergency contacts.
 */
@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);
  private readonly twilioClient: Twilio;
  private readonly fromNumber: string;

  constructor(private readonly configService: ConfigService) {
    const accountSid = this.configService.get<string>('TWILIO_ACCOUNT_SID', '');
    const authToken = this.configService.get<string>('TWILIO_AUTH_TOKEN', '');
    this.twilioClient = new Twilio(accountSid, authToken);
    this.fromNumber = this.configService.get<string>('TWILIO_PHONE_NUMBER', '');
  }

  /**
   * Send an SMS message.
   */
  async sendSms(to: string, body: string): Promise<void> {
    try {
      const message = await this.twilioClient.messages.create({
        body,
        from: this.fromNumber,
        to,
      });
      this.logger.log(`SMS sent to ${to}: SID=${message.sid}`);
    } catch (error) {
      this.logger.error(`Failed to send SMS to ${to}: ${error}`);
      throw error;
    }
  }

  /**
   * Send a panic alert SMS to emergency contacts.
   */
  async sendPanicAlertSms(
    phoneNumbers: string[],
    userName: string,
    level: number,
    location: { lat: number; lng: number },
  ): Promise<void> {
    const levelLabels: Record<number, string> = {
      1: 'GREEN',
      2: 'YELLOW',
      3: 'RED EMERGENCY',
    };

    const mapsUrl = `https://maps.google.com/?q=${location.lat},${location.lng}`;
    const body = `SafeWatch ALERT: ${userName} triggered a ${levelLabels[level] || 'Unknown'} alert. Location: ${mapsUrl}`;

    await Promise.allSettled(
      phoneNumbers.map((phone) => this.sendSms(phone, body)),
    );
  }

  /**
   * Send OTP verification code via SMS.
   */
  async sendOtpCode(phoneNumber: string, code: string): Promise<void> {
    await this.sendSms(
      phoneNumber,
      `SafeWatch verification code: ${code}. Expires in 10 minutes.`,
    );
  }
}
