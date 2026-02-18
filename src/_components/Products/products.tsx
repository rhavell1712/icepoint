"use client"

import { useEffect, useRef, useState } from "react"
import { ProductCarousel } from "./productcarrousel"
import { picoles, sorvetes, acais } from "./data"

export function Products() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisible(true)
                    }
                })
            },
            { threshold: 0.2 }
        )

        if (sectionRef.current) observer.observe(sectionRef.current)

        return () => observer.disconnect()
    }, [])

    return (
        <div
            id="products"
            ref={sectionRef}
            className="bg-slate-950 py-20"
        >
            <ProductCarousel
                title="Picolés"
                icon="❄"
                products={picoles}
                visible={visible}
            />

            <ProductCarousel
                title="Sorvetes"
                icon="🍨"
                products={sorvetes}
                visible={visible}
            />

            <ProductCarousel
                title="Açaís"
                icon="🍨"
                products={acais}
                visible={visible}
            />
        </div>
    )
}
