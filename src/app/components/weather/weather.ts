import { Component, OnInit } from '@angular/core';
import { weather } from '../../model/weather.model';
@Component({
  selector: 'app-weather',
  standalone: false,
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather implements OnInit {
  weather: weather = {
    temperature: 25,
    humidity: 12,
    wind: 15,
    code: 25,
    max: 52,
    min: 15
  };
  ngOnInit(): void {
    this.weatherLabel(this.weather.code);
  }

  weatherLabel(code: number): string {
    if (code === 0) {
      return 'Despejado';
    }

    if ([1, 2, 3].includes(code)) {
      return 'Parcialmente nublado';
    }

    if ([45, 48].includes(code)) {
      return 'Niebla';
    }

    if ([51, 53, 55, 56, 57].includes(code)) {
      return 'Llovizna';
    }

    if ([61, 63, 65, 66, 67].includes(code)) {
      return 'Lluvia';
    }

    if ([80, 81, 82].includes(code)) {
      return 'Chubascos';
    }

    if ([95, 96, 99].includes(code)) {
      return 'Tormenta';
    }

    return 'Variable';
  }
}
