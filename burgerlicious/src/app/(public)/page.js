import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
const LOGO_IMAGE_PATH = '/Logo/Logo_withText.png';
const LOGO_WIDTH = 250;
const LOGO_HEIGHT = 200;

export default function LandingPage() {
  return (
    <main className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <section className="flex flex-1 flex-col items-center justify-center p-6">
        <div className="flex flex-col items-center justify-between h-full w-full max-w-sm">
          {/* Logo and Tagline Section */}
          <div className="grow flex items-center justify-center">
            <div className="text-center">
              {/* Logo Image */}
              <div className="mb-4">
                <Image
                  src={LOGO_IMAGE_PATH}
                  alt="Burgerlicious Logo"
                  width={LOGO_WIDTH}
                  height={LOGO_HEIGHT}
                  className="mx-auto"
                  priority
                />
              </div>
              {/* Tagline */}
              <p className="text-body-large text-[#777777] font-bold mt-0 mb-10">
                We make burgers to die for
              </p>
            </div>
          </div>

          {/* Button Section */}
          <div className="w-full space-y-4 mt-auto pt-8 mb-6">
            {/* Sign In Button */}
            <Link
              href="/auth/signin"
              className="w-full block text-center py-4 rounded-xl border border-[#E6EAEF] bg-[#F5F7FA] text-[#222222] text-body-large transition duration-200 hover:bg-[#eef2f6] hover:border-[#d8dee6]"
            >
              Sign in
            </Link>
            {/* Get Started Button (Primary) */}
            <Link
              href="/home"
              className="w-full block text-center py-4 rounded-xl bg-[#FF7700] text-white text-body-large font-medium transition duration-200 hover:bg-[#e96b00] shadow-lg shadow-orange-300/50"
            >
              Get started
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}