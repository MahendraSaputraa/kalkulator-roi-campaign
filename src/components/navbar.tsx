"use client";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "./ui/button";
import { ArrowRight, Menu } from "lucide-react";

const navLinks = [
  { title: "Home", href: "#hero" },
  { title: "How it Works", href: "#calculator" },
  { title: "Why Us", href: "#why-us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 w-full  bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="flex lg:w-2/12 items-center gap-2">
          <a href="/" className="text-xl font-bold text-primary">
            AdForecast Pro
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.title}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.title}
            </a>
          ))}
        </div>

        {/* Action Buttons (Desktop) */}

        <div className="hidden  lg:w-2/12 md:flex justify-end items-center gap-4">
          <Button className=" px-6 bg-primary hover:bg-primary/90">
            <a href="#calculator" className="flex items-center gap-2">
              Selengkapnya <ArrowRight />
            </a>
          </Button>
        </div>

        {/* Mobile Navigation (Hamburger) */}
        <div className=" space-x-2 flex md:hidden items-center ">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <SheetTitle className="sr-only">AdForecast Pro</SheetTitle>
              <div className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <a
                    key={link.title}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-base px-4 font-medium hover:text-primary"
                  >
                    {link.title}
                  </a>
                ))}
                <div className="mx-4">
                  <Button
                    onClick={() => setIsOpen(false)}
                    className="w-full rounded-full"
                    asChild
                  >
                    <a href="#calculator" className="flex items-center gap-2">
                      Selengkapnya <ArrowRight />
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
