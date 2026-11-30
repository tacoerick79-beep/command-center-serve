import { Component, OnInit } from '@angular/core';
import { SystemInfo } from '../../model/SystemInfo.model';
@Component({
  selector: 'app-pc',
  standalone: false,
  templateUrl: './pc.html',
  styleUrl: './pc.css',
})
export class Pc implements OnInit {
  ngOnInit(): void {}
  apiOnline = false;
  system: SystemInfo | null = null;

  uptime(seconds: number | undefined): string {
    if (seconds == null) {
      return '--';
    }

    const days = Math.floor(seconds / 86400);

    const hours = Math.floor((seconds % 86400) / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    if (days > 0) {
      return `${days}d ${hours}h`;
    }

    return `${hours}h ${minutes}m`;
  }
}
