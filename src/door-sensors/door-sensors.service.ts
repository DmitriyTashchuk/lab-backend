import { Injectable, NotFoundException } from '@nestjs/common';
import { DoorSensor } from './entities/door-sensor.entity.js';
import { CreateDoorSensorDto } from './dto/create-door-sensor.dto.js';
import { UpdateDoorSensorDto } from './dto/update-door-sensor.dto.js';
import { v4 as uuidv4 } from 'uuid';
@Injectable()
export class DoorSensorsService {
  private sensors: DoorSensor[] = [];
  create(createSensorDto: CreateDoorSensorDto):
    DoorSensor {
    const sensor: DoorSensor = {
      ...createSensorDto,
      id: uuidv4(),
      timestamp: new Date(),
    };
    this.sensors.push(sensor);
    return sensor;
  }
  findAll() {
    return this.sensors;
  }
  findOne(id: string) {
    const sensor = this.sensors.find((s) => s.id === id);
    if (!sensor) throw new NotFoundException(`sensor with id
${id} not found`);
    return sensor;
  }
  update(
    id: string,
    updateSensorDto: UpdateDoorSensorDto,
  ): DoorSensor {
    const sensor = this.findOne(id);
    Object.assign(sensor, updateSensorDto);
    return sensor;
  }
  remove(id: string): void {
    const sensor = this.findOne(id);
    this.sensors = this.sensors.filter((s) => s.id !==
      sensor.id);
  }
} 
