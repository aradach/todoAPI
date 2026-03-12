"use client";
import { ChangeEventHandler, useEffect, useState } from "react";

interface TodoFormProps{
  addTodo: (todo: string)=> void
}

const TodoForm = ({addTodo} : TodoFormProps) => {
  const [todo, setTodo] = useState('')
  

  const handleTodoFormChanged: ChangeEventHandler<HTMLInputElement> = (event,) => {
    setTodo(event.target.value);
  }

  const handleAddTodo = () => {
    addTodo(todo)
    setTodo('')
  }

  return (
    <>
      <h1>Todo Form</h1>
      <input type="text" onChange={handleTodoFormChanged} value={todo} />
      <button onClick={handleAddTodo}>Add Todo</button>
    </>
  );
};

interface Todo {
  id: number,
  content: string;
}

interface TodoListProps {
  todos : Todo[]
}

const TodoList = ({todos} : TodoListProps) => {
  return (
    <>
      <ul>
        {todos.map(todo => <li key={todo.id}>{todo.content}</li>)}
      </ul>
    </>
  );
};

const IndexPage = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/todos');
      const data = await res.json();

      const allTodos = data.map((item: any) => ({
        id: item.id,
        content: item.title
      }));
      setTodos(allTodos);
    };
    fetchTodos();
  }, []);

  const addTodo = (todo: string) => {
    const newId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
    setTodos([{ id: newId, content: todo }, ...todos]);
  };

  return (
    <div className="p-5">
      <TodoForm addTodo={addTodo} />
      <hr />
      <h2 className="font-bold">My Tasks (from API)</h2>
      <TodoList todos={todos} />
    </div>
  );
};

export default IndexPage;