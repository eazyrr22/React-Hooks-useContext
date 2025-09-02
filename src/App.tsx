import React, { useState } from 'react'
import UserProfile from './UserProfile'

export type User={
name:string;
age:number
}

export default function App() {
const [user, setUser] = useState<User>({name:"bob",age:1});
  return (
    <>
    <div>
    <UserProfile user = {user} setUser={ setUser} />
    </div>
    </>
  )
}
