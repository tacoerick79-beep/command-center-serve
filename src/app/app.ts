import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent implements OnInit, OnDestroy {
  now = new Date();

  lastUpdate = '';

  ngOnInit(): void {
    this.lastUpdate = this.now.toLocaleTimeString('es-EC', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  ngOnDestroy(): void {}
}
