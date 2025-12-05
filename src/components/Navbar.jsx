import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'

const Navbar = () => {
  return (
    <nav className='glass sticky top-0 z-50 text-white'>
      <div className="mycontainer flex justify-between items-center px-4 py-4 h-16">

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="logo font-bold text-white text-2xl flex items-center gap-1 cursor-pointer"
        >
          <span className='text-green-500 text-3xl'>&lt;</span>
          <span className='neon-text tracking-wider'>Pass</span>
          <span className='text-green-500 neon-text tracking-wider'>Man/&gt;</span>
        </motion.div>

        <motion.a
          href="https://github.com"
          target="_blank"
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 8px rgb(34, 197, 94)" }}
          whileTap={{ scale: 0.95 }}
          className='text-white bg-green-600/20 border border-green-500/50 hover:bg-green-600/40 backdrop-blur-md px-4 py-2 rounded-full flex justify-between items-center gap-2 transition-all'
        >
          <FaGithub className='text-xl' />
          <span className='font-bold text-sm'>GitHub</span>
        </motion.a>
      </div>
    </nav>
  )
}

export default Navbar