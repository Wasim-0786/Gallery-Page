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