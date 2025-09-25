"use client";

import type React from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Header() {
  const navItems = [
    { name: "Services", href: "#Services-section" },
    { name: "Hire", href: "#Hire-section" },
    { name: "Industries", href: "#Industries-section" },
    { name: "Technologies", href: "#Technologies-section" },
    { name: "Our Work", href: "#Our-work-section" },
    { name: "Company", href: "#Company-section" },
    { name: "Solutions", href: "#Solutions-section" },

  ];

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="w-full py-4 px-6 bg-gray-300 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logos/logo01.svg"
              alt="Pointer Logo"
              width={32}
              height={32}
              className="w-8 h-8"
            />
            <span className="text-gray-900 text-xl font-semibold">Serviots</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleScroll(e, item.href)} // Add onClick handler
                className="text-gray-600 hover:text-gray-900 px-2 py-2 rounded-full font-medium transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <Link
            href="https://vercel.com/home"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block"
          >
            <Button className="bg-transparent border-2 border-black text-black hover:bg-gray-200 px-6 py-2 rounded-full font-medium shadow-sm">
              Let's Talk
            </Button>
          </Link>
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-gray-900">
                <Menu className="h-7 w-7" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="bottom"
              className="bg-white border-t border-gray-200 text-gray-900"
            >
              <SheetHeader>
                <SheetTitle className="text-left text-xl font-semibold text-gray-900">
                  Navigation
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-6">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleScroll(e, item.href)} // Add onClick handler
                    className="text-gray-600 hover:text-gray-900 justify-start text-lg py-2"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-4"
                >
                  <Button className="bg-transparent text-white hover:bg-gray-400 px-6 py-2 rounded-full font-medium shadow-sm w-full">
                    Let's Talk
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
