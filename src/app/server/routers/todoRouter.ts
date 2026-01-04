import { os } from '@orpc/server';
import { z } from 'zod';

let todos: { id: string; text: string; completed: boolean }[] = [];

const TodoSchema = z.object({
  id: z.string(),
  text: z.string(),
  completed: z.boolean(),
});

export const todoRouter = {
  getAll: os
    .route({ method: 'POST', path: '/getAll' })
    .output(z.array(TodoSchema))
    .handler(async () => todos),

  add: os
    .route({ method: 'POST', path: '/add' })
    .input(z.string())
    .output(TodoSchema)
    .handler(async ({ input }) => {
      const newTodo = { id: crypto.randomUUID(), text: input, completed: false };
      todos.push(newTodo);
      return newTodo;
    }),

  toggle: os
    .route({ method: 'POST', path: '/toggle' })
    .input(z.string())
    .output(TodoSchema.optional())
    .handler(async ({ input }) => {
      todos = todos.map(todo =>
        todo.id === input ? { ...todo, completed: !todo.completed } : todo
      );
      return todos.find(todo => todo.id === input);
    }),

  delete: os
    .route({ method: 'POST', path: '/delete' })
    .input(z.string())
    .output(z.string())
    .handler(async ({ input }) => {
      todos = todos.filter(todo => todo.id !== input);
      return input;
    }),
};
