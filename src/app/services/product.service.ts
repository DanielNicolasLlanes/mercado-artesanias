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
          { name: 'Gris', imageUrl: '/catalog/animales/animales, beagle - gris.png' },
          { name: 'Chocolate', imageUrl: '/catalog/animales/animales, beagle - chocolate.png' },
        ] },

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
