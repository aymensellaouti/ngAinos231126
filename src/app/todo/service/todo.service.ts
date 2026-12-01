import { inject, Injectable, signal, Signal } from "@angular/core";
import { Todo } from "../model/todo";
import { LoggerService } from "../../services/logger.service";
import { HttpClient } from "@angular/common/http";
import { APP_API } from "../../config/api.config";
import { map } from "rxjs";
import { UUID_TOKEN } from "../../providers/tokens/uuid.token";

export interface TodoApiResponse {
  todos: TodoApi[]
  total: number
  skip: number
  limit: number
}

export interface TodoApi {
  id: number
  todo: string
  completed: boolean
  userId: number
}


@Injectable({
  providedIn: 'root',
})
export class TodoService {
  #todos = signal<Todo[]>([]);
  loggerService = inject(LoggerService);
  httpClient = inject(HttpClient);
  uuid = inject(UUID_TOKEN);
  /**
   * elle retourne la liste des todos
   *
   * @returns Todo[]
   */
  getTodos(): Signal<Todo[]> {
    return this.#todos.asReadonly();;
  }

  getTodosFromApi() {
    return this.httpClient.get<TodoApiResponse>(APP_API.todos).pipe(
      map(response => response.todos)
    )
  }

  /**
   *Elle permet d'ajouter un todo
   *
   * @param todo: Todo
   *
   */
  addTodo(todo: Todo): void {

    this.#todos.update((todos) => [...todos, {
      ...todo,
      id: this.uuid()
    }]);
  }

  /**
   * Delete le todo s'il existe
   *
   * @param todo: Todo
   * @returns boolean
   */
  deleteTodo(todo: Todo): void {
    return this.#todos.update((todos) => todos.filter((todoE) => todoE != todo));
  }

  /**
   * Logger la liste des todos
   * @returns void
   */
  logTodos() {
    this.loggerService.log(this.#todos())
  }
}
