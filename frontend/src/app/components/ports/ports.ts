import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { PortService, Port} from '../../services/ports';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-ports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ports.html',
  styleUrl: './ports.css'
})
export class Ports {
  ports$ = new BehaviorSubject<Port[]>([]);
  showform = false;
  newPort: Partial<Port> = {};

  constructor(private portService: PortService) {}

  ngOnInit(): void {
    this.loadPorts();
  }

  loadPorts() {
    this.portService.getPorts().subscribe(data => this.ports$.next(data));
  }

  toggleForm() {
    this.showform = !this.showform;
  }

  addPort() {
    if(!this.newPort.name)return;
    this.portService.addPort(this.newPort).subscribe(()=>{
      this.newPort = {};
      this.showform = false;
      this.loadPorts();
    });
  }

  deletePort(id: number){
    if(!confirm('Delete this port?')) return;
    this.portService.deletePort(id).subscribe(() => this.loadPorts());
  }

}
