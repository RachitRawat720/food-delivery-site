import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFilter, faStar, faClock, faTruckMoving  } from '@fortawesome/free-solid-svg-icons'

const RestaurantsFilter = ({
    selectedCuisines,
    selectedRating,
    selectedTime,
    setSelectedCuisines,
    setSelectedRating,
    setSelectedTime
}) => {

    const cuisines = [
        'North Indian',
        'Italian',
        'Chinese',
        'South Indian',
        'Fast Food',
        'Mughlai',
        'Street Food',
        'Snacks'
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
                <div className='flex flex-col gap-5 w-80 p-8 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 duration-200 shadow-gray-600 h-fit'>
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
                    
                    <div className='bg-gray-300 w-full h-0.5'></div>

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
                    
                    <div className='bg-gray-300 w-full h-0.5'></div>

                    <p className='text-[17px]'>Delivery Time</p>
                    <div className='space-y-2'>
                        {deliveryTime.map((time) => (
                            <label
                                key={time}
                                className="flex items-center gap-3 cursor-pointer
                                text-gray-700"
                            >
                                <input
                                    type='checkbox'
                                    value={time}
                                    checked={selectedTime.includes(time)}
                                    onChange={() => handleTime(time)}
                                    className="w-4 h-4 accent-orange-600"
                                />
                                {time}
                            </label>
                        ))}
                    </div>
                </div>
        )
}

export default RestaurantsFilter
