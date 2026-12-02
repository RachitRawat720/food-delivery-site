import React from 'react'
import heroImg from '../assets/images/HomeImages/img1.png'
import Dropdown from './Dropdown.jsx' 
import Button from './Button.jsx'

const Home = () => {
    return (
        <div className='grid grid-cols-2 p-10 bg-[#f1e5db]'>
            <div>
                <h1>Delicious Food</h1>
                <h1>Delivered To <span className='text-[#dc6601]'>Your Door</span></h1>
                <p className='text-[18px] text-[#5e5a5a] mt-5'>Discover the best restaurants, tasty cuisines and exclusive offers - all in one place</p>

                <div className='flex gap-3 mt-5'>
                    <Dropdown width="w-80"/>
                    <Button>Find Food</Button>
                </div>
            </div>

            <div className='flex'>
                <img src={heroImg} alt="Hero image" className='w-full rounded-2xl'/>
            </div>
        </div>
    )
}

export default Home
