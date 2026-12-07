import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    CreateDateColumn,
} from 'typeorm';

@Entity('door-sensors')
export class DoorSensor {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({
        type: 'timestamptz',
        nullable: true,
        default: () => 'NOW()',
    })
    timestamp: Date;

    @Column({
        type: 'varchar',
        length: 200,
    })
    sensorName: string;

    @Column({
        type: 'int',
    })
    value: number;

    @CreateDateColumn({
        type: 'timestamptz',
    })
    createdAt: Date;
}