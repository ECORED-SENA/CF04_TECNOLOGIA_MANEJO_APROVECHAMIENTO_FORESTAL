<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Planeación de recursos, manejo de inventarios y sistemas agroforestales
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p Un sistema productivo integra recursos humanos, materiales, tecnológicos y financieros para transformar insumos en bienes o servicios. En las unidades agroforestales, su organización requiere planear las actividades, distribuir responsabilidades y controlar los recursos disponibles. Estos procesos contribuyen al cumplimiento de los objetivos productivos y al funcionamiento de la unidad económica.
      p.mb-5 El funcionamiento general de un sistema productivo comprende tres etapas:
      .bg-1
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Etapa 1: entradas
                    p.mb-0 Corresponden a las materias primas y a la información.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img2.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img3.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Etapa 2: transformación
                    p.mb-0 Corresponde a la planeación y al control.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Etapa 3: salidas
                    p.mb-0 En esta etapa se obtienen los productos o servicios.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t1/img4.png', alt='' style="width: 300px").m-auto
      p La empresa, como unidad socioeconómica organizada, aprovecha recursos para satisfacer necesidades del mercado y generar valor.
      p.mb-5 Sus características, clasificaciones y procesos organizacionales se relacionan a continuación:
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-0
        .py-3.py-md-4(titulo="Características principales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img5.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Características principales
              p Las características principales son:
              ul.fa-ul.estilo___ul.mb-0
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Unidad económica: persigue objetivos de rentabilidad o impacto social.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Estructura organizada: requiere división del trabajo y asignación de funciones.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Asunción de riesgos: opera en condiciones de incertidumbre comercial y financiera.
        .py-3.py-md-4(titulo="Tipos de empresa")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img6.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Tipos de empresa
              p Las empresas se clasifican según los siguientes criterios:
              ul.fa-ul.estilo___ul.mb-0
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Por actividad: primarias (extractivas), secundarias (transformación) y terciarias (comercio o servicios).
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Por tamaño: microempresas, pequeñas, medianas y grandes empresas.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Por propiedad del capital: privadas, públicas o mixtas.
        .py-3.py-md-4(titulo="Procesos organizacionales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img7.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Procesos organizacionales
              p Los procesos organizacionales son:
              ul.fa-ul.estilo___ul.mb-0
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Estratégicos: establecen la dirección mediante la planeación y la gestión de calidad.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Operativos: comprenden compras, producción y logística.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | De apoyo: incluyen mantenimiento, recursos humanos y contabilidad.
      Separador
      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.1 Gestión y control de inventarios en unidades productivas agroforestales
      .caja-1.color-1(data-aos="zoom-in").mb-3
        p.mb-0 La gestión de inventarios permite mantener disponibles los insumos, materiales y herramientas necesarios para las actividades agroforestales. También facilita el control de existencias y la trazabilidad de los productos cosechados, mediante la clasificación de inventarios, el registro de entradas y salidas y el cálculo de cantidades necesarias para evitar desabastecimientos.
      p.mb-5 Los inventarios de una unidad productiva agroforestal se clasifican en:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img8.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img9.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Insumos agrícolas y pecuarios
                    p.mb-0.text-center Fertilizantes, enmiendas, plaguicidas y material vegetal, como semillas, colinos y plántulas.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img10.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Herramientas y repuestos
                    p.mb-0.text-center Machetes, tijeras de podar, fumigadoras de espalda, boquillas y mangueras.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img11.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Producto en proceso
                    p.mb-0.text-center Cultivos en etapa de establecimiento o desarrollo, antes de alcanzar la cosecha.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img12.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Producto terminado
                    p.mb-0.text-center Madera empacada, grano seco de café, cacao beneficiado y frutos empacados.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Métodos de valoración y control de inventarios
      p El control de inventarios permite registrar las existencias y determinar la disponibilidad de recursos. Para ello, se utilizan sistemas de seguimiento y el indicador de rotación, que contribuyen a identificar los movimientos de los insumos durante un periodo determinado.
      p.mb-5 Los principales mecanismos de control son:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img14.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Inventario periódico").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Consiste en realizar conteos físicos programados de las existencias, con frecuencia mensual, trimestral o semestral.
            .row(titulo="Inventario permanente o perpetuo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Registra diariamente las entradas y salidas de productos mediante programas de gestión o tarjetas kárdex.
            .row(titulo="Rotación de inventarios").ajuste-cajaAcordion.ajuste-vineta
              p Indica cuántas veces se renuevan las existencias de un insumo durante un periodo. Se calcula mediante la siguiente expresión:
              .box___formula-1.mb-3
                .row.align-items-center
                  .col.p-0
                    p.mb-0.texto-right Rotación de inventarios=
                  .col-auto
                    .text-center
                      p.mb-0.line--bottom Costo de insumos utilizados en el periodo
                      p.mb-0 Inventario promedio
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Cálculo de existencias técnicas
      p El cálculo de existencias técnicas permite determinar las cantidades necesarias para mantener la continuidad de las operaciones. Comprende las existencias de seguridad, destinadas a prevenir desabastecimientos, y el punto de reorden, que establece cuándo debe realizarse una nueva solicitud de compra.
      p.mb-5 Los siguientes conceptos permiten establecer las necesidades de reposición:
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-0
        .py-3.py-md-4(titulo="Existencias de seguridad (SS)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img15.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Existencias de seguridad (SS)
              p Cantidad de insumo necesaria para prevenir desabastecimientos ante retrasos en las entregas o imprevistos en su utilización. La fórmula es la siguiente:
              .row.mb-3(data-aos="zoom-in")
                .col-xl-5
                  .component-container
                    .formula-box
                      p.formula
                        | SS = (C
                        sub max
                        |  × T
                        sub max
                        | ) − Consumo
              p.mb-0 Donde C_max corresponde al consumo máximo diario y T_max al tiempo máximo de entrega.
        .py-3.py-md-4(titulo="Punto de reorden (PR)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img16.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Punto de reorden (PR)
              p Nivel de existencias que determina cuándo debe emitirse una nueva orden de compra.
              .row.mb-3(data-aos="zoom-in")
                .col-xl-5
                  .component-container
                    .formula-box
                      p.formula
                        | PR = (C
                        sub p
                        |  × T
                        sub e
                        | ) + SS
              p Donde:
              ul.fa-ul.estilo___ul.mb-0
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | 
                  .component-cp
                    .notation
                      span.main-letter C
                      sub.subscript p
                      span.colon : consumo promedio diario.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | 
                  .component-cp
                    .notation
                      span.main-letter T
                      sub.subscript e
                      span.colon : tiempo de entrega en días.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | SS: existencias de seguridad.
      Separador
      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.2 Sistemas de producción agroforestal (SAF)
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-2(data-aos="fade-right").mb-3
            p.mb-0 Los sistemas agroforestales (SAF) combinan especies leñosas perennes, como árboles y arbustos, con cultivos agrícolas o actividades ganaderas dentro de una misma unidad de manejo, de forma espacial o temporal. Estos sistemas se clasifican según sus componentes productivos y presentan interacciones biológicas y ecológicas que pueden generar beneficios o competencia por los recursos disponibles.
          p.mb-0 Los sistemas agroforestales se clasifican en tres tipos principales:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img17.png', alt='' style="max-width: 500px").m-auto
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-5
        .py-3.py-md-4(titulo="Sistemas agrosilviculturales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img18.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Sistemas agrosilviculturales
              p Combinan árboles o arbustos con cultivos agrícolas. Incluyen las siguientes modalidades:
              ul.fa-ul.estilo___ul.mb-0
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Cultivos en callejones (alley cropping): hileras de árboles maderables o leguminosos intercaladas con cultivos anuales, como maíz o frijol.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Sombra para cultivos perennes: árboles de sombrío, como guamo, nogal o cordia, asociados con café o cacao.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Cercas vivas y cortinas rompevientos: barreras perimetrales de especies multipropósito que protegen el suelo y delimitan áreas.
        .py-3.py-md-4(titulo="Sistemas silvopastoriles")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img19.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Sistemas silvopastoriles
              p.mb-0 Combinan árboles maderables, frutales o forrajeros con pasturas destinadas al pastoreo de ganado bovino, ovino o caprino.
        .py-3.py-md-4(titulo="Sistemas agrosilvopastoriles")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img20.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Sistemas agrosilvopastoriles
              p.mb-0 Integran árboles, cultivos agrícolas y producción ganadera de manera simultánea o secuencial en una misma unidad productiva.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Interacciones biológicas y ecológicas
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t1/img21.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .caja-1.color-1(data-aos="fade-left").mb-3
            p.mb-0 En los sistemas agroforestales se presentan interacciones aéreas y subterráneas entre sus componentes. Estas pueden favorecer el aprovechamiento de los recursos naturales o generar competencia por nutrientes, luz y agua, dependiendo de las condiciones del sistema y las prácticas de manejo implementadas.
          p.mb-0 Las principales interacciones, sus beneficios y posibles desafíos son:
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 1.
            span Interacciones biológicas y ecológicas en los sistemas agroforestales
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Tipo de interacción
                  th.ajuste-border-tabla.texto-left Efectos positivos (sinergias)
                  th.texto-left Posibles desafíos (competencia)
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Nutrientes y suelo
                  td.ajuste-border-tabla.texto-left Fijación biológica de nitrógeno (N₂) por leguminosas, reciclaje de nutrientes y aporte de hojarasca.
                  td.texto-left Competencia por nitrógeno y fósforo en las capas superficiales del suelo si no se maneja adecuadamente la fertilización.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Luz y radiación
                  td.ajuste-border-tabla.texto-left Regulación del microclima, reducción de la evapotranspiración y protección contra heladas.
                  td.texto-left Sombra excesiva que reduce la fotosíntesis de los cultivos agrícolas si no se realizan podas.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Agua
                  td.ajuste-border-tabla.texto-left Mayor infiltración del agua de lluvia y protección contra la erosión hídrica.
                  td.texto-left Competencia por el agua durante periodos prolongados de sequía.
      Separador
      #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.3 Seguridad y salud en el trabajo (SST) y aspectos ambientales en el campo
      p.mb-5 La seguridad y salud en el trabajo y la gestión ambiental son fundamentales para desarrollar las actividades agroforestales de manera segura y responsable. Comprenden el uso de elementos de protección personal, el almacenamiento adecuado de agroquímicos y la identificación de impactos ambientales asociados con las labores de establecimiento, mantenimiento y aprovechamiento de los sistemas productivos.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Elementos de protección personal (EPP) por labor
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1(data-aos="fade-right").mb-3
            p.mb-0 Los elementos de protección personal (EPP) permiten reducir la exposición de los trabajadores a los riesgos asociados con las actividades agroforestales. Su selección depende de las características de cada labor y de los peligros presentes durante su ejecución.
          p.mb-0 Los elementos de protección se relacionan con las siguientes labores:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img22.png', alt='' style="max-width: 500px").m-auto
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Aplicación de agroquímicos
                  p Durante la aplicación de agroquímicos, se requieren los siguientes elementos de protección:
                  ul.fa-ul.estilo___ul.mb-0
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Respirador de doble cartucho.
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Traje tipo Tyvek impermeabilizante.
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Guantes de nitrilo o neopreno.
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Botas de caucho sin tela.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img23.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Mantenimiento y podas
                  p Para las labores de mantenimiento y poda, se requieren los siguientes elementos de protección:
                  ul.fa-ul.estilo___ul.mb-0
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Casco con barbuquejo.
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Gafas de policarbonato.
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Protector auditivo.
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Polainas y guantes.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img24.png', alt='' style="max-width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Matriz de compatibilidad y almacenamiento de agroquímicos
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t1/img25.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .caja-1.color-3(data-aos="fade-left").mb-3
            p.mb-0 La matriz de compatibilidad permite establecer criterios para almacenar agroquímicos de manera segura y prevenir reacciones peligrosas, intoxicaciones o accidentes. Una de las formas de representar las condiciones de almacenamiento es mediante un código de colores que distingue los productos compatibles, aquellos que requieren precaución y los incompatibles.
          p.mb-0 El código de colores clasifica las condiciones de almacenamiento de la siguiente manera:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img26.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img27.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Verde: compatible
                    p.mb-0.text-center Los productos pueden almacenarse juntos en una misma zona o estante.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img28.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Amarillo: precaución
                    p.mb-0.text-center Existen restricciones parciales. Se debe consultar la ficha de datos de seguridad (FDS) de cada producto.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img29.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Rojo: incompatible
                    p.mb-0.text-center Los productos requieren almacenamiento separado o barreras físicas para evitar su interacción.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Matriz de impacto ambiental en unidades agroforestales
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-6.mb-4.mb-lg-0
          .caja-1.color-1(data-aos="fade-right")
            p.mb-0 La matriz de impacto ambiental permite identificar y evaluar los efectos de las actividades agrícolas, pecuarias y forestales sobre el suelo, el agua, el aire, la flora, la fauna y los componentes socioeconómicos. Para ello, relaciona las etapas productivas con los impactos positivos y negativos que pueden generar.
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img30.png', alt='').m-auto
        .col-xl
          p.mb-0 La siguiente matriz presenta ejemplos de impactos positivos (+) y negativos (−) en las diferentes etapas de una unidad agroforestal:
      .row.justify-content-center.mb-5
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 2.
            span Matriz de impacto ambiental en unidades agroforestales
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Componente ambiental
                  th.ajuste-border-tabla.texto-left Factor ambiental
                  th.ajuste-border-tabla.texto-left Establecimiento (tala, roza y ahoyado)
                  th.ajuste-border-tabla.texto-left Manejo y mantenimiento (poda y fertilización)
                  th.texto-left Cosecha y aprovechamiento (tala y recolección)
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Abiótico
                  td.ajuste-border-tabla.texto-left Suelo
                  td.ajuste-border-tabla.texto-left Pérdida de capa arable (−) y compactación (−).
                  td.ajuste-border-tabla.texto-left Mejora de la estructura por materia orgánica (+).
                  td.texto-left Riesgo de erosión por descapote (−).
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Abiótico
                  td.ajuste-border-tabla.texto-left Agua
                  td.ajuste-border-tabla.texto-left Alteración de la escorrentía (−).
                  td.ajuste-border-tabla.texto-left Regulación hídrica del sistema (+).
                  td.texto-left Riesgo de contaminación por arrastre (−).
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Abiótico
                  td.ajuste-border-tabla.texto-left Aire
                  td.ajuste-border-tabla.texto-left Emisión de polvo y gases (−).
                  td.ajuste-border-tabla.texto-left Captura de carbono (+).
                  td.texto-left Emisiones por transporte (−).
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Biótico
                  td.ajuste-border-tabla.texto-left Flora
                  td.ajuste-border-tabla.texto-left Eliminación de vegetación nativa (−).
                  td.ajuste-border-tabla.texto-left Aumento de diversidad vegetal (+).
                  td.texto-left Pérdida temporal de cobertura (−).
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Biótico
                  td.ajuste-border-tabla.texto-left Fauna
                  td.ajuste-border-tabla.texto-left Desplazamiento de especies (−).
                  td.ajuste-border-tabla.texto-left Creación de microclimas y refugios (+).
                  td.texto-left Perturbación por ruido (−).
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Socioeconómico
                  td.ajuste-border-tabla.texto-left Económico
                  td.ajuste-border-tabla.texto-left Inversión inicial alta (−).
                  td.ajuste-border-tabla.texto-left Generación de ingresos diversificados (+).
                  td.texto-left Alta rentabilidad económica (+).
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Socioeconómico
                  td.ajuste-border-tabla.texto-left Social
                  td.ajuste-border-tabla.texto-left Demanda de mano de obra (+).
                  td.ajuste-border-tabla.texto-left Estabilidad laboral local (+).
                  td.texto-left Mejora de la calidad de vida (+).
      p.mb-0 #[b Nota.] Adaptación del método de evaluación de impacto ambiental de Leopold et al. (1971) a las actividades agroforestales. Los signos (+) y (−) indican impactos positivos y negativos, respectivamente.

</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
