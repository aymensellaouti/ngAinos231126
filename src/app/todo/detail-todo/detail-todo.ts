import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { APP_API } from '../../config/api.config';
import { TodoApi } from '../service/todo.service';

@Component({
  imports: [],
  selector: 'app-detail-todo',
  styleUrl: './detail-todo.css',
  templateUrl: './detail-todo.html',
})
export class DetailTodo {
  id = signal(1);
  todoResource = httpResource<TodoApi|null>(() => APP_API.todos + this.id(), {
    defaultValue: null
  });
}
