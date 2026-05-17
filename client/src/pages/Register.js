import {useState} from "react";
import axios from "axios";
import {useNavigate, Link} from "react-router-dom";


export default function Register(){
    
    const navigate = useNavigate();
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");

    const registerUser = async () => {
        try{
            await axios.post(
                "http://localhost:5000/api/auth/register",
                {
                    email,
                    password, 
                }
            );
            alert("User created successfully");
            navigate("/Login");
        }
        catch(err){
            alert("Registration failed");
        }
    };
    return(
        <div className="container mt-5">
            <div className="card p-4">
                <h2>Register</h2>

                <input
                    className="form-control mt-3"
                    type="email"
                    placeholder="Enter Email"
                    onChange={(e) => setEmail(e.target.value)}
                    />
                <input
                    className="form-control mt-3"
                    type="password"
                    placeholder="Enter Password"
                    onChange={(e) => setPassword(e.target.value)}
                    />
                <button
                    className="btn btn-primary mt-3"
                    onClick={registerUser}
                    >
                        Register
                    </button>
                
                <p className="mt-3">
                    Already have an account?
                    <Link to="/Login">Login here</Link>
                    </p>
            </div>

        </div>
    );
   
}