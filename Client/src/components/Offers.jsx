import OffersHeadingImage from '../assets/images/OffersPage/OffersHeadingImage.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import Button from './Button'
import FlatRs150Offer from '../assets/images/OffersPage/FlatRs150Offer.png'
import Buy1get1Offer from '../assets/images/OffersPage/Buy1get1Offer.png'
import CashbackOffer from '../assets/images/OffersPage/CashbackOffer.png'
import HdfcBankOffer from '../assets/images/OffersPage/HdfcBankOffer.png'
import OrderAbove299Offer from '../assets/images/OffersPage/OrderAbove299Offer.png'
import ThirtyPercentOffer from '../assets/images/OffersPage/ThirtyPercentOffer.png'
import Footer from './Footer.jsx'

const Offers = () => {
    return (
        <div>
            
            {/* --------------------------------- header section ----------------------- */}

            <div className='h-80 bg-cover flex flex-col pt-10 pl-40' style={{backgroundImage: `url(${OffersHeadingImage})`}}>
                <Button bgColor='bg-[#1E6F50]' className='w-fit text-[20px] rounded-2xl' >
                    Special Offers
                </Button>
                <h1 className='text-white text-[70px]'>Flat <span className='text-[#fcfc33]'>50% OFF</span></h1>
                <h4 className='text-white font-semibold text-[30px]'>On Your first food order</h4>
                <Button bgColor='bg-white' textColor='text-black' className='w-fit rounded-3xl mt-6 duration-200' hover="hover:scale-120"> 
                    Order Now
                    <FontAwesomeIcon icon={faArrowRight} />
                </Button>
            </div>
            
            {/* ------------------------------------ Offers section ----------------------------- */}
            
            <div className='px-10 py-20 flex flex-col gap-10'>
                <h2>Top Offers for You</h2>
                <div className='flex flex-wrap gap-y-20 gap-x-14 w-full pt-5'>
                    <div className='w-110 h-60 bg-cover rounded-2xl pl-5 pt-10 flex flex-col gap-3
                    hover:-translate-y-10 duration-200 shadow-lg shadow-gray-700 hover:shadow-black hover:shadow-xl'
                    style={{backgroundImage: `url(${FlatRs150Offer})`}}>
                        <h3>Flat <span className='text-red-700'>Rs 150 OFF</span></h3>
                        <p className='font-medium text-[20px]'>On orders above Rs 499</p>
                        <Button className='rounded-3xl w-fit' hover='hover:scale-120 duration-200'>Claim Offer</Button>
                    </div>

                    <div className='w-110 h-60 bg-cover rounded-2xl pl-10 pt-5 flex flex-col 
                    hover:-translate-y-10 duration-200 shadow-lg shadow-gray-700 hover:shadow-black hover:shadow-xl' 
                    style={{backgroundImage: `url(${Buy1get1Offer})`}}>
                        <h3>Buy 1 Get 1</h3>
                        <h2 className='text-[#612fb0]'>FREE</h2>
                        <p className='font-medium text-[18px]'>On selected items</p>
                        <Button className='rounded-3xl w-fit flex gap-2 items-center mt-3' hover='hover:scale-120 duration-200' bgColor='bg-[#612fb0]'>
                            Order Now
                            <FontAwesomeIcon icon={faArrowRight} />
                        </Button>
                    </div>

                    <div className='w-110 h-60 bg-cover rounded-2xl pl-10 pt-10 flex flex-col 
                    hover:-translate-y-10 duration-200 shadow-lg shadow-gray-700 hover:shadow-black hover:shadow-xl' 
                    style={{backgroundImage: `url(${ThirtyPercentOffer})`}}>
                        <h3 className='text-[#227232]'>Flat 30% OFF</h3>
                        <p className='font-medium text-[20px] mt-3'>On food from</p>
                        <p className='font-medium text-[20px]'>Top Restaurants</p>
                        <Button className='rounded-3xl w-fit flex gap-2 items-center mt-3' hover='hover:scale-120 duration-200' bgColor='bg-[#227232]'>
                            Explore Deals
                            <FontAwesomeIcon icon={faArrowRight} />
                        </Button>
                    </div>

                    <div className='w-110 h-60 bg-cover rounded-2xl pl-5 pt-10 flex flex-col 
                    hover:-translate-y-10 duration-200 shadow-lg shadow-gray-700 hover:shadow-black hover:shadow-xl' 
                    style={{backgroundImage: `url(${HdfcBankOffer})`}}>
                        <h3>Extra <span className='text-[#438da6]'>20% OFF</span></h3>
                        <p className='font-medium text-[20px] mt-3'>with HDFC Bank Cards</p>
                        <Button className='rounded-3xl w-fit flex gap-2 items-center mt-3' hover='hover:scale-120 duration-200' bgColor='bg-[#438da6]'>
                            View Offer
                            <FontAwesomeIcon icon={faArrowRight} />
                        </Button>
                    </div>

                    <div className='w-110 h-60 bg-cover rounded-2xl pl-5 pt-10 flex flex-col gap-3 
                    hover:-translate-y-10 duration-200 shadow-lg shadow-gray-700 hover:shadow-black hover:shadow-xl' 
                    style={{backgroundImage: `url(${CashbackOffer})`}}>
                        <h3><span className='text-red-700'>Rs 100</span> Cashback</h3>
                        <p className='font-medium text-[20px]'>Via PhonePe Wallet</p>
                        <Button className='rounded-3xl w-fit flex gap-2 items-center mt-3' hover='hover:scale-120 duration-200' bgColor='bg-[#7F00FF]'>
                            Know More
                            <FontAwesomeIcon icon={faArrowRight} />
                        </Button>
                    </div>

                    <div className='w-110 h-60 bg-cover rounded-2xl pl-10 pt-10 flex flex-col gap-3 
                    hover:-translate-y-10 duration-200 shadow-lg shadow-gray-700 hover:shadow-black hover:shadow-xl' 
                    style={{backgroundImage: `url(${OrderAbove299Offer})`}}>
                        <h3 className='text-red-800'>Free Delivery</h3>
                        <p className='font-medium text-[20px]'>On orders above Rs 299</p>
                        <Button className='rounded-3xl w-fit flex gap-2 items-center mt-3' hover='hover:scale-120 duration-200' bgColor='bg-red-700'>
                            Know More
                            <FontAwesomeIcon icon={faArrowRight} />
                        </Button>
                    </div>
                </div>
            </div>

            {/* ---------------------------------------------------------------- Footer ----------------------------------------------------------------------------- */}

            <Footer />
        </div>
    )
}

export default Offers
