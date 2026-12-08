import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  Sse,
  MessageEvent,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { DoorSensorsService } from './door-sensors.service.js';
import { CreateDoorSensorDto } from './dto/create-door-sensor.dto.js';
import { UpdateDoorSensorDto } from './dto/update-door-sensor.dto.js';
import { DoorAlertsService } from './door-alerts.service.js';

@Controller('door-sensors')
export class DoorSensorsController {
  constructor(
    private readonly sensorsService: DoorSensorsService,
    private readonly alertsService: DoorAlertsService,
  ) { }

  @Post()
  create(@Body() createSensorDto: CreateDoorSensorDto) {
    return this.sensorsService.create(createSensorDto);
  }

  @Get()
  findAll() {
    return this.sensorsService.findAll();
  }

  @Sse('alerts')
  alerts(): Observable<MessageEvent> {
    return this.alertsService
      .getAlertStream()
      .pipe(map((alert) => ({ data: alert })));
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.sensorsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateSensorDto: UpdateDoorSensorDto,
  ) {
    return this.sensorsService.update(id, updateSensorDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.sensorsService.remove(id);
  }
}