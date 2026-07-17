// import React from "react"

export const ResultCard = ({item}) => {

  const addToCollection = (item)=>{
    const oldData = JSON.parse(localStorage.getItem('collection')) || [];
    console.log(oldData)
    const newData = [...oldData,item]
    console.log(newData)
    localStorage.setItem('collection',JSON.stringify(newData))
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
