import React, { useState } from 'react'
import headingImg from '../assets/images/RestaurantPageImages/headingImg.png'
import Dropdown from './Dropdown'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFilter } from '@fortawesome/free-solid-svg-icons'

const Restaurants = () => {

    const [ selectedCuisines, setSelectedCuisines ] = useState([])
    const [ selectedRating, setSelectedRating ] = useState('all')
    const [ selectedTime, setSelectedTime ] = useState([])
    const [showDelivery, setShowDelivery] = useState(false)

    const cuisines = [
        'North Indian',
        'Italian',
        'Chinese',
        'South Indian',
        'Fast Food',
        'Mughlai'
    ]

    const ratings = [
        {label: 'All ratings', value: 'all'},
        {label: '4.5 & above', value: '4.5'},
        {label: '4.0 & above', value: '4.0'},
        {label: '3.5 & above', value: '3.5'}
    ]

    const deliveryTime = [
        'Under 20 mins',
        '20-30 mins',
        '30-40 mins',
        '40-50 mins'
    ]

    const handleCuisines = (cuisine) => {
        setSelectedCuisines((prev) => 
            prev.includes(cuisine)
            ? prev.filter((item) => item !== cuisine)
            : [...prev, cuisine]
        )
    }

    const handleTime = (time) => {
        setSelectedTime((prev) => 
            prev.includes(time)
            ? prev.filter((item) => item !== time)
            : [...prev, time]
        )
    }

    const clearFilters = () => {
        setSelectedCuisines([])
        setSelectedRating('all')
        setSelectedTime([])
    }

    return (
        <div>

            {/* --------------------------------------- Heading ------------------------------------------ */}

            <div className='pt-10 pl-20 bg-cover h-85 flex flex-col' style={{backgroundImage: `url(${headingImg})`}}>
                <h1>Restaurants <span className='text-[#dc6601]'>Near You</span></h1>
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

            <div className='flex p-10'>
                <div className='flex flex-col gap-5 w-80 border-2 p-4'>
                    <div className='flex justify-between'>
                        <div className='flex gap-1'>
                            <FontAwesomeIcon icon={faFilter} className='text-[28px] text-gray-800'/>
                            <p className='text-[20px] font-semibold text-gray-800'>Filters</p>
                        </div>
                        <button className='text-[#dc6601] text-[18px] font-semibold hover:scale-110 duration-200' onClick={clearFilters}>Clear All</button>
                    </div>

                    <div className='bg-gray-300 w-full h-0.5'></div>

                    <p className='text-[17px]'>Cuisines</p>
                    <div className="space-y-2">
                        {cuisines.map((cuisine) => (
                            <label
                                key={cuisine}
                                className='flex items-center gap-3 cursor-pointer
                                text-gray-700'
                            >
                                <input
                                    type='checkbox'
                                    checked={selectedCuisines.includes(cuisine)}
                                    onChange={() => handleCuisines(cuisine)}
                                    className='w-4 h-4 accent-orange-600'
                                />
                                {cuisine}
                            </label>
                        ))}
                    </div>

                    <p className='text-[17px]'>Ratings</p>
                    <div className='space-y-2'>
                        {ratings.map((rating) => (
                            <label
                                key={rating.value}
                                className="flex items-center gap-3 cursor-pointer
                                text-gray-700"
                            >
                                <input
                                    type='radio'
                                    name='rating'
                                    value={rating.value}
                                    checked={selectedRating === rating.value}
                                    onChange={() => setSelectedRating(rating.value)}
                                    className="w-4 h-4 accent-orange-600"
                                />
                                {rating.label}
                            </label>
                        ))}
                    </div>

                    <p className='text-[17px]'>Delivery Time</p>
                    <div className='space-y-2'>
                        {deliveryTime.map((time) => (
                            <label
                                key={time}
                                className="flex items-center gap-3 cursor-pointer
                                text-gray-700"
                            >
                                <input
                                    type='radio'
                                    name='delivery time'
                                    value={time}
                                    checked={selectedTime === time}
                                    onChange={() => setSelectedTime(time)}
                                    className="w-4 h-4 accent-orange-600"
                                />
                                {time}
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Restaurants
