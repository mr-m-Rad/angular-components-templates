import { Component, input, output, signal } from '@angular/core';
import { Ticket } from '../ticket.model';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css',
})
export class TicketComponent {
  ticketInfo = input.required<Ticket>();
  complete = output();
  detailVisible = signal(false);
  onToggleDetail() {
    this.detailVisible.update((state) => !state);
  }
  onComplete() {
    this.complete.emit();
  }
}
