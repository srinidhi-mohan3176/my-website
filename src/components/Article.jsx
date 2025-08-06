import React from 'react'

const Article = () =>{
    return(
        <article className='container mx-auto p-6'>
            <h2 className='text-2xl font-bold pb-5 text-center'>Latest News</h2>
            <div className='flex shadow-2xl bg-white p-4 rounded-b-lg'>
                <img className="rounded-lg w-auto" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQH41aVG76krM8axGOxgeE0cd6L9TXvCwoAw&s" alt="" />
                <div className='ml-4'>
                    <h2 className='text-xl font-semibold'>Vite is Revolutionzing Frontend</h2>
                    <p className='text-gray-600 mt-4'>Vite is a next-gen frontend tool that delivers fast development.</p>
                </div>
            </div>
        </article>
    );
}

export default Article