import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, Observable } from 'rxjs';
import { DockLogService, DockLog } from '../../services/docklogs';
import { ShipService, Ship } from '../../services/ship';
import { PortService, Port } from '../../services/ports';

@Component({
  selector: 'app-docklogs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './docklogs.html',
  styleUrl: './docklogs.css'
})
export class DockLogs {
  docklogs$ = new BehaviorSubject<DockLog[]>([]);
  ships$!: Observable<Ship[]>;
  ports$!: Observable<Port[]>;
  showForm = false;
  newLog: Partial<DockLog> = {};

  constructor(
    private dockLogService: DockLogService,
    private shipService: ShipService,
    private portService: PortService
  ) {}

  ngOnInit(): void {
    this.loadDockLogs();
    this.loadShips();
    this.loadPorts();
  }

  loadDockLogs() {
    this.dockLogService.getDockLogs().subscribe(data => this.docklogs$.next(data));
  }

  loadShips() {
    this.ships$ = this.shipService.getShips();
  }

  loadPorts() {
    this.ports$ = this.portService.getPorts();
  }

  toggleForm() {
    this.showForm = !this.showForm;
  }

  addDockLog() {
    if (!this.newLog.ship_id || !this.newLog.port_id) return;
    this.dockLogService.addDockLog(this.newLog).subscribe(() => {
      this.newLog = {};
      this.showForm = false;
      this.loadDockLogs();
    });
  }

  deleteDockLog(id: number) {
    if (!confirm('Delete this log?')) return;
    this.dockLogService.deleteDockLog(id).subscribe(() => this.loadDockLogs());
  }
}
