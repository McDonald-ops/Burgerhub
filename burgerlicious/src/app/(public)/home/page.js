/* eslint-disable react-hooks/static-components */
"use client";
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Bell, Search as SearchIcon, Home, Search, ShoppingBag, User } from 'lucide-react';
import { usePathname } from 'next/navigation';

const CATEGORY_CARDS = [
  { title: 'Chicken Burgers', imageSrc: '/Images/Chicken burger.jpg' },
  { title: 'Hamburgers', imageSrc: '/Images/hamburger.jpg' },
  { title: 'Beef Burgers', imageSrc: '/Images/beefburger.jpg' },
  { title: 'Cheese Burgers', imageSrc: '/Images/cheeseburger.jpg' },
  { title: 'Wraps', imageSrc: '/Images/wrap.jpg' },
  { title: 'Sandwiches', imageSrc: '/Images/sandwich.jpg' },
];

export default function HomePage() {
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

      {/* Search */}
      <div className="px-10 pb-10">
        <div className="w-full rounded-xl bg-[#F5F7FA] border border-[#E6EAEF] shadow-sm px-4 py-3 flex items-center gap-3">
          <SearchIcon size={18} className="text-[#777777]" />
          <span className="text-[14px] text-[#777777]">Search</span>
        </div>
      </div>

      {/* Category Grid */}
      <section className="px-10 pt-10 pb-25">
        <div className="grid grid-cols-3 gap-6">
          {CATEGORY_CARDS.map((card) => (
            <div key={card.title} className="rounded-xl bg-white border border-[#E6EAEF] shadow-sm p-3 flex flex-col items-center">
              <div className="w-40 h-40 rounded-full overflow-hidden">
                <Image src={card.imageSrc} alt={card.title} width={96} height={96} className="object-cover w-full h-full" />
              </div>
              <p className="mt-3 text-center text-[15px] font-stretch-90% text-[#222222]">{card.title}</p>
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