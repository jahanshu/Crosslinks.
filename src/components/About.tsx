import { ArrowRight } from "lucide-react";
import teamPhoto from "@/assets/team-photo.jpg";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-12 text-center glow-text">
            ABOUT US
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-8">
            <div className="order-2 md:order-1">
              <p className="font-inter text-lg md:text-xl text-foreground/80 leading-relaxed mb-8">
                CrossLinks is the Student & Public Relations Society of NSUT. It is one of the most well-known societies of our college. 
                It brings to you everything there is to know about NSUT and puts our institution on a national platform. 
                Whether it's about connecting students and authorities together, promoting the college, or organizing numerous events 
                and fests throughout the year — CrossLinks does it all.
              </p>
              <button className="inline-flex items-center gap-2 text-neon-green font-inter font-semibold hover:gap-4 transition-all">
                EXPLORE EVENTS <ArrowRight size={20} />
              </button>
            </div>
            
            <div className="order-1 md:order-2">
              <div className="rounded-lg overflow-hidden glow-border">
                <img 
                  src={teamPhoto} 
                  alt="CrossLinks Team" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
