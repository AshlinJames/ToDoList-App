import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, toggleTodo, deleteTodo } from "./redux/todoslice";
import Footer from "./Footer";

function App() {
  const [task, setTask] = useState("");
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;
    dispatch(addTodo(task));
    setTask("");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 transition-colors duration-300">
      {/* Main Content */}
      <div className="flex-grow flex flex-col items-center p-4 sm:p-6">
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 drop-shadow-lg">
          My ToDo List
        </h1>

        {/* Input Section */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 w-full max-w-xl mb-8"
        >
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 border-2 border-transparent focus:border-purple-400 rounded-xl p-3 shadow-sm focus:outline-none transition text-base sm:text-lg"
            placeholder="✨ Add a new task..."
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-5 py-2 rounded-xl shadow-md hover:scale-105 transition-transform text-sm sm:text-base"
          >
            Add
          </button>
        </form>

        {/* Todo List */}
        <div className="w-full max-w-xl space-y-3">
          {todos.length === 0 ? (
            <div className="text-center text-gray-600 italic text-sm sm:text-base">
              🎉 Nothing here yet, start by adding a task!
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="flex flex-col sm:flex-row items-center justify-between bg-white rounded-2xl shadow-lg px-4 py-3 hover:shadow-xl transition"
              >
                <span
                  onClick={() => dispatch(toggleTodo(todo.id))}
                  className={`cursor-pointer flex-1 text-base sm:text-lg break-words text-center sm:text-left ${
                    todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {todo.text}
                </span>

                <button
                  onClick={() => dispatch(deleteTodo(todo.id))}
                  className="mt-3 sm:mt-0 sm:ml-4 bg-red-500 text-white px-4 py-1.5 rounded-lg shadow hover:bg-red-600 transition text-sm sm:text-base"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
