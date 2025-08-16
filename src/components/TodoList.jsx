import React from "react";
import TodoItem from "./TodoItem"
function TodoList({todos,onDelete,onEdit}){
    if(todos.length===0){
        return <p>No todos</p>;
    }
    return (
        <div>
            {todos.map((todo)=>(
                <TodoItem
                key={todo.id}
                todo={todo}
                onDelete={onDelete}
                onEdit={onEdit}
                />
            )
            )}
        </div>
    )
}
export default TodoList