import AboutHero from '../assets/images/AboutImages/AboutHero.png'
import AboutStoryImage from '../assets/images/AboutImages/AboutStoryImage.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBoltLightning, faCircleCheck, faHeadset, faStar, faTag, faTruckFast, faUsers, faUtensils } from '@fortawesome/free-solid-svg-icons'
import Footer from './Footer'
import MissionImage from '../assets/images/AboutImages/MissionImage.png'

const About = () => {
    return (
        <div>
            {/* --------------------------------------- Hero section ---------------------------------------- */}

            <div className='h-100 bg-cover flex flex-col pl-30 pt-15' style={{backgroundImage: `url(${AboutHero})`}}>
                <h4 className='text-red-700 font-bold'>About Us</h4>
                <h2 className='mt-3'>Delivering Delicious</h2>
                <h2>Food to Your <span className='text-red-700'>Doorstep</span></h2>
                <p className='mt-6 text-[18px]'>FoodieWorld is your go-to platform for discovering great</p>
                <p className='text-[18px]'>restaurants, amazing offers, and getting your favourite meals</p>
                <p className='text-[18px]'>delivered quickly and safely</p>
            </div>

            {/* ------------------------------------------- body ----------------------------------------------- */}
            
            <div className='flex justify-evenly items-center mt-20'>
                <div className='flex gap-5 bg-red-100 px-10 py-4 rounded-2xl justify-center items-center'>
                    <FontAwesomeIcon icon={faUtensils} className='text-[40px] text-red-600'/>
                    <div className='flex flex-col justify-center'>
                        <h3 className='font-bold'>20+</h3>
                        <p className='text-gray-700 text-[17px]'>Restaurant Partners</p>
                    </div>
                </div>

                <div className='flex gap-5 bg-red-100 px-10 py-4 rounded-2xl justify-center items-center'>
                    <FontAwesomeIcon icon={faUsers} className='text-[40px] text-red-600'/>
                    <div className='flex flex-col justify-center'>
                        <h3 className='font-bold'>1k+</h3>
                        <p className='text-gray-700 text-[17px]'>Happy Customers</p>
                    </div>
                </div>

                <div className='flex gap-5 bg-red-100 px-10 py-4 rounded-2xl justify-center items-center'>
                    <FontAwesomeIcon icon={faTruckFast} className='text-[40px] text-red-600'/>
                    <div className='flex flex-col justify-center'>
                        <h3 className='font-bold'>5k+</h3>
                        <p className='text-gray-700 text-[17px]'>Orders Delivered</p>
                    </div>
                </div>

                <div className='flex gap-5 bg-red-100 px-10 py-4 rounded-2xl justify-center items-center'>
                    <FontAwesomeIcon icon={faStar} className='text-[40px] text-red-600'/>
                    <div className='flex flex-col justify-center'>
                        <h3 className='font-bold'>4.3</h3>
                        <p className='text-gray-700 text-[17px]'>Average Rating</p>
                    </div>
                </div>
            </div>

            <div className='flex pl-20 gap-20 items-center mt-20'>
                <div className='w-[35%]'>
                    <img src={AboutStoryImage} alt="about story image" />
                </div>

                <div className='flex flex-col'>
                    <p className='font-bold text-[18px] w-fit text-red-700 bg-red-100 py-2 px-4 rounded-xl'>Our Story</p>
                    <h2 className='mt-3'>The FoodieWorld Journey</h2>
                    <p className='mt-5 text-[18px]'>We started with a simple idea - to make great food</p>
                    <p className='text-[18px]'>more accessible to everyone. Today, FoodieWorld connects</p>
                    <p className='text-[18px]'>food lovers with their favourite restaurants, offering a seamless</p>
                    <p className='text-[18px]'>and delightful food ordering experience</p>
                </div>
            </div>

            <div className='mt-20'>
                <div className='flex flex-col items-center'>
                    <h2 className='text-center'>Why Choose Us?</h2>
                    <div className='w-40 h-1 rounded-2xl bg-red-700 text-center mt-3'></div>
                </div>

                <div className='py-15 flex justify-evenly items-center'>
                    <div className='flex flex-col items-center w-80 py-4 bg-red-100 rounded-2xl'>
                        <FontAwesomeIcon icon={faBoltLightning} className='text-red-600 text-[40px]'/>
                        <h4 className='font-bold mt-3'>Fast Delivery</h4>
                        <p className='text-gray-600 mt-3'>Get your food delivered</p>
                        <p className='text-gray-600'>quickly and fresh.</p>
                    </div>

                    <div className='flex flex-col items-center w-80 py-4 bg-red-100 rounded-2xl'>
                        <FontAwesomeIcon icon={faCircleCheck} className='text-red-600 text-[40px]'/>
                        <h4 className='font-bold mt-3'>Trusted Restaurants</h4>
                        <p className='text-gray-600 mt-3'>Partnered with top-rated</p>
                        <p className='text-gray-600'>and hygienic restaurants.</p>
                    </div>

                    <div className='flex flex-col items-center w-80 py-4 bg-red-100 rounded-2xl'>
                        <FontAwesomeIcon icon={faTag} className='text-red-600 text-[40px]'/>
                        <h4 className='font-bold mt-3'>Exciting Offers</h4>
                        <p className='text-gray-600 mt-3'>Enjoy regular deals,</p>
                        <p className='text-gray-600'>discounts, and special offers.</p>
                    </div>

                    <div className='flex flex-col items-center w-80 py-4 bg-red-100 rounded-2xl'>
                        <FontAwesomeIcon icon={faHeadset} className='text-red-600 text-[40px]'/>
                        <h4 className='font-bold mt-3'>24x7 Support</h4>
                        <p className='text-gray-600 mt-3'>We're always here to</p>
                        <p className='text-gray-600'>help you.</p>
                    </div>
                </div>

                <div className='px-15 pt-10 pb-20 justify-center items-center'>
                    <div className='px-20 py-5 flex bg-red-100 justify-between rounded-3xl'>
                        <div className='flex flex-col'>
                            <h3>Our Mission</h3>
                            <div className='w-25 h-1 bg-red-600 rounded-full'></div>

                            <p className='mt-5 text-[17px] text-gray-600'>To deliver a convenient, reliable, and delightful food</p>
                            <p className='text-[17px] text-gray-600'>oredering experience the brings people and great food closer</p>
                        </div>

                        <div className='w-50'>
                            <img src={MissionImage} alt="mission image" className='rounded-2xl'/>
                        </div>
                    </div>
                </div>
            </div>

            {/*----------------------------------------------- Footer -------------------------------------------- */}

            <Footer />
        </div>
    )
}

export default About
