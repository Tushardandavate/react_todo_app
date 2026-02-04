import React, { useEffect, useState } from 'react';

const App = () => {

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  function handleAddTodo(newTodo) {
    setTodos(prevTodos => [...prevTodos, newTodo]);
  }

  function handleDeleteTodo(id) {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="flex flex-col items-center p-8 bg-gray-200 ml-[25%] w-[50%] mt-10">
      <h1 className='text-3xl font-bold text-blue-500 mb-6'>React Todo Application</h1>
      <div className='bg-white rounded-xl shadow-md w-full p-6'>
        <AddTodo onAddTodo={handleAddTodo} />
        <DisplayTodo todos={todos} onDeleteTodo={handleDeleteTodo} setTodos={setTodos} />
      </div>
    </div>
  );
};

export default App;

function AddTodo({ onAddTodo }) {
  const [description, setDescription] = useState("");

  return (
    <div className="flex items-center gap-2 mb-4">
      <input
        type="text"
        placeholder="Add Todos"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="grow border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        onClick={() => {
          if (!description.trim()) return;
          onAddTodo({ description, id: Date.now() });
          setDescription("");
        }}
        className="bg-blue-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-medium transition"
      >
        Add ➕
      </button>
    </div>
  );
}

function DisplayTodo({ todos, onDeleteTodo, setTodos }) {

  function handleEditTodo(id) {
    const description = prompt("Update your todo:");
    if (!description) return;

    setTodos(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, description } : todo
      )
    );
  }

  return (
    <div>
      {todos.length > 0 ? (
        todos.map(todo => (
          <div key={todo.id} className='flex justify-between items-center bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-lg mb-2 shadow-sm'>
            <span className='text-gray-700 font-medium'>{todo.description}</span>
            <div className="flex gap-3 text-lg cursor-pointer">
              <span onDoubleClick={() => handleEditTodo(todo.id)}>✏️</span>
              <span onClick={() => onDeleteTodo(todo.id)}>🗑️</span>
            </div>
          </div>
        ))
      ) : (
        <p className='text-center text-gray-700 italic'>Start Adding your Todos</p>
      )}
    </div>
  );
}
