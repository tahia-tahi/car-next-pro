'use client'
import { signOut, useSession } from 'next-auth/react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Navbar() {

    const { data: session, status } = useSession()
    const navMenu = <>

        <li><Link href={'/'}>Home</Link></li>
        <li><Link href={'/about'}>About</Link></li>
        <li><Link href={'/service'}>Service</Link></li>
        <li><Link href={'/blog'}>Blog</Link></li>
        <li><Link href={'/content'}>Content</Link></li>


    </>

    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><a>Item 1</a></li>
                        <li>
                            <a>Parent</a>
                            <ul className="p-2">
                                <li><a>Submenu 1</a></li>
                                <li><a>Submenu 2</a></li>
                            </ul>
                        </li>
                        <li><a>Item 3</a></li>
                    </ul>
                </div>
                <Link href={'/'} className="">

                    <Image src={'/assets/logo.svg'} width={107} height={80}></Image>

                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {navMenu}
                </ul>
            </div>
            <div className="navbar-end ">

                {status == 'authenticated' ? (<>
                
                <li onClick={() => signOut()}>Log Out</li>
                </>) :
                    (
                        <div className='flex justify-center items-center gap-3.5'>
                            <Link className='btn bg-amber-600' href={'/login'}>Log In</Link>
                            <Link className='btn' href={'/register'}>Register</Link>
                        </div>
                    )}


                <a className="btn">Appointment</a>
            </div>
        </div>
    )
}
