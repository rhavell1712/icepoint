"use client"

import { useEffect, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { Product } from "./data"
import { ProductCard } from "./productcard"

interface Props {
    title: string
    icon: string
    products: Product[]
    visible: boolean
}

export function ProductCarousel({ title, icon, products }: Props) {

    const [selectedIndex, setSelectedIndex] = useState(0)
    const [canScrollPrev, setCanScrollPrev] = useState(false)
    const [canScrollNext, setCanScrollNext] = useState(false)

    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: "center",
        slidesToScroll: 1,
        containScroll: "trimSnaps",
        loop: true, // 🔥 Mobile padrão
        breakpoints: {
            "(min-width: 768px)": {
                align: "start",
                loop: false, // 🔥 Desktop sem loop
            }
        }
    })

    useEffect(() => {
        if (!emblaApi) return

        const updateState = () => {
            setSelectedIndex(emblaApi.selectedScrollSnap())
            setCanScrollPrev(emblaApi.canScrollPrev())
            setCanScrollNext(emblaApi.canScrollNext())
        }

        emblaApi.on("select", updateState)
        emblaApi.on("reInit", updateState)
        updateState()

        return () => {
            emblaApi.off("select", updateState)
            emblaApi.off("reInit", updateState)
        }
    }, [emblaApi])

    function scrollNext() {
        emblaApi?.scrollNext()
    }

    function scrollPrev() {
        emblaApi?.scrollPrev()
    }

    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 768

    const showDesktopArrows = products.length > 3
    const showMobileArrows = products.length > 1

    return (
        <section className="mb-16">
            <div className="flex items-center gap-3 mb-6 px-6">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-cyan-400/20 to-purple-400/20 flex items-center justify-center text-cyan-400 text-xl">
                    {icon}
                </div>

                <h2 className="text-2xl font-bold text-white">
                    {title}
                </h2>
            </div>

            <div className="relative px-6 select-none">

                {/* 🔥 SETA ESQUERDA */}
                {(
                    (!isDesktop && showMobileArrows) ||
                    (isDesktop && showDesktopArrows && canScrollPrev)
                ) && (
                        <button
                            onClick={scrollPrev}
                            className="
                        absolute left-2 md:left-0
                        top-1/2 -translate-y-1/2
                        z-20
                        w-11 h-11 rounded-full
                        bg-white/10 backdrop-blur-xl
                        border border-white/20
                        shadow-lg
                        flex items-center justify-center
                        text-white text-xl
                        transition-all duration-300
                        hover:bg-white/20 hover:scale-110
                        "
                        >
                            ‹
                        </button>
                    )}

                {/* 🔥 SETA DIREITA */}
                {(
                    (!isDesktop && showMobileArrows) ||
                    (isDesktop && showDesktopArrows && canScrollNext)
                ) && (
                        <button
                            onClick={scrollNext}
                            className="
                        absolute right-2 md:right-0
                        top-1/2 -translate-y-1/2
                        z-20
                        w-11 h-11 rounded-full
                        bg-white/10 backdrop-blur-xl
                        border border-white/20
                        shadow-lg
                        flex items-center justify-center
                        text-white text-xl
                        transition-all duration-300
                        hover:bg-white/20 hover:scale-110
                        "
                        >
                            ›
                        </button>
                    )}

                {/* 🔥 CARROSSEL */}
                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="
                                flex-[0_0_85%]
                                sm:flex-[0_0_60%]
                                md:flex-[0_0_33.333%]
                                min-w-0
                                px-3
                                "
                            >
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* 🔥 BOLINHAS (apenas mobile) */}
                <div className="flex justify-center mt-6 gap-3 md:hidden">
                    {products.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => emblaApi?.scrollTo(index)}
                            className={`h-2 rounded-full transition-all duration-300
                            ${index === selectedIndex
                                    ? "w-6 bg-cyan-400"
                                    : "w-2 bg-white/30"
                                }`}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}
