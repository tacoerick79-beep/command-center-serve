import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-calender',
  standalone: false,
  templateUrl: './calender.html',
  styleUrl: './calender.css',
})
export class Calender implements OnInit {
  ngOnInit(): void {}
  now = new Date();
}
