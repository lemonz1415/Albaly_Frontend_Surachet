"use client"

import { HomeIcon, ChartPieIcon, ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/solid";
import { useRouter, usePathname } from "next/navigation";

export default function Sidebar() {
    
    const router = useRouter();
    const pathname = usePathname();

      const menu = [
    { name: "Overview", icon: HomeIcon, path: "/overview" },
    { name: "Insights", icon: ChartPieIcon, path: "/insights" },
  ];


    return ( 
    <div className="fixed top-0 left-0 min-h-full bg-[#1c293a] text-white z-50 shadow-md flex flex-col justify-between transition-all duration-300
        xl:w-1/6 lg:w-1/6 md:w-42 sm:w-36 w-24">
    
    <button onClick={ () => router.push("/")} className="text-xl font-bold mx-5 my-4 sm:mx-auto sm:my-6 text-center"> 
        <span className="hidden sm:inline px-2">Albaly Insights</span>
        <span className="sm:hidden text-2xl">AI</span>
    </button>
    
    <div className="flex flex-col gap-1 mt-4">
        {menu.map((item) => {

        const Icon = item.icon;
        const isActive = pathname === item.path;

          return (
            <button
              key={item.name}
              onClick={() => router.push(item.path)}
              className={`
                flex flex-row gap-3 sm:px-4 sm:py-4 sm:justify-start md:px-8
                ${isActive ? "bg-white/20 border-l-4 border-blue-500" : "hover:bg-white/10"}
                justify-center px-0 py-6`}
            >
              <span><Icon className="sm:size-6 size-8 text-white"/></span>
              <span className="hidden sm:inline ">{item.name}</span>
            </button>
          )
        })}
      </div>

    <button className="flex flex-row gap-3 mx-4 bg-blue-500 justify-center rounded-md p-2 mt-auto mb-4">
            <span><ArrowRightStartOnRectangleIcon className="sm:size-6 size-8 text-white"/></span>
            <span className="hidden sm:inline">Logout</span>
    </button>

    </div>
    )
}