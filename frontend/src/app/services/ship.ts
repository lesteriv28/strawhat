import { Injectable } from '@angular/core'; //imports injectable decorator (allows a class to be injectable)
import { HttpClient } from '@angular/common/http'; //imports ng HTTP client for web requests
import { Observable } from 'rxjs'; //imports ng Observable type used for future stream of values

export interface Ship{
  ship_id: number;
  name: string;
  status: string;
  company: string;
  company_id?: number;  // foreign key for backend
}

@Injectable({
  providedIn: 'root' //makes instance available to entire app
})
export class ShipService {
  //private jsonUrl = '/ships.json'; //local mock
  private apiUrl = 'http://localhost:3000/api/ships';
  constructor(private http: HttpClient) {} //uses dependency injection for httpclient
 
  addShip(ship: Partial<Ship>): Observable<any> {
  return this.http.post(`${this.apiUrl.replace('/ships', '')}/ships`, ship);
}

  getShips(): Observable<Ship[]>{
    //return this.http.get<Ship[]>(this.jsonUrl); //makes GET request and parses JSON into given value (Ship array) [Async]
    return this.http.get<Ship[]>(this.apiUrl); //makes GET request from backend server
  }

  deleteShip(id: number): Observable<any>{
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
