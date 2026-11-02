import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDoorSensorDto {
    @IsNotEmpty()
    @IsString()
    sensorName: string;

    @IsNotEmpty()
    @Type(() => Number)
    @IsNumber()
    value: number;

    @IsOptional()
    timestamp?: Date;
}
