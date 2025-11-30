```Jsx
//App.jsx
import Header from "./components/Header"
import Section from "./components/Section"

function App() {

  return (
    <>
      <Header/>
      <Section/>
    </>
  )
}

export default App


//src/components/Header
import React from 'react'

const Header = () => {
  return (
    <div className='fixed top-0 w-full text-center p-5 bg-teal-950'><h1 className='text-5xl font-bold'>Gallery Images</h1></div>
  )
}

export default Header

//Section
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

//Button
import React from 'react'

const Button = ({index , setIndex , setUserData}) => {
  return (
    <div className='fixed top-[90%] h-24 w-full bg-teal-950 flex justify-center items-center gap-5'>
        <button className='bg-amber-950 cursor-pointer rounded-xl p-1 w-14' 
        onClick={() => { 
            if(index>1){
                setIndex(index - 1);
                setUserData([]);
            }}}>Prev</button>
        <h1>Page {index}</h1>
        <button className='bg-amber-950 cursor-pointer rounded-xl p-1 w-14' 
        onClick={() => {
            setIndex(index + 1); 
            setUserData([]);
            }}>Next</button>
    </div>
  )
}

export default Button
```


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
