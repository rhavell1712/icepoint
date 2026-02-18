"use client"

import { useEffect, useRef, useState } from "react"
import { Product } from "./data"
import { useCart } from "@/src/context/cartcontext"

interface Props {
    product: Product
}

export function ProductCard({ product }: Props) {
    const { addItem } = useCart()

    const cardRef = useRef<HTMLDivElement>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    setVisible(entry.isIntersecting)
                })
            },
            { threshold: 0.25 }
        )

        if (cardRef.current) observer.observe(cardRef.current)

        return () => observer.disconnect()
    }, [])

    return (
        <div
            ref={cardRef}
            className={`
                group
                min-w-65 sm:min-w-75 md:min-w-75 lg:min-w-[320px]
                bg-white/5
                border border-white/10
                rounded-2xl
                overflow-hidden
                shadow-xl
                backdrop-blur-lg
                transform transition-all duration-700
                hover:-translate-y-1
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
            `}
        >

            {/* IMAGEM */}
            <div className="relative h-52 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute bottom-3 left-3 bg-black/60 px-3 py-1 rounded-full text-white font-semibold">
                    R$ {product.price.toFixed(2)}
                </span>
            </div>

            {/* CONTEÚDO */}
            <div className="p-5">

                <h3 className={`
                    text-lg font-semibold text-white
                    transition-all duration-700
                    ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}
                `}>
                    {product.name}
                </h3>

                <p className="text-sm text-white/60 mb-4 transition-opacity duration-700 delay-100">
                    {product.description}
                </p>

                <button
                    type="button"
                    onClick={() =>
                        addItem({
                            id: product.id.toString(),
                            name: product.name,
                            price: product.price,
                        })
                    }
                    className="
                        w-full
                        py-3
                        rounded-xl
                        bg-linear-to-r
                        from-cyan-400
                        to-purple-500
                        font-medium
                        transition-all duration-400
                        hover:scale-105
                        active:scale-95
                    "
                >
                    + Adicionar
                </button>
            </div>
        </div>
    )
}
