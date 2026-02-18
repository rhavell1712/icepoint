
import { Hero } from "@/src/_components/Hero/hero";
import { Products } from "@/src/_components/Products/products";
import { Contact } from "@/src/_components/Contact/contact";
import { CartButton } from "../_components/Cart/cartbutton";



export default function Home() {
    return (
        <main className="min-h-screen overflow-auto">
            <Hero />
            <Products />
            <Contact
                address="Ponto Alto, Domingos Martins - ES"
                mapsQuery="Ponto Alto, Domingos Martins - ES"
                whatsapp="27999741850" />
            <CartButton />
        </main>
    );
}