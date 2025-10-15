import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Company {
  company_id: number;
  name: string;
  contact_info?: string;
}

@Injectable({ providedIn: 'root' })
export class CompanyService {
  private apiUrl = 'http://localhost:3000/api/companies';

  constructor(private http: HttpClient) {}

  getCompanies(): Observable<Company[]> {
    return this.http.get<Company[]>(this.apiUrl);
  }

  addCompany(company: Partial<Company>): Observable<any> {
    return this.http.post(this.apiUrl, company);
  }

  deleteCompany(id: number): Observable<any>{
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
