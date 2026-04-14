import Image from "next/image";

const InputBlock = () => {
    return (  <div className="relative min-w-65 grow">
        <input type="text" placeholder="Search for a product" className="w-full rounded p-2 outline outline-pink-300 text-base focus:bg-pink-400 "/>
        <button className="absolute top-2 right-2 cursor-pointer">
        <Image src="/search.svg" alt="search" width={24} height={24}/>
      </button>
    </div>  )
}

export default InputBlock;