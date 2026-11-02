import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TemperatureSensorsModule } from './temperature-sensors/temperature-sensors.module.js';
import { DoorSensorsModule } from './door-sensors/door-sensors.module.js';

@Module({
  imports: [TemperatureSensorsModule, DoorSensorsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
