import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../api/authApi'
import { useDispatch } from 'react-redux'
import { login } from '../store/authSlice'

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("") 

    const handleEmail = (e) => setEmail(e.target.value)
    const handlePassword = (e) => setPassword(e.target.value)

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(""); 
        try {
            const res = await loginUser({ email, password });
            if (res.access_token) {
                dispatch(login(res.access_token));
                console.log("logged in");
                navigate("/", { replace: true });
            }
        } catch (err) {
            
            setError("Invalid credentials. Please try again.");
        }
    }

    return (
        <div className="flex items-center justify-center h-screen bg-green-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="bg-white dark:bg-gray-800 p-10 rounded-xl shadow-lg w-96 transition-colors duration-300">
                <h2 className="text-3xl font-bold mb-6 text-center text-green-900 dark:text-green-300">
                    Login
                </h2>
                <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                    <input 
                        type="email" 
                        placeholder="Email" 
                        value={email}
                        onChange={handleEmail}
                        className="p-3 border rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors duration-300"
                        required
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password}
                        onChange={handlePassword}
                        className="p-3 border rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors duration-300"
                        required
                    />

                    
                    <button
                        type="button"
                        onClick={() => navigate("/forgot-password")}
                        className="text-sm text-green-700 dark:text-green-300 text-left hover:underline"
                    >
                        Forgot Password?
                    </button>

                    <button className="bg-green-600 dark:bg-green-700 text-white py-3 rounded-lg shadow hover:bg-green-700 dark:hover:bg-green-800 transition-colors duration-300">
                        Login
                    </button>

                    
                    {error && (
                        <p className="text-red-500 text-sm mt-2">{error}</p>
                    )}
                </form>
                <p className="text-center mt-4 text-green-700 dark:text-green-300">
                    Don't have an account? <Link to="/signup" className="text-green-900 dark:text-green-200 font-semibold hover:underline">Sign Up</Link>
                </p>
            </div>
        </div>
    )
}

export default Login
