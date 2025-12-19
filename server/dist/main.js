const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('./app.module');
const { IoAdapter } = require('@nestjs/platform-socket.io');
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.useWebSocketAdapter(new IoAdapter(app));
    app.enableCors();
    await app.listen(process.env.PORT || 3000);
}
bootstrap();
