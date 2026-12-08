import PizzaPalace from '../assets/images/RestaurantPageImages/PizzaPalace.png'
import BurgerHub from '../assets/images/RestaurantPageImages/BurgerHub.png'
import BiryaniHouse from '../assets/images/RestaurantPageImages/BiryaniHouse.png'
import SpiceVilla from '../assets/images/RestaurantPageImages/SpiceVilla.png'
import TandoorTreats from '../assets/images/RestaurantPageImages/TandoorTreats.png'
import ChinaTown from '../assets/images/RestaurantPageImages/ChinaTown.png'
import SouthSpice from '../assets/images/RestaurantPageImages/SouthSpice.png'
import PastaPoint from '../assets/images/RestaurantPageImages/PastaPoint.png'
import ChaiTime from '../assets/images/RestaurantPageImages/ChaiTime.png'

const restaurants = [

    {
        id: 1,
        name: "Pizza Palace",
        cuisine: ["Italian", "Fast Food"],
        rating: 4.5,
        deliveryTime: 30,
        deliveryFee: 0,
        image: PizzaPalace,
    },
    {
        id: 2,
        name: "Burger Hub",
        cuisine: ["American", "Fast Food"],
        rating: 4.2,
        deliveryTime: 35,
        deliveryFee: 40,
        image: BurgerHub,
    },
    {
        id: 3,
        name: "Biryani House",
        cuisine: ["North Indian", "Mughlai"],
        rating: 4.7,
        deliveryTime: 45,
        deliveryFee: 0,
        image: BiryaniHouse,
    },
    {
        id: 4,
        name: "Spice Villa",
        cuisine: ["North Indian", "Chinese", "Tandoor"],
        rating: 4.0,
        deliveryTime: 30,
        deliveryFee: 30,
        image: SpiceVilla,
    },
    {
        id: 5,
        name: "Tandoor Treats",
        cuisine: ["North Indian", "Tandoor"],
        rating: 3.9,
        deliveryTime: 40,
        deliveryFee: 0,
        image: TandoorTreats,
    },
    {
        id: 6,
        name: "China Town",
        cuisine: ["Chinese", "Asian", "Fast Food"],
        rating: 4.3,
        deliveryTime: 25,
        deliveryFee: 30,
        image: ChinaTown,
    },
    {
        id: 7,
        name: "South Spice",
        cuisine: ["South Indian", "Vegetarian"],
        rating: 4.4,
        deliveryTime: 30,
        deliveryFee: 0,
        image: SouthSpice,
    },
    {
        id: 8,
        name: "Pasta Point",
        cuisine: ["Italian", "Continental"],
        rating: 3.8,
        deliveryTime: 40,
        deliveryFee: 40,
        image: PastaPoint,
    },
    {
        id: 9,
        name: "Chai Time",
        cuisine: ["Snacks", "Street Food"],
        rating: 4.2,
        deliveryTime: 20,
        deliveryFee: 20,
        image: ChaiTime,
    }
]

export default restaurants;
