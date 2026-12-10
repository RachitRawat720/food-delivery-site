import React from 'react'
import logo from '../assets/images/logo.png'
import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faMagnifyingGlass,
    faCartArrowDown
} from "@fortawesome/free-solid-svg-icons";
import Dropdown from './Dropdown.jsx'
import Button from './Button.jsx';

const Navbar = () => {
    return (
        <div className='flex bg-[#c9c8c8] h-25 z-999 sticky top-0 left-0'>

            <div className='ml-5 flex gap-2 justify-center items-center'>
                <img src={logo} alt="logo" className='h-18 w-23 rounded-md'/>
                <h2>Foodie<span className='text-[#dc6601]'>World</span></h2>
            </div>

            <div className='flex gap-10 items-center justify-evenly ml-20'>
                <div className='flex gap-5'>
                    <NavLink to = '/' className={({isActive}) => `${isActive ? "text-[20px] font-medium border-b-3 text-[#dc6601]" : "text-[20px] font-medium text-black hover:scale-110 duration-200"}`}>Home</NavLink>
                    <NavLink to = '/restaurants' className={({isActive}) => `${isActive ? "text-[20px] font-medium border-b-3 text-[#dc6601]" : "text-[20px] font-medium text-black hover:scale-110 duration-200"}`}>Restaurants</NavLink>
                    <NavLink to = '/offers' className={({isActive}) => `${isActive ? "text-[20px] font-medium border-b-3 text-[#dc6601]" : "text-[20px] font-medium text-black hover:scale-110 duration-200"}`}>Offers</NavLink>
                    <NavLink to = '/about' className={({isActive}) => `${isActive ? "text-[20px] font-medium border-b-3 text-[#dc6601]" : "text-[20px] font-medium text-black hover:scale-110 duration-200"}`}>About</NavLink>
                </div>

                <div className='flex gap-5'>
                    <Dropdown hover='hover:shadow-md hover:shadow-gray-800 hover:scale-110 hover:duration-200'/>

                    <button>
                        <FontAwesomeIcon icon={faMagnifyingGlass} className='text-[25px]'/>
                    </button>

                    <button>
                        <FontAwesomeIcon icon={faCartArrowDown} className='text-[25px]'/>
                    </button>
                </div>
                
                <div className='flex gap-5 ml-10'>
                    <Button textColor='text-[#dc6601]' bgColor='bg-white' className='border-2 border-[#dc6601] rounded-xl' hover='hover:scale-120 duration-200 hover:bg-[#dc6601] hover:text-white hover:shadow-md shadow-gray-800'>
                        Login
                    </Button>

                    <Button hover='hover:scale-120 duration-200 hover:bg-[#dc6601] hover:shadow-md shadow-gray-800'>
                        Sign Up
                    </Button>
                </div>
            </div>

            
        </div>
    )
}

export default Navbar
