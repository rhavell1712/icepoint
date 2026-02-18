"use client"
import { useEffect, useRef, useState } from "react"

interface ContactProps {
    address: string
    mapsQuery: string
    whatsapp: string
}

export function Contact({
    address,
    mapsQuery,
    whatsapp,
}: ContactProps) {

    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`
    const whatsappUrl = `https://wa.me/${whatsapp}`

    const infoCardRef = useRef<HTMLDivElement>(null)
    const mapCardRef = useRef<HTMLDivElement>(null)

    const [infoVisible, setInfoVisible] = useState(false)
    const [mapVisible, setMapVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.target === infoCardRef.current) setInfoVisible(entry.isIntersecting)
                    if (entry.target === mapCardRef.current) setMapVisible(entry.isIntersecting)
                })
            },
            { threshold: 0.3 }
        )

        if (infoCardRef.current) observer.observe(infoCardRef.current)
        if (mapCardRef.current) observer.observe(mapCardRef.current)

        return () => observer.disconnect()
    }, [])

    return (
        <section id="contact" className="relative py-24 px-6 overflow-hidden bg-slate-950">

            {/* Background Premium */}
            <div className="absolute inset-0 -z-20">

                {/* Gradiente base */}
                <div className="
                    absolute inset-0
                    bg-linear-to-br
                    from-slate-950
                    via-blue-950/80
                    to-slate-900
                " />

                {/* Glow central */}
                <div className="
                    absolute top-1/3 left-1/2
                    -translate-x-1/2
                    w-150 h-150
                    bg-cyan-500/5
                    blur-3xl
                    rounded-full
                " />

                {/* Glow lateral roxo */}
                <div className="
                    absolute bottom-0 right-0
                    w-150 h-150
                    bg-purple-500/10
                    blur-3xl
                    rounded-full
                " />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">

                {/* Título */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Contato & Localização
                    </h2>
                    <p className="text-gray-400 mt-4">
                        Venha nos visitar ou fale conosco.
                    </p>
                </div>

                <div className="grid gap-10 md:grid-cols-2">

                    {/* CARD INFORMAÇÕES */}
                    <div
                        ref={infoCardRef}
                        className={`
                            relative
                            bg-white/5
                            border border-white/10
                            backdrop-blur-xl
                            rounded-3xl
                            p-8 md:p-10
                            overflow-hidden
                            transform transition-all duration-700
                            ${infoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                        `}
                    >

                        <div className="absolute -top-20 -right-20 w-60 h-60 bg-cyan-500/10 blur-3xl rounded-full" />

                        {/* Horário */}
                        <div className="mb-10 relative">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-cyan-400/20 to-purple-400/20 flex items-center justify-center text-cyan-400">
                                    ⏰
                                </div>
                                <h3 className="text-xl font-semibold text-white">
                                    Horário
                                </h3>
                            </div>

                            <p className="text-gray-300">
                                Segunda a Sábado <br />
                                <span className="text-white font-medium">
                                    10h às 22h
                                </span>
                            </p>
                        </div>

                        {/* Endereço */}
                        <div className="mb-10 relative">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-400/20 to-cyan-400/20 flex items-center justify-center text-purple-400">
                                    📍
                                </div>
                                <h3 className="text-xl font-semibold text-white">
                                    Localização
                                </h3>
                            </div>

                            <p className="text-gray-300 leading-relaxed">
                                {address}
                            </p>
                        </div>

                        {/* Botões */}
                        <div className="flex flex-col gap-4 relative">

                            <a
                                href={googleMapsUrl}
                                target="_blank"
                                className="
                                    bg-linear-to-r
                                    from-cyan-400
                                    to-purple-500
                                    text-black
                                    font-semibold
                                    px-6 py-3
                                    rounded-xl
                                    text-center
                                    transition-all duration-300
                                    hover:-translate-y-1
                                    hover:scale-105
                                    active:scale-95
                                "
                            >
                                Ver rota no Google Maps
                            </a>

                            <a
                                href={whatsappUrl}
                                target="_blank"
                                className="
                                    bg-green-500
                                    text-black
                                    font-semibold
                                    px-6 py-3
                                    rounded-xl
                                    text-center
                                    transition-all duration-300
                                    hover:-translate-y-1
                                    hover:scale-105
                                    active:scale-95
                                "
                            >
                                Falar no WhatsApp
                            </a>

                        </div>
                    </div>

                    {/* CARD MAPA */}
                    <div
                        ref={mapCardRef}
                        className={`
                            relative
                            bg-white/5
                            border border-white/10
                            backdrop-blur-xl
                            rounded-3xl
                            overflow-hidden
                            h-87 md:h-auto
                            transform transition-all duration-700
                            ${mapVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                        `}
                    >

                        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-500/10 blur-3xl rounded-full" />

                        <iframe
                            src={`https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`}
                            loading="lazy"
                            className="w-full h-full border-0"
                        />
                    </div>

                </div>

            </div>
        </section>
    )
}
