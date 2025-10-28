import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <img src={logo} alt="CrossLinks Logo" className="h-10 w-10" />
            <span className="font-orbitron text-xl font-bold glow-text">CrossLinks</span>
          </div>
          
          <p className="font-inter text-muted-foreground text-center">
            © {new Date().getFullYear()} CrossLinks. All rights reserved.
          </p>
          
          <div className="flex gap-6 font-inter text-sm">
            <a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-neon-green transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
