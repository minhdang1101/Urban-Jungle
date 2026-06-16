import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import loginImage from "../../assets/img/login-img.avif";
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import { emailIsValid, passwordIsValid, confirmPasswordIsValid } from '../../utils/helper';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const SignUp = () => {
    const [email, setEmail] = React.useState('');
    const [name, setName] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);
    const [isShowPassword, setIsShowPassword] = React.useState(false);
    const [isShowConfirmPassword, setIsShowConfirmPassword] = React.useState(false);

    const togglePasswordVisibility = () => {
        setIsShowPassword(!isShowPassword);
    }

    const toggleConfirmPasswordVisibility = () => {
        setIsShowConfirmPassword(!isShowConfirmPassword);
    };

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!emailIsValid(email)) {
            setError('Please enter a valid email.');
            return;
        }
        if (!name.trim()) {
            setError('Please enter your name.');
            return;
        }
        if (!passwordIsValid(password)) {
            setError('Password is not strong enough.');
            return;
        }
        if (confirmPasswordIsValid(password, confirmPassword) === false) {
            setError('Passwords do not match.');
            return;
        }

        setIsLoading(true);

        try {
            await register({
                email,
                password,
                name,
            });
            // If registration successful, redirect to login or auto login?
            // The original code redirected to login.
            navigate('/login');
        } catch (error) {
            if (error.response && error.response.data && error.response.data.message) {
                setError(error.response.data.message);
            } else {
                setError('An error occurred. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };
    return (
        <div className='relative h-screen w-screen overflow-hidden'>
            <div className="absolute inset-0 z-0">
                <img
                    src={loginImage}
                    alt="Background"
                    className="w-full h-full object-cover blur-sm brightness-75"
                />
            </div>

            <motion.div className="relative z-10 flex items-center justify-center h-full px-4"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 100 }}
                transition={{ duration: 0.5 }}>
                <div className='w-full max-w-md bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl'>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <h2 className="text-3xl flex justify-center font-bold mb-6 ">Sign Up</h2>
                        <div>
                            <label className="block mb-1 font-medium"></label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder='Email'
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium"></label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder='Name'
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            />
                        </div>

                        <div className="relative">
                            <label className="block mb-1 font-medium"></label>
                            <input
                                placeholder='Password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                type={isShowPassword ? 'text' : 'password'}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            />

                            {isShowPassword ? (<FaRegEye
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                                onClick={togglePasswordVisibility}
                            />) : (<FaRegEyeSlash
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                                onClick={togglePasswordVisibility}
                            />)}
                        </div>

                        <div className="relative">
                            <label className="block mb-1 font-medium"></label>
                            <input
                                placeholder='Confirm Password'
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                type={isShowConfirmPassword ? 'text' : 'password'}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                disabled={isLoading}
                            />

                            {isShowPassword ? (<FaRegEye
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                                onClick={toggleConfirmPasswordVisibility}
                            />) : (<FaRegEyeSlash
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                                onClick={toggleConfirmPasswordVisibility}
                            />)}
                        </div>

                        {error && <div className="mb-4 text-red-500">{error}</div>}

                        <button
                            type="submit"
                            className="w-full bg-yellow-400 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Signing Up...' : 'Sign Up'}
                        </button>
                        <p className="mt-4">
                            Already have account?{' '}
                            <Link to="/login" className="text-blue-500 hover:underline">
                                Login
                            </Link>
                        </p>
                    </form>
                </div>
            </motion.div>
        </div>
    );
}

export default SignUp;