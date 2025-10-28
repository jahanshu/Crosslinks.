import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-new.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection("home")}>
            <img src={logo} alt="CrossLinks Logo" className="h-12 w-12" />
            <span className="font-orbitron text-2xl font-bold glow-text">CrossLinks</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className="font-inter text-foreground hover:text-neon-green transition-colors"
            >
              HOME
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="font-inter text-foreground hover:text-neon-green transition-colors"
            >
              ABOUT US
            </button>
            <button
              onClick={() => scrollToSection("events")}
              className="font-inter text-foreground hover:text-neon-green transition-colors"
            >
              EVENTS
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="font-inter text-foreground hover:text-neon-green transition-colors"
            >
              CONTACT
            </button>
            <Button className="bg-neon-green text-black font-inter font-semibold hover:bg-neon-green-glow glow-border">
              JOIN US
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left font-inter text-foreground hover:text-neon-green transition-colors py-2"
            >
              HOME
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left font-inter text-foreground hover:text-neon-green transition-colors py-2"
            >
              ABOUT US
            </button>
            <button
              onClick={() => scrollToSection("events")}
              className="block w-full text-left font-inter text-foreground hover:text-neon-green transition-colors py-2"
            >
              EVENTS
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left font-inter text-foreground hover:text-neon-green transition-colors py-2"
            >
              CONTACT
            </button>
            <Button className="w-full bg-neon-green text-black font-inter font-semibold hover:bg-neon-green-glow">
              JOIN US
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
