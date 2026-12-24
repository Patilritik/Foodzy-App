import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { change } from '../../../Redux/Slices/ProductSlice'
import {
    decrementCartQty,
    incrementCartQty,
    removeFromCart,
} from '../../../Redux/Slices/CartItemSlice'

export default function Cart() {
    const dispatch = useDispatch()
    const display = useSelector((state) => state.CartItem.cart)
    const [checkoutMessage, setCheckoutMessage] = useState('Continue to Checkout')
    const closeButtonRef = useRef(null)

    const itemCount = display.reduce((count, item) => count + item.quantity, 0)
    const subtotal = display.reduce((total, item) => {
        const price = Number(String(item.price).replace(/[^0-9.-]/g, ''))
        return total + price * item.quantity
    }, 0)

    const closeCart = () => dispatch(change())

    useEffect(() => {
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        closeButtonRef.current?.focus()

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                dispatch(change())
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        return () => {
            document.body.style.overflow = previousOverflow
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [dispatch])

    const checkoutHandler = () => {
        setCheckoutMessage('Sorry, checkout is not available yet')
        setTimeout(() => setCheckoutMessage('Continue to Checkout'), 4000)
    }

    return (
        <>
            <button
                type='button'
                aria-label='Close cart'
                aria-hidden='true'
                tabIndex='-1'
                className='fixed inset-0 z-40 cursor-default bg-black/50'
                onClick={closeCart}
            />
            <aside
                role='dialog'
                aria-modal='true'
                aria-labelledby='cart-title'
                className='fixed right-0 top-0 z-50 flex h-screen h-[100dvh] w-full max-w-xl flex-col bg-white text-gray-900 shadow-2xl slide-right sm:w-8/12 lg:w-5/12 xl:w-4/12'
            >
                <header className='flex items-center justify-between border-b border-gray-200 px-5 py-4 sm:px-6'>
                    <div>
                        <h2 id='cart-title' className='text-2xl font-bold'>Your cart</h2>
                        <p className='mt-1 text-sm text-gray-500'>
                            {itemCount} {itemCount === 1 ? 'item' : 'items'}
                        </p>
                    </div>
                    <button
                        ref={closeButtonRef}
                        type='button'
                        aria-label='Close cart'
                        onClick={closeCart}
                        className='flex h-10 w-10 items-center justify-center rounded-full text-2xl text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500'
                    >
                        &times;
                    </button>
                </header>

                {display.length === 0 ? (
                    <div className='flex flex-1 flex-col items-center justify-center px-6 text-center'>
                        <div className='mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-400'>
                            <svg aria-hidden='true' className='h-8 w-8' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' d='M3 3h2l.4 2M7 13h10l4-8H5.4M7 13 5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17m0 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8 2a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z' />
                            </svg>
                        </div>
                        <h3 className='text-lg font-semibold'>Your cart is empty</h3>
                        <p className='mt-2 max-w-xs text-sm text-gray-500'>Add something delicious and it will show up here.</p>
                        <button
                            type='button'
                            onClick={closeCart}
                            className='mt-6 rounded-md bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2'
                        >
                            Continue shopping
                        </button>
                    </div>
                ) : (
                    <>
                        <div className='flex-1 space-y-3 overflow-y-auto p-4 sm:p-6'>
                            {display.map((item) => (
                                <article key={item.id} className='flex gap-4 rounded-lg border border-gray-200 p-3 sm:p-4'>
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className='h-20 w-20 shrink-0 rounded-md object-cover sm:h-24 sm:w-24'
                                    />
                                    <div className='flex min-w-0 flex-1 flex-col justify-between'>
                                        <div className='flex items-start justify-between gap-3'>
                                            <div className='min-w-0'>
                                                <h3 className='truncate font-semibold text-gray-900'>{item.name}</h3>
                                                <p className='mt-1 text-sm font-medium text-gray-600'>{item.price} USD</p>
                                            </div>
                                            <button
                                                type='button'
                                                onClick={() => dispatch(removeFromCart(item))}
                                                className='shrink-0 text-sm text-gray-500 underline-offset-2 hover:text-red-600 hover:underline focus:outline-none focus:ring-2 focus:ring-red-500'
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <div className='mt-3 flex items-center justify-between gap-3'>
                                            <div className='inline-flex items-center rounded-md border border-gray-300'>
                                                <button
                                                    type='button'
                                                    aria-label={`Decrease ${item.name} quantity`}
                                                    disabled={item.quantity <= 1}
                                                    onClick={() => dispatch(decrementCartQty(item.id))}
                                                    className='flex h-9 w-9 items-center justify-center rounded-l-md text-lg font-medium hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300'
                                                >
                                                    &minus;
                                                </button>
                                                <span aria-live='polite' className='min-w-9 px-2 text-center text-sm font-semibold'>
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type='button'
                                                    aria-label={`Increase ${item.name} quantity`}
                                                    onClick={() => dispatch(incrementCartQty(item.id))}
                                                    className='flex h-9 w-9 items-center justify-center rounded-r-md text-lg font-medium hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500'
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <p className='text-sm font-semibold text-gray-900'>
                                                ${(Number(String(item.price).replace(/[^0-9.-]/g, '')) * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <footer className='border-t border-gray-200 bg-white p-4 sm:p-6'>
                            <div className='mb-4 flex items-center justify-between text-base font-semibold'>
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)} USD</span>
                            </div>
                            <button
                                type='button'
                                className='w-full rounded-md bg-red-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2'
                                onClick={checkoutHandler}
                            >
                                {checkoutMessage}
                            </button>
                            <p className='mt-3 text-center text-xs text-gray-500'>Shipping and taxes calculated at checkout.</p>
                        </footer>
                    </>
                )}
            </aside>
        </>
    )
}
