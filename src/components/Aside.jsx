import React from 'react'
import { 
    FaBook,FaReact,FaRocket
 } from "react-icons/fa"
const link = [
    {
        name:"Vite Documentation",
        icon:<FaBook/>,
        href:"#",
    },
    {
        name:"React Guide",
        icon:<FaReact/>,
        href:"#",
    },
    {
        name:"Frontend Trends",
        icon:<FaRocket/>,
        href:"#",
    },

];
const Aside = () =>{
    return(
        <aside className='conatiner bg-gray-100 rounded shadow-md p-5'>
            <h2 className='text-xl font-bold'>Related link</h2>
            <ul className='space-y-2 mt-2'>
                {link.map((link) => (
                <li><a href="" className='flex items-center text-blue-800 gap-1 hover:underline'>{link.icon} {link.name}</a></li>
                ))}
            </ul>
        </aside>
    );
}

export default Aside