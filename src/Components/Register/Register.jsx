import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { auth } from './../../FireBase/firebase.init';
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [showPass, SetShowPass] = useState('');

    const handleClick = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const terms = e.target.terms.checked;
        console.log(name, photo, email, password, terms)

        const passPatern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{6,}$/;
        if (!passPatern.test(password)) {
            setError("Password must be at least 6 characters long and include at least one uppercase letter, one lowercase letter, and one special character.");
            return;
        }
        

        // reset status
        setError('')
        setSuccess(false);


        if(!terms){
            setError('Please accept our terms and conditions')
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then((result) => {
                console.log('after creation of a new user', result.user)
                setSuccess(true);
                e.target.reset();
                // update profile
                const profile = {
                    displayName: name,
                    photoURL: photo
                }
                updateProfile(result.user, profile)
                .then(()=>{})
                .catch()

                // email verify
                sendEmailVerification(result.user)
                .then(()=>{
                    alert('Please login email and verify to your email address ')
                })
            }).catch(error => {
                console.log('error happened', error.message)
                setError(error.message)
            })
    }

    const handleShowPass = (event) => {
        event.preventDefault();
        SetShowPass(!showPass);
    }
    return (
        <div className="hero bg-base-200 ">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Register now!</h1>

                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleClick}>
                            <fieldset className="fieldset">
                                <label className="label">Name</label>
                                <input type="text" className="input border-2 border-red-400" name="name" placeholder="Your Name" />
                                <label className="label">Photo</label>
                                <input type="text" className="input border-2 border-red-400" name="photo" placeholder="Photo URL" />
                                <label className="label">Email</label>
                                <input type="email" className="input border-2 border-red-400" name="email" placeholder="Email" />
                                <label className="label">Password</label>
                                <div className="relative">
                                    <input type={showPass ? "text" : "password"}
                                        className="input border-2 border-red-400" name="password" placeholder="Password" />
                                    <button onClick={handleShowPass} className="btn btn-xs absolute top-1.5 right-7">{showPass ? <FaEyeSlash /> : <FaEye />}</button>
                                </div>
                                <div>
                                    <label className="label">
                                        <input type="checkbox" name="terms" className="checkbox border-2" />
                                        Accept our terms and conditions
                                    </label>
                                </div>
                                <button className="btn btn-neutral mt-4 border-2 border-red-400">Register</button>
                            </fieldset>
                            {success && <p className="text-green-400">Registration successful</p>}
                            {error && <p className="text-red-500">{error}</p>}
                        </form>
                        <p>Already have an account? Please <Link to='/login' className="text-blue-400 underline">Login</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;