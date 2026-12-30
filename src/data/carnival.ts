// Contenido centralizado. Para pasar a CMS/Supabase, reemplaza estas constantes
// por consultas que devuelvan los mismos tipos.

export type Img = { src: string; width: number; height: number; alt: string };

export type Monarca = {
  nombre: string;
  titulo: string;
  foto: Img;
  biografia: string[];
};

export type Noticia = {
  slug: string;
  titulo: string;
  subtitulo?: string;
  entradilla?: string;
  lugarFecha?: string;
  parrafos: string[]; // el primero continúa después de lugarFecha
  imagenes: Img[]; // vacío = se muestra un espacio reservado
  diseno: "lado" | "centrado" | "invertido";
  pieDeFoto?: string;
};

const img = (name: string, width: number, height: number, alt: string): Img => ({
  src: `/images/${name}`,
  width,
  height,
  alt,
});

export const sitio = {
  nombre: "Carnaval de la 44",
  logo: img("logo.webp", 250, 60, "Carnaval de la 44 y Carnaval del Bordillo"),
  menu: [
    { label: "Inicio", href: "/" },
    { label: "Nosotros", href: "/#nosotros" },
    { label: "Noticias", href: "/our-blog" },
    { label: "Galería", href: "/#galeria" },
    { label: "Taxonomía", href: "/#taxonomia" },
    { label: "Monarquía", href: "/#monarquia" },
    { label: "Contacto", href: "#contacto" },
  ],
  redes: [
    { label: "Facebook", href: "https://www.facebook.com/carnavaldela44oficial" },
    { label: "Instagram", href: "https://www.instagram.com/carnavaldela44/" },
    { label: "YouTube", href: "https://www.youtube.com/@carnavaldela4453" },
    { label: "TikTok", href: "https://www.tiktok.com/@carnavaldela44bq" },
  ],
  contacto: {
    direccion: ["Calle 34 No. 41-97", "Edificio FER Piso 5to.", "Barranquilla - Colombia."],
    celular: "(+57) 301 640 0233",
    whatsapp: "https://wa.me/573016400233",
    email: "carnavaldela44@hotmail.com",
  },
};

export const inicio = {
  // Agrega más slides aquí: img("banner-2", 1090, 495, "Descripción del slide")
  slides: [
    img("slides/programacion-ene.webp", 1920, 720, "Fiesta de los Diablitos, Santa Fe de Antioquia 2026: 21, 22 y 23 de diciembre"),
    img("slides/programacion-feb.webp", 1920, 720, "Fiesta de los Diablitos, Santa Fe de Antioquia 2026: 21, 22 y 23 de diciembre"),
    img("slides/garabatin.png", 1920, 720, "Fiesta de los Diablitos, Santa Fe de Antioquia 2026: 21, 22 y 23 de diciembre"),
    
  ] as Img[],
  marca: img("wordmark", 238, 37, "Carnaval 44"),
  nosotros: [
    "El Carnaval de la 44 de Barranquilla, ha venido creciendo sus eventos año a año y permaneciendo en el corazón del pueblo. Los eventos se caracterizan por albergar un público local, nacional e internacional, para disfrutar de la salvaguarda de la tradición.",
    "Hoy después de 27 años consecutivos de actividad culturales, continuamos mantenido vivo nuestro patrimonio cultural en la ciudad de Barranquilla y el departamento del Atlántico.",
  ],
  fotoDesfile: img("desfile", 487, 318, "Desfile del Carnaval de la 44"),
  // Revisa a dónde apunta el botón "IR A" en WordPress.
  videoUrl: "https://www.youtube.com/@carnavaldela4453",
  taxonomia: img("taxonomia", 1106, 555, "Taxonomía del Patrimonio, por Edgar Blanco Acevedo. Adquiérela al +57 301 640 0233"),
  // Agrega aquí tus fotos: { src: "/images/galeria-1.jpg", width, height, alt }
  galeria: [] as Img[],
  apoyan: [
    img("apoyo-1", 145, 85, "Ministerio de Comercio, Industria y Turismo"),
    img("apoyo-2", 135, 85, "Fontur Colombia"),
    img("apoyo-3", 140, 85, "Barranquilla"),
    img("apoyo-4", 135, 85, "Alcaldía de Barranquilla"),
    img("apoyo-5", 130, 85, "Secretaría de Cultura y Patrimonio de Barranquilla"),
  ],
};

export const monarquia: Monarca[] = [
  {
    nombre: "María Juliana Olaciregui Jiménez",
    titulo: "Reina - 2027",
    foto: img("reina", 551, 693, "María Juliana Olaciregui, Reina 2027"),
    biografia: [
      "María Juliana Olaciregui Jiménez nació en Barranquilla, el 20 de diciembre de 2006. Creció en el seno de una familia que a través de los años se convirtió en uno de sus principales referentes. Cursó un técnico en Fashion Business (no culminado), y actualmente estudia Comunicación Social y Periodismo, cuya formación refleja su interés por todas las formas de expresión.",
      "Se define como una mujer resolutiva, amable, solidaria, persistente, sensible y testaruda. Le teme a no alcanzar aquello que se propone, así que trabaja con determinación para cumplir sus objetivos y asumir nuevos desafíos.",
      "Entre sus pasiones están el maquillaje, la moda, el canto y, especialmente, el tenis, deporte que ha practicado y que también disfruta ver, junto al fútbol. Los viajes son otra de sus formas de invertir su tiempo y descubrir nuevas experiencias. En sus momentos de descanso prefiere los planes sencillos pero compartidos, como: salir a comer, ir a cine, hacer pequeños viajes o reunirse con sus amigas.",
      "Su familia y sus amigos son su principal fuente de felicidad. La lealtad y el respeto son principios que considera innegociables, mientras que la superficialidad es precisamente uno de los aspectos que menos quiere encontrar en el camino que emprende como reina.",
      "Barranquilla ocupa un lugar central en su identidad. El Prado es su lugar favorito de la ciudad y ´Rama de Tamarindo´, una de las canciones que más conecta con su espíritu carnavalero. Su relación con la Fiesta comenzó desde el colegio, con el Garabato y -posteriormente- se fortaleció con su participación en la comparsa Son de Mar, una experiencia que le permitió acercarse de manera más directa a las expresiones folclóricas del Carnaval.",
      "El sonido de los tambores le evocan la Fiesta. Entre los ritmos folclóricos, elige la cumbia, una danza que para ella representa la esencia de las raíces barranquilleras, la elegancia y la tradición. Aunque es de mencionar que el Garabato también ocupa un lugar especial, ya que fue su primer disfraz alusivo al Carnaval, y es la danza que considera más hermosa.",
      "Para María Juliana, el Carnaval es -ante todo- unión, identidad y alegría. Dentro del grupo de reinas que ha comandado la Fiesta cultural más importante del país, admira a Michelle Char, reina del Carnaval de Barranquilla 2026, porque -según cuenta- en su mandato se caracterizó por su autenticidad y por mantener “una fuerte conexión con el público”.",
      "El Carnaval de 2024 y el de 2025 están entre los que más ha disfrutado, experiencia que alimentó con fervor su deseo de vivir la Fiesta desde una nueva perspectiva.",
      "Como reina del Carnaval de la 44, María Juliana tiene claro que no busca solamente una corona. Está dispuesta a entregar su tiempo, esfuerzo y corazón para dejar una huella positiva y convertirse en una soberana cercana a la gente. Quiere representar desde la espontaneidad, la humildad y el conocimiento, privilegiando el vínculo genuino con quienes viven el Carnaval.",
      "Después del Miércoles de Ceniza, espera que la recuerden como una reina carismática, auténtica, cercana a la gente, humilde y siempre feliz; una mujer que disfrutó cada momento, compartió con todos y representó con orgullo y amor las tradiciones de su tierra.",
      "Para María Olaciregui, el Carnaval de la 44 es mucho más que una celebración: es “patrimonio de la cultura barranquillera y el Carnaval del Bordillo”, un espacio donde la tradición se encuentra con la gente y donde -más que mirar la fiesta desde lejos- se vive, se baila y se siente de cerca.",
    ],
  },
  {
    nombre: "Jefry Richard Oquendo Arrieta",
    titulo: "Rey Momo - 2027",
    foto: img("rey-momo", 550, 693, "Jefry Oquendo, Rey Momo 2027"),
    biografia: [
      "Jefry Richard Oquendo Arrieta, o Jefry -como prefiere que lo llamen-, resume su personalidad en tres cualidades: apasionado, arriesgado y alegre.",
      "A sus 35 años, es profesor de baile y emprendedor, facetas que le han permitido cosechar frutos en el arte. Sus primeros pasos en la danza estuvieron acompañados por sus maestros Addlay Pérez y Jairo López, a quienes reconoce como figuras fundamentales en su formación.",
      "Su relación con el Carnaval nació en las calles del barrio que lo vio crecer. Recuerda la “recocha con sus amigos”, las tardes de maicena, la música, las comparsas, los disfraces y una ciudad completamente entregada a la Fiesta.",
      "Entre sus recuerdos de infancia están los personajes como el enano y el gorila, figuras que despertaron su fascinación por el colorido y la creatividad del Carnaval. Pero fue a los 18 años, justo cuando desfiló por primera vez, que sintió de manera más profunda que la Fiesta también hacía parte de su identidad.",
      "Para Jefry, el Carnaval de Barranquilla es una forma de contarle al mundo quiénes son los barranquilleros: una mezcla de cultura, tradiciones, alegría e identidad. Y si el Carnaval representa esa esencia colectiva, el de la 44 tiene para él un significado todavía más cercano: es la celebración que se vive desde el barrio, la calle, la gente, el corazón y las raíces. Entre las expresiones que más disfruta están los pickups y las verbenas, dos símbolos de esa manera espontánea y popular de vivir la festividad. No es casualidad que también se identifique con la marimonda, personaje que -según cuenta- representa su espíritu alegre y su gusto por la “mamadera de gallo”.",
      "No tiene una canción específica que lo represente, pero sí una conexión especial con la música africana, una de las que más disfruta bailar y “vacilar”. También tiene claro qué tradiciones considera indispensables: las verbenas y los bailes que nacen en los barrios y se toman cada rincón de la ciudad. Al mismo tiempo, cree que es necesario fortalecer el apoyo a las comparsas y darles mayor relevancia dentro de los desfiles.",
      "Asumir el título de Rey Momo del Carnaval de la 44 representa para Jefry un privilegio y, sobre todo, la oportunidad de disfrutar la Fiesta junto a la gente y los grupos que mantienen viva la esencia del Carnaval. Para prepararse asegura que trabaja en su fortalecimiento físico y emocional, mientras profundiza en el conocimiento de la cultura carnavalera para representar con orgullo sus tradiciones.",
      "Para él un buen Rey Momo debe ser alegre, carismático, auténtico y líder; alguien con profundo amor por la cultura, capaz de conectar con la gente desde la humildad y de convertirse en un verdadero representante del espíritu del Carnaval.",
      "Ese es precisamente el propósito que quiere llevar durante su reinado: invitar a los barranquilleros a volver a vivir la Fiesta desde su esencia, desde el barrio, el bordillo, la música, la danza y, sobre todo, desde la gente.",
      "Jefry Oquendo quiere un Carnaval que una, que genere orgullo y que se viva en cada rincón de la capital atlanticense. Y cuando termine su reinado, espera que el público recuerde su alegría y su cercanía: “a un rey momo que disfrutó junto a los barranquilleros, que compartió en el bordillo y representó con autenticidad esa “bacanería” que define el espíritu de su gente”, porque si algo quiere demostrar durante su paso como rey momo del Carnaval de la 44 es que la Fiesta no solo se representa desde una corona, sino que se vive desde la calle, se baila con la gente y se lleva con orgullo en el corazón.",
    ],
  },
  {
    nombre: "Luciana Cecilia Flórez Alemán",
    titulo: "Reina Infantil - 2027",
    foto: img("reina-infantil", 551, 692, "Luciana Flórez, Reina Infantil 2027"),
    biografia: [
      "A sus 12 años, Luciana Cecilia Flórez Alemán combina la alegría y el carisma con una profunda pasión por el baile y las tradiciones de su tierra. Esta joven barranquillera es estudiante del Colegio San José de la capital atlanticense y actualmente asume con orgullo el reto de ser la reina infantil del Carnaval de la 44 2027, rol con el que busca representar la cultura, la alegría y la riqueza de una de las fiestas más importantes de la ciudad.",
      "En su tiempo libre, Luciana disfruta practicar diferentes bailes, y compartir con sus amigos, además de trabajar en el fortalecimiento de otra de sus grandes pasiones: la gimnasia. Su interés por mejorar constantemente su flexibilidad refleja también su disciplina y dedicación, cualidades que la acompañan en cada uno de los retos que asume.",
      "Su principal inspiración es su hermano, quien le ha enseñado que -incluso en los momentos difíciles- es posible encontrar la fuerza para seguir adelante. Esa enseñanza alimenta también uno de sus sueños: crecer como bailarina y, algún día, compartir escenario con artistas reconocidas, entre ellas, Shakira.",
      "Para Luciana ser la soberana infantil del Carnaval del Bordillo representa mucho más que portar una corona. Es -según cuenta- la oportunidad para ser embajadora de esa identidad cultural ante las nuevas generaciones, mostrando las tradiciones y la alegría que caracterizan al Carnaval.",
      "Entre los eventos que más la emocionan está la Gran Parada porque es allí donde -para ella- las danzas y los vestuarios se convierten en la gran muestra de las tradiciones que dan vida a la Fiesta. De todos los ritmos, la cumbia ocupa un lugar especial en su corazón, pues asegura que al escucharla le “transmite paz” y al ejecutar sus movimientos, se siente “profundamente feliz”.",
      "Luciana considera que mantener vivas las tradiciones es fundamental porque hacen parte tanto de la historia que se cuenta como pueblo, como de la identidad que une a los barranquilleros. Por eso, su mensaje para los niños es una invitación a disfrutar el Carnaval y, al mismo tiempo, a conservar con orgullo sus expresiones culturales.",
      "También sueña con que los extranjeros que visiten Barranquilla puedan descubrir que detrás de cada baile, canción y vestuario hay una historia que merece ser conocida y celebrada.",
    ],
  },
  {
    nombre: "Aram Joel Calderón Díaz",
    titulo: "Rey Momo Infantil - 2027",
    foto: img("rey-momo-infantil", 550, 692, "Aram Calderón, Rey Momo Infantil 2027"),
    biografia: [
      "A sus 13 años, el barranquillero Aram Joel Calderón Díaz tiene claro que quiere llevar la música y la cultura de su tierra y el Carnaval a varios rincones del país. El estudiante de octavo grado de la Institución Educativa Distrital Betania Norte se define como alegre, disciplinado y soñador, tres cualidades que también marcan su camino como artista y como rey momo infantil del Carnaval de la 44 2027.",
      "Desde muy pequeño encontró en la música -especialmente en el acordeón- una de sus mayores pasiones. Para Aram, este instrumento es mucho más que una afición: es una forma de expresar lo que siente y de mantener viva una conexión profunda con sus raíces y su dinastía musical. Uno de sus sueños es seguir creciendo como acordeonero y conquistar grandes escenarios.",
      "Su amor por la cultura Caribe también se refleja en el baile y en su gusto por desenvolverse sobre el escenario. Disfruta aprender nuevos ritmos y reconoce en la música una forma de vivir, sentir y compartir. Entre todos los ritmos del Carnaval, la cumbia ocupa un lugar especial para él, pues considera que basta escuchar sus primeros compases para sentirse inmediatamente en Carnaval.",
      "Como rey momo infantil del Carnaval de la 44 2027, Aram asume un papel que combina orgullo y responsabilidad. Para él, el reinado representa la oportunidad de ser vocero de los niños y de demostrar que las nuevas generaciones también tienen una participación fundamental en la conservación de las tradiciones.",
      "Durante su reinado quiere unir dos expresiones culturales que ama profundamente: el Carnaval de Barranquilla y el vallenato. Por eso, su acordeón será también protagonista de esta experiencia, como símbolo de sus raíces y de la riqueza musical de la Región Caribe.",
      "Aram reconoce en el Carnaval de la 44 una fiesta especial por su cercanía con la gente, por la alegría que se vive en las calles y por la posibilidad de sentir de cerca las danzas, los disfraces, las cumbiambas y demás expresiones que hacen parte de esta celebración. Entre los momentos que más lo emocionan está precisamente en los desfiles, donde puede encontrarse con el entusiasmo del público y ver cómo la tradición une a generaciones enteras.",
      "Su mensaje para los niños es sencillo, pero poderoso: conocer nuestras tradiciones, disfrutarlas y sentir orgullo por nuestros orígenes. Está convencido de que las nuevas generaciones son las encargadas de continuar las historias, la música, los bailes y los personajes que hacen parte de la identidad cultural del Caribe. Cuando termine su reinado, Aram Joel Calderón espera ser recordado como un rey momo infantil alegre, cercano y orgulloso de sus raíces; como un niño que llevó el acordeón en el corazón y que logró tender un puente entre el Carnaval y el vallenato. Pero, sobre todo, espera haber inspirado a otros niños a amar su cultura y cuidar sus tradiciones.",
    ],
  },
];

export const franja = img("franja", 1077, 50, "");

export const noticias: Noticia[] = [
  {
    slug: "gran-parada-de-la-luz",
    titulo: "El Carnaval de la 44 lleva la magia de la Navidad a la Gran Parada de la Luz",
    entradilla: "La monarquía del Carnaval del Bordillo participa una vez más en el desfile organizado por la Fundación Pan y Panela, una celebración que exalta las costumbres decembrinas y promueve la solidaridad.",
    lugarFecha: "Barranquilla, 08 de diciembre de 2026.",
    diseno: "lado",
    imagenes: [
      img("navidad-reyes", 459, 330, "Reina y Rey Momo en la Gran Parada de la Luz"),
      img("navidad-infantiles", 459, 346, "Reyes infantiles en la Gran Parada de la Luz"),
    ],
    parrafos: [
      "La alegría, las luces, los colores y las tradiciones que hacen especial la Navidad en el Caribe colombiano estarán presentes en la Gran Parada de la Luz, con la participación de los Reyes del Carnaval de la 44, quienes se suman una vez más a esta celebración organizada por la Fundación Pan y Panela.",
      "En esta cita navideña que reúne expresiones propias de la temporada decembrina, la Reina del Carnaval de la 44, María Juliana Olaciregui, luce Regalo de la Vida, un diseño que rinde homenaje a la vida y transmite un mensaje de amor, gratitud y esperanza. El color rojo intenso exalta la alegría, el folclor y las tradiciones como una celebración de la vida.",
      "Por su parte, el Rey Momo, Jefry Oquendo, llegó con El Santa Bacano, una propuesta inspirada en un Santa Claus moderno y caribeño que se viste de regalo para sorprender a los niños. Su traje, en tonos rojos y dorados, incorpora detalles luminosos, un gran lazo y elementos navideños que reflejan la alegría y la bacanería barranquillera.",
      "La Reina Infantil, Luciana Flórez, se presentó con un vestuario inspirado en la delicadeza y belleza de los copos de nieve. Su creación, en tonos blanco hielo y azul cristal, está adornada con cristales, pedrería y aplicaciones tridimensionales, acompañada de una imponente estructura en forma de copo de nieve que resalta la fantasía y majestuosidad de su personaje.",
      "Entretanto, el Rey Momo Infantil, Aram Calderón, luce una creación inspirada en la magia del invierno y los copos de nieve. Su vestuario combina una chaqueta azul hielo con bordados, cristales y detalles plateados, una capa con plumas azuladas y un sombrero de fantasía con una estructura tridimensional que evoca las formas cristalinas de la nieve.",
      "Nuevamente el Carnaval de la 44 se une a esta celebración que recuerda que la Navidad en el Caribe es tiempo de compartir, mantener vivas las tradiciones y llenar de alegría cada encuentro. Además, es una oportunidad para que su monarquía lleve el espíritu festivo barranquillero a una noche donde la luz, la ilusión y la solidaridad son protagonistas.",
    ],
  },
  {
    slug: "decretos-oficiales",
    titulo: "Reyes del Carnaval de la 44 reciben sus decretos oficiales",
    lugarFecha: "Barranquilla, 29 de noviembre de 2026.",
    diseno: "centrado",
    imagenes: [img("decretos", 919, 612, "Los reyes con sus decretos oficiales")],
    pieDeFoto: "● Los directores de grupos folclóricos acompañaron este encuentro, en el que ratificaron su compromiso con la preservación de las expresiones culturales y el legado del Carnaval del Bordillo.",
    parrafos: [
      "La monarquía del Carnaval de la 44 recibió sus decretos oficiales, documentos que los acreditan formalmente como representantes de esta fiesta tradicional.",
      "Durante la jornada, María Juliana Olaciregui, Jefry Oquendo, Luciana Flórez Alemán y Aram Calderón asumieron el compromiso de destacar las manifestaciones folclóricas, transmitir alegría y reconocer la labor de los grupos folclóricos para que las nuevas generaciones conozcan a quienes también son protagonistas en el Carnaval del Bordillo.",
      "El encuentro contó con la presencia de los directores de los grupos folclóricos que hacen parte del Carnaval de la 44, quienes acompañaron este momento de reconocimiento y reafirmación de los valores que identifican a esta celebración: la tradición, la identidad cultural y la salvaguardia del patrimonio carnavalero.",
      "“La entrega de los decretos representa mucho más que una designación oficial: es el reconocimiento a la responsabilidad que implica representar una fiesta construida desde los barrios y las calles, y por supuesto al trabajo de quienes, año tras año, mantienen encendida la esencia del Carnaval”, expresó Edgar Blanco, director del Carnaval de la 44.",
      "Una vez más, La 44 reafirmó su apuesta por una celebración que reconoce a sus hacedores, protege sus expresiones culturales y defiende la tradición como uno de los mayores legados de Barranquilla.",
    ],
  },
  {
    slug: "legado-chimila-cartagena",
    titulo: "Los reyes infantiles del Carnaval de la 44 llevaron el legado Chimila al Bando de Cartagena",
    entradilla: "Luciana Flórez y Aram Calderón recorrieron la avenida Santander con vestuarios inspirados en los Indios de Trenzas Chimila, exaltando la memoria ancestral, la resistencia indígena y las tradiciones del Caribe colombiano",
    lugarFecha: "Cartagena, 12 de noviembre de 2026.",
    diseno: "centrado",
    imagenes: [],
    parrafos: [
      "Los reyes infantiles del Carnaval de la 44, Luciana Cecilia Flórez Alemán y Aram Joel Calderón Díaz, participaron esta tarde en el desfile del Bando de las Fiestas de Independencia de Cartagena, recorriendo la avenida Santander con un homenaje a los Indios de Trenzas Chimila, una expresión folclórica que representa la memoria ancestral y la resistencia de los pueblos indígenas del Caribe colombiano.",
      "A través de sus vestuarios, los soberanos exaltaron esta danza tradicional, fundada en 1935, que evoca las raíces y la herencia cultural del pueblo Chimila, reconocido por su historia de resistencia durante la época colonial.",
      "El diseño de Luciana incorporó rombos bordados, aplicaciones de pedrería, flecos amarillos y cadenas de cuentas que aportaron movimiento y color. Por su parte, Aram lució una propuesta de silueta estilizada, con motivos geométricos, pedrería, flecos y cadenas de muranos que resaltaron la riqueza artesanal del concepto.",
      "Con esta participación, los Reyes Infantiles de la 44 se sumaron a la celebración de la historia y la libertad de Cartagena, llevando un mensaje de identidad, tradición y orgullo por las raíces culturales del Caribe.",
    ],
  },
  {
    slug: "dia-de-los-angelitos-baranoa",
    titulo: "Los Reyes del Carnaval de la 44 celebraron el Día de los Angelitos en Baranoa",
    entradilla: "Este domingo, la monarquía desfiló en el tradicional evento que lidera la Banda de Baranoa.",
    diseno: "lado",
    imagenes: [],
    parrafos: [
      "Los Reyes del Carnaval de la 44 participaron en el tradicional desfile del Día de los Angelitos, organizado por la Banda de Baranoa, llevando alegría y dulces a los niños de este municipio al ritmo del tradicional canto: «¡Ángeles somos, del cielo venimos…!».",
      "Para esta celebración, la reina María Juliana Olaciregui lució Destello Boreal, un diseño inspirado en la luz y la magia celestial. La reina infantil, Luciana Flórez Alemán, desfiló con Ángel de Luz, una creación del diseñador Eli Borrás que exalta la pureza y la esperanza.",
      "Por su parte, el rey momo infantil, Aram Calderón, cautivó con su vestuario blanco, grandes alas y sombrero de detalles dorados.",
      "Con su participación, los reyes del Carnaval de la 44 se unieron a esta tradición que preserva la identidad cultural y las costumbres del Caribe colombiano.",
    ],
  },
  {
    slug: "la-gran-via-madrid",
    titulo: "El Carnaval de la 44 llevó tradición y fantasía a La Gran Vía",
    subtitulo: "Reyes y hacedores representaron a Barranquilla en el Desfile de la Hispanidad de Madrid",
    lugarFecha: "Madrid. 04 de octubre de 2026.",
    diseno: "centrado",
    imagenes: [],
    parrafos: [
      "La capital española volvió a convertirse en escenario para el folclor y la tradición del Caribe colombiano. El Carnaval de la 44 hizo parte, por segunda vez, del Desfile de la Hispanidad, una celebración que recorrió la emblemática Gran Vía de Madrid, llevando a miles de espectadores una muestra de la riqueza cultural de Barranquilla y de la fiesta popular que nace desde el bordillo.",
      "La delegación del Carnaval de la 44 estuvo encabezada por la reina María Juliana Olaciregui y el rey momo Jefry Oquendo, quienes lucieron vestuarios inspirados en símbolos esenciales de esta celebración.",
      "María Juliana presentó “Vida y Muerte”, un diseño inspirado en la Danza del Garabato, que representa el eterno ciclo entre nacer, vivir y morir. El blanco y el negro, la figura del esqueleto y la guadaña se encuentran con la esencia del Garabato, una de las danzas tradicionales del Carnaval de Barranquilla, para recordar que, en esta expresión folclórica, hasta la muerte se baila. El diseño fue creado por Randy Severiche.",
      "Por su parte, el rey momo Jefry Oquendo se presentó como el “Guardián de la Fantasía”, una alegoría a la magia del Carnaval de la 44 y al espíritu festivo de La 44. Su vestuario, de inspiración imperial, representa al rey momo como guardián de la alegría popular, los sueños, los colores y la fantasía del carnaval callejero, su diseño fue creado por el barranquillero Enrique Chung.",
      "A esta representación se sumaron La Muerte de Palmar de Varela, la comparsa Selva Africana y otros disfraces y manifestaciones que hacen parte del Carnaval de la 44, convirtiendo el desfile en una verdadera muestra del patrimonio vivo del Caribe colombiano.",
      "Para Edgar Blanco, director del Carnaval de la 44, esta segunda participación en el Desfile de la Hispanidad representa una oportunidad para seguir posicionando la propuesta cultural barranquillera fuera del país.",
      "“La acogida del público en Madrid ha sido maravillosa. Ver cómo la gente reconoce, disfruta y se acerca a nuestras expresiones culturales nos demuestra que el Carnaval de la 44 tiene una propuesta que trasciende fronteras. Esta segunda participación es también un reconocimiento al trabajo que hacemos desde Barranquilla por mantener viva nuestra tradición. Llevar nuestra cultura al mundo es una manera de contar quiénes somos, de dónde venimos y de mostrar que el Carnaval se vive con el corazón”.",
      "Una experiencia que quedará en la memoria",
      "Los reyes del Carnaval de la 44 también destacaron las experiencias que les dejó este recorrido por Madrid, una agenda que les permitió compartir con colombianos y españoles y vivir momentos especiales, entre ellos una visita a la residencia de Shakira.",
      "“Madrid nos regaló momentos maravillosos. Poder llevar nuestra cultura, nuestros bailes y nuestra alegría hasta la Gran Vía fue un sueño cumplido. Me llevo muchas experiencias y recuerdos, entre ellos haber estado en la residencia de Shakira, una experiencia muy especial que guardaré siempre en mi corazón”, expresó María Juliana Olaciregui, reina del Carnaval de la 44.",
      "“Ha sido un recorrido lleno de aprendizaje, alegría y orgullo. Desfilar en Madrid y sentir el cariño del público nos confirma que nuestra cultura tiene mucho para mostrarle al mundo. Haber compartido tantas experiencias, como nuestra visita a la residencia de Shakira, hizo de este viaje algo inolvidable”, agregó Jefry Oquendo, rey Momo del Carnaval de la 44.",
    ],
  },
  {
    slug: "reina-en-nueva-york",
    titulo: "Nueva York recibe a la reina de la 44 en su segunda parada internacional",
    lugarFecha: "New York, 09 de octubre.",
    diseno: "invertido",
    imagenes: [],
    pieDeFoto: "María Juliana Olaciregui participará este 11 de octubre en la edición 62 del Desfile de la Hispanidad que recorrerá La Gran Vía.",
    parrafos: [
      "La reina del Carnaval de la 44, María Juliana Olaciregui, viajó a New York para llevar el sabor, la alegría y la tradición del Carnaval de la 44 a la edición 62 del Desfile de la Hispanidad que se celebrará este domingo 11 de octubre en La Gran Vía.",
      "La soberana cumple una agenda cultural en la Gran Manzana, que incluye una visita al Consulado de Colombia, donde reafirma el compromiso de llevar las expresiones culturales del Caribe colombiano a nuevos escenarios y fortalecer los lazos con la comunidad colombiana en el exterior.",
      "Como parte de esta programación, este sábado María Juliana también participará en La Guacherna en Times Square, un encuentro que llevará la esencia de una de las celebraciones más representativas del Carnaval de Barranquilla al corazón de la ciudad que nunca duerme.",
      "Con esta participación, el Carnaval de la 44 continúa llevando su identidad, su música y sus tradiciones más allá de las fronteras, demostrando que la fiesta se vive con la misma pasión en cualquier lugar del mundo.",
      "El Carnaval de la 44 sigue recorriendo cada bordillo del mundo, llevando el orgullo de Barranquilla, el sabor del Caribe y la alegría de un carnaval que nace en la gente y se comparte sin fronteras.",
    ],
  },
];
