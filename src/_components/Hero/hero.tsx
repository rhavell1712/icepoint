"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-screen bg-linear-to-br from-slate-950 via-blue-950 to-slate-900 text-white flex items-center justify-center px-6 overflow-hidden"
        >
            <div className="max-w-3xl w-full text-center relative z-10">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6"
                >
                    <span className="text-cyan-400 text-sm">❄</span>
                    <span className="text-sm text-white/80">Gelados Premium</span>
                </motion.div>

                {/* Título */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
                >
                    IcePoint
                </motion.h1>

                {/* Subtítulo */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="text-lg sm:text-xl text-white/80 mb-2"
                >
                    O ponto certo do gelado perfeito
                </motion.p>

                {/* Descrição */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="text-sm sm:text-base text-white/60 mb-10"
                >
                    Sorvetes, açaís e picolés feitos para refrescar seu dia
                </motion.p>

                {/* Botão */}
                <div className="flex flex-col gap-4 sm:flex-row justify-center">
                    <a href="#products">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -4 }}
                            whileTap={{ scale: 0.95, y: 2 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="px-8 py-4 rounded-2xl bg-linear-to-r from-cyan-400 to-purple-500 text-white font-semibold text-lg shadow-lg"
                        >
                            Montar meu pedido
                        </motion.button>
                    </a>
                    <a href="#contact">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -4 }}
                            whileTap={{ scale: 0.95, y: 2 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="px-8 py-4 rounded-2xl bg-linear-to-r from-cyan-400 to-purple-500 text-white font-semibold text-lg shadow-lg"
                        >
                            Fale comigo
                        </motion.button>
                    </a>
                </div>

            </div>
            <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-b from-transparent to-slate-950 backdrop-blur-sm pointer-events-none" />

        </motion.section>
    );
}
