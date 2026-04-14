import Logo from "./Logo";
import Search from "./Search";
import UserBlock from "./UserBlock";

const Header = () => {
    return (<header className="bg-linear-65 from-pink-500 to-purple-700 w-full text-white flex flex-col md:flex-row md:gap-y-5 xl:gap-y-7 md:gap-10 md:p-2 justify-center">
        <div className="flex flex-row gap-4 xl:gap-10 py-2 px-4 items-center">
            <Logo />
            <Search />
        </div>
        <UserBlock />
    </header>)
}

export default Header;