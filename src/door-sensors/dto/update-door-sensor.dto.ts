import { PartialType } from '@nestjs/mapped-types';
import { CreateDoorSensorDto } from './create-door-sensor.dto.js';

export class UpdateDoorSensorDto extends PartialType(CreateDoorSensorDto) {}
