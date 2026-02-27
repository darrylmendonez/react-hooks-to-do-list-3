'use client';
import { SubmitEvent, useEffect, useState} from 'react';

interface Todo {
  id: string;
  task: string;
  isComplete: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: crypto.randomUUID(),
      task: 'buy milk',
      isComplete: false,
    },
    {
      id: crypto.randomUUID(),
      task: 'clean kitchen',
      isComplete: false,
    },
    {
      id: crypto.randomUUID(),
      task: 'do homework',
      isComplete: false,
    },
  ]);

  const [inputValue, setInputValue] = useState('');

  const addTodo = (newTask: string) => {
    setTodos((prevTodos) => [
      ...prevTodos,
      {
        id: crypto.randomUUID(),
        task: newTask,
        isComplete: false,
      }
    ])
  }

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    addTodo(inputValue);
    setInputValue('');
  }

  const toggleStatus = (id: string) => {
    setTodos((prevTodos) => prevTodos.map((todo) => todo.id === id ? {...todo, isComplete: !todo.isComplete} : todo));
  }

  const [filterType, setFilterType] = useState<'all' | 'active' | 'complete'>('all');

  const generateFilteredTodos = () => {
    if (filterType === 'active') {
      return todos.filter((todo) => !todo.isComplete);
    } else if (filterType === 'complete') {
      return todos.filter((todo) => todo.isComplete);
    }
    return todos;
  }

  useEffect(() => {
    console.log('todos :>> ', todos);
  }, [todos]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <div className="flex">
            <form onSubmit={(e) => handleSubmit(e)}>
              <input
                className='border border-gray-300 rounded p-2 mr-2'
                onChange={(e) => setInputValue(e.target.value)}
                placeholder='Enter a new task'
                value={inputValue}
              />
              <button
                className='bg-blue-500 text-white p-2 rounded'
              >
                Submit
              </button>
            </form>
          </div>
          <ul>
            {generateFilteredTodos().map((todo) => (
              <li key={todo.id}>{todo.task} <input type='checkbox' onChange={() => toggleStatus(todo.id)} checked={todo.isComplete} /></li>
            ))}
          </ul>
          <div className="flex">
            <button className={`${filterType === 'all' ? 'bg-blue-500' : 'bg-gray-500'} text-white p-2 rounded mr-2`} onClick={() => setFilterType('all')}>All</button>
            <button className={`${filterType === 'active' ? 'bg-blue-500' : 'bg-gray-500'} text-white p-2 rounded mr-2`} onClick={() => setFilterType('active')}>Active</button>
            <button className={`${filterType === 'complete' ? 'bg-blue-500' : 'bg-gray-500'} text-white p-2 rounded mr-2`} onClick={() => setFilterType('complete')}>Complete</button>
          </div>
        </div>
      </main>
    </div>
  );
}
