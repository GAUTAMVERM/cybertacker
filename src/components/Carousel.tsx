"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import { useRef } from "react"

export function ImageCarousel() {
  const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }))

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full max-w-6xl mx-auto"
    >
      <CarouselContent>
        {["/img1.png", "/img2.png", "/img3.png","/img1.png", "/img2.png", "/img3.png"].map((src, index) => (
          <CarouselItem
            key={index}
            className="basis-[80%] sm:basis-[60%] md:basis-[40%] lg:basis-[33%]"
          >
            <img
              src={src}
              className="rounded-xl object-cover w-full h-96"
              alt={`Slide ${index + 1}`}
            />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
