import React from 'react';

const AppComponent = () => {
  const handleRedirect = () => {
    // Replace with the URL of your other React application
    window.location.href = import.meta.env.VITE_FRONTEND_URL ||'http://localhost:5175';
  };

  return (
    <div className='no-orders'>
      
      <button  onClick={handleRedirect}>
        Go to Other App
      </button>
    </div>
  );
};

export default AppComponent;