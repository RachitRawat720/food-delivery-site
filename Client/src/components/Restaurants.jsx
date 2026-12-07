import React, { useState } from 'react'
import headingImg from '../assets/images/RestaurantPageImages/headingImg.png'
import Dropdown from './Dropdown'
import RestaurantsFilter from './RestaurantsFilter.jsx'
import restaurants from './RestaurantData.js'

const Restaurants = () => {

    const [ selectedCuisines, setSelectedCuisines ] = useState([])
    const [ selectedRating, setSelectedRating ] = useState("all")
    const [ selectedTime , setSelectedTime ] = useState([])

    // Filter Restaurants
    const filteredRestaurants = restaurants.filter((restaurant) => {

        // Cuisine filter
        const matchesCuisine = 
            selectedCuisines.length === 0 ||
            restaurant.cuisine.some((cuisine) => 
                selectedCuisines.includes(cuisine)
            )

        // Rating filter
        const matchesRating = 
            selectedRating === 'all' ||
            restaurants.rating >= Number(selectedRating)
        
        // Delivery time filter
        const matchesTime = 
            selectedTime.length === 0 ||
            selectedTime.some((time) => {
                if (time === 'under 20 mins')
                    return restaurants.deliveryTime < 20
            
                const [min, max] = time.match(/\d+/g).map(Number)
                return (
                    restaurants.deliveryTime >= min &&
                    restaurants.deliveryTime <= max
                )
            })

        return matchesCuisine && matchesRating && matchesTime
    })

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

            <div className='flex gap-20'>

                {/* ------------------------------------- Restaurants Filter ----------------------------------- */}

                <div className='flex gap-20 p-10'>
                <RestaurantsFilter 
                    selectedCuisines={selectedCuisines}
                    setSelectedCuisines={setSelectedCuisines}
                    selectedRating={selectedRating}
                    setSelectedRating={setSelectedRating}
                    selectedTime={selectedTime}
                    setSelectedTime={setSelectedTime}
                />
                </div>

                {/* ------------------------------------------ Filtered Restaurants -------------------------------- */}

                <div className='flex flex-col gap-10'>
                    <h3>All Restaurants ({filteredRestaurants.length})</h3>

                    <div className='grid grid-cols-3'>
                        {filteredRestaurants.length > 0 ? 
                        (filteredRestaurants.map((restaurant) => (
                            <div key={restaurant.id} className='flex flex-col w-80'>
                                <img 
                                    src={restaurant.image} 
                                    alt={restaurant.name} 
                                    className='w-full'
                                />
                                <p>{restaurant.name}</p>
                                <p>{restaurant.cuisine.join(' - ')}</p>
                                <span>⭐ {restaurant.rating}</span>
                                <span>{restaurant.deliveryTime} mins</span>
                                <span>
                                    {restaurant.deliveryFee === 0
                                    ? 'Free delivery'
                                    : `Rs ${restaurant.deliveryFee}`}
                                </span>
                            </div>
                        ))
                        ) : (
                            <p>No Restaurants found</p>
                        )}
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Restaurants
