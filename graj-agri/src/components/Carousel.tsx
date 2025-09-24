import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import NavigationButton from "./NavigationButton";
import GalleryItem from "./GalleryItem";
import DotIndicator from "./DotIndicator";

type Props = {
  productCategory: string;
  children: React.JSX.Element;
}

export default function Carousel({ productCategory, children } : Props ) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const allImages  = import.meta.glob(
    `../assets/products/categories/*/*.{png,jpg,jpeg,svg}`,
    {
      eager: true,
    }
  );
  const importedImages = Object.fromEntries(
    Object.entries(allImages).filter(([path]) => path.includes(`/products/categories/${productCategory}/`))
  );
  const galleryImages = Object.values(importedImages).map(
    (mod) => (mod as { default: string }).default
  );

  const galleryItems = galleryImages.map((src, index) => ({
    id: index + 1,
    src,
    alt: `Gallery Image ${index + 1}`,
    color: "bg-green-100",
  }));

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % (galleryItems.length + 1));
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + galleryItems.length) % (galleryItems.length + 1)
    );
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(0);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) nextSlide();
    if (isRightSwipe) prevSlide();
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="relative">
        {/* Gallery slider container */}
        <div
          ref={containerRef}
          className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-2xl"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Sliding container */}
          <div
            className="flex h-full transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >

            {children}

            {galleryItems.map((item) => (
              <GalleryItem
                key={item.id}
                id={item.id}
                src={item.src}
                alt={item.alt}
                color={item.color}
              />
            ))}
          </div>

          {/* Navigation arrows */}
          <NavigationButton
            onClick={prevSlide}
            className="left-4"
            variant="arrow"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700 group-hover:text-gray-900" />
          </NavigationButton>

          <NavigationButton
            onClick={nextSlide}
            className="right-4"
            variant="arrow"
          >
            <ChevronRight className="w-6 h-6 text-gray-700 group-hover:text-gray-900" />
          </NavigationButton>
        </div>

          <h3 className="text-center my-10 text-lg font-semibold text-gray-800 leading-tight">
            {productCategory.toUpperCase()}
          </h3>

        {/* Dots indicator */}
        <DotIndicator
          total={galleryItems.length + 1}
          currentIndex={currentIndex}
          onDotClick={setCurrentIndex}
        />
      </div>
    </div>
  );
}
