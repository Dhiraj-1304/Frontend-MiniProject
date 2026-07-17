import { useSelector } from "react-redux";
import { ResultGrid } from "../components/ResultGrid";
import { Searchbar } from "../components/Searchbar";
import { Tabs } from "../components/Tabs";
import Navbar from "../components/Navbar";

export const Homepage = () => {
  const {query} =useSelector((store)=>store.search)
  return (
    <div>
      <Navbar/>
      <Searchbar />
      {query != ""? <div> <Tabs />
      <ResultGrid /> </div> : ""}
    </div>
  );
};
