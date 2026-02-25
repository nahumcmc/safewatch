import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module';
import { IoAdapter } from '@nestjs/platform-socket.io';

async function bootstrap() {
  const app = await NestFactory.create(GatewayModule);

  // Use Socket.io adapter (with Redis adapter in production for horizontal scaling)
  app.useWebSocketAdapter(new IoAdapter(app));

  const port = process.env.WS_PORT || 3001;
  await app.listen(port);
  console.log(`SafeWatch WebSocket Gateway running on port ${port}`);
}

bootstrap();
