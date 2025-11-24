"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  const links = ["Home", "World", "Politics", "Business", "Tech", "Sports"];

  return (
    <>
      <button onClick={() => setOpen(true)} className="lg:hidden">
        <Menu className="w-7 h-7" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex" onClick={() => setOpen(false)}>
          <div className="fixed inset-0 bg-black bg-opacity-50" />
          <div
            className="fixed right-0 top-0 h-full w-80 max-w-full bg-white dark:bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-10">
                <h2 className="font-heading text-2xl">THE DAILY</h2>
                <button onClick={() => setOpen(false)}>
                  <X className="w-7 h-7" />
                </button>
              </div>
              <nav className="space-y-6">
                {links.map((item) => (
                  <Link
                    key={item}
                    href={
                      item === "Home" ? "/" : `/category/${item.toLowerCase()}`
                    }
                    className="block text-2xl font-medium hover:text-accent transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
