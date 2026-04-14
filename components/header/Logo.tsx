import Link from "next/link";
import Image from "next/image";

const Logo = () => {
    return (
        <Link href="/" className="flex flex-row gap-3 items-center cursor-pointer">
            <div className="relative w-10 h-8 md:w-12 md:h-10 xl:w-10 xl:h-8">
                <Image src="/letter-t-svgrepo-com.svg" alt="logo" fill />
            </div>
            <div className="relative hidden xl:block text-lg font-semibold tracking-wide">TECHNEXT</div>
        </Link>)
}

export default Logo;