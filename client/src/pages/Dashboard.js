import {useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const navigate = useNavigate();

    const [todos, setTodos] = useState([]);
    const [title,setTitle] = useState("");
    //search and filter states
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const token = localStorage.getItem("token");

    //Get todos
    const getTodos = async () => {
        const res = await axios.get(
            "http://localhost:5000/api/todos",
            {headers: {
                Authorization: token
            }}
        );
        setTodos(res.data);
    };

    useEffect(() => {
        if (!token) {
            navigate("/");
        }
        
        getTodos();

    }, []);

    //Add todo
    const addTodo = async () => {
        if (!title) {
            return alert("Enter todo");
        }

        await axios.post(
            "http://localhost:5000/api/todos",
            {title},
            {
                headers:{
                    Authorization: token
                }
            }
        );
        setTitle("");
        getTodos();
    };

    //Delete todo
    const deleteTodo = async (id) => {
        await axios.delete(
            `http://localhost:5000/api/todos/${id}`,
            {
                headers:{
                    Authorization: token
                }
            }
        );
        getTodos();
    };

    //Toggle as completed
    const toggleTodo = async (id) =>{
        await axios.put(
            `http://localhost:5000/api/todos/${id}`,
            {},
            {
                headers:{
                    Authorization: token
            }
        }
        );
        getTodos();
    };

    // LOGOUT
    const logout = () => {

        localStorage.removeItem("token");

        navigate("/");

    };

    //Filter Logic
    const filteredTodos = todos.filter((todo) => {

        const matchSearch = todo.title
            .toLowerCase()
            .includes(search.toLowerCase());

            if (filter === "completed") {
                return matchSearch && todo.completed;
            }
            if(filter === "pending"){
                return matchSearch && !todo.completed;
            }
            return matchSearch;

    });

    return (

        <div className="container mt-5">

            <div className="d-flex justify-content-between">

                <h2>Todo Dashboard</h2>

                <button
                    className="btn btn-danger"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>
            <div className="card p-4 mt-3">

                <input
                    className="form-control"
                    type="text"
                    placeholder="Enter Todo"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button
                    className="btn btn-primary mt-3"
                    onClick={addTodo}
                >
                    Add Todo
                </button>

            </div>
            <div className="card p-4 mt-4">

                <input
                    className="form-control"
                    type="text"
                    placeholder="Search Todo"
                    onChange={(e) => setSearch(e.target.value)}
                />
                <div className="mt-3">

                    <button
                        className="btn btn-secondary me-2"
                        onClick={() => setFilter("all")}
                    >
                        All
                    </button>

                    <button
                        className="btn btn-success me-2"
                        onClick={() => setFilter("completed")}
                    >
                        Completed
                    </button>

                    <button
                        className="btn btn-warning"
                        onClick={() => setFilter("pending")}
                    >
                        Pending
                    </button>
                </div>
            </div>
            {
                filteredTodos.map((todo) => (

                    <div
                        key={todo._id}
                        className="card p-3 mt-3"
                    >

                        <h5>
                            {todo.title}
                        </h5>

                        <p>

                            Status :
                            {
                                todo.completed

                                    ? " Completed"

                                    : " Pending"

                            }
                        </p>
                        <div>
                            <button
                                className="btn btn-success me-2"
                                onClick={() => toggleTodo(todo._id)}
                            >
                                Toggle
                            </button>

                            <button
                                className="btn btn-danger"
                                onClick={() => deleteTodo(todo._id)}
                            >
                                Delete
                            </button>

                        </div>
                    </div>
                ))
            }
        </div>
    );
}