import React, { useState } from "react";

const Home = () => {
    const [inputValue, setInputValue] = useState("");    
    const [todos, setTodos] = useState([]);

    const agregarTarea = (e) => {
        if (e.key === "Enter" && inputValue.trim() !== "") {
            
            setTodos([...todos, { label: inputValue, done: false }]);
            setInputValue(""); 
        }
    };

    const cambiarEstadoTarea = (index) => {
        
        const nuevasTareas = [...todos];
        
        nuevasTareas[index].done = !nuevasTareas[index].done;
        setTodos(nuevasTareas);
    };

    const eliminarTarea = (index) => {
        setTodos(todos.filter((_, i) => i !== index));
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center">Mis Tareas</h1>
            <div className="todo-container mx-auto" style={{ maxWidth: "500px" }}>
                <ul className="list-group shadow">
                    <li className="list-group-item">
                        <input
                            type="text"
                            className="form-control border-0"
                            placeholder="¿Qué necesitas hacer?"
                            onChange={(e) => setInputValue(e.target.value)}
                            value={inputValue}
                            onKeyDown={agregarTarea}
                        />
                    </li>
                    {todos.length === 0 ? (
                        <li className="list-group-item text-muted">
                            No hay tareas, añadir tareas
                        </li>
                    ) : (
                        todos.map((item, index) => (
                            <li key={index} className="list-group-item d-flex justify-content-between align-items-center task-item">
                                <div className="d-flex align-items-center">
                                    
                                    <input 
                                        type="checkbox" 
                                        className="form-check-input me-3"
                                        checked={item.done}
                                        onChange={() => cambiarEstadoTarea(index)}
                                    />
                                    
                                    <span style={{ textDecoration: item.done ? "line-through" : "none", color: item.done ? "gray" : "black" }}>
                                        {item.label}
                                    </span>
                                </div>
                                <span 
                                    className="delete-icon text-danger" 
                                    onClick={() => eliminarTarea(index)}
                                    style={{ cursor: "pointer", fontSize: "20px" }}
                                >
                                    &times;
                                </span>
                            </li>
                        ))
                    )}
                    <div className="list-group-item bg-light text-end" style={{ fontSize: "0.8rem" }}>
                        {todos.filter(t => !t.done).length} tareas pendientes
                    </div>
                </ul>
            </div>
        </div>
    );
};

export default Home;