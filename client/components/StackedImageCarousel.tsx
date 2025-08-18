import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface RelatedContent {
  image: string;
  title: string;
  url: string;
}

interface StackedImageCarouselProps {
  content: RelatedContent[];
  isDarkMode?: boolean;
}

export const StackedImageCarousel = ({ content, isDarkMode = false }: StackedImageCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (content.length === 0) return null;

  const nextContent = () => {
    setCurrentIndex((prev) => (prev + 1) % content.length);
  };

  const prevContent = () => {
    setCurrentIndex((prev) => (prev - 1 + content.length) % content.length);
  };

  if (content.length === 1) {
    return (
      <div className="mt-4 max-w-xs">
        <a
          href={content[0].url}
          target="_blank"
          rel="noopener noreferrer"
          className={`block ${isDarkMode ? "border-gray-600" : "border-gray-200"} border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]`}
        >
          <img
            src={content[0].image || "https://hutechsolutions.com/wp-content/uploads/2024/08/hutech-logo-1.svg"}
            alt={content[0].title}
            className="w-full h-24 object-cover bg-gray-100"
          />
          <div className="p-2 bg-transparent">
            <h5 className={`font-medium text-xs hover:text-blue-600 cursor-pointer line-clamp-2 ${isDarkMode ? "text-white" : "text-gray-800"}`}>
              {content[0].title}
            </h5>
          </div>
        </a>
      </div>
    );
  }

  return (
    <div className="mt-4 relative max-w-xs">
      {/* Main content area with stacked effect */}
      <div className="relative perspective-1000">
        {/* Background images (stacked, smaller, faded) */}
        {content.map((item, index) => {
          const isActive = index === currentIndex;
          const isPrev = index === (currentIndex - 1 + content.length) % content.length;
          const isNext = index === (currentIndex + 1) % content.length;
          
          let transformStyle = "";
          let opacityValue = 0;
          let zIndexValue = 0;
          let scaleValue = 1;
          
          if (isActive) {
            transformStyle = "translateX(0) translateZ(0) rotateY(0deg)";
            opacityValue = 1;
            zIndexValue = 30;
            scaleValue = 1;
          } else if (isPrev) {
            transformStyle = "translateX(-60px) translateZ(-80px) rotateY(35deg)";
            opacityValue = 0.7;
            zIndexValue = 20;
            scaleValue = 0.8;
          } else if (isNext) {
            transformStyle = "translateX(60px) translateZ(-80px) rotateY(-35deg)";
            opacityValue = 0.7;
            zIndexValue = 20;
            scaleValue = 0.8;
          } else {
            transformStyle = "translateX(0) translateZ(-150px) rotateY(0deg)";
            opacityValue = 0.4;
            zIndexValue = 10;
            scaleValue = 0.6;
          }

          return (
            <div
              key={index}
              className="absolute inset-0 transition-all duration-500 ease-in-out transform-gpu"
              style={{
                transform: `${transformStyle} scale(${scaleValue})`,
                opacity: opacityValue,
                zIndex: zIndexValue,
                transformStyle: "preserve-3d",
              }}
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`block ${isDarkMode ? "border-gray-600" : "border-gray-200"} border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 ${isActive ? 'shadow-xl' : 'shadow-md'}`}
              >
                <img
                  src={item.image || "https://hutechsolutions.com/wp-content/uploads/2024/08/hutech-logo-1.svg"}
                  alt={item.title}
                  className="w-full h-20 object-cover bg-gray-100"
                />
                <div className="p-2 bg-white/90 backdrop-blur-sm">
                  <h5 className={`font-medium text-xs hover:text-blue-600 cursor-pointer line-clamp-1 ${isDarkMode ? "text-gray-800" : "text-gray-800"}`}>
                    {item.title}
                  </h5>
                </div>
              </a>
            </div>
          );
        })}

        {/* Container for proper height */}
        <div className="h-28 relative">
          {/* Navigation buttons */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              prevContent();
            }}
            className="absolute left-1 top-1/2 -translate-y-1/2 z-40 bg-black/60 hover:bg-black/80 text-white rounded-full p-1.5 transition-all duration-200 backdrop-blur-sm transform hover:scale-110"
            style={{ marginTop: '-10px' }} // Adjust for image height
          >
            <ChevronLeft size={14} />
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              nextContent();
            }}
            className="absolute right-1 top-1/2 -translate-y-1/2 z-40 bg-black/60 hover:bg-black/80 text-white rounded-full p-1.5 transition-all duration-200 backdrop-blur-sm transform hover:scale-110"
            style={{ marginTop: '-10px' }} // Adjust for image height
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center gap-1 mt-3">
        {content.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-blue-500 scale-125"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="text-center mt-2">
        <span className={`text-xs ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
          {currentIndex + 1} of {content.length}
        </span>
      </div>
    </div>
  );
};
