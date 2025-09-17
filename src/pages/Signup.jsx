import React, { useState } from "react";

function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        alert("Signup successful!");
    };

    return (
        <div className="container m-8">
            <div className="row justify-content-center">
                <div className="col-4">
                    <form onSubmit={handleSubmit} className="p-4 border rounded shadow">
                        <h2 className="text-center mb-4">Sign Up</h2>

                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email address</label>
                            <input
                                type="email"
                                className="form-control"
                                id="email"
                                placeholder="name@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                id="password"
                                placeholder="***************"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                            <input
                                type="password"
                                className="form-control"
                                id="confirmPassword"
                                placeholder="***************"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="text-center" >
                            <button type="submit" className="btn text-white btn-lg"  style={{ backgroundColor: 'indigo' }}>
                                Sign Up
                            </button>
                        </div>
                    </form>

                    <p className="text-center m-3 ">
                        ©2023 JobPortal. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Signup;
