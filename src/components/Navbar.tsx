import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div>
        <Link href="/">Home</Link>
        <Link href="/about">About me</Link>
        <Link href="/contact">Contact me</Link>
    </div>
  )
}

export default Navbar