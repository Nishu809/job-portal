import React, { useState } from "react";
function Login() {
    const [Email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Signup successful!");
    }
    return (

        <>
            <div className="container m-8">
                <div className="row justify-content-center">
                    <div className="col-4">

                        <form onSubmit={handleSubmit} className="p-4 border rounded shadow">
                            <h1 className="text-center mb-4">Please Login!</h1>
                            <div className="mb-3">
                                <label for="exampleInputEmail1" class="form-label">Email address</label>
                                <input type="Email" class="form-control" id="exampleInputEmail1" placeholder="name@email.com" aria-describedby="EmailHelp"
                                    onChange={(e) => setEmail(e.target.value)}
                                    required />
                            </div>
                            <div className=" mb-3">
                                <label for="exampleInputPassword1" class="form-label">Password</label>
                                <input type="password" class="form-control" placeholder="***************" onChange={(e) => setPassword(e.target.value)}
                                    required />
                            </div>
                            <div className="text-center">
                                <button type="button" className="btn text-white btn-lg"  style={{ backgroundColor: 'indigo' }}>
                                    Sign in
                                </button>
                                <h4 className="my-2">Or</h4>
                                <button type="button" className="btn text-white btn-lg"  style={{ backgroundColor: 'indigo' }}>SIgn Up</button>
                            </div>
                        </form>
                        <p className="text-center m-3 ">©2023 JobPortal. All rights reserved.</p>

                    </div>
                </div>
            </div>
        </>
    )
}
export default Login;