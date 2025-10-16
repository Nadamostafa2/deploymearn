
import Users from '@/componnets/Users';
import Image from 'next/image';
import React from 'react';

async function getData(){
    const res=await fetch(process.env.NEXT_PUBLIC_API_URL,{
        cache :"no-store"
    })
    return res.json();
}

const Page = async() => {
    const data=await getData()
    // console.log(data);
    return (
        <div>
            SSR
            <Image width={400} height={400} alt='img' src={"https://images.unsplash.com/photo-1759401214196-9cfdf4bf685f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=464"}></Image>
            {/* <Image src={"/1.jpg"} width={400} height={400} alt='img'></Image> */}
            {/* <img src='1.jpg'></img> */}
            <Users usersArr={data}></Users>
            {/* <button onClick={()=>{console.log("hi");}}>done</button> */}
            {data.map((u)=><h1 key={u.id}>{u.name}</h1>)}

        </div>
    );
}

export default Page;
