import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Loginstyle.css';

const Signup = () => {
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

  const handleregister = () => {
    if(userdetails.email==='' || userdetails.name==='' || userdetails.password===''){
        alert("please provied all details");
        return;
    }
    localStorage.setItem('name', JSON.stringify(userdetails.name));
    localStorage.setItem('email', JSON.stringify(userdetails.email));
    localStorage.setItem('password', JSON.stringify(userdetails.password));

    setuserdetails({ name: '', email: '', password: '' });
    alert('Registered Successfully');
    navigate('/');
  };

  return (
    <div className="auth-container">
      <h2>Signup</h2>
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

        <button type="submit" onClick={handleregister}>
          Register
        </button>
      </form>
    </div>
  );
};

export default Signup;
