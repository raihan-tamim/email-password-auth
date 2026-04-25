import { Link } from "react-router";

import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../FireBase/firebase.init";
import { useRef, useState } from "react";


const Login = () => {
    const emailRef = useRef();
    const [error, setError] = useState('')
    const handleLogin = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password)

        setError('');

        signInWithEmailAndPassword(auth, email, password)
        .then(result=>{
            console.log(result.user)
            if(!result.user.emailVerified){
                alert('Please verify your email first')
            }
        }).catch(error=>{
            console.log(error.message)
            setError(error.message)
        })
    }
    const handleForgetPass = ()=>{
        const email = emailRef.current.value
        console.log('forget pass clicked', email)
        sendPasswordResetEmail(auth, email)
        .then(()=>{
            alert('please check your email')
        })
        .catch((error)=>{
            console.log(error)
        })
    }
    return (

        <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <h1 className="text-3xl font-bold">Login now!</h1>
                <form onSubmit={handleLogin}>
                    <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input type="email" name="email" ref={emailRef} className="input" placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" name="password" className="input" placeholder="Password" />
                        <div onClick={handleForgetPass}><a className="link link-hover">Forgot password?</a></div>
                        {error && <p className="text-red-400">{error} </p>}
                        <button className="btn btn-neutral mt-4">Login</button>
                    </fieldset>
                </form>
                <p>New on our website? Please <Link to='/register' className="text-blue-400 underline">Register</Link></p>
            </div>
        </div>
    );
};

export default Login;