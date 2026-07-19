export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  rate: {
    rate: number;
    count: number;
  };
  category: string;
};

export const products: Product[] = [
  {
    id: 1,
    title: "Laptop Pro X",
    price: 1299,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    description: "Potencia profesional para desarrolladores exigentes.",
    rate: {
      rate: 4.5,
      count: 120,
    },
    category: "Electronics",
  },
  {
    id: 2,
    title: "Smartphone Elite",
    price: 899,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    description: "Rendimiento y diseño en la palma de tu mano.",
    rate: {
      rate: 4.2,
      count: 95,
    },
    category: "Electronics",
  },
{
    id: 3,
    title: "Headphones Studio",
    price: 299,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e", // URL Corregida
    description: "Sonido profesional para trabajo y entretenimiento.",
    rate: {
      rate: 4.0,
      count: 80,
    },
    category: "Electronics",
},
  {
    id: 4,
    title: "Teclado Mecánico Inalámbrico",
    price: 145,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    description: "Interruptores táctiles silenciosos y retroiluminación RGB inteligente.",
    rate: {
      rate: 4.7,
      count: 210,
    },
    category: "Electronics",
  },
  {
    id: 5,
    title: "Monitor Ultrawide 34''",
    price: 499,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf",
    description: "Pantalla curva ideal para multitarea y máxima productividad de código.",
    rate: {
      rate: 4.6,
      count: 145,
    },
    category: "Electronics",
  },
  {
    id: 6,
    title: "Cámara Mirrorless 4K",
    price: 1150,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    description: "Captura imágenes de alta fidelidad y video con autoenfoque avanzado.",
    rate: {
      rate: 4.8,
      count: 64,
    },
    category: "Electronics",
  },
  {
    id: 7,
    title: "Mochila Ergonómica Impermeable",
    price: 75,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    description: "Compartimento acolchado para laptops de hasta 16 pulgadas y puerto de carga USB.",
    rate: {
      rate: 4.4,
      count: 320,
    },
    category: "Accessories",
  },
  {
    id: 8,
    title: "Reloj Inteligente Sport",
    price: 199,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1",
    description: "Monitoreo de ritmo cardíaco, GPS integrado y batería de larga duración.",
    rate: {
      rate: 4.3,
      count: 180,
    },
    category: "Electronics",
  },
  {
    id: 9,
    title: "Cafetera de Filtro Programable",
    price: 89,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085", 
    description: "Despierta con café fresco gracias a su temporizador automático de 24 horas.",
    rate: {
      rate: 4.1,
      count: 98,
    },
    category: "Home & Kitchen",
  },
  {
    id: 10,
    title: "Lámpara de Escritorio LED",
    price: 39,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
    description: "Brazo flexible, control táctil y múltiples modos de temperatura para proteger la vista.",
    rate: {
      rate: 4.5,
      count: 75,
    },
    category: "Home & Kitchen",
  },
  {
    id: 11,
    title: "Silla de Escritorio Ergonómica",
    price: 249,
    image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b",
    description: "Soporte lumbar ajustable y malla transpirable para largas jornadas de trabajo.",
    rate: {
      rate: 4.6,
      count: 112,
    },
    category: "Home & Kitchen",
  },
  {
    id: 12,
    title: "Mouse Ergonómico Vertical",
    price: 59,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
    description: "Diseño angular diseñado para reducir la tensión muscular de la muñeca.",
    rate: {
      rate: 4.4,
      count: 140,
    },
    category: "Electronics",  
  }
];