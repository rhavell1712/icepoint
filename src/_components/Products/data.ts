export type Product = {
    id: number
    name: string
    description: string
    price: number
    image: string
}

export const picoles: Product[] = [
    {
        id: 1,
        name: "Picolé de Maracujá",
        description: "Tropical e azedinho",
        price: 5,
        image: "picole-maracuja.jpg",
    },
    {
        id: 2,
        name: "Picolé de Coco",
        description: "Cremoso sabor tropical",
        price: 6,
        image: "picole-coco.webp",
    },
    {
        id: 3,
        name: "Picolé de Uva",
        description: "Doce e refrescante",
        price: 7,
        image: "picole-uva.jpg",
    },
    {
        id: 4,
        name: "Picolé de Morango",
        description: "Doce e refrescante",
        price: 7,
        image: "picole-morango.jpg",
    },
]

export const sorvetes: Product[] = [
    {
        id: 5,
        name: "Sorvete de Chocolate",
        description: "Intenso e cremoso",
        price: 12,
        image: "sorvete-de-chocolate.jpg",
    },
    {
        id: 6,
        name: "Sorvete de Morango",
        description: "Doce e refrescante",
        price: 11,
        image: "sorvete-de-morango.webp",
    },
    {
        id: 7,
        name: "Sorvete de Uva",
        description: "Doce e refrescante",
        price: 11,
        image: "sorvete-de-uva.avif",
    },


]

export const acais: Product[] = [
    {
        id: 8,
        name: "Açaí Puro",
        description: "Sabor intenso e cremoso",
        price: 15,
        image: "acai.jpeg",
    },
    {
        id: 9,
        name: "Açaí com Ninho",
        description: "Sabor intenso e cremoso",
        price: 15,
        image: "acai-ninho.jpg",
    },
    {
        id: 10,
        name: "Açaí com Granola",
        description: "Sabor intenso e cremoso",
        price: 15,
        image: "acai-granola.jpg",
    },


]