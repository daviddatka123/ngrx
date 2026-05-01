import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TodoState } from '../models/todo.model';

export const selectTodoState = createFeatureSelector<TodoState>('todos');

export const selectAllTodos = createSelector(
  selectTodoState,
  (state: TodoState) => state.todos
);

export const selectCompletedTodos = createSelector(
  selectAllTodos,
  (todos) => todos.filter((t) => t.completed)
);

export const selectActiveTodos = createSelector(
  selectAllTodos,
  (todos) => todos.filter((t) => !t.completed)
);

export const selectTodosCount = createSelector(
  selectAllTodos,
  (todos) => todos.length
);
