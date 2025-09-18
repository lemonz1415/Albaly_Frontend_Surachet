"use client"

import { StarIcon } from "@heroicons/react/24/solid";

export default function Topbar() { 

    return (
        <div className="bg-white text-[#1E293D] flex flex-row items-center justify-between text-lg font-medium fixed top-0 shadow-md z-50 sm:px-4 md:px-8 px-4 sm:py-2 md:py-2 py-4 
        xl:left-1/6 sm:left-36 md:left-[10.5rem] lg:left-1/6  left-24
        xl:w-5/6 lg:w-5/6 md:w-[calc(100%-10.5rem)] sm:w-[calc(100%-9rem)] w-[calc(100%-6rem)]">
        <span className="text-xl font-bold">Albary Insights</span>

        <div className="flex flex-row">
        <button className="flex flex-row gap-2 mx-4 bg-[#F2F4F6] rounded-md px-3 items-center text-base">
            <span><StarIcon className="size-4"/></span>
            <span>Star</span>
        </button>

        <button className="bg-blue-500 rounded-full p-2 px-2.5 text-white text-center text-base font-semibold">
            <span>JD</span>
        </button>
        </div>
        </div>
    )
}