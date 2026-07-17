// import React from "react"

import { useDispatch } from "react-redux";
import { addCollection, addedToast } from "../redux/features/collectionSlice";

export const ResultCard = ({item}) => {
  const dispatch =  useDispatch()

  const addToCollection = (item)=>{
   dispatch(addCollection(item))
   dispatch(addedToast())
   console.log('button save')
  }
  return (

    <div className="w-[20vw] relative h-70 bg-white rounded-xl overflow-hidden">
      <a target='_blank' href={item.url} className="h-full">
        {item.type=='photos'?<img src={item.src} className="h-full w-full object-cover object-center" alt=""/>:""}
      {item.type=='videos'?<video  autoPlay loop muted src={item.src} className="h-full w-full object-cover object-center"/>:""}
      {item.type=='gif'?<img src={item.src}  className="h-full w-full object-cover object-center" alt=""/>:""}
      </a>
      <div id="bottom" className="flex gap-2 justify-around text-white absolute bottom-0 w-full py-1 px-6">
        <div className='text-lg font-semibold capitalize h-14 overflow-hidden'>{item.title}</div>
        <button
        onClick={()=>{
          addToCollection(item)
        }}
        className='bg-indigo-600 active:scale-95 text-white rounded px-3 py-1  cursor-pointer font-medium h-8'>save</button>
      </div>
    </div>
  )
}
