import React from 'react'

const Header = () =>{
    return(
        <header
        className="h-96 bg-cover bg-center flex items-center justify-center text-white"
        style={{
                    backgroundImage:"url('https://cdn.pixabay.com/photo/2016/10/11/21/43/geometric-1732847_1280.jpg')"
        }}      
        
        
        >
            <h1 className='text-4xl font-bold bg-black/50 p-4 rounded-lg backdrop-blur-sm'>🚀 Welcome to My Website</h1>
        </header>
    );
}

export default Header