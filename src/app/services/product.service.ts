import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {


    public categories: Category[] = [
      { id: "all", label: "Todo" },
      { id: "alcancias", label: "Alcancías" },
      { id: "religiosas", label: "Figuras religiosas" },
      { id: "lamparas", label: "Lámparas de sal" },
      { id: "jardin", label: "Jardín" },
      { id: "sahumerios", label: "Cascadas & sahumerios" },
      { id: "animales", label: "Animales & deco" },
      { id: "otros", label: "Otros" }
    ]

    public products: Product[] = [
      { id: 1, name: 'Bulldog Francés', description: 'Figura decorativa de animal', price: 10.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, bulldog frances - marron chocolate.webp', variants: [
          {name: 'Marrón chocolate', imageUrl: '/catalog/animales/animales, bulldog frances - marron chocolate.webp'},
          {name: 'Panda', imageUrl: '/catalog/animales/animales, bulldog frances - panda.webp'},
          {name: 'Gris', imageUrl: '/catalog/animales/animales, bulldog frances - gris.webp'},
        ] },


      { id: 2, name: 'Beagle', description: 'Figura decorativa de animal', price: 15.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, beagle - dorado.webp', variants: [
          { name: 'Dorado', imageUrl: '/catalog/animales/animales, beagle - dorado.webp' },
          { name: 'Gris', imageUrl: '/catalog/animales/animales, beagle - gris.webp' },
          { name: 'Chocolate', imageUrl: '/catalog/animales/animales, beagle - chocolate.webp' },
        ] },

      { id: 2, name: 'Aguila Calva', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, águila calva sobre roca.webp', variants: [] },

      { id: 2, name: 'Cerdito Feliz', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, Cerdito rosado de cerámica feliz.webp', variants: [
          { name: 'Rosado', imageUrl: '/catalog/animales/animales, Cerdito rosado de cerámica feliz.webp' },
          { name: 'Beige', imageUrl: '/catalog/animales/animales, Cerdito beige de cerámica feliz.webp' },
        ] },

      { id: 2, name: 'Cerdito de la suerte ornamental', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, Cerdito de la suerte blanco ornamental.webp', variants: [
          { name: 'Blanco', imageUrl: '/catalog/animales/animales, Cerdito de la suerte blanco ornamental.webp' },
          { name: 'Dorado', imageUrl: '/catalog/animales/animales, Cerdito de la suerte dorado ornamental.webp' },
        ] },

       { id: 2, name: 'Cerdito con monedas y tesoro', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, Cerdito dorado con monedas y tesoro.webp', variants: [] },
      
      { id: 2, name: 'Gallo sobre calabaza', description: 'Figura decorativa de animal', price: 20.99,
      category: 'animales', imageUrl: '/catalog/animales/animales, gallo sobre calabaza y musgo.webp', variants: [
        { name: 'Marrón', imageUrl: '/catalog/animales/animales, Gallo sobre Calabazas marrón.webp' },
        { name: 'Gris', imageUrl: '/catalog/animales/animales, gallo sobre calabaza y musgo.webp' },
      ] },

      { id: 2, name: 'Loro', description: 'Figura decorativa de animal', price: 20.99,
      category: 'animales', imageUrl: '/catalog/animales/animales, loro azul.webp', variants: [
        { name: 'Azúl', imageUrl: '/catalog/animales/animales, loro azul.webp' },
        { name: 'Verde', imageUrl: '/catalog/animales/animales, loro verde.webp' },
      ] },

      { id: 2, name: 'Mono de la fortuna', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, Mono de la Fortuna con Monedas.webp', variants: [] },

      { id: 3, name: 'Perro salchicia', description: 'Figura decorativa de animal', price: 20.99,
      category: 'animales', imageUrl: '/catalog/animales/animales, perro salchicha Marrón y Dorado Glossy.png.webp', variants: [
        {name: 'Marrón y dorado glossy', imageUrl: '/catalog/animales/animales, perro salchicha Marrón y Dorado Glossy.webp'},
        {name: 'Negro y dorado glossy', imageUrl: '/catalog/animales/animales, perro salchicha Negro y Dorado Glossy.webp'},
      ] },

      { id: 3, name: 'Perro Shar Pei', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, Shar Pei dorado sentado.webp', variants: [
          {name: 'Dorado', imageUrl: '/catalog/animales/animales, Shar Pei dorado sentado.webp'},
          {name: 'Gris', imageUrl: '/catalog/animales/animales, Shar Pei gris sentado.webp'},
        ] },
      
      { id: 3, name: 'Búho majestuoso', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/Búho majestuoso blanco perla.webp', variants: [
          {name: 'Blanco perla', imageUrl: '/catalog/animales/Búho majestuoso blanco perla.webp'},
          {name: 'Gris', imageUrl: '/catalog/animales/Búho majestuoso gris.webp'},
        ] },

      { id: 2, name: 'Búhos nevados sobre ramas floreadas', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/Búhos nevados sobre rama floral.webp', variants: [] },

      { id: 2, name: 'Rana jardinera sobre roca', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/animales/jardin, Rana jardinera sobre roca.webp', variants: [] },

      { id: 2, name: 'Capibara con mochila', description: 'Figura decorativa de otros', price: 20.99,
        category: 'otros', imageUrl: '/catalog/animales/otros, capibara con mochila verde.webp', variants: [] },

      { id: 2, name: 'Sidd', description: 'Figura decorativa de otros', price: 20.99,
        category: 'otros', imageUrl: '/catalog/animales/otros, Sidd.webp', variants: [] },

      

      { id: 3, name: 'Lámpara de sal: Elefante hindú', description: 'Lámpara de sal con figura de elefante hindú', price: 20.99,
        category: 'lamparas', imageUrl: '/catalog/lamparas/religiosas, elefante hindú.jpg', variants: [
          {name: 'Marfil y plateado', imageUrl: '/catalog/lamparas/religiosas, elefante hindú.jpg'},
          {name: 'Marfil y dorado', imageUrl: '/catalog/lamparas/religiosas, elefante hindú - dorado.jpg'},
        ] },


      { id: 4, name: 'Lámpara de sal: Elefante hindú flor', description: 'Lámpara de sal con figura de elefante hindú flor', price: 20.99,
        category: 'lamparas', imageUrl: '/catalog/lamparas/religiosas, elefante hindú flor - plateado.webp', variants: [
          {name: 'Marfil y plateado', imageUrl: '/catalog/lamparas/religiosas, elefante hindú flor - plateado.webp'},
          {name: 'Marfil y dorado', imageUrl: '/catalog/lamparas/religiosas, elefante hindú flor - dorado.webp'},
        ] },


      { id: 5, name: 'Sahumerios 3', description: 'Cascada o sahumerio', price: 20.99,
        category: 'sahumerios', imageUrl: '/catalog/saumerios-3.jpg', variants: [] },
    
      { id: 8, name: 'Otros 1', description: 'Artículo de decoración', price: 10.99,
        category: 'otros', imageUrl: '/catalog/otros-1.jpg', variants: [], sizes: ['20cm', '30cm'] },
      { id: 9, name: 'Buda guerrero', description: 'Figura religiosa', price: 20.99,
        category: 'religiosas', imageUrl: '/catalog/religiosas/religiosas, buda guerrero - negro y plateado.jpg', variants: [
          { name: 'Negro y plateado', imageUrl: '/catalog/religiosas/religiosas, buda guerrero - negro y plateado.jpg' },
          { name: 'Negro y dorado', imageUrl: '/catalog/religiosas/religiosas, buda guerrero - negro y dorado.jpg' },
          { name: 'Marfil y plateado', imageUrl: '/catalog/religiosas/religiosas, buda guerrero - marfil y plateado.jpg' },
          { name: 'Marfil y dorado', imageUrl: '/catalog/religiosas/religiosas, buda guerrero - marfil y dorado.jpg' },
        ] },
      { id: 10, name: 'Lámpara de sal: Elefante hindú cuenco doble', description: 'Lámpara de sal con figura de elefante hindú', price: 20.99,
        category: 'lamparas', imageUrl: '/catalog/lamparas/lamparas, elefante hindú cuenco doble - plateado.jpg', variants: [
          { name: 'Marfil y plateado', imageUrl: '/catalog/lamparas/lamparas, elefante hindú cuenco doble - plateado.jpg' },
          { name: 'Marfil y dorado', imageUrl: '/catalog/lamparas/lamparas, elefante hindú cuenco doble - dorado.jpg' },
        ] },
      { id: 11, name: 'Lámpara de sal: Monje con cuenco en la espalda', description: 'Lámpara de sal con figura de monje', price: 20.99,
        category: 'lamparas', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco en la espalda - negro y amarillo.jpg', variants: [
          { name: 'Negro y amarillo', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco en la espalda - negro y amarillo.jpg' },
          { name: 'Negro y rojo', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco en la espalda - negro y rojo.jpg' },
          { name: 'Marfil y dorado', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco en la espalda - marfil y dorado.jpg' },
          { name: 'Marfil y plateado', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco en la espalda - marfil y plateado.jpg' },
        ] },
      { id: 12, name: 'Lámpara de sal: Monje con cuenco de rodillas', description: 'Lámpara de sal con figura de monje', price: 20.99,
        category: 'lamparas', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco de rodillas - negro y amarillo.png', variants: [
          { name: 'Negro y amarillo', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco de rodillas - negro y amarillo.png' },
          { name: 'Negro y rojo', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco de rodillas -  negro y rojo.png' },
          {name: 'Marfil y plateado', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco de rodillas - marfil y plateado.jpg'},
          {name: 'Marfil y dorado', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco de rodillas - marfil y dorado.jpg'}

        ] },
      { id: 13, name: 'Lámpara de sal: Monje con cuenco en la falda', description: 'Lámpara de sal con figura de monje', price: 20.99,
        category: 'lamparas', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco en la falda - negro y rojo.jpg', variants: [
          { name: 'Negro y rojo', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco en la falda - negro y rojo.jpg' },
          { name: 'Marfil y plateado', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco en la falda - marfil y plateado.jpg' },
          { name: 'Negro y amarillo', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco en la falda - negro y amarillo.jpg' },
          { name: 'Marfil y dorado', imageUrl: '/catalog/lamparas/lamparas, monje con cuenco en la falda - marfil y dorado.jpg' },
        ] },
      { id: 14, name: 'Lámpara de sal: Elefante hindú cuenco grande', description: 'Lámpara de sal con figura de elefante hindú', price: 20.99,
        category: 'lamparas', imageUrl: '/catalog/lamparas/lamparas, elefante hindú cuenco grande - dorado.jpg', variants: [
          { name: 'Dorado', imageUrl: '/catalog/lamparas/lamparas, elefante hindú cuenco grande - dorado.jpg' },
          { name: 'Plateado', imageUrl: '/catalog/lamparas/lamparas, elefante hindú cuenco grande - plateado.jpg' },
        ] },
      { id: 15, name: 'Lámpara de sal: Elefante hindú manta de buda', description: 'Lámpara de sal con figura de elefante hindú', price: 20.99,
        category: 'lamparas', imageUrl: '/catalog/lamparas/lamparas, elefante hindú manta de buda - dorado.jpg', variants: [
          { name: 'Dorado', imageUrl: '/catalog/lamparas/lamparas, elefante hindú manta de buda - dorado.jpg' },
          { name: 'Plateado', imageUrl: '/catalog/lamparas/lamparas, elefante hindú manta de buda - plateado.jpg' },
        ] },
      { id: 16, name: 'Lámpara de sal: Elefante hindú cuenco rectangular', description: 'Lámpara de sal con figura de elefante hindú', price: 20.99,
        category: 'lamparas', imageUrl: '/catalog/lamparas/lamparas, elefante hindú cuenco rectangular - plateado.jpg', variants: [
          { name: 'Plateado', imageUrl: '/catalog/lamparas/lamparas, elefante hindú cuenco rectangular - plateado.jpg' },
          { name: 'Dorado', imageUrl: '/catalog/lamparas/lamparas, elefante hindú cuenco rectangular - dorado.jpg' },
        ] },
    ];
}
