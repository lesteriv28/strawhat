import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Port{
  port_id: number;
  name: string;
  location: string;
}

@Injectable({
  providedIn: 'root'
})
export class PortService {
  private apiUrl = 'http://localhost:3000/api/ports';

  constructor(private http: HttpClient){}

  getPorts(){
    return this.http.get<Port[]>(this.apiUrl);
  }

  ports(): Observable<Port[]> {
    return this.http.get<Port[]>(this.apiUrl);
  }
  
  addPort(port: Partial<Port>): Observable<any>{
    return this.http.post(this.apiUrl, port);
  }

  deletePort(id: number): Observable<any>{
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
