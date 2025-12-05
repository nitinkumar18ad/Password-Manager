import React from 'react'
import { FaHeart } from 'react-icons/fa'

const Footer = () => {
    return (
        <div className='glass w-full text-white flex flex-col justify-center items-center py-4 mt-auto'>
            <div className="logo font-bold text-white text-lg mb-1">
                <span className='text-green-500'>&lt;</span>
                <span className='mx-1'>Pass</span>
                <span className='text-green-500'>Man/&gt;</span>
            </div>
            <div className='flex justify-center items-center text-sm text-slate-400'>
                Created with <FaHeart className='text-red-500 mx-1 animate-pulse' /> by Nitin Kumar
            </div>
        </div>
    )
}

export default Footer
