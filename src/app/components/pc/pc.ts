import { Component, OnInit } from '@angular/core';
import { SystemInfo } from '../../model/SystemInfo.model';
@Component({
  selector: 'app-pc',
  standalone: false,
  templateUrl: './pc.html',
  styleUrl: './pc.css',
})
export class Pc implements OnInit {
  ngOnInit(): void {
    this.uptime(52);
  }
  apiOnline = false;
  system: SystemInfo = {
    hostname: 'Erick-pc',
    platform: 'Ubuntu',
    uptime: 12,
    cpu: 5,
    ram: 16,
    ramUsedGb: 8,
    ramTotalGb: 15,
    disk: 256,
    cores: 8,
    node: 'api',
    timestamp: '22/11/2026',
  };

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
