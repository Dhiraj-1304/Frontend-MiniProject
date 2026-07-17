import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import { Homepage } from './pages/Homepage'
import { CollectionPage } from './pages/CollectionPage'
const App = () => {

  const route = createBrowserRouter([
    {
      path : '/',
      element : <Homepage/>
    },
    {
      path : '/collection',
      element :  <CollectionPage/>
    }
  ])
  return (
    <div className="min-h-screen w-full text-white bg-gray-950">
      <RouterProvider router={route}/>
    </div>
  )
}

export default App