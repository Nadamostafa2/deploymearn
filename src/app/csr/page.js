"use client"
import React, { useEffect, useState } from 'react';

const Page = () => {
    const [users,setUsers]=useState([])
    console.log(process.env.NEXT_PUBLIC_X , process.env.DB_KEY);
    useEffect(()=>{
        fetch(process.env.NEXT_PUBLIC_API_URL).then(res=>res.json())
        .then(data=>setUsers(data))
    },[])
    return (
        <div>
            CSR
            {users.map((u)=><h1 key={u.id}>{u.name}</h1>)}
        </div>
    );
}

export default Page;
