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

      //** ANIMALES  **/
      { id: 2, name: 'Beagle', description: 'Figura decorativa de animal', price: 15.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, beagle - dorado.webp', variants: [
          { name: 'Dorado', imageUrl: '/catalog/animales/animales, beagle - dorado.webp' },
          { name: 'Gris', imageUrl: '/catalog/animales/animales, beagle - gris.webp' },
          { name: 'Chocolate', imageUrl: '/catalog/animales/animales, beagle - chocolate.webp' },
        ] },

      { id: 17, name: 'Aguila Calva', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, águila calva sobre roca.webp', variants: [] },

      { id: 18, name: 'Cerdito Feliz', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, Cerdito rosado de cerámica feliz.webp', variants: [
          { name: 'Rosado', imageUrl: '/catalog/animales/animales, Cerdito rosado de cerámica feliz.webp' },
          { name: 'Beige', imageUrl: '/catalog/animales/animales, Cerdito beige de cerámica feliz.webp' },
        ] },

      { id: 19, name: 'Cerdito de la suerte ornamental', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, Cerdito de la suerte blanco ornamental.webp', variants: [
          { name: 'Blanco', imageUrl: '/catalog/animales/animales, Cerdito de la suerte blanco ornamental.webp' },
          { name: 'Dorado', imageUrl: '/catalog/animales/animales, Cerdito de la suerte dorado ornamental.webp' },
        ] },

       { id: 20, name: 'Cerdito con monedas y tesoro', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, Cerdito dorado con monedas y tesoro.webp', variants: [] },

      { id: 21, name: 'Gallo sobre calabaza', description: 'Figura decorativa de animal', price: 20.99,
      category: 'animales', imageUrl: '/catalog/animales/animales, gallo sobre calabaza y musgo.webp', variants: [
        { name: 'Marrón', imageUrl: '/catalog/animales/animales, Gallo sobre Calabazas marrón.webp' },
        { name: 'Gris', imageUrl: '/catalog/animales/animales, gallo sobre calabaza y musgo.webp' },
      ] },

      { id: 22, name: 'Loro', description: 'Figura decorativa de animal', price: 20.99,
      category: 'animales', imageUrl: '/catalog/animales/animales, loro azul.webp', variants: [
        { name: 'Azúl', imageUrl: '/catalog/animales/animales, loro azul.webp' },
        { name: 'Verde', imageUrl: '/catalog/animales/animales, loro verde.webp' },
      ] },

      { id: 23, name: 'Mono de la fortuna', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, Mono de la Fortuna con Monedas.webp', variants: [] },

      { id: 3, name: 'Perro salchicia', description: 'Figura decorativa de animal', price: 20.99,
      category: 'animales', imageUrl: '/catalog/animales/animales, perro salchicha Marrón y Dorado Glossy.webp', variants: [
        {name: 'Marrón y dorado glossy', imageUrl: '/catalog/animales/animales, perro salchicha Marrón y Dorado Glossy.webp'},
        {name: 'Negro y dorado glossy', imageUrl: '/catalog/animales/animales, perro salchicha Negro y Dorado Glossy.webp'},
      ] },

       { id: 24, name: 'Lechuza', description: 'Figura decorativa de animal', price: 20.99,
      category: 'animales', imageUrl: '/catalog/animales/animales, lechuza dorada.webp', variants: [
        {name: 'Dorada', imageUrl: '/catalog/animales/animales, lechuza dorada.webp'},
        {name: 'Gris', imageUrl: '/catalog/animales/animales, lechuza gris.webp'},
        {name: 'Marrón', imageUrl: '/catalog/animales/animales, lechuza marron.webp'}
      ] },


      { id: 25, name: 'Perro Shar Pei', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/animales, Shar Pei dorado sentado.webp', variants: [
          {name: 'Dorado', imageUrl: '/catalog/animales/animales, Shar Pei dorado sentado.webp'},
          {name: 'Gris', imageUrl: '/catalog/animales/animales, Shar Pei gris sentado.webp'},
        ] },

      { id: 26, name: 'Búho majestuoso', description: 'Figura decorativa de animal', price: 20.99,
        category: 'animales', imageUrl: '/catalog/animales/Búho majestuoso blanco perla.webp', variants: [
          {name: 'Blanco perla', imageUrl: '/catalog/animales/Búho majestuoso blanco perla.webp'},
          {name: 'Gris', imageUrl: '/catalog/animales/Búho majestuoso gris.webp'},
        ] },

       { id: 27, name: 'Búhos nevados sobre ramas floreadas', description: 'Figura decorativa de animal', price: 20.99,
         category: 'animales', imageUrl: '/catalog/animales/Búhos nevados sobre rama floral.webp', variants: [] },

       { id: 42, name: 'Cobra real', description: 'Figura decorativa de animal', price: 20.99,
         category: 'animales', imageUrl: '/catalog/animales/animales, Figura de cobra dorada y teal.webp', variants: [] },


      //** JARDIN  **/
      { id: 28, name: 'Rana jardinera sobre roca', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/jardin/jardin, Rana jardinera sobre roca.webp', variants: [] },

       { id: 29, name: 'Gnomo de jardín con letrero Bienvenido', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/jardin/jardin, Gnomo de jardín con letrero Bienvenido.webp', variants: [] },

      { id: 30, name: 'Gnomo de jardín con erizos', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/jardin/jardin, Gnomo de jardín con erizos.webp', variants: [] },

      { id: 31, name: 'Gnimo de jardín de brazos cruzados', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/jardin/jardin, Gnomo de jardín de brazos cruzados.webp', variants: [] },

      //** OTROS  **/
      { id: 32, name: 'Capibara con mochila', description: 'Figura decorativa de otros', price: 20.99,
        category: 'otros', imageUrl: '/catalog/otros/otros, capibara con mochila verde.webp', variants: [] },

      { id: 33, name: 'Sidd', description: 'Figura decorativa de otros', price: 20.99,
        category: 'otros', imageUrl: '/catalog/otros/otros, Sidd.webp', variants: [] },

       { id: 34, name: 'Copa mundial de fútbol', description: 'Figura decorativa de otros', price: 20.99,
         category: 'otros', imageUrl: '/catalog/otros/otros,FIFA copa del mundo.webp', variants: [] },

       { id: 43, name: 'Calavera pirata con tesoro dorado', description: 'Figura decorativa de otros', price: 20.99,
         category: 'otros', imageUrl: '/catalog/otros/otros, Calavera Pirata con Tesoro Dorado.webp', variants: [] },

       { id: 35, name: 'Perros de Bienvenida', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/jardin/jardin, perros “Bienvenido” golden.webp', variants: [
          {name: 'Golden', imageUrl: '/catalog/jardin/jardin, perros “Bienvenido” golden.webp'},
          {name: 'Con manchas', imageUrl: '/catalog/jardin/jardin, Perros “Bienvenido” con manchas.webp'},
          {name: 'Gris', imageUrl: '/catalog/jardin/jardin, perros “Bienvenido” gris.webp'}
        ] },

      { id: 37, name: 'Perro pastor alemán en letrero de bienvenida', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/jardin/animales, Perro pastor alemán en letrero de bienvenida.webp', variants: [] },

      { id: 38, name: 'Perro Rottweiler con letrero Bienvenido', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/jardin/animales, Perro Rottweiler con letrero Bienvenido.webp', variants: [] },

      { id: 39, name: 'Perro Westie en letrero de bienvenida', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/jardin/animales, Perro Westie en letrero de bienvenida.webp', variants: [] },

      { id: 40, name: 'Jardinero con Carretilla', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/jardin/jardin, Estatua Vintage de Jardinero con Carretilla.webp', variants: [] },

      { id: 41, name: 'Búho decorativo con letrero de bienvenida', description: 'Figura decorativa de jardín', price: 20.99,
        category: 'jardin', imageUrl: '/catalog/jardin/jardin, Búho decorativo con letrero de bienvenida gris.webp', variants: [
          { name: 'Gris', imageUrl: '/catalog/jardin/jardin, Búho decorativo con letrero de bienvenida gris.webp' },
          { name: 'Marrón claro', imageUrl: '/catalog/jardin/jardin, Búho decorativo con letrero de bienvenida marron claro.webp' },
          { name: 'Marrón oscuro', imageUrl: '/catalog/jardin/jardin, Búho decorativo con letrero Bienvenido marron oscuro.webp' },
        ] },

      //** LAMPARAS  **/
      { id: 36, name: 'Lámpara de sal: Elefante hindú', description: 'Lámpara de sal con figura de elefante hindú', price: 20.99,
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

      //** RELIGIOSAS  **/
      { id: 9, name: 'Buda guerrero', description: 'Figura religiosa', price: 20.99,
        category: 'religiosas', imageUrl: '/catalog/religiosas/religiosas, Buda guerrero - negro plateado.webp', variants: [
          { name: 'Negro y plateado', imageUrl: '/catalog/religiosas/religiosas, Buda guerrero - negro plateado.webp' },
          { name: 'Negro y dorado', imageUrl: '/catalog/religiosas/religiosas, buda guerrero negro y dorado.webp' },
          { name: 'Marfil y plateado', imageUrl: '/catalog/religiosas/religiosas, Buda guerrero - marfil y plateado.webp' },
          { name: 'Marfil y dorado', imageUrl: '/catalog/religiosas/religiosas, Buda guerrero - marfil y dorado.png.webp' },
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
