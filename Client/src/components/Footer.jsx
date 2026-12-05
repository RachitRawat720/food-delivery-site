import React from 'react'
import logo1 from '../assets/images/logo1.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faInstagram, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons'

const Footer = () => {
    return (
        <div className='bg-[#0d2541] flex justify-between p-10 px-30'>
            <div className='flex flex-col gap-4'>
                <div className='flex gap-2 justify-center items-center'>
                    <img src={logo1} alt="logo" className='h-18 w-23 rounded-md'/>
                    <h3 className='text-white'>Foodie<span className='text-[#dc6601]'>World</span></h3>
                </div>
                <h4 className='text-gray-200 text-[17px] ml-5'>Good Food Brings People Together</h4>
                <div className='flex gap-8 ml-5'>
                    <FontAwesomeIcon icon={faFacebook} className='text-white text-[24px]'/>
                    <FontAwesomeIcon icon={faInstagram} className='text-white text-[24px]'/>
                    <FontAwesomeIcon icon={faTwitter} className='text-white text-[24px]'/>
                    <FontAwesomeIcon icon={faYoutube} className='text-white text-[24px]'/>
                </div>
            </div>

            <div className='flex flex-col gap-1 justify-center items-center'>
                <h4 className='text-white'>Quick Links</h4>
                <p className='text-gray-200 mt-4 hover:cursor-pointer hover:underline'>Home</p>
                <p className='text-gray-200 hover:cursor-pointer hover:underline'>Restaurant</p>
                <p className='text-gray-200 hover:cursor-pointer hover:underline'>Offers</p>
                <p className='text-gray-200 hover:cursor-pointer hover:underline'>About us</p>
            </div>

            <div className='flex flex-col gap-1 justify-center items-center'>
                <h4 className='text-white'>Help & Support</h4>
                <p className='text-gray-200 mt-4 hover:cursor-pointer hover:underline'>FAQs</p>
                <p className='text-gray-200 hover:cursor-pointer hover:underline'>Contact us</p>
                <p className='text-gray-200 hover:cursor-pointer hover:underline'>Terms & Conditions</p>
                <p className='text-gray-200 hover:cursor-pointer hover:underline'>Privacy Policy</p>
            </div>
        </div>
    )
}

export default Footer
