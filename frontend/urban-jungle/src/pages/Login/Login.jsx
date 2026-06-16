import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import loginImage from "../../assets/img/login-img.avif";
import { FaRegEye, FaRegEyeSlash, FaFacebook } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { emailIsValid, passwordIsValid } from '../../utils/helper';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { useGoogleLogin } from '@react-oauth/google';
import FacebookLogin from '@greatsumini/react-facebook-login';

const Login = () => {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);
    const [isShowPassword, setIsShowPassword] = React.useState(false);
    const FacebookLoginComponent = FacebookLogin?.default || FacebookLogin;

    const togglePasswordVisibility = () => {
        setIsShowPassword(!isShowPassword);
    }

    const { login, googleLogin, facebookLogin } = useAuth();

    const navigate = useNavigate();
    const loginGoogle = useGoogleLogin({
        onSuccess: async (response) => {
            try {
                // Assuming googleLogin from context handles everything
                await googleLogin(response.access_token);
                navigate('/shop');
            } catch (error) {
                setError("Google login failed. Please try again.");
            }
        },
        onError: () => setError("Google login failed."),
    });

    const handleFacebookSuccess = async (response) => {
        try {
            await facebookLogin(response.accessToken, response.userID);
            navigate('/shop');
        } catch (error) {
            console.error("Login Failed:", error);
            setError("Facebook login failed. Please try again.");
        }
    };

    const handleFacebookFail = (error) => {
        console.log("Facebook Login Failed:", error);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!emailIsValid(email) || !passwordIsValid(password)) {
            setError('Please enter a valid email and password.');
            return;
        }
        setIsLoading(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (error) {
            if (error.response && error.response.data && error.response.data.message) {
                setError(error.response.data.message);
            } else {
                setError('An error occurred. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    }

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
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}>

                <div className='w-full max-w-md bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl'>

                    <form onSubmit={handleSubmit} className='space-y-6'>
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
                            <p className="text-gray-500 text-sm mt-2">Login to continue using our app</p>
                        </div>

                        <div className="space-y-4 mt-6">
                            <div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder='Email Address'
                                    className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition"
                                    disabled={isLoading}
                                />
                            </div>
                            <div className="relative">
                                <input
                                    placeholder='Password'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type={isShowPassword ? 'text' : 'password'}
                                    className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition"
                                    disabled={isLoading}
                                />

                                <button
                                    type="button"
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                                    onClick={togglePasswordVisibility}
                                >
                                    {isShowPassword ? <FaRegEyeSlash size={20} /> : <FaRegEye size={20} />}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm text-center">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md transform hover:-translate-y-0.5"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Processing...' : 'Login'}
                        </button>

                        <div className="mt-6">
                            <div className="relative flex py-2 items-center">
                                <div className="flex-grow border-t border-gray-300"></div>
                                <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">Or login with</span>
                                <div className="flex-grow border-t border-gray-300"></div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-4">
                                <button
                                    type="button"
                                    onClick={() => loginGoogle()}
                                    className="flex items-center justify-center gap-2 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition bg-white"
                                >
                                    <FcGoogle size={22} />
                                    <span className="text-gray-700 font-medium text-sm">Google</span>
                                </button>
                                <FacebookLoginComponent
                                    appId={import.meta.env.VITE_FACEBOOK_APP_ID}
                                    onSuccess={handleFacebookSuccess}
                                    onFail={handleFacebookFail}
                                    scope="public_profile,email"
                                    fields="name,email,picture"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        border: 'none',
                                        background: 'transparent',
                                        padding: 0,
                                    }}
                                    render={({ onClick }) => (
                                        <button
                                            type="button"
                                            onClick={onClick}
                                            className="flex items-center justify-center gap-2 py-2.5 bg-[#1877F2] hover:bg-[#166fe5] text-white rounded-lg transition w-full"
                                        >
                                            <FaFacebook size={22} />
                                            <span className="font-medium text-sm">Facebook</span>
                                        </button>
                                    )}
                                />
                            </div>
                        </div>

                        <p className="text-center text-gray-600 mt-4 text-sm">
                            Don't have an account?{' '}
                            <Link to="/signup" className="text-yellow-600 font-semibold hover:underline">
                                Sign Up
                            </Link>
                        </p>
                    </form>
                </div>
            </motion.div>
        </div>
    );
}

export default Login;