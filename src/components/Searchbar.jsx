// import React from 'react'

import { useState } from "react";
import {useDispatch} from 'react-redux'
import { setQuery } from "../redux/features/searchSlice";



export const Searchbar = () => {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const submitHandler = (e)=>{
    e.preventDefault();
    console.log("form Submited")
    console.log(text)
    dispatch(setQuery(text))
    setText('')
  }
  return (
    
    <div>
      <form onSubmit={(e)=>{submitHandler(e)}} className="flex gap-5 p-10 bg-gray-900">
        <input type="text"
        className="w-full border-2 px-4 py-2 text-xl rounded-xl outline-none"
         placeholder="Search Anything...." 
         value={text}
         onChange={(e)=>{
          setText(e.target.value);
         }}
         required/>
        <button
        className="border-2 px-4 py-2 text-xl rounded-xl outline-none cursor-pointer hover:bg-gray-800 active:scale-95"
        >Search</button>
      </form>
    </div>
  )
}
