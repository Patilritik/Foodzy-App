import { useState } from 'react'
import Button from '../button/Button'
import { NavLink } from 'react-router-dom'
import Cart from '../Cart/Cart'
import { useDispatch, useSelector } from 'react-redux'
import { change } from '../../../Redux/Slices/ProductSlice'


function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const cartDisplay = useSelector((state) => state.Product.value)
    const dispatch = useDispatch();
    const cartItemQty = useSelector((state) => state.CartItem.cart);
    const cartItemCount = cartItemQty.reduce((count, item) => count + item.quantity, 0)

    return (
        <>
            <div class="font-slabo flex flex-wrap font-bold bg-gray-800 border-b-2 border-gray-700 ">

                {/* <!-- navbar --> */}
                <nav class="flex justify-between bg-transparent text-white w-full">
                    <div class="px-3 sm:px-5 xl:px-12 py-4 sm:py-6 flex w-full flex-wrap items-center justify-between">
                        {/* <a class="text-3xl font-bold font-heading flex " href="#">
                            <img class="h-9" src="/Header Images/beef large.png" alt="logo" />
                            <h1 NavLink to="/index.html" className='ml-3 font-slabo text-yellow-400'>Foodzy</h1>
                        </a>
                        
                        */}

                        <NavLink to="/" className="flex items-center text-3xl">
                            <img
                                src="/Header Images/beef large.png"
                                alt="Foodzy Logo"
                                className="w-12 h-10"
                            />

                            <h1 className="ml-3 font-slabo text-yellow-400">
                                Foodzy
                            </h1>
                            </NavLink>
                        <button
                            type='button'
                            className='lg:hidden inline-flex items-center justify-center rounded p-2 text-white hover:text-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400'
                            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                            aria-expanded={isMenuOpen}
                            aria-controls='primary-navigation'
                            onClick={() => setIsMenuOpen((open) => !open)}
                        >
                            <svg aria-hidden='true' className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                {isMenuOpen ? (
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12' />
                                ) : (
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16' />
                                )}
                            </svg>
                        </button>
                        {/* <!-- Nav Links --> */}
                        <ul
                            id='primary-navigation'
                            className={`${isMenuOpen ? 'flex' : 'hidden'} flex-col justify-center gap-y-3 w-full pt-4 text-sm sm:text-base font-heading lg:flex lg:w-auto lg:flex-row lg:pt-0 lg:px-4 lg:mx-auto lg:space-x-12 lg:gap-y-0 lg:gap-x-0`}
                        >
                            <li><NavLink to="" onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `hover:text-yellow-400 duration-500 ${isActive ? "text-yellow-400" : ""}`} >Home</NavLink></li>
                            <li><NavLink to="/About" onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `hover:text-yellow-400 duration-500 ${isActive ? "text-yellow-400" : ""}`} >About</NavLink></li>
                            <li><NavLink to="/Our Menu" onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `hover:text-yellow-400 duration-500 ${isActive ? "text-yellow-400" : ""}`} >Our Menu</NavLink></li>
                            <li><NavLink to="/Food Gallary" onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `hover:text-yellow-400 duration-500 ${isActive ? "text-yellow-400" : ""}`} >Food Gallary</NavLink></li>
                            <li><NavLink to="/Contact" onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `hover:text-yellow-400 duration-500 ${isActive ? "text-yellow-400" : ""}`} >Contact</NavLink></li>

                        </ul>
                        {/* <!-- Header Icons --> */}
                        <div class="flex items-center justify-center space-x-5 w-full pt-3 xl:w-auto xl:pt-0">
                            <a class="hover:text-gray-200" href="#">
                                {/* <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg> */}
                            </a>
                            <button
                                type='button'
                                aria-label={`Open cart, ${cartItemCount} ${cartItemCount === 1 ? 'item' : 'items'}`}
                                className='relative flex items-center cursor-pointer text-white transition-colors duration-500 hover:text-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400'
                                onClick={() => dispatch(change())}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                                {cartItemCount > 0 && (
                                    <span className='absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-yellow-500 px-1 text-xs font-bold leading-none text-gray-900'>
                                        {cartItemCount > 99 ? '99+' : cartItemCount}
                                    </span>
                                )}
                            </button>
                            <Button />

                        </div>
                            {cartDisplay === true ? <Cart /> : ""}
                    </div>





                    {/* <!-- Responsive navbar --> */}
                    {/* <a class="xl:hidden  flex mr-6 items-center " href="#">
                            <svg xmlns="http://www.w3.org/2000/svg" class=" h-6 w-6 hover:text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span class="flex absolute -mt-5 ml-4">
                                <span class="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-pink-400 opacity-75"></span>
                                <span class="relative inline-flex rounded-full h-3 w-3 bg-pink-500">
                                </span>
                            </span>
                        </a>
                        <span class=" navbar-burger self-center mr-12 " >
                            <svg xmlns="http://www.w3.org/2000/svg" class="xl:hidden h-6 w-6 hover:text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </span> */}
                </nav>

            </div>

        </>
    )
}

export default Header
