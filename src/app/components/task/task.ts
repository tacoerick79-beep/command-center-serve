import { Component, OnInit } from '@angular/core';
import { Tareas } from '../../model/tareas.model';

@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task implements OnInit {
  newTask: string = '';
  taks: Tareas[] = [
    {
      id: 1,
      title: 'Entrenar',
      done: false,
    },
    {
      id: 2,
      title: 'Entrenar',
      done: true,
    },
  ];

  ngOnInit(): void {}

  addTask() {
    const nuevaTareas: Tareas = {
      id: this.generarIdUnico(),
      title: this.newTask,
      done: false,
    };
    this.taks = [...this.taks, nuevaTareas];
  }

  private generarIdUnico(): number {
    return this.taks.length + 1;
  }
  delete(id: any) {
    this.taks = this.taks.splice(id, 1);
  }

  checked(id: any) {
    this.taks = this.taks.map((u) => (u.id === id ? { ...u, done: true } : u));
  }
}
