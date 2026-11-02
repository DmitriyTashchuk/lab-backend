import { Test, TestingModule } from '@nestjs/testing';
import { DoorSensorsService } from './door-sensors.service.js';

describe('DoorSensorsService', () => {
  let service: DoorSensorsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DoorSensorsService],
    }).compile();

    service = module.get<DoorSensorsService>(DoorSensorsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
