import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs'; // for read-only data
import { BehaviorSubject } from 'rxjs'; // for mutable data
import { ShipService, Ship } from '../../services/ship';
import { CompanyService, Company } from '../../services/companies';

@Component({
  selector: 'app-ships',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ships.html',
  styleUrl: './ships.css'
})
export class Ships {
  ships$ = new BehaviorSubject<Ship[]>([]);
  companies$!: Observable<Company[]>;
  showForm = false;
  newShip: Partial<Ship> = {};

  constructor(private shipService: ShipService,
    private companyService: CompanyService
  ) { }

  ngOnInit(): void {
    this.loadShips();
    this.loadCompanies();
  }

  loadShips() {
    this.shipService.getShips().subscribe(data => this.ships$.next(data));
  }

  loadCompanies(){
    this.companies$ = this.companyService.getCompanies();
  }

  toggleForm() {
    this.showForm = !this.showForm;
  }

  addShip() {
    if (!this.newShip.name || !this.newShip.status) return;
    this.shipService.addShip(this.newShip).subscribe(() => {
      this.newShip = {};
      this.showForm = false;
      this.loadShips();
    });
  }

  deleteShip(id: number){
    if(!confirm('Delete this ship?')) return;
    this.shipService.deleteShip(id).subscribe(()=>this.loadShips());
  }
}
