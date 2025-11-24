// src/components/Header.tsx
import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 bg-white dark:bg-black backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-newspaper rounded-full flex items-center justify-center">
              <span className="text-white font-heading text-2xl font-bold">
                TD
              </span>
            </div>
            <div>
              <h1 className="font-heading text-2xl md:text-3xl tracking-tighter leading-none">
                THE DAILY
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 tracking-widest">
                EST. 2025
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-10">
            {["Home", "World", "Politics", "Business", "Tech", "Sports"].map(
              (item) => (
                <Link
                  key={item}
                  href={
                    item === "Home" ? "/" : `/category/${item.toLowerCase()}`
                  }
                  className="text-sm font-medium hover:text-accent transition-colors"
                >
                  {item.toUpperCase()}
                </Link>
              )
            )}
          </nav>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
