import { useDispatch, useSelector } from "react-redux";
import {
  setError,
  setLoading,
  setResults,
} from "../redux/features/searchSlice";
import { fetchPhotos, fetchVideos, fetchGif } from "../api/mediaApi";
// import { store } from "../redux/store";
import { useEffect } from "react";
import { ResultCard } from "./ResultCard";

export const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector((store) => store.search);
  useEffect(
    function () {
      const getData = async () => {
        
        try {
          dispatch(setLoading())
          let data = [];
          if (activeTab == "photos") {
            let response = await fetchPhotos(query);
            data = response.results.map((item) => ({
              id: item.id,
              type: "photos",
              title: item.alt_description,
              thumbnail: item.urls.small,
              src: item.urls.full,
              url : item.links.html
            }));
          }
          if (activeTab == "videos") {
            let response = await fetchVideos(query);
            data = response.videos.map((item) => ({
              id: item.id,
              type: "videos",
              title: item.user.name || "video",
              thumbnail: item.image,
              src: item.video_files[0].link,
              url : item.url
            }));
          }
          if (activeTab == "gif") {
            let response = await fetchGif(query);
            data = response.data.map((item) => ({
              id: item.id,
              type: "gif",
              title: item.title,
              thumbnail: item.images.preview_gif.url,
              src: item.images.downsized_large.url,
              url : item.url
            }));;
            console.log(data)
            
          }
          dispatch(setResults(data));
        } catch (err) {
          dispatch(setError(err));
        }
        // console.log(data)
        
      };
      getData();
    },
    [query, activeTab],
  );

  if(error) return <h1>Error</h1>
  if(loading) return <h1>Loading</h1>
  return (
    <div className="flex justify-around flex-wrap gap-5 overflow-auto py-6 px-10">
    {results.map((item,idx)=>{
      return  <div 
       key={idx}>
        <ResultCard item={item}/>
      </div>
          })}
  </div>
  );
};
