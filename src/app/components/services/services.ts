import { Component, OnInit } from '@angular/core';
import { ServiceStatus } from '../../model/ServiceStatus.model';
@Component({
  selector: 'app-services',
  standalone: false,
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit {
  ngOnInit(): void {}

  services: ServiceStatus[] = [
    {
      name: 'api-verlos',
      online: true,
    },

    {
      name: 'servidor-musica',
      online: true,
    },
  ];
}
