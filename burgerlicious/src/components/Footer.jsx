export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E6EAEF] bg-white mt-10">
      <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-[#666] flex items-center justify-between">
        <p>© {new Date().getFullYear()} BurgerHub. All rights reserved.</p>
        <p className="hidden sm:block">Made with 🍔 and Next.js</p>
      </div>
    </footer>
  );
}