import React from "react";
import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import "./App.css"

function App(){
  const [todos, setTodos] = useState([]);
  function AddTodo(text){
    if(!text.trim()){
      alert("Please enter a todo");
      return;
    }
    const newTodo={id:Date.now,text};
    setTodos([...todos,newTodo]);
  }
  function DeleteTodo(id){
    setTodos(todos.filter((t)=>t.id!=id))
  }
  function EditTodo(id,newtext){
    setTodos(todos.map((t)=>t.id===id?{...t,text:newtext}:t));
  }


  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <h1>Todo List</h1>
      <TodoInput onAdd={AddTodo}/>
      <TodoList todos={todos} onDelete={DeleteTodo} onEdit={EditTodo}/>
    </div>
  );
}
export default App;
