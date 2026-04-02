import React, { useState, useEffect } from 'react';

const TodoListWidget = () => {
  // Initialize todos state. We load from localStorage if available, or start with an empty array.
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('dashboardTodos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      return [];
    }
  });

  const [inputValue, setInputValue] = useState('');

  // Every time 'todos' changes, we save it to localStorage
  useEffect(() => {
    localStorage.setItem('dashboardTodos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (e) => {
    e.preventDefault(); // Prevent page reload on form submit
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(), // simple unique ID
      text: inputValue.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue(''); // Clear the input field
  };

  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="flex flex-col p-6 bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 shadow-xl w-full max-w-md mx-auto">
      <h2 className="text-xl font-semibold text-slate-300 mb-4 text-center">Todo List</h2>
      
      {/* Form to add a new todo */}
      <form onSubmit={handleAddTodo} className="flex mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-grow bg-slate-700/50 border border-slate-600 rounded-l-lg outline-none text-white px-4 py-2 placeholder-slate-400 focus:border-blue-400 transition-colors"
          autoComplete="off"
        />
        <button 
          type="submit" 
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded-r-lg transition-colors border border-transparent"
        >
          Add
        </button>
      </form>
      
      {/* List of todos */}
      <ul className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
        {todos.length === 0 ? (
          <p className="text-slate-500 text-center text-sm py-4">No tasks yet. Add one above!</p>
        ) : (
          todos.map((todo) => (
            <li 
              key={todo.id} 
              className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                todo.completed 
                  ? 'bg-slate-800/30 border-slate-700/30' 
                  : 'bg-slate-700/40 border-slate-600/50 hover:bg-slate-700/60'
              }`}
            >
              <div 
                className="flex items-center space-x-3 cursor-pointer flex-grow"
                onClick={() => handleToggleTodo(todo.id)}
              >
                {/* Custom Checkbox */}
                <div className={`w-5 h-5 rounded border flex flex-shrink-0 items-center justify-center transition-colors ${
                  todo.completed 
                    ? 'bg-emerald-500 border-emerald-500' 
                    : 'border-slate-400 hover:border-blue-400'
                }`}>
                  {todo.completed && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                
                {/* Todo Text */}
                <span className={`text-sm md:text-base transition-all ${
                  todo.completed ? 'text-slate-500 line-through' : 'text-slate-200'
                }`}>
                  {todo.text}
                </span>
              </div>
              
              {/* Delete Button */}
              <button 
                onClick={(e) => {
                  e.stopPropagation(); // Prevent clicking this from toggling the todo
                  handleDeleteTodo(todo.id);
                }}
                className="text-slate-500 hover:text-red-400 p-1 transition-colors outline-none"
                aria-label="Delete todo"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default TodoListWidget;
