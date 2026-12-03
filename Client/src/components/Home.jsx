import React from 'react'
import heroImg from '../assets/images/HomeImages/img1.png'
import Dropdown from './Dropdown.jsx' 
import Button from './Button.jsx'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTruckFast, faShieldHalved, faPercentage } from '@fortawesome/free-solid-svg-icons'

const Home = () => {
    return (
        <div className='grid grid-cols-2 p-10 bg-linear-to-r from-[#e6ded7] via-[#ede5a4] to-[#f1cdae] gap-5'>
            <div>
                <h1>Delicious Food</h1>
                <h1>Delivered To <span className='text-[#dc6601]'>Your Door</span></h1>
                <p className='text-[20px] text-[#5e5a5a] mt-5'>Discover the best restaurants, tasty cuisines and exclusive offers - all in one place</p>

                <div className='flex gap-5 mt-5'>
                    <Dropdown width="w-100" hover='hover:shadow-md hover:shadow-gray-800 hover:scale-110 duration-100'/>
                    <Button hover='hover:scale-120 duration-200 hover:bg-[#dc6601] hover:shadow-md shadow-gray-800'>Find Food</Button>
                </div>

                <div className='flex gap-15 mt-15'>
                    <div className='flex gap-3 items-center'>
                        <FontAwesomeIcon icon={faTruckFast} className='text-[40px] text-[#dc6601]'/>
                        <div className='flex flex-col'>
                            <p className='text-[18px] font-semibold'>Fast Delivery</p>
                            <p className='text-gray-600'>30 - 45 mins</p>
                        </div>
                    </div>

                    <div className='flex gap-3 items-center'>
                        <FontAwesomeIcon icon={faShieldHalved} className='text-[40px] text-[#dc6601]'/>
                        <div className='flex flex-col'>
                            <p className='text-[18px] font-semibold'>Safe & Secure</p>
                            <p className='text-gray-600'>Payments</p>
                        </div>
                    </div>

                    <div className='flex gap-3 items-center'>
                        <FontAwesomeIcon icon={faPercentage} className='text-[40px] text-[#dc6601]'/>
                        <div className='flex flex-col'>
                            <p className='text-[18px] font-semibold'>Exclusive</p>
                            <p className='text-gray-600'>Offers</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className='flex'>
                <img src={heroImg} alt="Hero image" className='w-full rounded-2xl'/>
            </div>
        </div>
    )
}

export default Home
