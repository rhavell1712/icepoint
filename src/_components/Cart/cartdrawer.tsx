"use client"

import { useCart } from "@/src/context/cartcontext"
import { useState } from "react"

interface Props {
    open: boolean
    setOpen: (value: boolean) => void
}

export function CartDrawer({ open, setOpen }: Props) {
    const { items, increase, decrease, removeItem, total } = useCart()
    const [name, setName] = useState("")

    function handleSend() {
        if (!name) {
            alert("Digite seu nome")
            return
        }

        if (items.length === 0) {
            alert("Seu carrinho está vazio")
            return
        }

        const message = `
Olá, meu nome é ${name}.

Gostaria de pedir:

${items
                .map(
                    item =>
                        `${item.name} x${item.quantity} - R$ ${(item.price * item.quantity).toFixed(2)}`
                )
                .join("\n")}

Total: R$ ${total.toFixed(2)}
`

        const url = `https://wa.me/27999741850?text=${encodeURIComponent(message)}`

        window.open(url, "_blank")
    }

    return (
        <>
            {/* Overlay escuro */}
            <div
                onClick={() => setOpen(false)}
                className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity z-40 ${open ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
            />

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-95 max-w-full 
      bg-white/5 backdrop-blur-2xl border-l border-white/10
      shadow-2xl p-6 flex flex-col
      transition-transform duration-300 z-50
      ${open ? "translate-x-0" : "translate-x-full"}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-white text-xl font-semibold">
                        Seu Pedido
                    </h2>

                    <button
                        onClick={() => setOpen(false)}
                        className="text-white/70 hover:text-white transition"
                    >
                        ✕
                    </button>
                </div>

                {/* Lista de itens */}
                <div className="flex-1 space-y-5 overflow-y-auto pr-1">
                    {items.map(item => (
                        <div
                            key={item.id}
                            className="bg-white/5 border border-white/10 
            rounded-2xl p-4 backdrop-blur-xl shadow-lg"
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-white font-medium">
                                        {item.name}
                                    </p>
                                    <p className="text-cyan-400 font-semibold">
                                        R$ {item.price.toFixed(2)}
                                    </p>
                                </div>

                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="text-red-400 hover:text-red-500 transition"
                                >
                                    ✕
                                </button>
                            </div>

                            <div className="flex items-center gap-4 mt-4">
                                <button
                                    onClick={() => decrease(item.id)}
                                    className="w-8 h-8 rounded-full bg-white/10 
                border border-white/10 text-white
                hover:bg-white/20 transition"
                                >
                                    -
                                </button>

                                <span className="text-white font-medium">
                                    {item.quantity}
                                </span>

                                <button
                                    onClick={() => increase(item.id)}
                                    className="w-8 h-8 rounded-full bg-white/10 
                border border-white/10 text-white
                hover:bg-white/20 transition"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Total + botão */}
                <div className="pt-6 border-t border-white/10">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-white/70">Total</span>
                        <span className="text-2xl font-bold bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                            R$ {total.toFixed(2)}
                        </span>
                    </div>

                    <input
                        type="text"
                        placeholder="Seu nome"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full mb-4 p-3 rounded-xl
          bg-white/10 border border-white/10
          text-white placeholder:text-white/50
          focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    />

                    <button
                        onClick={handleSend}
                        className="w-full py-3 rounded-full
          bg-green-500 hover:bg-green-600
          text-white font-semibold
          shadow-lg transition active:scale-95"
                    >
                        Enviar pedido no WhatsApp
                    </button>
                </div>
            </div>
        </>
    )

}
