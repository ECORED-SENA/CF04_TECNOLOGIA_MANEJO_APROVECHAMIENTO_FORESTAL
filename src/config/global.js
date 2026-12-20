export default {
  global: {
    Name: 'Planeación de la producción en sistemas de agroforestería',
    Description:
      'La planeación de la producción en sistemas agroforestales comprende la organización de recursos, la gestión de inventarios y la coordinación de labores de campo. Integra la asignación de factores productivos, el seguimiento de costos e indicadores de rendimiento y la aplicación de planes de contingencia y metodologías de mejora continua para favorecer la eficiencia y sostenibilidad de las unidades productivas.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo:
          'Planeación de recursos, manejo de inventarios y sistemas agroforestales',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo:
              'Gestión y control de inventarios en unidades productivas agroforestales',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Sistemas de producción agroforestal (SAF)',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo:
              'Seguridad y salud en el trabajo (SST) y aspectos ambientales en el campo',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Gestión del talento humano y vinculación laboral agropecuaria',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo:
              'Reclutamiento, selección y tipos de vinculación laboral en el sector agropecuario',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Selección, asignación de responsabilidades y supervisión',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Administración y mantenimiento de factores productivos',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo:
              'Calendario de siembra multiespecie y ciclos biológicos combinados',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Índices de productividad y comercialización agroforestal',
            hash: 't_2_5',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo:
          'Costos agropecuarios, sistematización (ABC) y monitoreo financiero',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Estructura de costos',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo:
              'Metodologías de costeo: costeo tradicional frente al costeo por actividades (ABC)',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Indicadores financieros y fórmulas de rendimiento',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Punto de equilibrio',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo:
              'Sistematización de datos y presentación de informes financieros',
            hash: 't_3_5',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo:
          'Planes de contingencia, mejora continua y normalización de procesos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo:
              'Protocolos de respuesta y asignación de recursos de emergencia',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Metodologías de mejora continua en la producción',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Análisis de causa raíz',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Normalización y documentación de procesos agroforestales',
            hash: 't_4_4',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Término',
      significado: 'Definición',
    },
  ],
  referencias: [
    {
      referencia: '',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo: 'Líder del Ecosistema',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Olga Constanza Bermúdez',
          cargo: 'Responsable de línea de producción Huila',
          centro: 'Dirección General',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: '',
          cargo: '',
          centro: 'Centro XYZ - Regional XYZ',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: '',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: '',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: '',
          cargo: '',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: '',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: '',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
