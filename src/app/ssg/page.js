
import React from 'react';

async function getData(){
    const res=await fetch(process.env.NEXT_PUBLIC_API_URL,{
        cache :"force-cache"
    })
    return res.json();
}

const Page = async() => {
    const data=await getData()
    // console.log(data);
    return (
        <div>
            SSG
            {data.map((u)=><h1 key={u.id}>{u.name}</h1>)}
        </div>
    );
}

export default Page;
