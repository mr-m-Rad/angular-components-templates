import {
  Component,
  DestroyRef,
  effect,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { interval } from 'rxjs';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css',
})
export class ServerStatusComponent implements OnInit {
  currentStatus = signal<'online' | 'offline' | 'unknown'>('online');
  // private intervalId?: ReturnType<typeof setInterval>; getting the type of set interval
  private destroy = inject(DestroyRef);
  constructor() {
    effect(() => {
      console.log(this.currentStatus());
    });
    //affect gets a func that will run every time signal value change
  }

  ngOnInit() {
    const intervalId = setInterval(() => {
      const random = Math.random();
      if (random < 0.5) {
        this.currentStatus.set('online');
      } else if (random < 0.8) {
        this.currentStatus.set('offline');
      } else {
        this.currentStatus.set('unknown');
      }
    }, 5000);
    this.destroy.onDestroy(() => {
      clearInterval(intervalId);
    });
  }
  // ngOnDestroy() {
  //   clearInterval(this.intervalId); old way of destroy
  // }
}
