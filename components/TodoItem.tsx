"use client";

import type { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  return (
    <li className="group flex items-center gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 shadow-sm transition hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-zinc-600">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="h-4 w-4 cursor-pointer rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500 dark:border-zinc-600"
        aria-label={`${todo.text} 완료 처리`}
      />
      <span
        className={`flex-1 text-zinc-800 dark:text-zinc-200 ${
          todo.completed ? "line-through text-zinc-500 dark:text-zinc-400" : ""
        }`}
      >
        {todo.text}
      </span>
      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="rounded px-2 py-1 text-sm text-red-600 opacity-70 transition hover:bg-red-50 hover:opacity-100 dark:text-red-400 dark:hover:bg-red-950/50"
        aria-label="삭제"
      >
        삭제
      </button>
    </li>
  );
};
