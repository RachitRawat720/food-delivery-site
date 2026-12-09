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
            
            <div className='px-10 pt-20 pb-10 flex flex-col gap-10'>
                <h3>Top Offers for You</h3>
                <div className='flex flex-wrap gap-14 w-full'>
                    <div className='w-110 h-60 bg-cover rounded-2xl pl-5 pt-10 flex flex-col gap-3' style={{backgroundImage: `url(${FlatRs150Offer})`}}>
                        <h3>Flat <span className='text-red-700'>Rs 150 OFF</span></h3>
                        <p className='font-medium text-[20px]'>On orders above Rs 499</p>
                        <Button className='rounded-3xl w-fit' hover='hover:scale-120 duration-200'>Claim Offer</Button>
                    </div>

                    <div className='w-110 h-60 bg-cover rounded-2xl pl-5 pt-10 flex flex-col gap-3' style={{backgroundImage: `url(${Buy1get1Offer})`}}>
                        <h3>Flat <span className='text-red-700'>Rs 150 OFF</span></h3>
                        <p className='font-medium text-[20px]'>On orders above Rs 499</p>
                        <Button className='rounded-3xl w-fit' hover='hover:scale-120 duration-200'>Claim Offer</Button>
                    </div>

                    <div className='w-110 h-60 bg-cover rounded-2xl pl-5 pt-10 flex flex-col gap-3' style={{backgroundImage: `url(${ThirtyPercentOffer})`}}>
                        <h3>Flat <span className='text-red-700'>Rs 150 OFF</span></h3>
                        <p className='font-medium text-[20px]'>On orders above Rs 499</p>
                        <Button className='rounded-3xl w-fit' hover='hover:scale-120 duration-200'>Claim Offer</Button>
                    </div>

                    <div className='w-110 h-60 bg-cover rounded-2xl pl-5 pt-10 flex flex-col gap-3' style={{backgroundImage: `url(${HdfcBankOffer})`}}>
                        <h3>Flat <span className='text-red-700'>Rs 150 OFF</span></h3>
                        <p className='font-medium text-[20px]'>On orders above Rs 499</p>
                        <Button className='rounded-3xl w-fit' hover='hover:scale-120 duration-200'>Claim Offer</Button>
                    </div>

                    <div className='w-110 h-60 bg-cover rounded-2xl pl-5 pt-10 flex flex-col gap-3' style={{backgroundImage: `url(${CashbackOffer})`}}>
                        <h3>Flat <span className='text-red-700'>Rs 150 OFF</span></h3>
                        <p className='font-medium text-[20px]'>On orders above Rs 499</p>
                        <Button className='rounded-3xl w-fit' hover='hover:scale-120 duration-200'>Claim Offer</Button>
                    </div>

                    <div className='w-110 h-60 bg-cover rounded-2xl pl-5 pt-10 flex flex-col gap-3' style={{backgroundImage: `url(${OrderAbove299Offer})`}}>
                        <h3>Flat <span className='text-red-700'>Rs 150 OFF</span></h3>
                        <p className='font-medium text-[20px]'>On orders above Rs 499</p>
                        <Button className='rounded-3xl w-fit' hover='hover:scale-120 duration-200'>Claim Offer</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Offers
