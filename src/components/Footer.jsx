import React from 'react'

const Footer = () => {
    return(
       
        <footer className='bg-gray-900 text-white text-center py-10'>
            <p>Trends 2025 Mywebsite.All Rights  Reserved.</p>
        <div className='flex justify-center space-x-2'>
            <a href="#" className='text-blue-400 hover:text-blue-600'>Facebook</a>
            <a href="#" className='text-blue-400 hover:text-blue-600'>twitter</a>
            <a href="#" className='text-blue-400 hover:text-blue-600'>Instagram</a>
        </div>
        </footer>
       
    );
}

export default Footer;