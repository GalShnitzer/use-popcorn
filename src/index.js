import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    {/* <SratRating maxRating = {5} messages={["Terrible", "Bad", "Okay", "Good", "Excellent"]} defaultRating={3}/> */}
  </React.StrictMode>
);

