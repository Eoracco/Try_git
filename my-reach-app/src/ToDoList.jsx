import React, { useState } from 'react';


function ToDoList() {

    const [tasks, setTasks] = useState(["eat breakfast", "take a shower", "walk the dog"]);

    const [newTask, setNewTask] = useState("");


    function handleInputChange(event) {
        setNewTask(event.target.value);

    };

    function addTask() {
        if (newTask.trim() !== "") {
            setTasks(t => [...t, newTask]);
            setNewTask("");
        }

    };

    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index)
        setTasks(updatedTasks);
    };

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] =
                [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    };
    function moveTaskdown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] =
                [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    };

    return (<div className='todolist'>
        <h1>To Do List</h1>
        <div>
            <input
                type='text'
                placeholder='Enter a task...'
                value={newTask}
                onChange={handleInputChange} />
            <button className='Add_btn' onClick={addTask}>
                ADD
            </button>
        </div>
        <ol>{tasks.map((element, index) =>
            <li key={index}>
                <span className="text">{element}</span>
                <button className='delete_btn' onClick={() => { deleteTask(index) }}>Delete</button>
                <button className='up_btn' onClick={() => { moveTaskUp(index) }}>UP</button>
                <button className='down_btn' onClick={() => { moveTaskdown(index) }}>Down</button>
            </li>
        )}
        </ol>
    </div>)
}

export default ToDoList