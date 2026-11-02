import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DoorSensorsService } from './door-sensors.service.js';
import { CreateDoorSensorDto } from './dto/create-door-sensor.dto.js';
import { UpdateDoorSensorDto } from './dto/update-door-sensor.dto.js';
@Controller('door-sensors')
export class DoorSensorsController {
  constructor(private readonly sensorsService:
    DoorSensorsService) { }
  @Post()
  create(@Body() createSensorDto:
    CreateDoorSensorDto) {
    return this.sensorsService.create(createSensorDto);
  }
  @Get()
  findAll() {
    return this.sensorsService.findAll();
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sensorsService.findOne(id);
  }
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateSensorDto: UpdateDoorSensorDto,
  ) {
    return this.sensorsService.update(id, updateSensorDto);
  }
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sensorsService.remove(id);
  }
} 
