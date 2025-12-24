import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-gray-900 text-white shadow-md'>
      <div className="max-w-5xl mx-auto flex justify-between items-center px-4 py-4">

        <div className="logo font-bold text-2xl text-orange-400">
          PassKeep
        </div>
        <ul>
          <li className='flex gap-4 text-orange-400'>
            <a className='hover:font-bold' href="/">Home</a>
            <a className='hover:font-bold' href="#">About</a>
            <a className='hover:font-bold' href="#">Contact</a>
          </li>
        </ul>
        
      </div>
    </nav>
  )
}

export default Navbar
