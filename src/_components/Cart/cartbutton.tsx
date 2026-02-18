"use client"

import { useState } from "react"
import { useCart } from "@/src/context/cartcontext"
import { CartDrawer } from "./cartdrawer"

export function CartButton() {
    const { items } = useCart()
    const [open, setOpen] = useState(false)

    const count = items.reduce((acc, item) => acc + item.quantity, 0)

    return (
        <>
            {/* BOTÃO FLUTUANTE */}
            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-6 right-6 z-50
                w-16 h-16 rounded-full
                bg-linear-to-br from-cyan-400 to-purple-500
                flex items-center justify-center
                shadow-lg shadow-cyan-500/30
                transition-transform duration-200
                hover:scale-105 active:scale-95"
            >
                {/* ÍCONE PNG */}
                <img
                    src="carrinho.png"
                    alt="Carrinho"
                    className="w-7 h-7 brightness-0 invert"
                />

                {/* BADGE VERMELHA */}
                {count > 0 && (
                    <span
                        className="absolute -top-1 -right-1
                    bg-red-500 text-white
                    text-xs font-bold
                    min-w-5.5 h-5.5
                    px-1
                    flex items-center justify-center
                    rounded-full
                    shadow-md"
                    >
                        {count}
                    </span>
                )}
            </button>

            <CartDrawer open={open} setOpen={setOpen} />
        </>
    )
}
