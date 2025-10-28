import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import event1 from "@/assets/event1.jpg";
import event2 from "@/assets/event2.jpg";
import event3 from "@/assets/event3.jpg";
import event4 from "@/assets/event4.jpg";
import event5 from "@/assets/event5.jpg";

const events = [
  { 
    id: 1, 
    title: "NSUTTHON", 
    image: event1,
    description: "The annual flagship event of crosslinks. It consists of orientations, auditions, workshops and competitions organised by various societies. It is a team-based event which promotes teamwork and leadership qualities. Every team is credited with specific points for every participation and win. It is a race of being - THE ULTIMATE FRESHER."
  },
  { 
    id: 2, 
    title: "GARBA NIGHT", 
    image: event2,
    description: "Garba night, a sparkling festive lights and colourful decor with dandiya under the dazzling stars. The university lit up in beautiful purple lights and the vibrant songs echoed through the grounds as the students dressed up in pretty ethnic clothes gathered to dance and have fun."
  },
  { 
    id: 3, 
    title: "SCRIBBLE DAY", 
    image: event3,
    description: "Scribble Day is a creative see off to our beloved seniors. Cute, funny and some outrageous messages are signed off on t-shirts and even body parts during the event. Together with music and a lot of pictures to capture memories worth many years."
  },
  { 
    id: 4, 
    title: "MR & MS MOKSHA", 
    image: event4,
    description: "Mr. and Ms. Moksha, an event held at our college, is a celebration of charisma, talent, and personality. This competition showcases the finest qualities of students as they compete for the title with confidence and style."
  },
  { 
    id: 5, 
    title: "FAREWELL", 
    image: event5,
    description: "Farewell day is a bittersweet occasion, marking the end of an important chapter in one's life and the start of a new journey. We at crosslinks organized a farewell day party bidding them a goodbye and wishing them for a new journey in their lives. Their memories and the bonds they formed will always be remembered and will be cherished."
  },
];

const Events = () => {
  return (
    <section id="events" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold glow-text">
            EVENTS
          </h2>
          <span className="text-neon-green text-2xl">➟</span>
        </div>

        <Carousel className="w-full max-w-6xl mx-auto">
          <CarouselContent>
            {events.map((event) => (
              <CarouselItem key={event.id} className="md:basis-1/2 lg:basis-1/3">
                <Card className="bg-card border-border overflow-hidden glow-hover cursor-pointer group">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-orbitron text-xl font-semibold mb-3 text-neon-green">
                        {event.title}
                      </h3>
                      <p className="font-inter text-foreground/80 text-sm leading-relaxed">
                        {event.description}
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

export default Events;
