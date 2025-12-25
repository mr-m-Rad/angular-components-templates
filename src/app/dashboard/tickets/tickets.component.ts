import { Component } from '@angular/core';
import { NewTicketComponent } from './new-ticket/new-ticket.component';
import { Ticket } from './ticket.model';
import { TicketComponent } from './ticket/ticket.component';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [NewTicketComponent, TicketComponent],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css',
  host: {
    id: 'tickets',
  },
})
export class TicketsComponent {
  tickets: Ticket[] = [];
  onAddTicket(ticketData: { ticketTitle: string; ticketRequest: string }) {
    const ticket: Ticket = {
      title: ticketData.ticketTitle,
      request: ticketData.ticketRequest,
      status: 'open',
      id: new Date().getTime().toString(),
    };
    this.tickets.push(ticket);
    console.log(this.tickets);
  }
  onCompletion(id: string) {
    this.tickets.map((ticket) => {
      if (ticket.id === id) {
        ticket.status = 'close';
        return;
      } else {
        return;
      }
    });
    console.log(this.tickets);
  }
}
