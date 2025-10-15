import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CompanyService, Company } from '../../services/companies';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-companies',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './companies.html',
  styleUrl: './companies.css'
})
export class Companies {
  companies$ = new BehaviorSubject<Company[]>([]);
  showForm = false;
  newCompany: Partial<Company> = {};

  constructor(private companyService: CompanyService) {}

  ngOnInit(): void {
    this.loadCompanies();
  }

  loadCompanies() {
    this.companyService.getCompanies().subscribe(data => this.companies$.next(data));
  }

  toggleForm() {
    this.showForm = !this.showForm;
  }

  addCompany() {
    if (!this.newCompany.name) return;
    this.companyService.addCompany(this.newCompany).subscribe(() => {
      this.newCompany = {};
      this.showForm = false;
      this.loadCompanies();
    });
  }

  deleteCompany(id:number){
    if(!confirm('Delete this company?'))return;
    this.companyService.deleteCompany(id).subscribe(()=>this.loadCompanies());
  }
}
