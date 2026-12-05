/* HORUS SPORTSWEAR · dades de la web
   Tot el contingut surt del document del projecte (Grup 9).
   Cada text té dues versions: { ca: "...", es: "..." }. El castellà és traducció del document.
   Per posar la foto d'una peça: omple `img` amb la ruta, p. ex. "assets/peces/eco-samarreta.png". */
window.HORUS = {
  ui: {
    pendent: { ca: "Pendent", es: "Pendiente" },
    tancaFitxa: { ca: "Amagar la fitxa", es: "Ocultar la ficha" },
    senseFoto: { ca: "Foto pendent", es: "Foto pendiente" },
    vistes: { esquena: { ca: "esquena", es: "espalda" }, detall: { ca: "detall", es: "detalle" } },
    fitxa: { ca: "Veure la fitxa", es: "Ver la ficha" },
    gira: { ca: "Veure composició", es: "Ver composición" },
    torna: { ca: "Tornar", es: "Volver" },
    veure: { ca: "Veure les peces", es: "Ver las prendas" },
    tambe: { ca: "Veure també", es: "Ver también" },
    desde: { ca: "Samarreta des de", es: "Camiseta desde" },
    composicio: { ca: "composició", es: "composición" },
    recompte: { ca: "{n} de {t} peces", es: "{n} de {t} prendas" },
    files: {
      peca: { ca: "Peça", es: "Prenda" },
      teixit: { ca: "Teixit", es: "Tejido" },
      gramatge: { ca: "Gramatge", es: "Gramaje" },
      plastic: { ca: "Plàstic", es: "Plástico" },
      certificats: { ca: "Certificats", es: "Certificados" },
      origen: { ca: "Fabricació", es: "Fabricación" },
      pvp: { ca: "PVP previst", es: "PVP previsto" },
      material: { ca: "Material", es: "Material" },
      proveidor: { ca: "Fabricació", es: "Fabricación" },
      nivell: { ca: "Nivell de preus", es: "Nivel de precios" }
    }
  },

  linies: {
    con: {
      img: "assets/peces/con-dessuadora-esquena.jpg",
      nom: { ca: "Convencional", es: "Convencional" },
      nomLlarg: { ca: "Línia esportiva convencional", es: "Línea deportiva convencional" },
      prefix: "CON",
      descripcio: {
        ca: "Productes esportius genèrics que busquen oferir comoditat, resistència i una bona relació qualitat-preu.",
        es: "Productos deportivos genéricos que buscan ofrecer comodidad, resistencia y una buena relación calidad-precio."
      },
      material: { ca: "Cotó i felpa", es: "Algodón y felpa" },
      plastic: { ca: "Pot portar fibres sintètiques", es: "Puede llevar fibras sintéticas" },
      plasticPendent: {
        ca: "Composició exacta pendent de confirmar",
        es: "Composición exacta pendiente de confirmar"
      },
      certificats: { ca: "Cap, ara mateix", es: "Ninguno, ahora mismo" },
      proveidor: { ca: "Pakistan", es: "Pakistán" },
      preus: { ca: "Mitjà", es: "Medio" },
      posicionament: { ca: "Preus similars als del mercat", es: "Precios similares a los del mercado" }
    },
    eco: {
      img: "assets/peces/mes-dessuadora-cru-esquena.jpg",
      nom: { ca: "ECO", es: "ECO" },
      nomLlarg: { ca: "Línia ECO", es: "Línea ECO" },
      prefix: "ECO",
      descripcio: {
        ca: "Peces elaborades amb materials ecològics i sense teixits derivats del plàstic, per a qui dona més importància a la sostenibilitat i al consum responsable.",
        es: "Prendas elaboradas con materiales ecológicos y sin tejidos derivados del plástico, para quien da más importancia a la sostenibilidad y al consumo responsable."
      },
      material: { ca: "Cotó 100% orgànic", es: "Algodón 100% orgánico" },
      plastic: { ca: "Cap fibra derivada del plàstic", es: "Ninguna fibra derivada del plástico" },
      certificats: { ca: "GOTS i OEKO-TEX Standard 100 (del teixit)", es: "GOTS y OEKO-TEX Standard 100 (del tejido)" },
      proveidor: { ca: "Turquia", es: "Turquía" },
      preus: { ca: "Mitjà-alt", es: "Medio-alto" },
      posicionament: {
        ca: "Preu superior pel cost dels materials i el seu valor afegit",
        es: "Precio superior por el coste de los materiales y su valor añadido"
      }
    }
  },

  peces: [
    { id: "con-sam", linia: "con", tipus: "samarreta", sku: "CON-SAM", img: "assets/peces/mes-samarreta-negre-davant.jpg", imgGran: "assets/peces/mes-samarreta-negre.jpg",
      nom: { ca: "Samarreta esportiva", es: "Camiseta deportiva" },
      teixit: { ca: "Cotó", es: "Algodón" }, gramatge: "180–220 g/m²", pvp: "25,99–30,99 €" },
    { id: "con-des", linia: "con", tipus: "dessuadora", sku: "CON-DES", img: "assets/peces/con-dessuadora-davant.jpg", imgGran: "assets/peces/con-dessuadora.jpg",
      nom: { ca: "Dessuadora esportiva", es: "Sudadera deportiva" },
      teixit: { ca: "Felpa o folre polar (fleece)", es: "Felpa o forro polar (fleece)" }, gramatge: "280–350 g/m²", pvp: "45,99–55,99 €" },
    { id: "con-pan", linia: "con", tipus: "joggers", sku: "CON-PAN", img: "assets/peces/min-joggers-gris-davant.jpg", imgGran: "assets/peces/min-joggers-gris.jpg",
      nom: { ca: "Pantalons joggers", es: "Pantalones joggers" },
      teixit: { ca: "Felpa, amb punys i butxaques amb cremallera", es: "Felpa, con puños y bolsillos con cremallera" }, gramatge: "280–350 g/m²", pvp: "35,99–45,99 €" },
    { id: "eco-sam", linia: "eco", tipus: "samarreta", sku: "ECO-SAM", img: "assets/peces/eco-samarreta-davant.jpg", imgGran: "assets/peces/eco-samarreta.jpg",
      nom: { ca: "Samarreta ECO", es: "Camiseta ECO" },
      teixit: { ca: "Punt senzill (single jersey) de cotó 100% orgànic", es: "Punto liso (single jersey) de algodón 100% orgánico" }, gramatge: "160–180 g/m²", pvp: "35,99–40,99 €" },
    { id: "eco-des", linia: "eco", tipus: "dessuadora", sku: "ECO-DES", img: "assets/peces/mes-dessuadora-cru-davant.jpg", imgGran: "assets/peces/mes-dessuadora-cru.jpg",
      nom: { ca: "Dessuadora ECO", es: "Sudadera ECO" },
      teixit: { ca: "Felpa (French terry) de cotó 100% orgànic", es: "Felpa (French terry) de algodón 100% orgánico" }, gramatge: "450 g/m²", pvp: "70,99–80,99 €" },
    { id: "eco-pan", linia: "eco", tipus: "joggers", sku: "ECO-PAN", img: "assets/peces/joggers-puntades-cru-davant.jpg", imgGran: "assets/peces/joggers-puntades-cru.jpg",
      nom: { ca: "Pantalons joggers ECO", es: "Pantalones joggers ECO" },
      teixit: { ca: "Felpa de cotó 100% orgànic", es: "Felpa de algodón 100% orgánico" }, gramatge: "380 g/m²", pvp: "50,99–60,99 €",
      proveidor: { ca: "Per confirmar", es: "Por confirmar" },
      certificats: { ca: "Per confirmar", es: "Por confirmar" },
      pendent: {
        ca: "Encara no tenim tancat el model de pantaló ECO. El gramatge i el preu són provisionals.",
        es: "Todavía no tenemos cerrado el modelo de pantalón ECO. El gramaje y el precio son provisionales."
      } },
    { id: "con-sam-llisa", linia: "con", tipus: "samarreta", img: "assets/peces/min-samarreta-negre-davant.jpg", imgGran: "assets/peces/min-samarreta-negre.jpg",
      nom: { ca: "Samarreta llisa", es: "Camiseta lisa" },
      teixit: { ca: "Cotó", es: "Algodón" }, gramatge: "180–220 g/m²", pvp: "25,99–30,99 €" },
    { id: "con-sam-ales", linia: "con", tipus: "samarreta", img: "assets/peces/descolorit-ales-samarreta-davant.jpg", imgGran: "assets/peces/descolorit-ales-samarreta.jpg",
      nom: { ca: "Samarreta «Ales descolorides»", es: "Camiseta «Alas desteñidas»" },
      teixit: { ca: "Cotó", es: "Algodón" }, gramatge: "180–220 g/m²", pvp: "25,99–30,99 €" },
    { id: "con-sam-camu", linia: "con", tipus: "samarreta", img: "assets/peces/camuflatge-plomes-samarreta-davant.jpg", imgGran: "assets/peces/camuflatge-plomes-samarreta.jpg",
      nom: { ca: "Samarreta «Camuflatge de plomes»", es: "Camiseta «Camuflaje de plumas»" },
      teixit: { ca: "Cotó", es: "Algodón" }, gramatge: "180–220 g/m²", pvp: "25,99–30,99 €" },
    { id: "con-des-teixida", linia: "con", tipus: "dessuadora", img: "assets/peces/jacquard-ales-dessuadora-davant.jpg", imgGran: "assets/peces/jacquard-ales-dessuadora.jpg",
      nom: { ca: "Dessuadora «Ales teixides»", es: "Sudadera «Alas tejidas»" },
      teixit: { ca: "Felpa o folre polar (fleece)", es: "Felpa o forro polar (fleece)" }, gramatge: "280–350 g/m²", pvp: "45,99–55,99 €" },
    { id: "con-des-marbre", linia: "con", tipus: "dessuadora", img: "assets/peces/marbre-dessuadora-davant.jpg", imgGran: "assets/peces/marbre-dessuadora.jpg",
      nom: { ca: "Dessuadora «Marbre»", es: "Sudadera «Mármol»" },
      teixit: { ca: "Felpa o folre polar (fleece)", es: "Felpa o forro polar (fleece)" }, gramatge: "280–350 g/m²", pvp: "45,99–55,99 €" },
    { id: "con-des-cadeneta", linia: "con", tipus: "dessuadora", img: "assets/peces/cadeneta-ales-dessuadora-davant.jpg", imgGran: "assets/peces/cadeneta-ales-dessuadora.jpg",
      nom: { ca: "Dessuadora «Ales en cadeneta»", es: "Sudadera «Alas en cadeneta»" },
      teixit: { ca: "Felpa o folre polar (fleece)", es: "Felpa o forro polar (fleece)" }, gramatge: "280–350 g/m²", pvp: "45,99–55,99 €" },
    { id: "eco-sam-fresc", linia: "eco", tipus: "samarreta", img: "assets/peces/fresc-samarreta-davant.jpg", imgGran: "assets/peces/fresc-samarreta.jpg",
      nom: { ca: "Samarreta ECO «Fresc»", es: "Camiseta ECO «Fresco»" },
      teixit: { ca: "Punt senzill (single jersey) de cotó 100% orgànic", es: "Punto liso (single jersey) de algodón 100% orgánico" }, gramatge: "160–180 g/m²", pvp: "35,99–40,99 €" },
    { id: "eco-des-llisa", linia: "eco", tipus: "dessuadora", img: "assets/peces/min-dessuadora-cru-davant.jpg", imgGran: "assets/peces/min-dessuadora-cru.jpg",
      nom: { ca: "Dessuadora ECO llisa", es: "Sudadera ECO lisa" },
      teixit: { ca: "Felpa (French terry) de cotó 100% orgànic", es: "Felpa (French terry) de algodón 100% orgánico" }, gramatge: "450 g/m²", pvp: "70,99–80,99 €" },
    { id: "eco-des-relleu", linia: "eco", tipus: "dessuadora", img: "assets/peces/gofrat-plomes-dessuadora-davant.jpg", imgGran: "assets/peces/gofrat-plomes-dessuadora.jpg",
      nom: { ca: "Dessuadora ECO «Plomes en relleu»", es: "Sudadera ECO «Plumas en relieve»" },
      teixit: { ca: "Felpa (French terry) de cotó 100% orgànic", es: "Felpa (French terry) de algodón 100% orgánico" }, gramatge: "450 g/m²", pvp: "70,99–80,99 €" },
    { id: "con-pan-fulles", linia: "con", tipus: "joggers", img: "assets/peces/mes-joggers-negre-davant.jpg", imgGran: "assets/peces/mes-joggers-negre.jpg",
      nom: { ca: "Pantalons joggers «Fulles»", es: "Pantalones joggers «Hojas»" },
      teixit: { ca: "Felpa, amb punys i butxaques amb cremallera", es: "Felpa, con puños y bolsillos con cremallera" }, gramatge: "280–350 g/m²", pvp: "35,99–45,99 €" },
    { id: "eco-pan-fulles", linia: "eco", tipus: "joggers", img: "assets/peces/mes-joggers-cru-davant.jpg", imgGran: "assets/peces/mes-joggers-cru.jpg",
      nom: { ca: "Pantalons joggers ECO «Fulles»", es: "Pantalones joggers ECO «Hojas»" },
      teixit: { ca: "Felpa de cotó 100% orgànic", es: "Felpa de algodón 100% orgánico" }, gramatge: "380 g/m²", pvp: "50,99–60,99 €" }
  ],

  tipus: {
    samarreta: { ca: "Samarretes", es: "Camisetas" },
    dessuadora: { ca: "Dessuadores", es: "Sudaderas" },
    joggers: { ca: "Joggers", es: "Joggers" }
  },

  valors: [
    { ca: ["Sostenibilitat i reducció del plàstic", "Apostem per reduir progressivament l’ús de teixits derivats del plàstic. Per aquest motiu, oferim una línia esportiva convencional i una línia ECO elaborada amb materials ecològics i sense teixits derivats del plàstic."],
      es: ["Sostenibilidad y reducción del plástico", "Apostamos por reducir progresivamente el uso de tejidos derivados del plástico. Por este motivo, ofrecemos una línea deportiva convencional y una línea ECO elaborada con materiales ecológicos y sin tejidos derivados del plástico."] },
    { ca: ["Comoditat i funcionalitat esportiva", "La nostra roba està pensada tant per practicar esport com per utilitzar-la en el dia a dia, oferint comoditat, resistència i funcionalitat."],
      es: ["Comodidad y funcionalidad deportiva", "Nuestra ropa está pensada tanto para practicar deporte como para utilizarla en el día a día, ofreciendo comodidad, resistencia y funcionalidad."] },
    { ca: ["Inclusivitat i diversitat de cossos", "Apostem per una moda adaptable a diferents tipus de cossos, talles i gèneres. Volem que qualsevol persona se senti còmoda i representada amb els nostres dissenys."],
      es: ["Inclusividad y diversidad de cuerpos", "Apostamos por una moda adaptable a diferentes tipos de cuerpos, tallas y géneros. Queremos que cualquier persona se sienta cómoda y representada con nuestros diseños."] },
    { ca: ["Qualitat i durabilitat", "Busquem oferir peces resistents a l’ús continuat i als rentats, evitant la necessitat de comprar roba constantment."],
      es: ["Calidad y durabilidad", "Buscamos ofrecer prendas resistentes al uso continuado y a los lavados, evitando la necesidad de comprar ropa constantemente."] },
    { ca: ["Accessibilitat", "Oferim dues línies de productes amb diferents preus per adaptar-nos a les necessitats, preferències i possibilitats econòmiques dels nostres clients."],
      es: ["Accesibilidad", "Ofrecemos dos líneas de productos con diferentes precios para adaptarnos a las necesidades, preferencias y posibilidades económicas de nuestros clientes."] },
    { ca: ["Treball en equip i complementarietat", "Combinem els coneixements dels diferents cicles formatius per desenvolupar un projecte empresarial eficient i ben gestionat."],
      es: ["Trabajo en equipo y complementariedad", "Combinamos los conocimientos de los diferentes ciclos formativos para desarrollar un proyecto empresarial eficiente y bien gestionado."] }
  ],

  lliuraments: [
    [{ ca: "Barcelona i àrea metropolitana", es: "Barcelona y área metropolitana" }, "Horus", "24–48 h"],
    [{ ca: "Resta de Catalunya", es: "Resto de Cataluña" }, "Horus", "24–72 h"],
    [{ ca: "Resta de la Península", es: "Resto de la Península" }, "DHL eCommerce", "48–72 h"]
  ]
};
