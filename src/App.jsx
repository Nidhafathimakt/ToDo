import React, { useState } from "react";
import {Head} from "./Component/Head"
import {Todo} from "./Component/Todo"
import "./App.css";

function App() {
const [allTask, setAllTask] = useState([]);
const [editText, setEditText] = useState("");
const [editIndex, setEditIndex] = useState(null);
const [filter,setFilter] = useState('all')
  return (
    <div className="app">
    <Head 
      allTask = {allTask} setAllTask ={setAllTask} 
      editText = {editText} setEditText = {setEditText }
      editIndex = {editIndex} setEditIndex ={setEditIndex}
      filter = {filter} setFilter = {setFilter} 
    />
     <Todo 
      allTask = {allTask} setAllTask = {setAllTask}  
      editText = {editText} setEditText = {setEditText }
      editIndex = {editIndex} setEditIndex ={setEditIndex} 
      filter = {filter}
     />
    </div>
  );
}

export default App;
