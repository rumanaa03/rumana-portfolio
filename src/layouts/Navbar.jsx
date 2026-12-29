import { Button } from "@/components/Button";
import { Menu } from "lucide-react";
import { useState } from "react";

export const navlinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#testimonials", label: "Testimonials" },
]

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    return (
        <header className="fixed top-0 left-0 right-0 bg-transparent py-5">
            <nav className="container mx-auto px-6 flex items-center justify-between">
                <a className="text-xl font-bold hover:text-primary tracking-tight" href="#">
                    RB<span className="text-primary">.</span>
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
                <button className="md:hidden p-2 text-foreground" onClick={() => setIsMobileMenuOpen((prev) => !prev)}>
                    <Menu size={24} />
                </button>
            </nav>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (<div className="md:hidden glass-strong">
                <div className="container mx-auto px-6 flex flex-col py-6 gap-4">
                    {navlinks.map((link, index) => (
                        <a href={link.href} key={index} className="py-2 text-lg text-muted-foreground hover:text-foreground ">
                            {link.label}
                        </a>
                    ))}
                    <Button>Contact Me</Button>
                </div>
            </div>)}
        </header>
    )
}