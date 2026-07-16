// import React from "react"

export const ResultCard = ({item}) => {
  return (

    <div className="w-[20vw] relative h-70 bg-white rounded">
      <a target='_blank' href={item.url} className="h-full">
        {item.type=='photos'?<img src={item.src} className="h-full w-full object-cover object-center" alt=""/>:""}
      {item.type=='videos'?<video  autoPlay loop muted src={item.src} className="h-full w-full object-cover object-center"/>:""}
      {item.type=='gif'?<img src={item.src}  className="h-full w-full object-cover object-center" alt=""/>:""}
      </a>
      <div id="bottom" className="flex gap-2 justify-around text-white absolute bottom-0 w-full py-1 px-6">
        <div className="text-[0.9rem] font-semibold capitalize">{item.title}</div>
        <button className="bg-indigo-600 rounded text-white px-3 py-1 cursor-pointer font-medium h-8">save</button>
      </div>
    </div>
  )
}
