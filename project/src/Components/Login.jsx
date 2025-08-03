import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Loginstyle.css';

const Login = () => {
  const navigate = useNavigate();
  const [userdetails, setuserdetails] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleinputs = (event) => {
    event.preventDefault();
    setuserdetails((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handlelogin = () => {
     if(userdetails.email==='' || userdetails.name==='' || userdetails.password===''){
        alert("please provied all details");
        return;
    }
    const name = JSON.parse(localStorage.getItem('name'));
    const email = JSON.parse(localStorage.getItem('email'));
    const password = JSON.parse(localStorage.getItem('password'));

    if (
      userdetails.email === email &&
      userdetails.password === password &&
      userdetails.name === name
    ) {
      alert('Logged in successfully');
      setuserdetails({ name: '', email: '', password: '' });
      navigate('/dashboard');
    } else {
      alert('Incorrect credentials');
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
        <label>Name</label>
        <input
          onChange={handleinputs}
          value={userdetails.name}
          type="text"
          placeholder="Enter your name"
          name="name"
        />

        <label>Email</label>
        <input
          onChange={handleinputs}
          value={userdetails.email}
          type="email"
          placeholder="Enter your email"
          name="email"
        />

        <label>Password</label>
        <input
          onChange={handleinputs}
          value={userdetails.password}
          type="password"
          placeholder="Enter your password"
          name="password"
        />

        <button type="submit" onClick={handlelogin}>
          Login
        </button>
        <p>
          Don't have an account? <Link to="/register">Signup</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
