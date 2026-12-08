import OffersHeadingImage from '../assets/images/OffersPage/OffersHeadingImage.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import Button from './Button'

const Offers = () => {
    return (
        <div>
            <div className='h-80 bg-cover flex flex-col pt-10 pl-30' style={{backgroundImage: `url(${OffersHeadingImage})`}}>
                <Button bgColor='bg-[#1E6F50]' className='w-fit text-[20px] rounded-2xl' >
                    Special Offers
                </Button>
                <h1 className='text-white mt-4'>Flat <span className='text-[#fcfc33]'>50% OFF</span></h1>
                <h4 className='text-white font-semibold text-[24px]'>On Your first food order</h4>
                <Button bgColor='bg-white' textColor='text-black' className='w-fit rounded-3xl mt-6 duration-200' hover="hover:scale-120"> 
                    Order Now
                    <FontAwesomeIcon icon={faArrowRight} />
                </Button>
            </div>
        </div>
    )
}

export default Offers
