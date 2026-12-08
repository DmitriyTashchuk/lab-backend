import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DoorSensor } from './entities/door-sensor.entity.js';
import { CreateDoorSensorDto } from './dto/create-door-sensor.dto.js';
import { UpdateDoorSensorDto } from './dto/update-door-sensor.dto.js';
import { DoorAlertsService } from './door-alerts.service.js';

@Injectable()
export class DoorSensorsService {
  private readonly DOOR_OPEN = 1;

  constructor(
    @InjectRepository(DoorSensor)
    private readonly doorSensorRepository: Repository<DoorSensor>,
    private readonly alertsService: DoorAlertsService,
  ) { }

  async create(createDto: CreateDoorSensorDto) {
    const record = this.doorSensorRepository.create(createDto);
    const saved = await this.doorSensorRepository.save(record);

    if (saved.value === this.DOOR_OPEN) {
      this.alertsService.emitAlert({
        message: 'Door is open!',
        sensorName: saved.sensorName,
        timestamp: saved.timestamp,
        severity: 'warning',
      });
    }

    return saved;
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