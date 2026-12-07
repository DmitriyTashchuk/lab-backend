import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DoorSensor } from './entities/door-sensor.entity.js';
import { CreateDoorSensorDto } from './dto/create-door-sensor.dto.js';
import { UpdateDoorSensorDto } from './dto/update-door-sensor.dto.js';

@Injectable()
export class DoorSensorsService {
  constructor(
    @InjectRepository(DoorSensor)
    private readonly doorSensorRepository: Repository<DoorSensor>,
  ) { }

  async create(createDto: CreateDoorSensorDto) {
    const record = this.doorSensorRepository.create(createDto);
    return await this.doorSensorRepository.save(record);
  }

  async findAll() {
    return await this.doorSensorRepository.find({
      order: { createdAt: 'DESC' },
      take: 50,
    });
  }

  async findOne(id: string) {
    const sensor = await this.doorSensorRepository.findOneBy({ id });
    if (!sensor) throw new NotFoundException(`sensor with id ${id} not found`);
    return sensor;
  }

  async update(id: string, updateDto: UpdateDoorSensorDto) {
    const sensor = await this.findOne(id);
    Object.assign(sensor, updateDto);
    return await this.doorSensorRepository.save(sensor);
  }

  async remove(id: string): Promise<void> {
    const sensor = await this.findOne(id);
    await this.doorSensorRepository.remove(sensor);
  }
}