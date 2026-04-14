import Image from "next/image";

const TopMenu = () => {
    return (
    <ul className="flex flex-row items-end gap-x-6">
        <li className="flex flex-col items-center gap-2.5 md:hidden w-11 cursor-pointer">
            <Image src="/menu-svg.svg" alt="menu" width={24} height={24} className="object-contain w-6 h-6"/>
            <span>Menu</span>
        </li>
        <li className="flex flex-col items-center gap-2.5 w-11 cursor-pointer">
            <Image src="/like.svg" alt="like" width={24} height={24} className="object-contain w-6 h-6"/>
            <span>Favorite</span>
        </li>
        <li className="flex flex-col items-center gap-2.5  w-11 cursor-pointer">
            <Image src="/package.svg" alt="package" width={24} height={24} className="object-contain w-6 h-6"/>
            <span>Orders</span>
        </li>
        <li className="flex flex-col items-center gap-2.5 w-11 cursor-pointer">
            <Image src="/cart.svg" alt="cart" width={24} height={24} className="object-contain w-6 h-6"/>
            <span>Cart</span>
        </li>
    </ul>)
}

export default TopMenu;