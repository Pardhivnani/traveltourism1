import React, { useState } from 'react';
import API from '../utils/api';

export default function Register({ onRegistered }){
  const [form,setForm] = useState({ username:'', phone:'', email:'' });
  const [loading,setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try{
      const pos = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(p => resolve(p.coords), err => reject(err), { timeout: 7000 });
      }).catch(() => null);

      const res = await API.post('/auth/register', form);
      onRegistered({ id: res.data.userId, coords: pos });
    }catch(e){
      console.error(e);
      alert('Registration failed or location blocked. We will use fallback.');
      const res = await API.post('/auth/register', form);
      onRegistered({ id: res.data.userId, coords: null });
    } finally{ setLoading(false); }
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Name" value={form.username} onChange={e=>setForm({...form, username:e.target.value})} />
      <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
      <button onClick={submit} disabled={loading}>Register</button>
    </div>
  );
}