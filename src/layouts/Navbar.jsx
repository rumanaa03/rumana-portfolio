import { Button } from "@/components/Button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export const navlinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#testimonials", label: "Testimonials" },
]

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 transition-all duration-500 ${isScrolled ? "glass-strong py-2" : "bg-transparent py-5"}  z-50`}>
            <nav className="container mx-auto px-6 flex items-center justify-between">
                <a className="text-xl font-bold hover:text-primary tracking-tight" href="#"><img src="/favicon.png" alt="Logo" className="w-9 h-9 inline-block mr-2" />
                    {/* RB<span className="text-primary">.</span> */}
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-1">
                    <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
                        {navlinks.map((link, index) => (
                            <a href={link.href} key={index} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface">
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* CTA button */}
                <div className="hidden md:block">
                    <Button size="sm">
                        Contact Me
                    </Button>
                </div>

                {/* Mobile Navigation menu button */}
                <button className="md:hidden p-2 text-foreground cursor-pointer" onClick={() => setIsMobileMenuOpen((prev) => !prev)}>
                    {isMobileMenuOpen ? < X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (<div className="md:hidden glass-strong animate-fade-in">
                <div className="container mx-auto px-6 flex flex-col py-6 gap-4">
                    {navlinks.map((link, index) => (
                        <a href={link.href} key={index} onClick={()=> setIsMobileMenuOpen(false)} className="py-2 text-lg text-muted-foreground hover:text-foreground ">
                            {link.label}
                        </a>
                    ))}
                    <Button onClick={()=> setIsMobileMenuOpen(false)}>Contact Me</Button>
                </div>
            </div>)}
        </header>
    )
}