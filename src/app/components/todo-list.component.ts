import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Todo } from '../models/todo.model';
import { addTodo, removeTodo, updateTodo, toggleTodo } from '../store/todo.actions';
import { selectAllTodos, selectActiveTodos, selectCompletedTodos } from '../store/todo.selectors';
@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css'],
})
export class TodoListComponent implements OnInit {
  todos$: Observable<Todo[]>;
  activeTodos$: Observable<Todo[]>;
  completedTodos$: Observable<Todo[]>;

  newTodoTitle = '';
  filter: 'all' | 'active' | 'completed' = 'all';

  editingId: number | null = null;
  editingTitle = '';

  constructor(private store: Store) {
    this.todos$ = this.store.select(selectAllTodos);
    this.activeTodos$ = this.store.select(selectActiveTodos);
    this.completedTodos$ = this.store.select(selectCompletedTodos);
  }

  ngOnInit(): void {}

  onAddTodo(): void {
    const title = this.newTodoTitle.trim();
    if (!title) return;

    this.store.dispatch(addTodo({ title }));
    this.newTodoTitle = '';
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.onAddTodo();
    }
  }

  onRemoveTodo(id: number): void {
    this.store.dispatch(removeTodo({ id }));
  }

  onToggleTodo(id: number): void {
    this.store.dispatch(toggleTodo({ id }));
  }

  startEditing(todo: Todo): void {
    this.editingId = todo.id;
    this.editingTitle = todo.title;
  }

  onUpdateTodo(id: number): void {
    const title = this.editingTitle.trim();
    if (!title) {
      this.cancelEditing();
      return;
    }

    this.store.dispatch(updateTodo({ id, title }));
    this.editingId = null;
    this.editingTitle = '';
  }


  cancelEditing(): void {
    this.editingId = null;
    this.editingTitle = '';
  }


  getFilteredTodos(): Observable<Todo[]> {
    switch (this.filter) {
      case 'active':
        return this.activeTodos$;
      case 'completed':
        return this.completedTodos$;
      default:
        return this.todos$;
    }
  }

  trackById(index: number, todo: Todo): number {
    return todo.id;
  }
}