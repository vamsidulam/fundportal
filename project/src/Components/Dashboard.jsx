import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';
import Navbar from './Navbar';

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/fetchapidata`);
        setUser(response.data);
      } catch (err) {
        alert(`Error occurred in fetching user details: ${err}`);
        console.log(err);
        console.log(`${process.env.REACT_APP_API_URL}`);
      }
    };
    getData();
  }, []);

  return (
    <>
      <Navbar />
      <div className="dashboard-container">
        <h2 className="dashboard-title">Welcome, {user ? user.name : "..."}</h2>

        {user ? (
          <div className="user-info">
            <div className="card">
              <h3>Your Referral Code</h3>
              <p className="highlight">{user.referralcode}</p>
            </div>

            <div className="card">
              <h3>Amount Raised</h3>
              <p className="highlight">₹{user.amountraised}</p>
            </div>
          </div>
        ) : (
          <p className="loading">Fetching your dashboard...</p>
        )}
      </div>
    </>
  );
};

export default Dashboard;
