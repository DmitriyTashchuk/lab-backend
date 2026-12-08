import { Injectable } from '@nestjs/common';
import { Subject } from 'rxjs';

export interface DoorAlert {
    message: string;
    sensorName: string;
    timestamp: Date;
    severity: 'critical' | 'warning';
}

@Injectable()
export class DoorAlertsService {
    private alertSubject = new Subject<DoorAlert>();

    getAlertStream() {
        return this.alertSubject.asObservable();
    }

    emitAlert(alert: DoorAlert) {
        this.alertSubject.next(alert);
    }
}