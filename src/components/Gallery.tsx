import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const Gallery = () => {
  const galleryImages = [
    "https://crosslinksnsut.vercel.app/img/gallery1.jpg",
    "https://crosslinksnsut.vercel.app/img/gallery2.jpg",
    "https://crosslinksnsut.vercel.app/img/gallery3.jpg",
    "https://crosslinksnsut.vercel.app/img/gallery4.jpg",
    "https://crosslinksnsut.vercel.app/img/gallery5.jpg",
    "https://crosslinksnsut.vercel.app/img/gallery6.jpg",
    "https://crosslinksnsut.vercel.app/img/gallery7.jpg",
    "https://crosslinksnsut.vercel.app/img/gallery8.jpg",
    "https://crosslinksnsut.vercel.app/img/gallery9.jpg",
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-12 text-center glow-text">
          GALLERY
        </h2>
        
        <Carousel className="w-full max-w-6xl mx-auto">
          <CarouselContent>
            {galleryImages.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="relative overflow-hidden rounded-lg glow-border aspect-[4/3] group cursor-pointer">
                  <img
                    src={image}
                    alt={`Gallery image ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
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

export default Gallery;
