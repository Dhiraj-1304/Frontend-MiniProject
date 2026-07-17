import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import { Homepage } from './pages/Homepage'
import { CollectionPage } from './pages/CollectionPage'
import { ToastContainer } from 'react-toastify'
import Navbar from './components/Navbar'
const App = () => {

  const route = createBrowserRouter([
    {
      path : '/',
      element :<div><Navbar/> <Homepage/></div>
    },
    {
      path : '/collection',
      element :  <div><Navbar/> <CollectionPage/></div>
    }
  ])
  return (
    <div className="min-h-screen w-full text-white bg-gray-950">
       
      <RouterProvider router={route}/>
      <ToastContainer/>
    </div>
    
  )
}

export default App