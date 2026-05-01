import { createReducer, on } from '@ngrx/store';
import { TodoState } from '../models/todo.model';
import { addTodo, removeTodo, updateTodo, toggleTodo } from './todo.actions';

// საწყისი სტეიტი
export const initialState: TodoState = {
  todos: [
    { id: 1, title: 'NgRx-ის შესწავლა', completed: false, createdAt: new Date() },
    { id: 2, title: 'Todo აპლიკაციის დასრულება', completed: false, createdAt: new Date() },
  ],
  nextId: 3,
};

export const todoReducer = createReducer(
  initialState,

  // ✅ ADD - ახალი ელემენტის დამატება
  on(addTodo, (state, { title }) => ({
    ...state,
    todos: [
      ...state.todos,
      {
        id: state.nextId,
        title: title.trim(),
        completed: false,
        createdAt: new Date(),
      },
    ],
    nextId: state.nextId + 1,
  })),

  // ❌ REMOVE - ელემენტის წაშლა
  on(removeTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.filter((todo) => todo.id !== id),
  })),

  // ✏️ UPDATE - ელემენტის განახლება
  on(updateTodo, (state, { id, title, completed }) => ({
    ...state,
    todos: state.todos.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            ...(title !== undefined && { title: title.trim() }),
            ...(completed !== undefined && { completed }),
          }
        : todo
    ),
  })),

  // 🔄 TOGGLE - სტატუსის შეცვლა (done/undone)
  on(toggleTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ),
  }))
);
