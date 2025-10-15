import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DockLog {
  log_id: number;
  ship: string;
  port: string;
  arrival_date?: string;
  departure_date?: string;
  ship_id?: number;
  port_id?: number;
}

@Injectable({
  providedIn: 'root'
})
export class DockLogService {
  private apiUrl = 'http://localhost:3000/api/docklogs';

  constructor(private http: HttpClient) {}

  getDockLogs(): Observable<DockLog[]> {
    return this.http.get<DockLog[]>(this.apiUrl);
  }

  addDockLog(log: Partial<DockLog>): Observable<any> {
    return this.http.post(this.apiUrl, log);
  }

  deleteDockLog(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
