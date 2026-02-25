import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';

/**
 * Email service using AWS SES.
 * Used for panic alerts to emergency contacts, OTP verification, etc.
 */
@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private readonly sesClient: SESClient;
  private readonly fromEmail: string;

  constructor(private readonly configService: ConfigService) {
    this.sesClient = new SESClient({
      region: this.configService.get<string>('AWS_REGION', 'us-east-1'),
      credentials: {
        accessKeyId: this.configService.get<string>('AWS_ACCESS_KEY_ID', ''),
        secretAccessKey: this.configService.get<string>('AWS_SECRET_ACCESS_KEY', ''),
      },
    });
    this.fromEmail = this.configService.get<string>('SES_FROM_EMAIL', 'alerts@safewatch.io');
  }

  /**
   * Send a simple text/HTML email.
   */
  async sendEmail(
    to: string | string[],
    subject: string,
    htmlBody: string,
    textBody?: string,
  ): Promise<void> {
    const recipients = Array.isArray(to) ? to : [to];

    const command = new SendEmailCommand({
      Source: this.fromEmail,
      Destination: {
        ToAddresses: recipients,
      },
      Message: {
        Subject: { Data: subject, Charset: 'UTF-8' },
        Body: {
          Html: { Data: htmlBody, Charset: 'UTF-8' },
          ...(textBody && { Text: { Data: textBody, Charset: 'UTF-8' } }),
        },
      },
    });

    try {
      await this.sesClient.send(command);
      this.logger.log(`Email sent to ${recipients.join(', ')}: ${subject}`);
    } catch (error) {
      this.logger.error(`Failed to send email: ${error}`);
      throw error;
    }
  }

  /**
   * Send a panic alert email to emergency contacts.
   */
  async sendPanicAlertEmail(
    emergencyContacts: string[],
    userName: string,
    level: number,
    location: { lat: number; lng: number },
  ): Promise<void> {
    const levelLabels: Record<number, string> = {
      1: 'Green (Low)',
      2: 'Yellow (Medium)',
      3: 'RED (CRITICAL)',
    };

    const mapsUrl = `https://www.google.com/maps?q=${location.lat},${location.lng}`;

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #EF4444; color: white; padding: 20px; text-align: center;">
          <h1>SafeWatch Emergency Alert</h1>
        </div>
        <div style="padding: 20px; background: #FFF;">
          <p><strong>${userName}</strong> has triggered a <strong>${levelLabels[level] || 'Unknown'}</strong> panic alert.</p>
          <p>
            <a href="${mapsUrl}" style="display: inline-block; padding: 12px 24px; background: #1E40AF; color: white; text-decoration: none; border-radius: 6px;">
              View Location on Map
            </a>
          </p>
          <p style="color: #666; font-size: 12px;">
            This is an automated alert from SafeWatch. If you believe this is a real emergency, please contact local authorities.
          </p>
        </div>
      </div>
    `;

    await this.sendEmail(
      emergencyContacts,
      `EMERGENCY: ${userName} triggered a SafeWatch ${levelLabels[level]} alert`,
      htmlBody,
    );
  }
}
