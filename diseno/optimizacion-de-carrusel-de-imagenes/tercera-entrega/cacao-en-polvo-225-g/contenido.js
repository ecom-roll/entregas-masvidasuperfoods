// Tercera entrega · Cacao en Polvo Orgánico 225 g · Más Vida Superfoods
// feedback: lista de [comentario, autor]. estado: Actualizada, Sin cambios, Aprobada o Confirmada.
const entrega = {
  "marca": "Más Vida Superfoods",
  "producto": "Cacao en Polvo Orgánico 225 g",
  "fecha": "23 de diciembre de 2026",
  "claveComentarios": "masvida-cacao-225-tercera-entrega",
  "anterior": "../../segunda-entrega/cacao-en-polvo-225-g/",
  "imagenes": [
    {
      "id": "hero",
      "titulo": "Imagen principal",
      "imagen": "img/01-hero.webp",
      "alt": "Propuesta: bolsa de Cacao en Polvo recortada sobre fondo blanco puro",
      "estado": "Sin cambios",
      "feedback": [],
      "cambio": "Sin cambios.",
      "explicacion": "Es la imagen que compite en los resultados de búsqueda. Con la bolsa al 88% del alto del cuadro se ve más grande que la de la competencia.",
      "confirmar": "",
      "anteriorAncla": "imagen-1"
    },
    {
      "id": "pureza",
      "titulo": "Pureza: un solo ingrediente",
      "imagen": "img/02-pureza.webp",
      "alt": "Bolsa de Cacao en Polvo con seis atributos: superfood, contiene antioxidantes, 0 g de azúcar añadida, sin aditivos, vegano y sin gluten, y el sello Mexicocert",
      "estado": "Actualizada",
      "feedback": [
        [
          "Aquí también si ustedes lo ven bien se puede agregar que es un Supeefood y que contiene antioxidantes",
          "Nelsy"
        ]
      ],
      "cambio": "Sumamos “Superfood” y “Contiene antioxidantes” al principio de la lista, con los mismos íconos que el resto.",
      "explicacion": "La duda que más se repite en las reseñas es si el cacao es puro o viene mezclado. Esta imagen lo responde de entrada.",
      "confirmar": "Tomamos “antioxidantes” de la ficha técnica del Cacao. Si la etiqueta de la bolsa lo dice con otras palabras, lo ajustamos para que coincida.",
      "anteriorAncla": "imagen-2"
    },
    {
      "id": "sabor",
      "titulo": "Sabor intenso a cacao",
      "imagen": "img/03-sabor.webp",
      "alt": "Foto de dos vasos con cacao y tres puntos sobre el sabor, el último sobre bebidas y repostería",
      "estado": "Actualizada",
      "feedback": [
        [
          "Aquí también podríamos poner su uso en la repostería",
          "Nelsy"
        ]
      ],
      "cambio": "El tercer punto ahora es “Para beber u hornear”: en leche, café o licuados, y en pasteles, brownies y galletas. La ficha técnica también lo recomienda para repostería.",
      "explicacion": "El sabor intenso es lo que más elogian las reseñas, y el amargor es lo que más sorprende a quien esperaba algo dulce. Avisarlo antes de la compra evita reseñas negativas.",
      "confirmar": "",
      "anteriorAncla": "imagen-3"
    },
    {
      "id": "rendimiento",
      "titulo": "Rendimiento: 45 porciones",
      "imagen": "img/04-rendimiento.webp",
      "alt": "45 porciones sugeridas por bolsa y los datos por porción sugerida de 5 g",
      "estado": "Actualizada",
      "feedback": [
        [
          "Mm la porción que pusimos en la bolsa es sugerida, pero depende de la receta que vayas a preparar, convendría dejarla así pero mencionar que es la sugerida.\n\nEn cuanto a la tabla nutricional está bien declarado en gramos ya que es por cada 100 gramos esa info, y las que si están en micro gramos son los minerales en la imagen de la foto que adjunte, o donde observaron que están en gramos? Tal ves no lo he revisado bien",
          "Nelsy"
        ]
      ],
      "cambio": "Ahora dice “45 porciones sugeridas por bolsa” y “En cada porción sugerida de 5 g · Ajústala a tu receta”.\n\nSobre la tabla: la de la bolsa y la ficha técnica están bien, con los minerales en mg. Lo que vimos fue en la imagen de información nutricional que hoy está en Amazon (la de fondo crema): ahí sodio, hierro, magnesio y calcio figuran en g, por ejemplo 24.95 g de magnesio por porción y 499 g por cada 100 g, y dice “Fibra Dietétoca”. Por eso no la usamos, y en esta imagen los minerales van en mg, como en la ficha.",
      "explicacion": "“Rinde mucho” es de lo más mencionado en las reseñas positivas, y el precio aparece entre las quejas. Mostrar cuántas porciones trae la bolsa ayuda a justificar el precio.",
      "confirmar": "La descripción del listing dice 22 porciones; con porción de 5 g, la bolsa de 225 g trae 45. Conviene corregir la descripción. Si prefieren conservar la tabla nutricional, se puede sumar corregida como imagen 8.",
      "anteriorAncla": "imagen-4"
    },
    {
      "id": "versatilidad",
      "titulo": "Un cacao, muchos usos",
      "imagen": "img/05-versatilidad.webp",
      "alt": "Propuesta: pudín de chía, pastel y bowl, con más usos del cacao",
      "estado": "Sin cambios",
      "feedback": [],
      "cambio": "Sin cambios.",
      "explicacion": "La versatilidad es uno de los beneficios más valorados en las reseñas. Hoy esas dos fotos no tienen texto y en el celular no explican nada.",
      "confirmar": "",
      "anteriorAncla": "imagen-5"
    },
    {
      "id": "como-se-usa",
      "titulo": "Sin grumos en 3 pasos",
      "imagen": "img/06-como-se-usa.webp",
      "alt": "La bolsa con 3 pasos: porción sugerida, mezclar y cerrar el zip sin polvo, y un tip para repostería",
      "estado": "Actualizada",
      "feedback": [
        [
          "Si cuesta cerrarlo, pero uniendo los dos carriles sin polvo, si cierra bien",
          "Nelsy"
        ]
      ],
      "cambio": "El paso 3 ahora dice “Limpia el polvo del cierre zip, ciérralo bien y guarda la bolsa en un lugar fresco y oscuro”. También el paso 1 habla de porción sugerida, como la imagen 4.",
      "explicacion": "“Cuesta disolverlo” es una de las quejas principales en las reseñas. Un paso a paso lo resuelve antes de la compra.",
      "confirmar": "",
      "anteriorAncla": "imagen-6"
    },
    {
      "id": "comparativa",
      "titulo": "Cacao puro vs. chocolate en polvo azucarado",
      "imagen": "img/07-comparativa.webp",
      "alt": "Propuesta: comparativa entre el cacao Más Vida y el chocolate en polvo azucarado",
      "estado": "Confirmada",
      "feedback": [
        [
          "Está correcto, no es alcalinizado",
          "Nelsy"
        ]
      ],
      "cambio": "Sin cambios: la fila “no alcalinizado” queda, ahora confirmada.",
      "explicacion": "“Chocolate en polvo” tiene 3,952 búsquedas al mes: mucha gente llega comparando. La tabla muestra en segundos por qué el cacao puro es otra cosa.",
      "confirmar": "",
      "anteriorAncla": "imagen-7"
    }
  ]
};
