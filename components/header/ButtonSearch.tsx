import Image from "next/image";

const ButtonSearch = () => {
    return (<button className="bg-pink-600 hover:bg-pink-400 active:opacity-65  hidden  md:flex w-10 p-2 gap-4 lg:w-35 cursor-pointer duration-200 rounded">
        <Image src="/menu-svg.svg" alt="menu" width={24} height={24} className="hidden md:block" />
        <span className="text-lg hidden lg:block">Products</span>
    </button>)
}

export default ButtonSearch;