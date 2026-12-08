import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoorSensorsService } from './door-sensors.service.js';
import { DoorSensorsController } from './door-sensors.controller.js';
import { DoorSensor } from './entities/door-sensor.entity.js';
import { DoorAlertsService } from './door-alerts.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([DoorSensor])],
  controllers: [DoorSensorsController],
  providers: [DoorSensorsService, DoorAlertsService],
})
export class DoorSensorsModule { }