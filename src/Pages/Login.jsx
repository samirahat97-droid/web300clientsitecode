import { Link } from "react-router";
import imglogin from "../assets/loginpageimg.jpg"

const Login = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="flex flex-col lg:flex-row items-center bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden">
                
                {/* Left Side Image / Graphic */}
                <div className="hidden lg:block lg:w-1/2 bg-gray-50 h-full flex items-center justify-center">
                    <img
                        src={imglogin}
                    />
                </div>

                {/* Right Side Form */}
                <div className="w-full lg:w-1/2 p-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Welcome Back!
                    </h1>
                    <p className="text-gray-500 mb-8">
                        Enter your credentials to access your account and continue your journey with us.
                    </p>

                    <form className="space-y-6">
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Email</label>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Password</label>
                            <input
                                type="password"
                                placeholder="Enter password"
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                            />
                        </div>
                        <div className="flex justify-between text-sm text-blue-600">
                            <Link className="hover:underline">Forgot Password?</Link>
                            <Link className="hover:underline">Sign Up</Link>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-500 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition"
                        >
                            Login
                        </button>
                    </form>

                    <div className="mt-6 text-center text-gray-400 text-sm">
                        © 2026 YourCompany. All rights reserved.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;