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
      termino: 'Ciclo PHVA',
      significado:
        'metodología de mejora continua que comprende cuatro etapas: planificar, hacer, verificar y actuar, para optimizar los procesos y su calidad.',
    },
    {
      termino: 'Costeo ABC',
      significado:
        'método de costeo basado en actividades que asigna los costos indirectos según los recursos consumidos por cada actividad.',
    },
    {
      termino: 'Costo de oportunidad',
      significado:
        'beneficio económico al que se renuncia al elegir una alternativa de producción o inversión frente a otra.',
    },
    {
      termino: 'Diagrama de Ishikawa',
      significado:
        'herramienta gráfica de causa y efecto utilizada para organizar las posibles causas de un problema operativo.',
    },
    {
      termino: 'Estratificación temporal',
      significado:
        'combinación de especies con diferentes ciclos productivos para escalonar la producción y favorecer la continuidad de los ingresos.',
    },
    {
      termino: 'Existencias de seguridad (SS)',
      significado:
        'cantidad adicional de inventario mantenida para reducir el riesgo de desabastecimiento ante imprevistos o retrasos en las entregas.',
    },
    {
      termino: 'Margen de contribución',
      significado:
        'diferencia entre el precio de venta unitario y el costo variable unitario, que permite cubrir los costos fijos y, una vez cubiertos, generar utilidades.',
    },
    {
      termino: 'Matriz de Leopold',
      significado:
        'instrumento que relaciona las actividades de un proyecto con los factores ambientales para identificar y evaluar sus posibles impactos.',
    },
    {
      termino: 'Matriz RACI',
      significado:
        'herramienta de gestión que define cuatro roles frente a cada actividad: responsable, aprobador, consultado e informado.',
    },
    {
      termino: 'Punto de equilibrio',
      significado:
        'nivel de ventas en el cual los ingresos totales igualan los costos totales, sin generar pérdidas ni ganancias.',
    },
    {
      termino: 'Punto de reorden (PR)',
      significado:
        'nivel de existencias en el que debe emitirse una nueva orden de compra.',
    },
    {
      termino: 'Rendimiento por jornal',
      significado:
        'indicador que mide la cantidad de producto cosechado o la superficie trabajada por cada jornal invertido.',
    },
    {
      termino: 'Sistema agrosilvicultural',
      significado:
        'sistema agroforestal que combina árboles o arbustos con cultivos agrícolas en una misma unidad de manejo.',
    },
    {
      termino: 'Sistema agrosilvopastoril',
      significado:
        'sistema agroforestal que integra especies leñosas, cultivos agrícolas y producción ganadera en una misma unidad productiva.',
    },
    {
      termino: 'Sistema silvopastoril',
      significado:
        'modalidad agroforestal que combina árboles o arbustos con pasturas destinadas al pastoreo del ganado.',
    },
  ],
  referencias: [
    {
      referencia:
        'Congreso de la República de Colombia. (2012, 24 de abril). Ley 1523 de 2012. Por la cual se adopta la política nacional de gestión del riesgo de desastres y se establece el Sistema Nacional de Gestión del Riesgo de Desastres y se dictan otras disposiciones.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=47141',
    },
    {
      referencia:
        'CTAIMA. (2025, 26 de febrero). Profesiograma: guía completa y ejemplos.',
      link: 'https://www.ctaima.com/blog/profesiograma-guia-completa-y-ejemplos/',
    },
    {
      referencia:
        'Dan. (2013, 23 de julio). Activity-based costing (ABC) vs traditional costing. The Strategic CFO.',
      link: 'https://strategiccfo.com/articles/banking-financing/activity-based-costing-abc-vs-traditional-costing/',
    },
    {
      referencia:
        'Ecoembes. (2024, 7 de febrero). Matriz de Leopold. TheCircularCampus.',
      link: 'https://www.ecoembesthecircularcampus.com/blog/matriz-de-leopold/',
    },
    {
      referencia:
        'Finn, T., & Smalley, I. (2026, 19 de enero). ¿Qué son los informes financieros? IBM.',
      link: 'https://www.ibm.com/mx-es/think/topics/financial-reporting',
    },
    {
      referencia:
        'Instituto de Hidrología, Meteorología y Estudios Ambientales. (2025, 14 de julio). Guía matriz de compatibilidad almacenamiento y transporte sustancias químicas (SGI-G004, versión 02).',
      link: 'https://www.ideam.gov.co/sites/default/files/mapa-de-procesos/sgi-g004_guia_matriz_de_compatibilidad_almacenamiento_y_transporte_sustancias_quimicas_v2.pdf',
    },
    {
      referencia:
        'ISOTools. (2015, 20 de febrero). ¿En qué consiste el ciclo PHVA de mejora continua?',
      link: 'https://isotools.org/2015/02/20/en-que-consiste-el-ciclo-phva-de-mejora-continua/',
    },
    {
      referencia:
        'Koontz, H., Weihrich, H., & Cannice, M. (2012). Administración: una perspectiva global y empresarial (14.ª ed.). McGraw-Hill.',
      link: '',
    },
    {
      referencia:
        'Leopold, L. B., Clarke, F. E., Hanshaw, B. B., & Balsley, J. R. (1971). A procedure for evaluating environmental impact (Circular 645). U.S. Geological Survey.',
      link: 'https://doi.org/10.3133/cir645',
    },
    {
      referencia:
        'Ministerio de Agricultura y Desarrollo Rural. (2025, 28 de enero). Plan estratégico de talento humano.',
      link: 'https://www.minagricultura.gov.co/fileadmin/Transparencia/Obligacion_de_reporte_de_informacion_especifica_de_la_entidad/Plan_estrategico/Planes_de_Talento_Humano/2025/1_Plan_Estrategico_de_Talento_Humano_2025.pdf',
    },
    {
      referencia:
        'Presidencia de la República de Colombia. (2017, 20 de diciembre). Decreto 2157 de 2017. Por medio del cual se adoptan directrices generales para la elaboración del plan de gestión del riesgo de desastres de las entidades públicas y privadas en el marco del artículo 42 de la Ley 1523 de 2012.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=199583',
    },
    {
      referencia:
        'Strategic CFO. (2013, 23 de julio). Activity-based costing (ABC) vs. traditional costing.',
      link: 'https://strategiccfo.com/articles/banking-financing/activity-based-costing-abc-vs-traditional-costing/',
    },
    {
      referencia:
        'Tronier, R. (2026, 31 de agosto). Análisis de causa raíz: guía paso a paso con ejemplos y plantilla. Asana.',
      link: 'https://asana.com/es/resources/root-cause-analysis-template',
    },
    {
      referencia:
        'Twind. (2025, 26 de febrero). Profesiograma: guía completa y ejemplos.',
      link: 'https://www.ctaima.com/blog/profesiograma-guia-completa-y-ejemplos/',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06 - Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Joinner Enrique Osorio Martínez',
          cargo: 'Experto temático',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paola Alexandra Moya',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Jorge David Barbosa Losada',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cielo Damaris Angulo Rodríguez',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa',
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
