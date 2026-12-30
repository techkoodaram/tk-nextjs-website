"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Github } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import EventAnnouncementRibbon from "./EventAnnouncementRibbon";
import type { EventItem } from "@/lib/events";

interface HeaderProps {
  activeEvent?: EventItem | null;
}

interface NavItem {
  label: string;
  href: string;
}

const navItems: readonly NavItem[] = [
  { label: "Build Day", href: "/techkoodaram-build-day" },
  { label: "Events", href: "/events" },
  { label: "Blog", href: "/blog" },
  { label: "Community", href: "/#community" },
  { label: "Team", href: "/team" },
];

const Header = ({ activeEvent }: HeaderProps = {}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    setHash(window.location.hash);
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return pathname === "/" && hash === href.substring(1);
    if (href === "/team") return pathname === "/team" || pathname === "/members" || pathname === "/community";
    return pathname === href;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      {activeEvent && <EventAnnouncementRibbon event={activeEvent} />}
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/logo.png"
              alt="techKoodaram Logo"
              priority
              loading="eager"
              width={230}
              height={50}
              className="w-[230px] h-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(item.href) ? "text-accent" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://github.com/techkoodaram"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-white hover:bg-primary transition-colors border border-primary px-4 py-2 rounded-full"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://github.com/techkoodaram"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground hover:text-white hover:bg-primary transition-colors border border-primary px-4 py-2.5 rounded-full"
                onClick={() => setIsMenuOpen(false)}
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
