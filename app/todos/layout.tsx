// app/todos/layout.tsx
import React from 'react';

export default function TodosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-zinc-900 text-white p-4">
        <h2 className="text-lg">TodoApp</h2>
      </header>
      <main className="flex-1 bg-zinc-50 dark:bg-zinc-950">
        {children}
      </main>
    </div>
  );
}