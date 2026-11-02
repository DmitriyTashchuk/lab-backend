import { Module } from '@nestjs/common';
import { DoorSensorsService } from './door-sensors.service.js';
import { DoorSensorsController } from './door-sensors.controller.js';
@Module({
  controllers: [DoorSensorsController],
  providers: [DoorSensorsService],
})
export class DoorSensorsModule { }
