import { useState } from 'react'
import headingImg from '../assets/images/RestaurantPageImages/headingImg.png'
import Dropdown from './Dropdown'
import Footer from './Footer.jsx'
import RestaurantsFilter from './RestaurantsFilter.jsx'
import restaurants from './RestaurantData.js'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faStar, faTruckMoving } from '@fortawesome/free-solid-svg-icons'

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
            restaurant.rating >= Number(selectedRating)
        
        // Delivery time filter
        const matchesTime = 
            selectedTime.length === 0 ||
            selectedTime.some((time) => {
                if (time === 'under 20 mins')
                    return restaurants.deliveryTime < 20
            
                const [min, max] = time.match(/\d+/g).map(Number)
                return (
                    restaurant.deliveryTime >= min &&
                    restaurant.deliveryTime <= max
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

            <div className='flex gap-10 p-10'>

                {/* ------------------------------------- Restaurants Filter ----------------------------------- */}

                <div className='flex gap-20'>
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

                <div className='flex flex-col gap-15'>
                    <h3>All Restaurants ({filteredRestaurants.length})</h3>

                    <div className='flex flex-wrap gap-10 hover:cursor-pointer'>
                        {filteredRestaurants.length > 0 ? 
                        (filteredRestaurants.map((restaurant) => (
                            <div key={restaurant.id} className='flex flex-col w-[30%] shadow-md hover:shadow-lg hover:shadow-gray-800 hover:scale-110 duration-200 shadow-gray-500 p-3 rounded-xl'>
                                <img 
                                    src={restaurant.image} 
                                    alt={restaurant.name} 
                                    className='w-full rounded-xl'
                                />
                                <div className='flex justify-between mt-4'>
                                    <p className='text-[20px] font-bold'>{restaurant.name}</p>
                                    <div className='flex gap-1 bg-green-500 items-center px-1 rounded-lg mt-2'>
                                        <FontAwesomeIcon icon={faStar} className='text-white'/>
                                        <p className='text-white'>{restaurant.rating}</p>
                                    </div>
                                </div>

                                <p>{restaurant.cuisine.join(' - ')}</p>
                                <div className='flex justify-between'>
                                    <div className='flex items-center gap-2'>
                                        <FontAwesomeIcon icon={faClock} className='text-[18px] text-gray-700'/>
                                        <p className='text-gray-700 text-[14px]'>{restaurant.deliveryTime} mins</p>
                                    </div>
                                    
                                    <div className='flex items-center gap-2'>
                                        <FontAwesomeIcon icon={faTruckMoving} className='text-[18px] text-gray-700'/>
                                        <p className='text-gray-700 text-[14px]'>
                                            {restaurant.deliveryFee === 0
                                            ? 'Free delivery'
                                            : `Rs ${restaurant.deliveryFee}`}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        ))
                        ) : (
                            <p className="text-[22px] font-semibold text-gray-700">No Restaurant found</p>
                        )}
                    </div>
                </div>
            </div>

            <Footer/>

        </div>
    )
}

export default Restaurants
