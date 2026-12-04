import React from 'react'
import headingImg from '../assets/images/RestaurantPageImages/headingImg.png'
import Dropdown from './Dropdown'

const Restaurants = () => {
    return (
        <div>
            <div className='pt-10 pl-20 bg-cover h-85 flex flex-col' style={{backgroundImage: `url(${headingImg})`}}>
                <h2>Restaurants <span className='text-[#dc6601]'>Near You</span></h2>
                <p className='mt-2 text-[18px]'>Discover the restaurants, explore cuisines and order your favourite food</p>
                <p className='text-[18px] pb-8'>with fast delivery</p>
                <div className='flex gap-10'>
                    <Dropdown width="w-80" hover="hover:shadow-md shadow-black hover:scale-110 duration-200"/>
                    <input
                        className='bg-white w-100 px-5 py-3 rounded-xl border
                        border-gray-500 shadow-sm hover:shadow-md shadow-black 
                        hover:scale-110 duration-200 outline-none'
                        type="text"
                        placeholder='Search restaurants or cuisines....'
                    />
                </div>
            </div>
        </div>
    )
}

export default Restaurants
