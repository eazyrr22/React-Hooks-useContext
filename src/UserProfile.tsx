import React from 'react'
import UserName from './UserName'
import type { User } from './App';
import { useEffect } from 'react';

type UserProps = {
  setUser: React.Dispatch<React.SetStateAction<User>>;
  user: User;
};


export default function UserProfile({user,setUser}:UserProps) {
     useEffect(() => {
    setUser(prev => ({ ...prev, age: 22 }));
  }, []); 
  return (
    <div>
       <UserName  user={user} setUser={setUser}></UserName>
    </div>
  )
}
