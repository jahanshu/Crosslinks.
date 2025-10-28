import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-black/50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-orbitron text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Welcome to <span className="text-neon-green glow-text">CrossLinks</span>
          </h1>
          <p className="font-inter text-xl md:text-2xl text-foreground/90 animate-fade-in-delay">
            Connecting ideas, people and possibilities.
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-neon-green rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-neon-green rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
