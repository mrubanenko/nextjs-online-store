import Image from "next/image";

const Profile = () => {
    return (<div className="ml-6 p-2 flex flex-1 justify-end items-center">
        <Image src="/profile.svg" alt="pforile" width={40} height={40} className="min-w-10 min-h-10" />
        <p className="hidden xl:block cursor-pointer p-2.5">Mark</p>
        <button></button>
    </div>
    )
}

export default Profile;