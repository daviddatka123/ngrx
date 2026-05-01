import { createAction, props } from '@ngrx/store';
import { Todo } from '../models/todo.model';

// ახალი Todo-ს დამატება
export const addTodo = createAction(
  '[Todo] Add Todo',
  props<{ title: string }>()
);

// Todo-ს წაშლა ID-ით
export const removeTodo = createAction(
  '[Todo] Remove Todo',
  props<{ id: number }>()
);

// Todo-ს განახლება (სათაური ან სტატუსი)
export const updateTodo = createAction(
  '[Todo] Update Todo',
  props<{ id: number; title?: string; completed?: boolean }>()
);

// Todo-ს სტატუსის toggle
export const toggleTodo = createAction(
  '[Todo] Toggle Todo',
  props<{ id: number }>()
);
