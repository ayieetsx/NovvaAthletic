  // Ejemplo de las variante de colores, tallas y precio de una prenda:
    // {
    //   marca: "breath",
    //   nombre: "Sudadera Negra Rojo",
    //   genero: "hombre",
    //   foto: "Images/BreathDivinity/SudaderaNegraRojo.jpg",
    //   fotosExtra: ["Images/Algo/EASAS"]
    //   tallas: ["Unitalla"]
    //   mensaje: {texto: "Este es un mensaje de ejemplo."}
    textoConMarcas: [
        "Tela suave y elástica",
        "Corte holgado",
        "Lavar con agua fría"
     ]
    //   precio: 1200, --- MXN, cuando no hay variantes de color y talla. Si hay variantes, se ignora este precio
    //   variantes: [
    //     { color: "Negro con rojo", tallas: ["S", "M", "L", "XL"], *precio: 1200* }, no sé si añadir precios a cada prenda pero si quieren lo puedo poner lol
    //     { color: "Negro con blanco", tallas: ["S", "M", "L"], disponible : true or false }
    //   ]
    // },d

      // agregar accesorios aquí con nombre, foto, precio y tallas

const ejemplo = {
      marca: "lulu",
      nombre: "Chamarras De Compresión",
      genero: "mujer",
      foto: "Images/lululemon/ChamarrasComp1.jpg",
      fotosExtra: ["Images/lululemon/ChamarrasComp2.jpg", "Images/lululemon/ChamarrasComp3.jpg"],
      tallas: ["Unitalla"],
      precio: 390,
      mensaje: {texto: "UN EJEMPLOO JHEHJEJHE"},
      textoConMarcas: [
        "Todos los colores disponibles.",
        "Logo vinil textil.",
      ]

}

const ejemploConColor = {
      marca: "breath",
      nombre: "Pantalon negro bordado blanco",
      genero: "hombre",
      foto: "Images/BreathDivinity/PantalonNegroBordadoBlanco.jpg",
      disponible: true,
      tallas: ["S", "M", "L"],

      precio: 1000,

      variantes:[
        {
          marca: "breath",
          nombre: "Neon",
          genero: "hombre",
          nombreColor: "Neon increible",
          color: "Morado con azul",
          tallas: ["S", "M", "L"],
          disponible: true,
          precio: 1200,
          foto: "Images/BreathDivinity/PantalonBordadoNeon.jpg",
        }
      ]
    }
