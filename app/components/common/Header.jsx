'use client'

import Link from "next/link";

export const Header = () => {

    const navLinks = [
        {
            id: 'nav-01',
            pathName: "Contact Us",
            path: "/contact"
        },
        {
            id: 'nav-02',
            pathName: "About",
            path: "/about"
        },
        {
            id: 'nav-03',
            pathName: "Products",
            path: "/products"
        }
    ]
    return (
        <header className="w-full h-[10%] bg-[#98cdecdf] rounded-lg flex">
            <h1 className="w-[40%] h-full mx-auto text-center flex justify-center items-center 
            text-[#f5eff1] font-medium text-4xl">
                <Link href={'/'}>
                    HEADER
                </Link>
            </h1>
            <li className="w-[60%] h-full flex justify-evenly items-center-safe text-2xl font-bold">
                {
                    navLinks.map(
                        navItem =>  <ul key={navItem.pathName} className="hover:underline">
                                        <Link href={navItem.path}>   
                                            {navItem.pathName}        
                                        </Link>
                                    </ul>
                    )
                }

            </li>
        </header>
    );
};