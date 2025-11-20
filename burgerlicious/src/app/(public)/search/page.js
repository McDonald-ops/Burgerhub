/* eslint-disable react-hooks/static-components */
"use client";
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Bell, Search as SearchIcon, Home, Search, ShoppingBag, User } from 'lucide-react';
import { usePathname } from 'next/navigation';

const ITEMS = [
  { title: 'Cajun Chicken', price: 5.59, imageSrc: '/Images/burger 1.png', description: 'Lorem ipsum dolor sit amet consectetur.' },
  { title: 'Cajun Chicken', price: 5.59, imageSrc: '/Images/burger 2.png', description: 'Lorem ipsum dolor sit amet consectetur.' },
  { title: 'Cajun Chicken', price: 5.59, imageSrc: '/Images/burger 3.png', description: 'Lorem ipsum dolor sit amet consectetur.' },
  { title: 'Cajun Chicken', price: 5.59, imageSrc: '/Images/burger 4.png', description: 'Lorem ipsum dolor sit amet consectetur.' },
];

export default function SearchPage() {
  const pathname = usePathname();

  const Tab = ({ href, label, Icon, active }) => (
    <Link href={href} className="flex flex-col items-center justify-center gap-1">
      <Icon size={20} className={active ? 'text-[#FF7700]' : 'text-[#777777]'} />
      <span className={active ? 'text-[12px] font-medium text-[#FF7700]' : 'text-[12px] font-medium text-[#777777]'}>{label}</span>
    </Link>
  );

  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="px-10 pt-8 pb-8 flex items-start justify-between">
        <div>
          <p className="text-[15px] text-[#777777]">Deliver to</p>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-body-medium font-bold text-[#222222]">256 Baker street</span>
            <ChevronDown size={18} className="text-[#222222]" />
          </div>
        </div>
        <button aria-label="Notifications" className="p-2 rounded-full hover:bg-[#F5F7FA] border border-transparent hover:border-[#E6EAEF]">
          <Bell size={20} className="text-[#222222]" />
        </button>
      </header>

      {/* Search Bar */}
      <div className="px-10 pb-10">
        <div className="w-full rounded-xl bg-[#F5F7FA] border border-[#E6EAEF] shadow-sm px-4 py-3 flex items-center gap-3">
          <SearchIcon size={18} className="text-[#777777]" />
          <span className="text-[14px] text-[#777777]">Search</span>
        </div>
      </div>

      {/* Items List */}
      <section className="px-10 pt-10 pb-25">
        <div className="flex flex-col gap-6">
          {ITEMS.map((item, idx) => (
            <div key={idx} className="rounded-xl bg-white border border-[#E6EAEF] shadow-sm p-3 flex gap-3 items-center">
              <div className="w-16 h-16 rounded-full overflow-hidden shrink-0">
                <Image src={item.imageSrc} alt={item.title} width={64} height={64} className="object-cover w-full h-full" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-[#222222] font-stretch-90% text-body-medium">{item.title}</h3>
                  <span className="text-[#222222] text-[15px] font-medium">${item.price.toFixed(2)}</span>
                </div>
                <p className="mt-1 text-[15px] text-[#777777]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-[#E6EAEF] bg-white">
        <div className="mx-auto max-w-5xl grid grid-cols-4 px-6 py-3 text-center">
          <Tab href="/home" label="Home" Icon={Home} active={pathname === '/home'} />
          <Tab href="/search" label="Search" Icon={Search} active={pathname === '/search'} />
          <Tab href="/protected/orders" label="Orders" Icon={ShoppingBag} active={pathname === '/protected/orders'} />
          <Tab href="/protected/account" label="Account" Icon={User} active={pathname === '/protected/account'} />
        </div>
      </nav>
    </main>
  );
}