const projectMessage =
  'Hola, estoy en [municipio/provincia] y quiero información sobre diseño e instalación de paneles solares para mi hogar.'

export const content = {
  header: {
    brand: 'Paneles solares',
    links: [
      { label: 'Servicios', href: '#servicios' },
      { label: 'Proceso', href: '#proceso' },
      { label: 'Preguntas', href: '#faq' },
    ],
    openMenuLabel: 'Abrir menú',
    closeMenuLabel: 'Cerrar menú',
    cta: {
      label: 'WhatsApp',
      message: projectMessage,
    },
  },
  hero: {
    id: 'inicio',
    eyebrow: 'Diseño e instalación de paneles solares · Cuba',
    title: 'Energía solar',
    titleAccent: 'diseñada para tu hogar.',
    description:
      'Planificamos e instalamos un sistema fotovoltaico según tu vivienda, tu consumo y lo que necesitas mantener funcionando.',
    cta: {
      label: 'Cuéntanos tu proyecto',
      message: projectMessage,
    },
    secondaryCta: {
      label: 'Conoce cómo trabajamos',
      href: '#proceso',
    },
    points: [
      'Diseño según tu vivienda',
      'Instalación planificada',
    ],
    image: {
      src: '/solar-home.svg',
      alt: 'Ilustración de una vivienda cubana con paneles solares en el techo.',
      width: 640,
      height: 520,
      loading: 'lazy',
    },
  },
  services: {
    id: 'servicios',
    eyebrow: 'Diseño + instalación',
    title: 'Un proyecto solar, pensado de principio a fin.',
    description:
      'Nos enfocamos en lo esencial: entender tu necesidad, diseñar la solución y planificar su instalación.',
    items: [
      {
        id: 'diseno',
        icon: 'panel',
        number: '01',
        title: 'Diseño del sistema',
        description:
          'Revisamos el consumo, las condiciones del techo y los equipos que quieres priorizar para definir una propuesta adecuada a tu casa.',
      },
      {
        id: 'instalacion',
        icon: 'home',
        number: '02',
        title: 'Instalación de paneles',
        description:
          'Coordinamos la instalación a partir del diseño acordado. El alcance, los componentes y los tiempos se confirman contigo antes de avanzar.',
      },
    ],
    cta: {
      label: 'Consultar mi proyecto',
      message: projectMessage,
    },
  },
  process: {
    id: 'proceso',
    eyebrow: 'Un proceso claro',
    title: 'Así empezamos.',
    steps: [
      {
        id: 'conversacion',
        number: '01',
        title: 'Nos cuentas qué necesitas',
        description:
          'Escríbenos por WhatsApp con tu municipio, una idea de tu consumo y qué equipos son importantes para ti.',
      },
      {
        id: 'diseno',
        number: '02',
        title: 'Valoramos tu vivienda',
        description:
          'Revisamos la información del techo y tus necesidades para preparar un diseño que tenga sentido para tu hogar.',
      },
      {
        id: 'instalacion',
        number: '03',
        title: 'Acordamos la instalación',
        description:
          'Revisas la propuesta, los componentes y el alcance. Si decides continuar, coordinamos los siguientes pasos.',
      },
    ],
  },
  faq: {
    id: 'faq',
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de dar el primer paso.',
    items: [
      {
        id: 'techo',
        question: '¿Cómo sé si mi techo sirve para instalar paneles?',
        answer:
          'Hay que revisar el espacio disponible, la orientación, las sombras y el estado del techo. Cuéntanos sobre tu vivienda y te indicaremos qué información hace falta para valorarlo.',
      },
      {
        id: 'apagones',
        question: '¿El sistema puede dar energía durante un apagón?',
        answer:
          'Depende del diseño y de los equipos incluidos. Los paneles conectados a la red por sí solos no garantizan energía durante un apagón. Dinos qué necesitas mantener funcionando para considerarlo en el proyecto.',
      },
      {
        id: 'precio',
        question: '¿Qué determina el costo de un proyecto?',
        answer:
          'Depende del consumo que se quiera cubrir, las condiciones de la vivienda y los componentes necesarios. Revisamos esos datos antes de definir el alcance y la propuesta.',
      },
      {
        id: 'garantia',
        question: '¿Qué garantía tiene el sistema?',
        answer:
          'Las garantías dependen de cada componente y de las condiciones de instalación. Los plazos y coberturas aplicables se deben detallar en la propuesta antes de confirmar el proyecto.',
      },
    ],
  },
  finalCta: {
    id: 'contacto',
    eyebrow: 'Hablemos de tu casa',
    title: 'Cuéntanos qué necesitas resolver.',
    description:
      'Con tu municipio y una idea de tu consumo podemos empezar a valorar el proyecto contigo.',
    cta: {
      label: 'Escribir por WhatsApp',
      message: projectMessage,
    },
  },
  footer: {
    brand: 'Paneles solares',
    note: 'Diseño e instalación residencial en Cuba.',
    links: [
      { label: 'Servicios', href: '#servicios' },
      { label: 'Preguntas', href: '#faq' },
      { label: 'Volver arriba', href: '#inicio' },
    ],
  },
  whatsappButton: {
    ariaLabel: 'Escribir por WhatsApp',
    label: 'WhatsApp',
    message: projectMessage,
  },
}
