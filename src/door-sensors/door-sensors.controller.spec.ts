import { Test, TestingModule } from '@nestjs/testing';
import { DoorSensorsController } from './door-sensors.controller.js';
import { DoorSensorsService } from './door-sensors.service.js';

describe('DoorSensorsController', () => {
  let controller: DoorSensorsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DoorSensorsController],
      providers: [DoorSensorsService],
    }).compile();

    controller = module.get<DoorSensorsController>(DoorSensorsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
