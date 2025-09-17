'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, Clock, Users, Award, ArrowRight, Play } from 'lucide-react'

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const Home = () => {
  const [isVisible, setIsVisible] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const heroSubtitleRef = useRef<HTMLParagraphElement>(null)
  const heroButtonRef = useRef<HTMLDivElement>(null)
  const heroImageRef = useRef<HTMLDivElement>(null)
  const featuredRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Clean up any existing ScrollTriggers first
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    
    // Set visibility to true to trigger animations
    setIsVisible(true)
    
    // Small delay to ensure DOM is ready and elements are mounted
    const timer = setTimeout(() => {
      // Reset all elements to their final state first
      gsap.set([heroTitleRef.current, heroSubtitleRef.current, heroButtonRef.current, heroImageRef.current], {
        clearProps: "all"
      })

      gsap.set(".featured-card", {
        clearProps: "all"
      })

      // Set initial states for animation
      gsap.set(heroTitleRef.current, { y: 100, opacity: 0 })
      gsap.set(heroSubtitleRef.current, { y: 50, opacity: 0 })
      gsap.set(heroButtonRef.current, { y: 30, opacity: 0 })
      gsap.set(heroImageRef.current, { scale: 0.8, opacity: 0 })

      // Hero section animations
      const heroTl = gsap.timeline()
      
      heroTl
        .to(heroTitleRef.current, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out"
        })
        .to(heroSubtitleRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out"
        }, "-=0.5")
        .to(heroButtonRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out"
        }, "-=0.3")
        .to(heroImageRef.current, {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out"
        }, "-=0.8")

      // Featured dishes animations
      gsap.fromTo(".featured-card", 
        {
          y: 100,
          opacity: 0,
          scale: 0.8
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: featuredRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      )

    }, 150) // Slightly longer delay to ensure DOM is ready

    // Cleanup function to kill ScrollTriggers when component unmounts
    return () => {
      clearTimeout(timer)
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }

  }, [])

  return (
    <div key={isVisible ? 'visible' : 'hidden'} className="min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.jpg"
            alt="Delicious food background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-white">
              <h1 
                ref={heroTitleRef}
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              >
                Delicious Food
                <span className="block text-orange-500">Delivered Fast</span>
              </h1>
              <p 
                ref={heroSubtitleRef}
                className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed"
              >
                Experience the finest cuisine delivered right to your doorstep. 
                Fresh ingredients, authentic flavors, and exceptional service.
              </p>
              <div ref={heroButtonRef} className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/menu"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Order Now
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                  <Play className="h-5 w-5" />
                  Watch Video
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div ref={heroImageRef} className="relative">
              <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/pizza-margherita.jpg"
                  alt="Delicious Pizza"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-orange-500 text-white p-4 rounded-full shadow-lg">
                <Star className="h-6 w-6" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white text-gray-900 p-4 rounded-full shadow-lg">
                <Award className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section ref={featuredRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Featured Dishes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our most popular and delicious dishes, carefully crafted by our expert chefs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Dish 1 */}
            <div className="featured-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64">
                <Image
                  src="/grilled-salmon.jpg"
                  alt="Grilled Salmon"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Popular
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Grilled Salmon</h3>
                <p className="text-gray-600 mb-4">Fresh Atlantic salmon with herbs and lemon</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-orange-500">$24.99</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-gray-600">4.8</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dish 2 */}
            <div className="featured-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64">
                <Image
                  src="/pasta-carbonara.webp"
                  alt="Pasta Carbonara"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  New
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Pasta Carbonara</h3>
                <p className="text-gray-600 mb-4">Classic Italian pasta with creamy sauce</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-orange-500">$18.99</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-gray-600">4.9</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dish 3 */}
            <div className="featured-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64">
                <Image
                  src="/truffle-pasta.webp"
                  alt="Truffle Pasta"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Premium
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Truffle Pasta</h3>
                <p className="text-gray-600 mb-4">Luxurious pasta with black truffle shavings</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-orange-500">$32.99</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-gray-600">4.7</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home