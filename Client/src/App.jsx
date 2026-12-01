import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import Restaurants from './components/Restaurants.jsx'
import Offers from './components/Offers.jsx'
import About from './components/About.jsx'
import Dropdown from './components/Dropdown.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <div><Navbar /><Home /></div>
  },
  {
    path: "/restaurants",
    element: <div><Navbar /><Restaurants /></div>
  },
  {
    path: "/offers",
    element: <div><Navbar /><Offers /></div>
  },
  {
    path: "/about",
    element: <div><Navbar /><About /></div>
  }
])

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
