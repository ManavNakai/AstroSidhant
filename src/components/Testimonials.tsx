import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const testimonials = [
    {
        id: 1,
        image: "/cr1.jpg",
        rating: 5
    },
    {
        id: 2,
        image: "/cr2.jpg",
        rating: 5
    },
    {
        id: 3,
        image: "/cr3.jpg",
        rating: 5
    },
    {
        id: 4,
        image: "/cr4.jpg",
        rating: 5
    },
    {
        id: 5,
        image: "/cr5.jpg",
        rating: 5
    },
    {
        id: 6,
        image: "/cr6.jpg",
        rating: 5
    }
];

export function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(false);
    const [imagesLoaded, setImagesLoaded] = useState<{ [key: number]: boolean }>({});
    const [allImagesLoaded, setAllImagesLoaded] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [hasBeenInView, setHasBeenInView] = useState(false);

    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const isManualInteraction = useRef<boolean>(false);

    const { ref: sectionRef, inView } = useInView({
        threshold: 0.3,
        triggerOnce: false,
        rootMargin: '100px'
    });

    const slideVariants = useMemo(() => ({
        enter: (direction: number) => ({
            x: direction > 0 ? '100%' : '-100%',
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? '100%' : '-100%',
            opacity: 0
        })
    }), []);

    const transitionSettings = useMemo(() => ({
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 }
    }), []);

    const clearAllTimeouts = useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    const startAutoPlay = useCallback(() => {
        if (!allImagesLoaded || isHovered || !inView) return;
        
        clearAllTimeouts();
        setIsAutoPlaying(true);
        
        intervalRef.current = setInterval(() => {
            setCurrentIndex((prevIndex) => {
                const nextIndex = prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1;
                setDirection(1);
                return nextIndex;
            });
        }, 3000);
    }, [allImagesLoaded, isHovered, inView, clearAllTimeouts]);

    const stopAutoPlay = useCallback(() => {
        clearAllTimeouts();
        setIsAutoPlaying(false);
    }, [clearAllTimeouts]);

    const scheduleAutoPlayRestart = useCallback((delay: number, force: boolean = false) => {
        clearAllTimeouts();
        setIsAutoPlaying(false);
        
        timeoutRef.current = setTimeout(() => {
            if ((force || !isManualInteraction.current) && !isHovered && inView && allImagesLoaded) {
                startAutoPlay();
            }
        }, delay);
    }, [isHovered, inView, allImagesLoaded, startAutoPlay, clearAllTimeouts]);

    useEffect(() => {
        let isMounted = true;
        
        const loadImages = async () => {
            const imagePromises = testimonials.map((testimonial, index) => {
                return new Promise<void>((resolve) => {
                    const img = new Image();
                    img.onload = () => {
                        if (isMounted) {
                            setImagesLoaded(prev => ({ ...prev, [index]: true }));
                        }
                        resolve();
                    };
                    img.onerror = () => {
                        if (isMounted) {
                            console.warn(`Failed to load image: ${testimonial.image}`);
                            setImagesLoaded(prev => ({ ...prev, [index]: true }));
                        }
                        resolve();
                    };
                    img.src = testimonial.image;
                });
            });

            try {
                await Promise.all(imagePromises);
                if (isMounted) {
                    setAllImagesLoaded(true);
                }
            } catch (error) {
                console.error('Error loading images:', error);
                if (isMounted) {
                    setAllImagesLoaded(true);
                }
            }
        };

        loadImages();
        return () => { isMounted = false; };
    }, []);

    useEffect(() => {
        if (!allImagesLoaded) return;

        if (inView) {
            setHasBeenInView(true);
            isManualInteraction.current = false;
            
            scheduleAutoPlayRestart(800);
        } else if (hasBeenInView) {
            stopAutoPlay();
            
            if (currentIndex !== 0) {
                setCurrentIndex(0);
                setDirection(0);
            }
        }
    }, [inView, allImagesLoaded, hasBeenInView, currentIndex, scheduleAutoPlayRestart, stopAutoPlay]);

    // Navigation functions
    const nextTestimonial = useCallback(() => {
        isManualInteraction.current = true;
        setDirection(1);
        setCurrentIndex((prevIndex) => 
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
        scheduleAutoPlayRestart(3000);
    }, [scheduleAutoPlayRestart]);

    const prevTestimonial = useCallback(() => {
        isManualInteraction.current = true;
        setDirection(-1);
        setCurrentIndex((prevIndex) => 
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        );
        scheduleAutoPlayRestart(3000);
    }, [scheduleAutoPlayRestart]);

    const goToSlide = useCallback((index: number) => {
        if (!allImagesLoaded) return;
        
        isManualInteraction.current = true;
        setDirection(index > currentIndex ? 1 : -1);
        setCurrentIndex(index);
        scheduleAutoPlayRestart(3000);
    }, [allImagesLoaded, currentIndex, scheduleAutoPlayRestart]);

    const handleMouseEnter = useCallback(() => {
        setIsHovered(true);
        stopAutoPlay();
    }, [stopAutoPlay]);

    const handleMouseLeave = useCallback(() => {
        setIsHovered(false);
        isManualInteraction.current = false;
        scheduleAutoPlayRestart(2000, true); 
    }, [scheduleAutoPlayRestart]);

    // User interaction handler
    const handleUserInteraction = useCallback(() => {
        isManualInteraction.current = true;
        scheduleAutoPlayRestart(3000);
    }, [scheduleAutoPlayRestart]);

    // Swipe handling
    const swipeConfidenceThreshold = 8000;
    const swipePower = useCallback((offset: number, velocity: number) => {
        return Math.abs(offset) * velocity;
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            clearAllTimeouts();
        };
    }, [clearAllTimeouts]);

    // Star rating component
    const StarRating = useMemo(() => (
        <div className="flex mb-4 md:mb-6">
            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star 
                    key={i} 
                    className="w-5 h-5 md:w-6 md:h-6 text-celestial-accent fill-current mx-0.5" 
                />
            ))}
        </div>
    ), [currentIndex]);

    return (
        <section 
            ref={sectionRef}
            className="py-20 bg-gradient-cosmic relative overflow-hidden" 
            id="client-reviews"
        >
            {/* Background Elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-celestial-accent/20 blur-xl"></div>
                <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-white/10 blur-xl"></div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-2 text-white text-glow">
                        Client Reviews
                    </h2>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Discover what our clients say about their transformative experiences
                    </p>
                </motion.div>

                {/* Loading State */}
                {!allImagesLoaded && (
                    <div className="flex justify-center items-center py-20">
                        <div className="flex flex-col items-center space-y-4">
                            <div className="w-8 h-8 border-2 border-celestial-accent border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-white/70 text-sm">Loading reviews...</p>
                        </div>
                    </div>
                )}

                {/* Main Carousel */}
                {allImagesLoaded && (
                    <>
                        <div className="mb-8">
                            <div 
                                className="flex items-center justify-center px-0 lg:px-16 relative"
                                onMouseEnter={handleMouseEnter}
                                onMouseLeave={handleMouseLeave}
                            >
                                <AnimatePresence initial={false} custom={direction} mode="wait">
                                    <motion.div
                                        key={currentIndex}
                                        custom={direction}
                                        variants={slideVariants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={transitionSettings}
                                        drag="x"
                                        dragConstraints={{ left: 0, right: 0 }}
                                        dragElastic={0.8}
                                        onDragStart={handleUserInteraction}
                                        onDragEnd={(e, { offset, velocity }) => {
                                            const swipe = swipePower(offset.x, velocity.x);

                                            if (swipe < -swipeConfidenceThreshold) {
                                                nextTestimonial();
                                            } else if (swipe > swipeConfidenceThreshold) {
                                                prevTestimonial();
                                            }
                                        }}
                                        className="w-full max-w-2xl mx-auto px-4 sm:px-8 md:px-12"
                                    >
                                        <div className="celestial-card p-4 sm:p-6 md:p-8 lg:p-10 rounded-2xl backdrop-blur-lg border border-white/20 shadow-2xl">
                                            <div className="flex flex-col items-center text-center">
                                                {StarRating}
                                                <div className="relative w-full max-w-lg mx-auto">
                                                    <div className="w-full h-80 sm:h-96 md:h-80 lg:h-96 flex items-center justify-center bg-white/5 rounded-xl shadow-lg overflow-hidden">
                                                        <img 
                                                            src={testimonials[currentIndex].image}
                                                            alt={`Client review ${currentIndex + 1}`}
                                                            className="max-w-full max-h-full object-contain transition-opacity duration-200"
                                                            style={{ 
                                                                opacity: imagesLoaded[currentIndex] ? 1 : 0.5 
                                                            }}
                                                            loading="lazy"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>

                                {/* Navigation Arrows */}
                                <button
                                    onClick={prevTestimonial}
                                    onMouseEnter={handleMouseEnter}
                                    onMouseLeave={handleMouseLeave}
                                    disabled={!allImagesLoaded}
                                    className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200 group hidden lg:flex disabled:opacity-50 disabled:cursor-not-allowed"
                                    aria-label="Previous testimonial"
                                >
                                    <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
                                </button>

                                <button
                                    onClick={nextTestimonial}
                                    onMouseEnter={handleMouseEnter}
                                    onMouseLeave={handleMouseLeave}
                                    disabled={!allImagesLoaded}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200 group hidden lg:flex disabled:opacity-50 disabled:cursor-not-allowed"
                                    aria-label="Next testimonial"
                                >
                                    <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
                                </button>
                            </div>
                        </div>

                        {/* Mobile Navigation */}
                        <div className="flex justify-center gap-4 mb-8 lg:hidden">
                            <button
                                onClick={prevTestimonial}
                                disabled={!allImagesLoaded}
                                className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                aria-label="Previous testimonial"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={nextTestimonial}
                                disabled={!allImagesLoaded}
                                className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Indicators */}
                        <div className="flex flex-col items-center space-y-4">
                            <div className="hidden xl:flex justify-center space-x-2">
                                {testimonials.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => goToSlide(index)}
                                        disabled={!allImagesLoaded}
                                        className={`w-2 h-2 rounded-full transition-all duration-200 disabled:cursor-not-allowed ${
                                            index === currentIndex 
                                                ? 'bg-celestial-accent scale-125' 
                                                : 'bg-white/30 hover:bg-white/50'
                                        }`}
                                        aria-label={`Go to testimonial ${index + 1}`}
                                    />
                                ))}
                            </div>
                            <div className="xl:hidden">
                                <span className="text-white/50 text-sm">
                                    {currentIndex + 1} of {testimonials.length}
                                </span>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}