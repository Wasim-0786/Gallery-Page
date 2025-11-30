import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react';
import Button from './Button';

const Section = () => {

  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
    
  const fetchData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`);
    setUserData(response.data);
  }  
  
  useEffect(() => {
    fetchData();
  },[index])
  
  let printUserData = <h1 className='text-5xl font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h1>;

  if(userData.length > 0){
    printUserData = userData.map(function(elem,idx){
        return <a href={elem.url}>
                    <div key={idx} className='h-62 w-62 rounded-xl bg-black overflow-hidden'>
                        <img className='h-full w-full object-cover' src={elem.download_url} alt="reload"/>
                    </div>
                        <h1 className='mt-1 mb-2 px-2 font-bold'>{elem.author}</h1>
                </a>
    })
  }

  return (
        <div className='h-screen  bg-teal-800 overflow-auto'>
            <div className='h-[80%] overflow-scroll flex flex-wrap gap-5 justify-center p-10 mt-20'>
                {printUserData}
            </div>
            <Button index={index} setIndex={setIndex} setUserData={setUserData}/>
        </div>
    
  )
}

export default Section