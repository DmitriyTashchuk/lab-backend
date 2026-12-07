import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoorSensorsService } from './door-sensors.service.js';
import { DoorSensorsController } from './door-sensors.controller.js';
import { DoorSensor } from './entities/door-sensor.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([DoorSensor])],
  controllers: [DoorSensorsController],
  providers: [DoorSensorsService],
})
export class DoorSensorsModule { }