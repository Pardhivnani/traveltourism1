import React, { useState } from 'react';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

export default function App(){
  const [user, setUser] = useState(null);
  return (
    <div>
      {!user ? <Register onRegistered={(u)=>setUser(u)} /> : <Dashboard user={user} />}
    </div>
  );
}