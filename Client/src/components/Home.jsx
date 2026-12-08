import React from 'react'
import heroImg from '../assets/images/HomeImages/img1.png'
import Dropdown from './Dropdown.jsx' 
import Button from './Button.jsx'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTruckFast, faShieldHalved, faPercentage, faArrowRight, faStar, faClock, faTruckMoving } from '@fortawesome/free-solid-svg-icons'
import img2 from '../assets/images/HomeImages/img2.png'
import img3 from '../assets/images/HomeImages/img3.png'
import img4 from '../assets/images/HomeImages/img4.png'
import img5 from '../assets/images/HomeImages/img5.png'
import img6 from '../assets/images/HomeImages/img6.png'
import img7 from '../assets/images/HomeImages/img7.png'
import img8 from '../assets/images/HomeImages/img8.png'
import img9 from '../assets/images/HomeImages/img9.png'
import PizzaPalace from '../assets/images/RestaurantPageImages/PizzaPalace.png'
import BurgerHub from '../assets/images/RestaurantPageImages/BurgerHub.png'
import BiryaniHouse from '../assets/images/RestaurantPageImages/BiryaniHouse.png'
import SpiceVilla from '../assets/images/RestaurantPageImages/SpiceVilla.png'
import img14 from '../assets/images/HomeImages/img14.png'
import img15 from '../assets/images/HomeImages/img15.png'
import img16 from '../assets/images/HomeImages/img16.png'
import Footer from './Footer.jsx'

const Home = () => {
    return (
        <div >
            {/*-------------------------------------- Hero Section -----------------------------------------------*/}

            <div className='grid grid-cols-2 p-10 bg-linear-to-r from-[#e6ded7] via-[#ede5a4] to-[#f1cdae] gap-5'>
                <div>
                    <h1>Delicious Food</h1>
                    <h1>Delivered To <span className='text-[#dc6601]'>Your Door</span></h1>
                    <p className='text-[20px] text-gray-700 mt-5'>Discover the best restaurants, tasty cuisines and exclusive offers - all in one place</p>

                    <div className='flex gap-7 mt-5'>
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

            {/* -------------------------------- Explore by category section ------------------------------------------*/}

            <div className='flex flex-col p-10'>
                <div className='flex justify-between'>
                    <h3>Explore By Category</h3>
                    <button className='text-[18px] hover:text-[22px] duration-200'>View All <FontAwesomeIcon icon={faArrowRight} /></button>
                </div>

                <div className='mt-10 flex gap-15'>
                    <div className='flex flex-col gap-2 items-center hover:cursor-pointer hover:scale-120 duration-200'>
                        <div className='px-5 py-10 bg-[#f7c9b7] rounded-[50%] hover:bg-[#a3705b]'>
                            <div className='w-35 h-13'>
                                <img src={img2} alt="pizza image" className='rounded-[20%]'/>
                            </div>
                        </div>

                        <p className='text-[18px] text-gray-700 font-semibold'>Pizza</p>
                    </div>

                    <div className='flex flex-col gap-2 items-center hover:cursor-pointer hover:scale-120 duration-200'>
                        <div className='py-10 px-5 bg-[#f7c9b7] rounded-[50%] hover:bg-[#a3705b]'>
                            <div className='w-35 h-13'>
                                <img src={img3} alt="Burgers image" className='rounded-[20%]'/>
                            </div>
                        </div>

                        <p className='text-[18px] text-gray-700 font-semibold'>Burgers</p>
                    </div>

                    <div className='flex flex-col gap-2 items-center hover:cursor-pointer hover:scale-120 duration-200'>
                        <div className='py-10 px-5 bg-[#f7c9b7] rounded-[50%] hover:bg-[#a3705b]'>
                            <div className='w-35 h-13'>
                                <img src={img4} alt="biriyani image" className='rounded-[20%]'/>
                            </div>
                        </div>

                        <p className='text-[18px] text-gray-700 font-semibold'>Biriyani</p>
                    </div>

                    <div className='flex flex-col gap-2 items-center hover:cursor-pointer hover:scale-120 duration-200'>
                        <div className='py-10 px-5 bg-[#f7c9b7] rounded-[50%] hover:bg-[#a3705b]'>
                            <div className='w-35 h-13'>
                                <img src={img5} alt="chinese" className='rounded-[20%]'/>
                            </div>
                        </div>

                        <p className='text-[18px] text-gray-700 font-semibold'>Chinese</p>
                    </div>

                    <div className='flex flex-col gap-2 items-center hover:cursor-pointer hover:scale-120 duration-200'>
                        <div className='py-10 px-5 bg-[#f7c9b7] rounded-[50%]  hover:bg-[#a3705b]'>
                            <div className='w-35 h-13'>
                                <img src={img6} alt="North Indian" className='rounded-[20%]'/>
                            </div>
                        </div>

                        <p className='text-[18px] text-gray-700 font-semibold'>North Indian</p>
                    </div>

                    <div className='flex flex-col gap-2 items-center hover:cursor-pointer hover:scale-120 duration-200'>
                        <div className='py-10 px-5 bg-[#f7c9b7] rounded-[50%] hover:bg-[#a3705b]'>
                            <div className='w-35 h-13'>
                                <img src={img7} alt="South Indian" className='rounded-[20%]'/>
                            </div>
                        </div>

                        <p className='text-[18px] text-gray-700 font-semibold'>South Indian</p>
                    </div>

                    {/* <div className='flex flex-col gap-2 items-center hover:cursor-pointer'>
                        <div className='py-10 px-5 bg-[#f7c9b7] rounded-[50%]'>
                            <div className='w-35 h-13'>
                                <img src={img8} alt="desserts" className='rounded-[20%]'/>
                            </div>
                        </div>

                        <p className='text-[18px] text-gray-700 font-semibold'>Desserts</p>
                    </div>

                    <div className='flex flex-col gap-2 items-center hover:cursor-pointer'>
                        <div className='py-10 px-5 bg-[#f7c9b7] rounded-[50%]'>
                            <div className='w-35 h-13'>
                                <img src={img9} alt="Beverages" className='rounded-[20%]'/>
                            </div>
                        </div>

                        <p className='text-[18px] text-gray-700 font-semibold'>Beverages</p>
                    </div> */}
                </div>
            </div>

            {/* ------------------------------------ Popular Restaurants ------------------------------------------- */}

            <div className='flex flex-col p-10'>
                <div className='flex justify-between'>
                    <h3>Popular Restaurants</h3>
                    <button className='text-[18px] hover:text-[22px] duration-200'>View All <FontAwesomeIcon icon={faArrowRight} /></button>
                </div>

                <div className='flex gap-10 mt-8 justify-between'>
                    <div className='flex flex-col w-[20%] shadow-2xl shadow-gray-400 hover:shadow-black hover:cursor-pointer hover:scale-110 duration-200 p-2 rounded-xl'>
                        <div className='w-full'>
                            <img src={PizzaPalace} alt="PizzaPalace" className='rounded-2xl'/>
                        </div>
                        <div className='flex flex-col mt-5'>
                            <div className='flex justify-between pr-2'>
                                <p className='font-bold text-[18px]'>Pizza Palace</p>
                                <div className='flex gap-1 bg-green-500 items-center px-1 rounded-lg'>
                                    <FontAwesomeIcon icon={faStar} className='text-white'/>
                                    <p className='text-white'>4.5</p>
                                </div>
                            </div>
                            
                            <p className='text-gray-700 text-[14px] mt-3'>Pizza - Italian - Fast Food</p>

                            <div className='flex justify-between'>
                                <div className='flex items-center gap-2'>
                                    <FontAwesomeIcon icon={faClock} className='text-[18px] text-gray-700'/>
                                    <p className='text-gray-700 text-[14px]'>25-35 mins</p>
                                </div>

                                <div className='flex items-center gap-2'>
                                    <FontAwesomeIcon icon={faTruckMoving} className='text-[18px] text-gray-700'/>
                                    <p className='text-gray-700 text-[14px]'>Free delivery</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col w-[20%] shadow-2xl shadow-gray-400 hover:shadow-black hover:cursor-pointer hover:scale-110 duration-200 p-2 rounded-xl'>
                        <div className='w-full'>
                            <img src={BurgerHub} alt="BurgerHub" className='rounded-2xl'/>
                        </div>
                        <div className='flex flex-col mt-5'>
                            <div className='flex justify-between pr-2'>
                                <p className='font-bold text-[18px]'>Burger Hub</p>
                                <div className='flex gap-1 bg-green-500 items-center px-1 rounded-lg'>
                                    <FontAwesomeIcon icon={faStar} className='text-white'/>
                                    <p className='text-white'>4.2</p>
                                </div>
                            </div>
                            
                            <p className='text-gray-700 text-[14px] mt-3'>Burger - American - Fast Food</p>

                            <div className='flex justify-between'>
                                <div className='flex items-center gap-2'>
                                    <FontAwesomeIcon icon={faClock} className='text-[18px] text-gray-700'/>
                                    <p className='text-gray-700 text-[14px]'>30-35 mins</p>
                                </div>

                                <div className='flex items-center gap-2'>
                                    <FontAwesomeIcon icon={faTruckMoving} className='text-[18px] text-gray-700'/>
                                    <p className='text-gray-700 text-[14px]'>Rs 40</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col w-[20%] shadow-2xl shadow-gray-400 hover:shadow-black hover:cursor-pointer hover:scale-110 duration-200 p-2 rounded-xl'>
                        <div className='w-full'>
                            <img src={BiryaniHouse} alt="BiryaniHouse" className='rounded-2xl'/>
                        </div>
                        <div className='flex flex-col mt-5'>
                            <div className='flex justify-between pr-2'>
                                <p className='font-bold text-[18px]'>Biryani House</p>
                                <div className='flex gap-1 bg-green-500 items-center px-1 rounded-lg'>
                                    <FontAwesomeIcon icon={faStar} className='text-white'/>
                                    <p className='text-white'>4.7</p>
                                </div>
                            </div>
                            
                            <p className='text-gray-700 text-[14px] mt-3'>Biryani - North Indian - Mughlai</p>

                            <div className='flex justify-between'>
                                <div className='flex items-center gap-2'>
                                    <FontAwesomeIcon icon={faClock} className='text-[18px] text-gray-700'/>
                                    <p className='text-gray-700 text-[14px]'>40-45 mins</p>
                                </div>

                                <div className='flex items-center gap-2'>
                                    <FontAwesomeIcon icon={faTruckMoving} className='text-[18px] text-gray-700'/>
                                    <p className='text-gray-700 text-[14px]'>Free delivery</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col w-[20%] shadow-2xl shadow-gray-400 hover:shadow-black hover:cursor-pointer hover:scale-110 duration-200 p-2 rounded-xl'>
                        <div className='w-full'>
                            <img src={SpiceVilla} alt="SpiceVilla" className='rounded-2xl'/>
                        </div>
                        <div className='flex flex-col mt-5'>
                            <div className='flex justify-between pr-2'>
                                <p className='font-bold text-[18px]'>Spice Villa</p>
                                <div className='flex gap-1 bg-green-500 items-center px-1 rounded-lg'>
                                    <FontAwesomeIcon icon={faStar} className='text-white'/>
                                    <p className='text-white'>4.0</p>
                                </div>
                            </div>
                            
                            <p className='text-gray-700 text-[14px] mt-3'>North Indian - Chinese - Tandoor</p>

                            <div className='flex justify-between'>
                                <div className='flex items-center gap-2'>
                                    <FontAwesomeIcon icon={faClock} className='text-[18px] text-gray-700'/>
                                    <p className='text-gray-700 text-[14px]'>25-35 mins</p>
                                </div>

                                <div className='flex items-center gap-2'>
                                    <FontAwesomeIcon icon={faTruckMoving} className='text-[18px] text-gray-700'/>
                                    <p className='text-gray-700 text-[14px]'>Rs 30</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* -------------------------------------- Offers section ---------------------------------- */}
        
            <div className='flex flex-col gap-15 px-10 pt-10 pb-20'>
                <h3>Best Offers for You</h3>

                <div className='flex gap-10'>
                    <div className='h-80 w-120 bg-cover rounded-2xl shadow-xl shadow-gray-400 hover:shadow-black duration-200 hover:-translate-y-10' style={{backgroundImage: `url(${img14})`}}>
                        <div className='flex flex-col ml-5 mt-10 w-fit'>
                            <h3 className='text-white'>FLAT</h3>
                            <h2 className='text-[#f4ff5c]'>50% OFF</h2>
                            <p className='text-[22px] text-gray-100 mt-8'>On first Order</p>
                            <Button className='mt-3 w-35' hover='hover:cursor-pointer hover:scale-110 duration-200'>Order now</Button>
                        </div>
                    </div>

                    <div className='h-80 w-120 bg-cover rounded-2xl shadow-xl shadow-gray-400 hover:shadow-black duration-200 hover:-translate-y-10' style={{backgroundImage: `url(${img15})`}}>
                        <div className='flex flex-col ml-5 mt-10 w-fit'>
                            <h3 className='text-black'>GET</h3>
                            <h2 className='text-[#c84141]'>Rs 50 OFF</h2>
                            <p className='text-[18px] text-gray-800 mt-8'>On Orders Above Rs 299</p>
                            <p className='mt-3 border-2 border-[#df7979] rounded-xl pl-2 font-bold'>USE CODE <span className='bg-white rounded-lg px-2'>FOODIE10</span></p>
                        </div>
                    </div>

                    <div className='h-80 w-120 bg-cover rounded-2xl shadow-xl shadow-gray-400 hover:shadow-black duration-200 hover:-translate-y-10' style={{backgroundImage: `url(${img16})`}}>
                        <div className='flex flex-col ml-5 mt-4 w-fit'>
                            <h3 className='text-gray-700 font-light'>Special</h3>
                            <h2 className='text-[#312929]'>COMBO MEALS</h2>
                            <p className='text-[22px] text-gray-700 font-bold mt-8'>Starting at Rs 199</p>
                            <Button bgColor='bg-black' textColor='text-white' className='mt-8 w-40' hover='hover:cursor-pointer hover:scale-110 duration-200'>Order now</Button>
                        </div>
                    </div>

                </div>
            </div>

            <Footer />
        </div>
    )
}

export default Home
