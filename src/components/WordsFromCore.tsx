import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const coreTeam = [
  {
    name: "MITHILESH KOROCHIKAR",
    position: "PRESIDENT, EXTERNAL AFFAIRS",
    image: "https://crosslinksnsut.vercel.app/img/mithilesh.png",
    quote: "Crosslinks = endless opportunities + unmatched experiences. Everything else you hear? Just background noise."
  },
  {
    name: "UDITA JARODIA",
    position: "PRESIDENT, MEDIA",
    image: "https://crosslinksnsut.vercel.app/img/udita.jpg",
    quote: "We're not just a team, we're a family, forging a stronger bond with everything we do. What we build here isn't just work - it's love, trust, and legacy in the making!"
  },
  {
    name: "AKSHATH BHAMU",
    position: "VICE PRESIDENT",
    image: "https://crosslinksnsut.vercel.app/img/akshath.png",
    quote: "Might genuinely have some of the best connections on here, the people are great, the vibes are immaculate, all in all dont join if youre a loser. peace"
  },
  {
    name: "GAURI BHARDWAJ",
    position: "VICE PRESIDENT",
    image: "https://crosslinksnsut.vercel.app/img/gauri.jpg",
    quote: "We are not just a PR society we are home—the kind where seniors guide, juniors inspire and bonds turn into lifelong friendships. We hustle hard, party harder, and make every campus event unforgettable."
  },
  {
    name: "ARYAN KHUDLAIN",
    position: "MANAGING EDITOR",
    image: "https://crosslinksnsut.vercel.app/img/aryan.jpg",
    quote: "moj masti nahi rukni chiye"
  },
  {
    name: "PRISHA PRIYA",
    position: "MANAGING EDITOR",
    image: "https://crosslinksnsut.vercel.app/img/prisha.png",
    quote: "Crosslinks is all about epic events, amazing people, and unforgettable memories. The kind that makes your college journey truly unforgettable!"
  },
];

const WordsFromCore = () => {
  return (
    <section id="words-from-core" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-12 text-center glow-text">
          WORDS FROM CORE
        </h2>
        
        <Carousel className="w-full max-w-6xl mx-auto">
          <CarouselContent>
            {coreTeam.map((member, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="bg-card border-border overflow-hidden glow-hover">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden aspect-square">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-orbitron text-xl font-bold mb-2 text-neon-green">
                        {member.name}
                      </h3>
                      <p className="font-inter text-sm text-foreground/60 mb-4 uppercase tracking-wide">
                        {member.position}
                      </p>
                      <p className="font-inter text-foreground/80 italic leading-relaxed">
                        "{member.quote}"
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default WordsFromCore;
