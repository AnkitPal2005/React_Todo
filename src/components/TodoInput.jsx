import React from "react";
import { useState } from "react";
function TodoInput({onAdd}){
    const [text,setText]=useState("");
    function HandleAdd(){
        if(!text.trim()) alert("Enter Task First");
        onAdd(text);
        setText("");
    }
    return (
      <div className="input-container">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter Task"
          style={{  padding: "8px" }}
        />
        <button onClick={HandleAdd} className="btn add-btn">Add</button>
      </div>
    );
}
export default TodoInput;