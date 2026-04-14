import TopMenu from "./TopMenu";
import Profile from "./Profile";

const UserBlock = () => {
    return (<div className="bg-purple-500 md:bg-inherit h-14 md:h-auto fixed bottom-0 left-0 right-0 md:relative flex flex-row justify-between items-center w-full lg:w-0.5 px-4 py-2 text-xs">
        <TopMenu />
        <Profile />
    </div>)
}

export default UserBlock;