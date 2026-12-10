import { LogOut } from "lucide-react"
import LogoImage from "../assets/icons/logo.png"
import { NavLink } from "react-router-dom"
import type { TypeconfigSidebar } from "../config/configSidebar"

export default function AsidebarCompoents({ ConfigSidebar }: TypeconfigSidebar) {
    async function hanleLogout() {
        const token : string = sessionStorage.getItem("token")!;
        try {
            if(token) {
                sessionStorage.removeItem(token)
            }else{
                console.log("ada kendala saat logout data")
            }
        } catch (error) {
            return console.log(error)
        }
    }
    const email = sessionStorage.getItem("email")
    return (
        <aside className=" hidden md:flex flex-col bg-black absolute top-36 h-96 px-2 py-4 w-14 left-8 rounded-md justify-between">
            <div className="bg-primary rounded-sm">
                <img src={LogoImage} alt="fotoLogo" />
            </div>
            <div>
                <ul className="flex flex-col space-y-6 justify-center items-center">
                    {ConfigSidebar.map((item) => {
                        const IconItem = item.icon;
                        return (
                            <li key={item.id}>
                                <NavLink to={item.linkhref} className={({ isActive }) =>
                                    `cursor-pointer  ${isActive ? "text-primary border-t-4 border-primary py-2" : "text-gray-400"} cursor-pointer flex flex-col space-y-2`}>
                                    <IconItem />
                                </NavLink>
                            </li>
                        )
                    })}
                </ul>
            </div>

            <div className="border-t-2 border-gray-600 py-2">
                <ul className="flex flex-col space-y-6 justify-center items-center">
                    <li>
                        <div className="bg-yellow-300 px-2 py-2 rounded-sm text-sm font-bold text-black uppercase">
                            {email?.slice(0, 2)}
                        </div>
                    </li>
                    <li className=" text-gray-400">
                        <button type="submit" onClick={hanleLogout} className="cursor-pointer hover:text-primary">
                            <LogOut />
                        </button>
                    </li>
                </ul>
            </div>
        </aside>
    )
}