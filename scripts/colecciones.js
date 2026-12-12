const catalogoNovva = new Map();
const monedaNovva = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });

(() => {
  "use strict";

  

  const COLORES = {
    negro: { color: "Negro", muestra: "#16171a" },
    negroOscuro: { color: "Negro oscuro", muestra: "#09090b" },
    blanco: { color: "Blanco", muestra: "#f7f5ef" },
    crema: { color: "crema", muestra: "#faecd7" },
    gris: { color: "Gris", muestra: "#888d95" },
    azul: { color: "Azul", muestra: "#316ac4" },
    rojo: { color: "Rojo", muestra: "#c93943" },
    rosa: { color: "Rosa", muestra: "#e6a0bc" },
    melon: { color: "melon", muestra: "#f8b756" },
    verde: { color: "Verde", muestra: "#478168" },
    beige: { color: "Beige", muestra: "#d8c3a1" },
    azulMarino: { color: "Azul marino", muestra: "#192d50" },
    celeste: { color: "Celeste", muestra: "#89c9eb" },
    crema: { color: "Crema", muestra: "#f2e5ce" },
    olivo: { color: "Verde olivo", muestra: "#697348" },
    ciruela: { color: "Ciruela", muestra: "#724568" },
    azulNegro: { color: "Azul con negro", muestra: "linear-gradient(135deg, #316ac4 50%, #16171a 50%)" },
    negroBlanco: { color: "Negro con blanco", muestra: "linear-gradient(135deg, #16171a 50%, #f7f5ef 50%)" },
    negroRojo: { color: "Negro con rojo", muestra: "linear-gradient(135deg, #16171a 50%, #c93943 50%)" },
    moradoAzul: { color: "Morado con azul", muestra: "linear-gradient(135deg, #800080 50%, #316ac4 50%)" }
  };

  const muestrasPorNombre = new Map(
    Object.entries(COLORES).flatMap(([clave, { color, muestra }]) => [
      [clave.toLowerCase(), muestra], [color.toLowerCase(), muestra]
    ])
  );

  // En cada variante puedes poner nombreColor: "Azul marino".
  function variantesDe(prenda) {
    const variantes = prenda.variantes ?? [];
    return variantes.map(variante => {
      const color = variante.color?.trim();
      const nombreColor = variante.nombreColor?.trim() || color || "";
      const nombre = (color || nombreColor).toLowerCase();
      const muestra = variante.muestra || muestrasPorNombre.get(nombre) ||
        (CSS.supports("color", nombre) ? nombre : "transparent");
      const foto = variante.foto || prenda.foto;
      const id = variante.id ?? variante.nombre ?? color ?? foto;
      return { ...variante, foto, id, nombreColor, nombre: variante.nombre || nombreColor || prenda.nombre, muestra };
    });
  }

  const marcas = [
    { id: "breath", nombre: "Breath Divinity" },
    { id: "youngla", nombre: "YoungLA" },
    { id: "gymshark", nombre: "Gymshark" },
    { id: "CivilRegime", nombre: "Civil Regime" },
    { id: "lulu", nombre: "Lululemon" },
    { id: "aloyoga", nombre: "AloYoga" },
    { id: "dfyne", nombre: "DFYNE" },
    { id: "nike", nombre: "Nike" }
  ];

  
  
  // listado de todos las prendas
  // Agrega productos en el apartado correspondiente.
  const accesorios = [
    {
      titulo: "Diademas de mujer",
      subsecciones: [
        {
          titulo: "Diademas Gymshark",
          marca: "Gymshark",
          productos: [
            {
              nombre: "Diadema Gymshark (ejemplo)",
              foto: "Images/Logos/Gymshark/images",
              tallas: ["Unitalla"],
              disponible: false,
              mensaje: "Ficha de muestra con una imagen temporal.",
            },
          ],
        },
        { titulo: "Diademas Alo", marca: "Alo", productos: [] },
      ],
    },
    {
      titulo: "Pulseras (Ejemplo)",
      subsecciones: [
        {
          marca: "Accesorios",
          productos: [
            {
              nombre: "Pulsera",
              foto: "Images/Accesorios/EsponjaMaquillaje.jpg",
              precio: 50,
            },
          ],
        },
      ],
    },
  ];

  const prendas = [
    // Comienzo marca BreathDivinity ///////////////////////////////////////////////////////////////////

    // { Hoodies }

    // Ejemplo de las variante de colores, tallas y precio de una prenda:
    // {
    //   marca: "breath",
    //   nombre: "Sudadera Negra Rojo",
    //   genero: "hombre",
    //   foto: "Images/BreathDivinity/SudaderaNegraRojo.jpg",
    //
    //   precio: 1200, --- MXN, cuando no hay variantes de color y talla. Si hay variantes, se ignora este precio
    //   variantes: [
    //     { color: "Negro con rojo", tallas: ["S", "M", "L", "XL"], *precio: 1200* }, no sé si añadir precios a cada prenda pero si quieren lo puedo poner lol
    //     { color: "Negro con blanco", tallas: ["S", "M", "L"], disponible : true or false }
    //   ]
    // },

    {
      marca: "breath",
      nombre: "Sudadera Negra Rojo",
      genero: "hombre",
      foto: "Images/BreathDivinity/SudaderaNegraRojo.jpg",
      precio: null, // Importe en pesos mexicanos, cuando esté confirmado
      variantes: [
        {
          precio: 350,
          color: "Negro con rojo", tallas: ["S", "M", "L"],
          foto: "Images/BreathDivinity/SudaderaNegraRojo.jpg"
        }
      ]
    },

    {
      marca: "breath",
      nombre: "Sudadera azul con negro",
      genero: "hombre",
      color: "Azul con negro",
      foto: "Images/BreathDivinity/SudaderaAzulNegro.jpg",
      fotoTrasera: "Images/BreathDivinity/SudaderaAzulNegroAtras.jpg",

    },
    {
      marca: "breath",
      nombre: "Sudadera Blanca",
      genero: "hombre",
      color: "Blanco",
      foto: "Images/BreathDivinity/SudaderaBlanca.jpg",
      fotoTrasera: "Images/BreathDivinity/SudaderaBlancaAtras.jpg",
    },



    // { Pants }

    {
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
          color: "Morado con azul",
          tallas: ["S", "M", "L"],
          disponible: true,
          precio: 1200,
          foto: "Images/BreathDivinity/PantalonBordadoNeon.jpg",
        }
      ]
    },

    {
      marca: "breath",
      nombre: "Pantalon Con Imagen",
      genero: "hombre",
      foto: "Images/BreathDivinity/PantsNegroConImagen.jpg",
    },

    // { Camisas }

    {
      marca: "breath",
      nombre: "Camisa Blanca",
      genero: "hombre",
      color: "Blanco",
      foto: "Images/BreathDivinity/CamisaBlanca.jpg",
      fotoTrasera: "Images/BreathDivinity/CamisaBlancaAtras.jpg"
    },

    {
      marca: "breath",
      nombre: "Playera verde olivo",
      genero: "hombre",
      color: "Verde olivo",
      foto: "Images/BreathDivinity/CamisaVerde.jpg"
    },
    // fin Marca BreathDivinity



    // Comienzo Marca GymShark /////////////////////////////////////////////////////////////////////////////
    {
      marca: "gymshark",
      nombre: "Playera Gris",
      genero: "hombre",
      color: "Gris",
      foto: "Images/GymShark/Playera.jpg",
    },

    {
      marca: "gymshark",
      nombre: "Chamarra entallada con capucha",
      genero: "mujer",
      foto: "Images/GymShark/Chamarra1.jpg"
    },
    {
      marca: "gymshark",
      nombre: "Crop Top Manga Corta y Short",
      genero: "mujer",
      foto: "Images/GymShark/ConjuntoDeportivo.jpg",
      precio: 400,
      tallas: ["Unitalla"],
      textoConMarcas: [
        "Logo bordado en ambas piezas.",
        "Efecto push en el glúteo."
      ],
      
      variantes: [
        {
          foto: "",
          nombreColor: "Melon",
          color: "melon",
          disponible: true,
        }
      ]
    },
    {
      marca: "gymshark",
      nombre: "Conjunto negro de sudadera y pants",
      genero: "mujer",
      color: "Negro",
      foto: "Images/GymShark/ConjuntoPantsSudadera.jpg"
    },
    {
      marca: "gymshark",
      nombre: "Conjunto rosa de sudadera y pants",
      genero: "mujer",
      color: "Rosa",
      foto: "Images/GymShark/ConjuntoPantsSudaderaRosa.jpg"
    },
    // fin marca GymShark
    // Comienzo Marca YoungLA /////////////////////////////////////////////////////////////////////////////

    {
      marca: "youngla",
      nombre: "ChamarraLA",
      genero: "hombre",
      precio: 390,
      tallas: ["Unitalla"],
      foto: "Images/YoungLA/CojuntoPrevLA.jpg",
      textoConMarcas: [
        "Tela ligeramente afelpada.",
        "Logo YOUNGLA.",
        "Cierre hasta al cuello.",
        "Chamarra con gorra.",
        "Bolsas funcionales.",
        "Orificio en el dedo pulgar.",
      ],

      variantes: [
        {
          nombreColor: "Rosa",
          color: "rosa",
          disponible: true,
          foto: "Images/YoungLA/Chamarra.jpg"
        },
                {
          nombreColor: "Blanco",
          color: "blanco",
          disponible: true,
          foto: "Images/YoungLA/Chamarra2.jpg"
        },
                {
          nombreColor: "Verde",
          color: "verde",
          disponible: true,
          foto: "Images/YoungLA/Chamarra3.jpg"
        },
        {
          nombreColor: "Negro",
          color: "negro",
          disponible: true,
          foto: "Images/YoungLA/Chamarra4.jpg"
        }
      ]
    },
    {
      marca: "youngla",
      nombre: "Camisa Azul",
      genero: "hombre",
      color: "Azul",
      foto: "Images/YoungLA/CamisaAzul.jpg"
    },
    {
      marca: "youngla",
      nombre: "Camisa Manga Larga Batman",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaMangaLargaBatman.jpg"
    },

    {
      marca: "youngla",
      nombre: "Camisa Batman",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaBatman.jpg"
    },

    {
      marca: "youngla",
      nombre: "Camisa Blanca",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaBlancaNegra.jpg"
    },
    {
      marca: "youngla",
      nombre: "Playera negra de entrenamiento",
      genero: "hombre",
      color: "Negro",
      foto: "Images/YoungLA/CamisaNegraSLA.jpg"
    },
    {
      marca: "youngla",
      nombre: "Playera negra con estampado espartano",
      genero: "hombre",
      color: "Negro",
      foto: "Images/YoungLA/CamisaSpartana.jpg"
    },
    {
      marca: "youngla",
      nombre: "Playera blanca de Superman",
      genero: "hombre",
      color: "Blanco",
      foto: "Images/YoungLA/CamisaSupermanBlanca.jpg"
    },
    {
      marca: "youngla",
      nombre: "Playera deslavada con logo YoungLA",
      genero: "hombre",
      foto: "Images/YoungLA/CamisaYoungLA.jpg"
    },
    {
      marca: "youngla",
      nombre: "Playera sin mangas de Superman",
      genero: "hombre",
      color: "Rojo",
      foto: "Images/YoungLA/Roja Superman.jpg"
    },
    {
      marca: "youngla",
      nombre: "Chamarra rosa con capucha",
      genero: "mujer",
      color: "Rosa",
      foto: "Images/YoungLA/Chamarra.jpg"
    },
    {
      marca: "youngla",
      nombre: "Chamarra blanca con capucha",
      genero: "mujer",
      color: "Blanco",
      foto: "Images/YoungLA/Chamarra2.jpg"
    },
    {
      marca: "youngla",
      nombre: "Pants azules con franjas blancas",
      genero: "hombre",
      foto: "Images/YoungLA/PantsAzules.jpg"
    },
    {
      marca: "youngla",
      nombre: "Pants claros con estampado",
      genero: "hombre",
      foto: "Images/YoungLA/PantsBordadoLA.jpg"
      
    },
    {
      marca: "youngla",
      nombre: "Pants negros con franjas blancas",
      genero: "hombre",
      foto: "Images/YoungLA/PantsLA.jpg"
    },
    {
      marca: "youngla",
      nombre: "Pants negros de Nezuko",
      genero: "hombre",
      color: "Negro",
      foto: "Images/YoungLA/PantsNezuko.jpg"
    },
    {
      marca: "youngla",
      nombre: "Sudadera negra de Baki",
      genero: "hombre",
      color: "Negro",
      foto: "Images/YoungLA/SudaderaBaki.jpg",
      fotoTrasera: "Images/YoungLA/SudaderaBakiTrasera.jpg"
    },
    //fin marca YoungLA

    // Comienzo Marca Civil Regime /////////////////////////////////////////////////////////////////////////////
    {
      marca: "CivilRegime",
      nombre: "Esponja Color Negra",
      genero: "hombre",
      color: "Negro",
      foto: "Images/CivilRegime/EsponjaNegra.jpg"
    },
    {
      marca: "CivilRegime",
      nombre: "Playera negra de Trunks",
      genero: "hombre",
      color: "Negro",
      foto: "Images/CivilRegime/Trunks.jpg",
      fotoTrasera: "Images/YoungLA/CamisaNegraLA.jpg",
    },
    {
      marca: "CivilRegime",
      nombre: "Playera de Las Chicas Superpoderosas",
      genero: "hombre",
      foto: "Images/CivilRegime/Superpoderosas 1.jpg",
      fotoTrasera: "Images/CivilRegime/Superpoderosas 2.jpg"
    },
    //fin marca Civil Regime

    // Comienzo Marca AloYoga ///////////////////////////////////////////////////////////////////////////////////
    
    {
      marca: "aloyoga",
      nombre: "Chamarra Aloyoga",
      genero: "mujer",
      foto: "Images/AloYoga/Conjuntos/Conjunto1/ChamarraPrev.jpg",
      precio: 350,
      textoConMarcas: [
        "Orificio para el dedo pulgar",

      ],
      variantes: [
        {
          nombreColor: "Blanco",
          color: "blanco",
          foto: "Images/AloYoga/Conjuntos/Conjunto1/AzulClaro.jpg",
          disponible: true,
        },
        {
          nombreColor: "Rosa Pollo",
          color: "rosa",
          disponible: true,
          foto: "Images/AloYoga/Conjuntos/Conjunto1/rosapastel.jpg"
        },
        {
          nombreColor: "Negro",
          color: "negro",
          foto: "Images/AloYoga/Conjuntos/Conjunto1/Negra.jpg",
          disponible: true,
        },
        {
          nombreColor: "Crema",
          color: "crema",
          foto: "Images/AloYoga/Conjuntos/Conjunto1/Blanca.jpg",
          disponible: true,
        }
      ],
    },
    {
      marca: "aloyoga",
      nombre: "Conjunto Deportivo ALO",
      genero: "mujer",
      foto: "Images/AloYoga/Conjuntos/Conjunto2/Prev.jpg",
      precio: 550,
      tallas: ["Unitalla"],
      textoConMarcas: [
        "Elástico bordado.",
        "Blusita bordada.",
        "Copas incluidas.",
        "Baggy con bolsas funcionales.",
      ],

      variantes: [
        {
          nombreColor: "Hueso",
          color: "crema",
          disponible: true,
          foto: ""
        },
        {
          nombreColor: "Marino",
          color: "azulMarino",
          disponible: true,
          foto: "Images/AloYoga/Conjuntos/Conjunto2/AzulMarino.jpg"
          
        },
        {
          nombreColor: "Negro",
          color: "negro",
          disponible: true,
          foto: "Images/AloYoga/Conjuntos/Conjunto2/Negro.jpg"
        }
      ],
    },
    {

    //  foto: "Images/AloYoga/Conjunto1.jpg"
    },

    
    {
     // foto: "Images/AloYoga/Conjunto2.jpg"
    },

    
    {
      //foto: "Images/AloYoga/ConjuntoCeleste.jpg"
    },
    
    {
      //foto: "Images/AloYoga/ConjuntoNegro.jpg"
    },
    
    {
     // foto: "Images/AloYoga/ConjuntoRosa.jpg"
    },


    // fin marca AloYoga
    // lululemon

    {
      marca: "lulu",
      nombre: "Chamarras De Compresión",
      genero: "mujer",
      foto: "Images/lululemon/ChamarrasComp1.jpg",
      fotosExtra: ["Images/lululemon/ChamarrasComp2.jpg", "Images/lululemon/ChamarrasComp3.jpg"],
      tallas: ["Unitalla"],
      precio: 390,
      textoConMarcas: [
        "Todos los colores disponibles.",
        "Logo vinil textil.",
      ]

    },
    {
      marca: "lulu",
      nombre: "Short pretina ancha con bolsos incluidos",
      genero: "mujer",
      foto: "Images/lululemon/pretinaprev1.jpg",
      fotosExtra: ["Images/lululemon/pretinaprev2.jpg"],
      tallas: ["Unitalla"],
      textoConMarcas: [
        "Logo en ambas piezas.",
        "Bicolor.",
        "Blusa con copas incluidas.",
        "Tela ligera y fresca.",
      ],
      precio: 490,
      variantes: [
        {
          nombreColor: "Azul Pastel",
          color: "azul",
          foto: "Images/lululemon/pretina1.jpg",
          disponible: true,
        },
        {
          nombreColor: "Rojo Cereza",
          color: "Rojo",
          foto: "Images/lululemon/pretinaroja.jpg",
          disponible: true,
        },
        {
          nombreColor: "Beige",
          color: "Beige",
          foto: "Images/lululemon/pretinabeige.jpg",
          disponible: true,
        },
        {
          nombreColor: "Negro",
          color: "negro",
          foto: "Images/lululemon/pretinanegra.jpg",
          disponible: true,
        },
      ],
    },
    {
      marca: "lulu",
      nombre: "Conjunto Lululemon",
      genero: "mujer",
      foto: "Images/lululemon/Conjuntos/Conjunto1/ConjuntoPrev.jpg",
      precio: 650,
      tallas: ["Unitalla"],
      textoConMarcas: [
        "Bolsas funcionales",
        "Cierre hasta el cuello"
      ],
      variantes: [
        {
          nombreColor: "Beige",
          color: "beige",
          foto: "Images/lululemon/Conjuntos/Conjunto1/Beige.jpg",
          disponible: true,
        },
        {
          nombreColor: "Azul Celeste",
          color: "azul",
          foto: "Images/lululemon/Conjuntos/Conjunto1/AzulCeleste.jpg",
          disponible: true,
        },
        {
          nombreColor: "Blanco",
          color: "blanco",
          foto: "Images/lululemon/Conjuntos/Conjunto1/Blanco.jpg",
          disponible: true,
        },
        {
          nombreColor: "Negro",
          color: "negro",
          foto: "Images/lululemon/Conjuntos/Conjunto1/Negro.jpg",
          disponible: true,
        }
      ],
    },
    {
      marca: "lulu",
      nombre: "Chamarra con capucha en azul y negro",
      genero: "mujer",
      foto: "Images/lululemon/chamarra1.jpg"
    },
    {
      marca: "lulu",
      nombre: "Chamarra con cierre en crema y azul grisáceo",
      genero: "mujer",
      foto: "Images/lululemon/chamarra2.jpg"
    },
    {
      marca: "lulu",
      nombre: "Chamarra negra con cierre",
      genero: "mujer",
      color: "Negro",
      foto: "Images/lululemon/Chamarra3.jpg"
    },




    // Dfyne

    {
      marca: "dfyne",
      nombre: "Chamarras",
      genero: "mujer",
      tallas: ["Unitalla"],
      foto: "Images/Dfyne/ConjuntosChamarras.jpg",
      fotoTrasera: "Images/Dfyne/ConjuntosChamarras2.jpg",
      mensaje: {texto: ""},
      textoConMarcas: [
        "Excelente Calidad.",
        "Cierre hasta el cuello.",
        "Bolsas Funcionales.",
        "¡Todos los colores disponibles!",
      ],
      precio: 390,
      variantes: [ // Conjunto de colores solo imagenes
        { 
          color: "Rosa",
          marca: "dfyne",
          nombre: "Rosa",
          foto: "Images/Dfyne/Rosa.jpg",
          genero: "mujer",
          precio: 390,
        },
        {
          color: "Verde",
          marca: "dfyne",
          nombre: "Verde",
          foto: "Images/Dfyne/Verde.jpg",
          genero: "mujer",
          precio: 390,
        },
        {
          color: "Negro",
          marca: "dfyne",
          nombre: "Negro",
          foto: "Images/Dfyne/Negro.jpg",
          genero: "mujer",
          precio: 390,
        },
        
        {
          color: "Negro Oscuro",
          marca: "dfyne",
          nombre: "Negro Oscuro",
          foto: "Images/Dfyne/Negro Oscuro.jpg",
          genero: "mujer",
          precio: 390,
        },
        {
          color: "Beige",
          marca: "dfyne",
          nombreColor: "Beige",
          foto: "Images/Dfyne/Beige.jpg",
          genero: "mujer",
          precio: 390,
        }
        
      ]
    },
    {
      marca: "dfyne",
      nombre: "Conjunto de tirantes en varios colores",
      genero: "mujer",
      foto: "Images/Dfyne/ConjuntoDfyne.jpg",
      tallas: ["Unitalla"],
      precio: 430,
      mensaje: {texto: "¡Puedes preguntar por colores disponibles!"},
      textoConMarcas: [
        "Top con copas incluidas.",
        "Escote en la espalda.",
        "Logo DFYNE en ambas piezas",
        "Short largo con pretina ancha",
      ]

    },
    {
      marca: "dfyne",
      nombre: "Conjunto deportivo DFYNE",
      genero: "mujer",
      tallas: ["S", "M", "L", "XL"],
      foto: "Images/Dfyne/Conjuntos/Conjunto1/Conjuntosprev.jpg",
      precio: 630,
      textoConMarcas: [
        "Logo bordado.",

        "Copas incluidas."
      ],

      variantes: [
        {
          nombreColor: "Azul Oceano",
          color: "azul",
          foto: "Images/Dfyne/Conjuntos/Conjunto1/Conjunto1.jpg",
          disponible: true,
        },
        {
          nombreColor: "Negro",
          color: "negro",
          foto: "Images/Dfyne/Conjuntos/Conjunto1/Conjuntonegro.jpg",
          disponible: true,
        },
        {
          nombreColor: "Rosa",
          color: "rosa",
          foto: "Images/Dfyne/Conjuntos/Conjunto1/ConjuntoRosa.jpg",
          disponible: true,
        },
        {
          nombreColor: "Blanco",
          color: "blanco",
          foto: "Images/Dfyne/Conjuntos/Conjunto1/ConjuntoBlanco.jpg",
          disponible: true,
        },
      ],
    },
    {
      marca: "dfyne",
      genero: "mujer",
      tallas: ["S", "M", "L", "XL"],
      nombre: "Conjunto Deportivo",
      precio: 650,
      foto: "Images/Dfyne/Conjuntos/Chamarras/Chamarras1/Prev1.jpg",
      textoConMarcas: [
        "Pretinca ancha.",
        "Logo en ambas piezas.",
        "Chamarra compresiva.",
        "Chamarra con cierre hasta el cuello.",
        "Orificio para el dedo pulgar.",
      ],
      variantes: [
        {
          color: "Beige",
          nombreColor: "Arena",
          nombre: "Conjunto con ribetes claros",
          foto: "Images/Dfyne/Conjunto Creama.jpg",
          genero: "mujer",
        },
        {
          color: "gris",
          nombre: "Conjunto gris de chamarra y leggings",
          genero: "mujer",
          nombreColor: "Gris",
          foto: "Images/Dfyne/Conjuntogris.jpg"
        },
      ],
      
    },
    {
      marca: "dfyne",
      nombre: "Chamarras con cuello mao",
      genero: "mujer",
      precio: 390,
      tallas: ["Unitalla"],
      textoConMarcas: [
        "Medio cierre.",
        "Cuello mao",
        "Logo reflejante DFYNE"
      ],
      foto: "Images/Dfyne/Conjuntos/Chamarras/Chamarras1/Prev2.jpg",
      variantes: [
        {
          marca: "dfyne",
          genero: "mujer",
          color: "Verde olivo",
          foto: "Images/Dfyne/ChamarraVerde.jpg"
        },
        {
          marca: "dfyne",
          genero: "mujer",
          color: "blanco",
          nombreColor: "Blanco",
          foto: "Images/Dfyne/Conjuntos/Chamarras/Chamarras2/ChamarraBlanca.jpg"
        },
        {
          marca: "dfyne",
          genero: "mujer",
          color: "Azul",
          nombreColor: "Azul Marino",
          foto: "Images/Dfyne/Conjuntos/Chamarras/Chamarras2/ChamarraAzul.jpg"
        },
        {
          marca: "dfyne",
          genero: "mujer",
          color: "negro",
          nombreColor: "Negro",
          foto: "Images/Dfyne/Conjuntos/Chamarras/Chamarras2/ChamarraNegra.jpg"
        },
      ],
    },

    {
      marca: "dfyne",
      nombre: "Conjunto rosa y fucsia",
      genero: "mujer",
      foto: "Images/Dfyne/ConjuntoRosa.jpg"
    },

    {
      marca: "dfyne",
      nombre: "Conjunto de top crema y leggings beige",
      genero: "mujer",
      foto: "Images/Dfyne/CremaCremaSuave.jpg"
    },

    // Nike
    {
      marca: "nike",
      nombre: "Conjunto azul marino con franjas celestes",
      genero: "mujer",
      foto: "Images/Nike/ConjuntoAzul.jpg"
    },
  ];



  function crear(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  }

  const contenedor = document.getElementById("gallery");
  if (!contenedor) return;
  const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)");
  const entrada = "IntersectionObserver" in window && "animate" in Element.prototype
    ? new IntersectionObserver((visibles, observador) => {
        let turno = 0;
        for (const item of visibles) {
          if (!item.isIntersecting) continue;
          observador.unobserve(item.target);
          if (movimientoReducido.matches) continue;
          item.target.animate([
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0)" }
          ], { duration: 380, delay: Math.min(turno++, 8) * 75,
               easing: "ease-out", fill: "backwards" });
        }
      }, { threshold: 0.08 })
    : null;

  function tarjeta(prenda) {
    const card = crear("article", "cat-card ficha-prenda");
    card.dataset.idPrenda = prenda.foto; // clave que ya usan las listas guardadas!!
    const abrir = crear("button", "prenda-foto");
    abrir.type = "button";
    abrir.setAttribute("aria-label", "Ver detalles de " + prenda.nombre);
    abrir.setAttribute("aria-haspopup", "dialog");
    const imagen = crear("img");
    imagen.src = prenda.foto;
    imagen.alt = prenda.nombre;
    imagen.loading = "lazy";
    abrir.append(imagen);

    // la cara delantera sigue debajo hasta que termina de cargar la trasera
    let trasera;
    if (prenda.fotoTrasera) {
      trasera = crear("img", "foto-trasera");
      trasera.alt = "Vista trasera de " + prenda.nombre;
      trasera.addEventListener("load", () => trasera.classList.add("cargada"));
      trasera.setAttribute("aria-hidden", "true");
      abrir.append(trasera);
    }

    const pie = crear("div", "prenda-pie");
    const nombre = crear("h3", "prenda-nombre", prenda.nombre);
    pie.append(nombre);
    card.append(abrir, pie);

    function mostrar(visible) {
      card.classList.toggle("seleccionada", visible);
      if (trasera) {
        if (visible && !trasera.hasAttribute("src")) trasera.src = prenda.fotoTrasera;
        trasera.setAttribute("aria-hidden", String(!visible));
      }
    }

    card.addEventListener("pointerenter", e => {
      if (e.pointerType === "mouse") mostrar(true);
    });
    card.addEventListener("pointerleave", e => {
      if (e.pointerType === "mouse" && !abrir.matches(":focus-visible")) mostrar(false);
    });
    abrir.addEventListener("focus", () => {
      if (abrir.matches(":focus-visible")) mostrar(true);
    });
    abrir.addEventListener("blur", () => mostrar(false));
    abrir.addEventListener("keydown", e => {
      if (e.key === "Escape") mostrar(false);
    });
    return card;
  }

  function rejillaDe(inventario, marcaNombre) {
    const rejilla = crear("div", "rejilla-prendas");
    for (const prenda of inventario) {
      catalogoNovva.set(prenda.foto, { ...prenda, variantes: variantesDe(prenda), marcaNombre: prenda.marcaNombre ?? marcaNombre });
      const ficha = tarjeta(prenda);
      ficha.dataset.genero = prenda.genero || "";
      rejilla.append(ficha);
      entrada?.observe(ficha);
    }
    return rejilla;
  }

  function coleccion(marca) {
    const seccion = crear("section", "coleccion-marca");
    seccion.id = "coleccion-" + marca.id;
    const titulo = crear("h2", "coleccion-titulo", marca.nombre);
    titulo.id = "titulo-" + marca.id.replace(/\s+/g, "-");
    seccion.setAttribute("aria-labelledby", titulo.id);
    const inventario = prendas.filter(prenda => prenda.marca === marca.id);
    const cabecera = crear("div", "coleccion-cabecera");
    const botones = ["Hombre", "Mujer"].map(texto => {
      const boton = crear("button", "coleccion-genero", texto);
      boton.type = "button";
      boton.dataset.genero = texto.toLowerCase();
      boton.disabled = inventario.length === 0;
      boton.setAttribute("aria-pressed", "false");
      boton.setAttribute("aria-label", texto + ", " + marca.nombre);
      return boton;
    });
    cabecera.append(botones[0], titulo, botones[1]);
    seccion.append(cabecera);
    if (!inventario.length) {
      seccion.append(crear("p", "coleccion-estado", "Esta colección aún no tiene prendas."));
      return seccion;
    }

    const rejilla = rejillaDe(inventario, marca.nombre);
    const estado = crear("p", "coleccion-estado");
    estado.setAttribute("role", "status");
    seccion.append(rejilla, estado);
    for (const boton of botones) {
      boton.addEventListener("click", () => {
        const filtro = boton.getAttribute("aria-pressed") === "true" ? "" : boton.dataset.genero;
        for (const opcion of botones) {
          opcion.setAttribute("aria-pressed", String(opcion.dataset.genero === filtro));
        }
        let visibles = 0;
        for (const ficha of rejilla.children) {
          ficha.hidden = Boolean(filtro && ficha.dataset.genero !== filtro);
          if (!ficha.hidden) visibles++;
        }
        estado.textContent = visibles ? "" : "Todavía no hay prendas en esta selección.";
      });
    }
    return seccion;
  }

  const vistaAccesorios = document.getElementById("vista-accesorios");
  if (vistaAccesorios) {
    for (const categoria of accesorios) {
      const seccion = crear("section", "accesorios-categoria");
      seccion.append(crear("h3", "accesorios-categoria-titulo", categoria.titulo));
      for (const grupo of categoria.subsecciones) {
        const subseccion = crear("section", "accesorios-subseccion");
        if (grupo.titulo) subseccion.append(crear("h4", "accesorios-subseccion-titulo", grupo.titulo));
        const inventario = grupo.productos.filter(item => item?.nombre?.trim() && item?.foto?.trim());
        if (inventario.length) subseccion.append(rejillaDe(inventario, grupo.marca));
        seccion.append(subseccion);
      }
      vistaAccesorios.append(seccion);
    }
  }
  contenedor.append(...marcas.map(coleccion));
})();

