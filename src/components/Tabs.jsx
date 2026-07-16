import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";


export const Tabs = () => {
  const tabs = ['photos','videos',"gif"];
  const dispatch = useDispatch();
  const activeTab=useSelector((state)=>state.search.activeTab)
  return (
    <div className="flex gap-10 px-10 py-5 ">
      {tabs.map(function(element,idx){
        return (
        <button className={`${(activeTab==element?'bg-blue-600':'bg-gray-600')} transition-all rounded p-2 uppercase cursor-pointer active:scale-95`}
        key={idx}
        onClick={()=>{
          dispatch(setActiveTab(element))
        }}
        >
          {element}
        </button>
        )
      })}
    </div>
  )
}
