import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Promt from './Prompt';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userInfo = localStorage.getItem('userInfo');

    if (!token || !userInfo) {
      navigate('/login');
    } else {
      try {
        const parsedUser = JSON.parse(userInfo);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing userInfo:', error);
        navigate('/login');
      }
    }
  }, [navigate]);

  return (
    <div className="flex h-screen bg-[#4141a3] text-white">
      {/* Sidebar */}
      <div className="w-64 bg-[#232327]">
        <Sidebar user={user} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center px-6">
          <Promt />
        </div>
      </div>
    </div>
  );
}