import React, { useState } from 'react'

import { KEY_ACCESS_TOKEN, setItem } from '../../utils/localStorageManager';
// import axios from 'axios';
import axiosClient from '../../utils/axiosClient';

function LoginSignup() {
     const [form, setForm] = useState({ email: "", password: "", name: "" });
    const [isLogin, setIsLogin] = useState(true);

    const handleSubmit = async e => {
        e.preventDefault();
        
        const endpoint = isLogin ? "/auth/login" : "/auth/signup";
        
        const res = await axiosClient.post(endpoint,form)
        
        setItem(KEY_ACCESS_TOKEN, res.data.token);
        alert("Success!");
    };
  return (
    <div>
          <div>
            <h2>{isLogin ? "Login" : "Signup"}</h2>
            {!isLogin && <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />}
            <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
            <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
            <button onClick={handleSubmit}>{isLogin ? "Login" : "Signup"}</button>
            <button onClick={() => setIsLogin(!isLogin)}>Switch</button>
        </div>
    </div>
  )
}

export default LoginSignup