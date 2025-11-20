"use client";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";
import { useState } from "react";

export default function Navbar() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  const NavLinks = () => (
    <>
      <Link href="/home" className="text-[14px] font-medium text-[#222222] hover:text-[#FF7700]">Home</Link>
      <Link href="/search" className="text-[14px] font-medium text-[#222222] hover:text-[#FF7700]">Search</Link>
      <Link href="/orders" className="text-[14px] font-medium text-[#222222] hover:text-[#FF7700]">Orders</Link>
      <Link href="/account" className="text-[14px] font-medium text-[#222222] hover:text-[#FF7700]">Account</Link>
      {session?.user ? (
        <button
          onClick={() => signOut()}
          className="text-[14px] font-medium text-white bg-red-600 px-3 py-1.5 rounded-lg hover:bg-red-700"
        >
          Logout
        </button>
      ) : (
        <Link href="/signin" className="text-[14px] font-medium text-white bg-[#FF7700] px-3 py-1.5 rounded-lg hover:bg-[#e96b00]">Sign in</Link>
      )}
    </>
  );

  return (
    <header className="w-full border-b border-[#E6EAEF] bg-white">
      <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <Link href="/home" className="flex items-center gap-2">
          <Image src="/Logo/Logo_small.png" alt="Burgerlicious" width={32} height={32} priority />
          <span className="text-[18px] font-semibold text-[#222222]">Burgerlicious</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <NavLinks />
        </nav>
        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded hover:bg-gray-100"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation"
        >
          <span className="block w-6 h-0.5 bg-black mb-1" />
          <span className="block w-6 h-0.5 bg-black mb-1" />
          <span className="block w-6 h-0.5 bg-black" />
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t">
          <div className="px-4 py-2 flex flex-col gap-2">
            <NavLinks />
          </div>
        </div>
      )}
    </header>
  );
}