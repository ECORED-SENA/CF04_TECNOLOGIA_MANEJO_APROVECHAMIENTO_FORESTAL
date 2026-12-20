<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Gestión del talento humano y vinculación laboral agropecuaria
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p La gestión del talento humano en los proyectos agroforestales comprende la organización del personal y la asignación de responsabilidades para desarrollar las labores agrícolas y silvícolas. Este proceso articula las necesidades operativas de campo con la normativa laboral, las condiciones de contratación, el bienestar y la seguridad de los trabajadores, con el propósito de favorecer el desempeño de las unidades productivas.
      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.1 Reclutamiento, selección y tipos de vinculación laboral en el sector agropecuario
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-2(data-aos="fade-right").mb-3
            p.mb-0 El reclutamiento y la selección de personal permiten identificar trabajadores con las competencias necesarias para las actividades agropecuarias. Estos procesos incluyen la verificación de perfiles y experiencia, la formalización de la vinculación laboral y el cumplimiento de las condiciones de seguridad y bienestar, de acuerdo con las características de cada puesto de trabajo.
          p.mb-0 La vinculación de personal comprende los siguientes aspectos:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img2.png', alt='' style="max-width: 500px").m-auto
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img3.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Reclutamiento y selección").ajuste-cajaAcordion.ajuste-vineta
              p Se consideran los siguientes criterios:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Perfil idóneo: identificación de personal con conocimientos técnicos y aptitudes para las labores agrícolas o pecuarias.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Verificación: revisión de referencias laborales, antecedentes y experiencia previa.
            .row(titulo="Vinculación y contratación").ajuste-cajaAcordion.ajuste-vineta
              p Se deben cumplir los siguientes requisitos:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Formalización: establecimiento de contratos escritos que definan salarios, funciones y condiciones laborales.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Seguridad social: afiliación a la administradora de riesgos laborales (ARL) antes del inicio de las actividades y a la entidad promotora de salud (EPS), conforme a la normativa aplicable.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Exámenes médicos: realización de evaluaciones ocupacionales de ingreso y retiro, según corresponda.
            .row(titulo="Bienestar y seguridad").ajuste-cajaAcordion.ajuste-vineta
              p Se contemplan las siguientes condiciones:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Dotación: entrega oportuna de elementos de protección personal (EPP) y herramientas de trabajo.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Condiciones dignas: cumplimiento de las disposiciones laborales sobre salarios, descansos y espacios adecuados para los trabajadores.
      p.mb-5 Las principales modalidades de contrato y sus características son:
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 3.
            span Modalidades de vinculación laboral en el sector agropecuario
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Modalidad de contrato
                  th.ajuste-border-tabla.texto-left Aplicación en el campo o sistema agroforestal
                  th.texto-left Características y obligaciones
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Contrato por obra o labor
                  td.ajuste-border-tabla.texto-left Cosechas, podas estacionales, siembra intensiva o establecimiento de lotes.
                  td.texto-left Finaliza al concluir la obra o labor contratada. Comprende el reconocimiento de prestaciones sociales y la afiliación al sistema de seguridad social.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Contrato a término fijo o indefinido
                  td.ajuste-border-tabla.texto-left Personal de administración de fincas y operarios de mantenimiento permanente.
                  td.texto-left Permite organizar labores según la duración del vínculo. Requiere cumplimiento de jornada, pago de nómina, aportes correspondientes y dotación reglamentaria.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Trabajo ocasional, accidental o transitorio
                  td.ajuste-border-tabla.texto-left Actividades de corta duración, como la reparación extraordinaria de un cerco después de un evento climático.
                  td.texto-left Corresponde a labores distintas de las actividades ordinarias del empleador, con duración no superior a un mes y reconocimiento de los derechos laborales aplicables.
      Separador
      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.2 Selección, asignación de responsabilidades y supervisión
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t2/img4.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .caja-1.color-1(data-aos="fade-left").mb-3
            p.mb-0 La selección, asignación de responsabilidades y supervisión del personal permiten organizar las labores en las unidades productivas agroforestales. Estos procesos consideran los requisitos de cada puesto de trabajo, la distribución de funciones y la evaluación del desempeño, con el fin de verificar el cumplimiento de las actividades y los rendimientos establecidos.
          p.mb-0 La organización del personal comprende los siguientes aspectos:
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Evaluación del desempeño
                  p.mb-0 Compara el rendimiento real de un trabajador o de una cuadrilla con una meta técnica previamente establecida para la jornada laboral.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img5.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Profesiograma y perfiles
                  p.mb-0 Definen los requisitos físicos y técnicos de cada puesto de trabajo, según las funciones asignadas, como motosierrista, injertador o viverista.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img6.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Asignación de responsabilidades
                  p.mb-0 Establece las funciones de operarios, capataces y profesionales técnicos mediante herramientas como la matriz RACI.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img7.png', alt='' style="max-width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Matriz RACI
      p.mb-5 La matriz RACI es una herramienta de gestión que permite definir las funciones y responsabilidades de los integrantes de un equipo frente a cada actividad. Facilita la coordinación del trabajo mediante la identificación de quién ejecuta, aprueba, asesora o recibe información sobre las tareas asignadas.
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t2/img8.png', alt='' style="width: 500px").m-auto
          .col-xl.caja-2_p
            p La sigla RACI identifica cuatro roles:
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b R - Responsable:] persona encargada de ejecutar la tarea.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b A - Aprobador o autoridad:] persona que toma la decisión final y aprueba el resultado. Cada tarea debe contar con un aprobador.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b C - Consultado:] persona que aporta conocimientos, información y retroalimentación para el desarrollo de la tarea.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | #[b I - Informado:] persona que recibe información sobre el avance o los resultados de la tarea, sin intervenir directamente en su ejecución.
      p.mb-5 La siguiente distribución ejemplifica la asignación de responsabilidades en actividades agroforestales:
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 4.
            span Ejemplo de matriz RACI en actividades agroforestales
          .tabla-a(data-aos="zoom-in")
            table
              caption Nota. R: responsable; A: aprobador; C: consultado; I: informado. 
              thead
                tr
                  th.ajuste-border-tabla.texto-left Actividad o etapa del proyecto
                  th.ajuste-border-tabla.texto-left Director del proyecto
                  th.ajuste-border-tabla.texto-left Técnico forestal
                  th.ajuste-border-tabla.texto-left Agricultor u operario
                  th.texto-left Asesor ambiental
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Diseño del sistema (selección de especies)
                  td.ajuste-border-tabla.texto-left A
                  td.ajuste-border-tabla.texto-left R
                  td.ajuste-border-tabla.texto-left C
                  td.texto-left C
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Preparación del terreno y ahoyado
                  td.ajuste-border-tabla.texto-left A
                  td.ajuste-border-tabla.texto-left C
                  td.ajuste-border-tabla.texto-left R
                  td.texto-left I
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Siembra de árboles y cultivos de cobertura
                  td.ajuste-border-tabla.texto-left A
                  td.ajuste-border-tabla.texto-left C
                  td.ajuste-border-tabla.texto-left R
                  td.texto-left I
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Monitoreo de plagas y salud del suelo
                  td.ajuste-border-tabla.texto-left A
                  td.ajuste-border-tabla.texto-left R
                  td.ajuste-border-tabla.texto-left R
                  td.texto-left C
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Evaluación del impacto ecológico
                  td.ajuste-border-tabla.texto-left I
                  td.ajuste-border-tabla.texto-left C
                  td.ajuste-border-tabla.texto-left I
                  td.texto-left R
      Separador
      #t_2_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.3 Administración y mantenimiento de factores productivos
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-2(data-aos="fade-right").mb-3
            p.mb-0 La administración y el mantenimiento de los factores productivos comprenden el control de maquinaria, herramientas e insumos necesarios para las actividades agroforestales. Su adecuada gestión contribuye a prevenir interrupciones, reducir los tiempos improductivos y conservar las condiciones de funcionamiento de los equipos utilizados durante los ciclos de producción.
          p.mb-0 Los factores productivos utilizados en las labores de campo se clasifican en:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img9.png', alt='' style="max-width: 500px").m-auto
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img10.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Recursos físicos e insumos").ajuste-cajaAcordion.ajuste-vineta
              p Comprenden los siguientes materiales utilizados en las actividades productivas:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Semillas y pilas.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Fertilizantes.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Enmiendas.
            .row(titulo="Herramientas forestales").ajuste-cajaAcordion.ajuste-vineta
              p Incluyen las siguientes herramientas utilizadas en las labores de campo:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Machete.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Tijeras de poda.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Serrotes.
            .row(titulo="Maquinaria y equipos pequeños").ajuste-cajaAcordion.ajuste-vineta
              p Comprenden los siguientes equipos utilizados en las actividades agroforestales:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Motosierra.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Guadañadoras.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Ahoyadores.
      p.mb-5 El mantenimiento de herramientas motorizadas, como motosierras, guadañadoras y motocultores, comprende las siguientes actividades:
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-0
        .py-3.py-md-4(titulo="Mantenimiento diario (preoperacional)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img11.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Mantenimiento diario (preoperacional)
              p Antes de utilizar los equipos, se realizan las siguientes verificaciones:
              ul.fa-ul.estilo___ul.mb-0
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Verificación de los niveles de combustible y aceite, según el tipo de motor.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Inspección y limpieza del filtro de aire.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Revisión de la tensión y del afilado de la cadena de la motosierra, así como del afilado del disco o de la cuchilla de la guadañadora.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Comprobación del freno de cadena y del gatillo de seguridad.
        .py-3.py-md-4(titulo="Mantenimiento periódico (cada 50 a 100 horas de uso)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img12.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Mantenimiento periódico (cada 50 a 100 horas de uso)
              p El mantenimiento periódico comprende las siguientes actividades:
              ul.fa-ul.estilo___ul.mb-0
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Engrase del cabezal de transmisión de las guadañadoras.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Cambio o limpieza de las bujías de encendido.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Inspección del sistema de amortiguación de vibraciones (silentblocks).
      Separador
      #t_2_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.4 Calendario de siembra multiespecie y ciclos biológicos combinados
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t2/img13.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .caja-1.color-1(data-aos="fade-left").mb-3
            p.mb-0 En los sistemas agroforestales (SAF), la combinación de cultivos de ciclo corto y especies leñosas perennes requiere una planificación temporal que articule sus diferentes etapas de desarrollo. El calendario de siembra multiespecie permite coordinar la germinación, el crecimiento, el mantenimiento y la cosecha para aprovechar el espacio, escalonar la producción y reducir la competencia por recursos.
          p.mb-0 La planificación de los ciclos productivos comprende dos aspectos fundamentales:
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Estratificación temporal
                  p.mb-0 Combina cultivos de ciclo corto, como frijol, maíz y plátano, que generan ingresos tempranos, con especies maderables, como teca, eucalipto y cedro, o perennes, como café y cacao, que requieren mayor tiempo para alcanzar su fase productiva.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img14.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Ruta crítica de mantenimiento
                  p.mb-0 Identifica las labores que no admiten retrasos sin comprometer el rendimiento. Incluye la poda de formación antes del cierre del dosel y el manejo integrado de malezas durante los primeros seis meses posteriores a la siembra.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img15.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-6.mb-4.mb-lg-0
          .caja-1.color-1(data-aos="fade-right")
            p.mb-0 La estratificación temporal favorece la disponibilidad de ingresos durante el desarrollo del sistema, mientras que la programación oportuna del mantenimiento contribuye a proteger la inversión y evitar pérdidas productivas.
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t2/img16.png', alt='').m-auto
        .col-xl
          p.mb-0 Para profundizar en la planificación de los ciclos productivos y la coordinación de especies con diferentes tiempos de desarrollo, se invita a reproducir el siguiente pódcast:
      .row.align-items-center.m-0.mb-0
        .col-xl
          .row.align-items-center.justify-content-center.caja-3(data-aos="zoom-in")
            .col-auto.mb-4.mb-lg-0
              figure(data-aos="fade-right")
                img(src="@/assets/curso/temas/t2/img17.svg" style="max-width: 220px").m-auto
            .col
              h4.mb-4 Pódcast
              TarjetaAudio.color-acento-contenido.mb-4(
                  texto="&quot;Planificación de ciclos productivos en sistemas agroforestales&quot;"
                  :audio="audio1"
                  @audio-hover="mostrarIndicadorTarjetaAudio = false"
                )
                  .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
        .col-xl-auto.d-none.d-xl-block
          figure(data-aos="fade-left")
            img(src="@/assets/curso/temas/t2/img18.png" style="max-width: 510px").m-auto
      Separador
      #t_2_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.5 Índices de productividad y comercialización agroforestal
      p.mb-5 Los índices de productividad y comercialización agroforestal permiten evaluar el rendimiento biológico, económico y comercial de los sistemas que combinan árboles con cultivos agrícolas o actividades ganaderas. Su aplicación facilita a productores y técnicos determinar si un sistema agroforestal (SAF) es más eficiente que el monocultivo y si resulta rentable en el mercado.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Índices de productividad agroforestal
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1(data-aos="fade-right").mb-3
            p.mb-0 Los índices de productividad permiten evaluar la eficiencia en el uso de recursos como tierra, luz, agua, nutrientes, trabajo y capital. También facilitan la comparación entre sistemas de policultivo y monocultivo, así como el seguimiento del rendimiento físico y del aprovechamiento de los factores productivos.
          p.mb-0 Los siguientes indicadores permiten evaluar el rendimiento de las labores y los insumos:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img19.png', alt='' style="max-width: 500px").m-auto
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-5
        .py-3.py-md-4(titulo="Rendimiento por jornal")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img20.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Rendimiento por jornal
              p Mide la cantidad de producto cosechado o superficie trabajada por cada jornal invertido, permitiendo evaluar el aprovechamiento de la mano de obra.
              .box___formula.mb-0
                .row.align-items-center
                  .col.p-0
                    p.mb-0.texto-right Rendimiento =
                  .col-auto
                    .text-center
                      p.mb-0.line--bottom Unidades cosechadas o área trabajada
                      p.mb-0 Número de jornales invertidos
        .py-3.py-md-4(titulo="Rendimiento por hectárea")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img21.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Rendimiento por hectárea
              p Relaciona la producción total obtenida con la superficie sembrada.
              .box___formula.mb-3
                .row.align-items-center
                  .col.p-0
                    p.mb-0.texto-right Rendimiento por ha =
                  .col-auto
                    .text-center
                      p.mb-0.line--bottom Producción total
                      p.mb-0 Área sembrada (ha)
              p.mb-0 La producción puede expresarse en kilogramos (kg), toneladas (t) o metros cúbicos de madera (m³), según el producto.
        .py-3.py-md-4(titulo="Eficiencia en el uso de fertilizantes")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img22.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Eficiencia en el uso de fertilizantes
              p Relaciona el rendimiento del cultivo con la cantidad de nutrientes aplicados.
              .box___formula.mb-0
                .row.align-items-center
                  .col.p-0
                    p.mb-0.texto-right Eficiencia del fertilizante  =
                  .col-auto
                    .text-center
                      p.mb-0.line--bottom Rendimiento del cultivo (kg)
                      p.mb-0 Nutriente aplicado (kg)
      p.mb-5 Otros índices permiten analizar la eficiencia general del sistema agroforestal:
      .row.justify-content-center.mb-5
        .col-xl-10
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="zoom-in")
            .row(titulo="Índice de equivalencia de la tierra (LER)").ajuste-cajaAcordion.ajuste-vineta
              p Mide la superficie que necesitan los monocultivos para obtener una producción equivalente a la del sistema asociado. Se calcula mediante la siguiente fórmula:
              .formula-card.mb-3
                span.formula-text LER =
                .sigma-group
                  span.sigma-symbol ∑
                  span.sigma-sub i
                .dotted-box
                .bracket-group
                  span.bracket-left [
                  .fraction-stack
                    span Ypi
                    span Ymi
                  span.bracket-right ]
              p Donde:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Ypi: rendimiento del cultivo i en policultivo o cultivo intercalado.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Ymi: rendimiento del cultivo i en monocultivo.
              p Interpretación:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | LER = 1: no existe diferencia en la eficiencia del uso de la tierra entre el policultivo y el monocultivo.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | LER > 1: el policultivo es más eficiente; se requiere menos tierra para obtener la misma producción combinada.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | LER < 1: el monocultivo es más productivo o eficiente en el uso del espacio que la asociación de cultivos empleada.
              p.mb-3 Por ejemplo, un LER de 1,25 indica que los monocultivos necesitarían un 25 % más de superficie para obtener la producción combinada del policultivo.
            .row(titulo="Productividad total de los factores (PTF)").ajuste-cajaAcordion.ajuste-vineta
              p Mide la eficiencia con la que se transforman todos los insumos (tierra, trabajo, capital, tecnología) en productos totales (biomasa, madera, frutos). La fórmula matemática de la PTF se basa principalmente en la función de producción de Cobb-Douglas, la cual asume que la producción total de una economía depende del capital, del trabajo y de la eficiencia con la que se combinan. La fórmula es la siguiente:
              .formula-card-1.mb-3
                span.formula-text Y = A &times; K
                  sup &alpha;
                  |  &times; L
                  sup &beta;
              p Donde:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Y: producción total.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | A: productividad total de los factores (PTF).
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | K: capital físico (maquinaria, infraestructura y herramientas).
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | L: factor trabajo (número de empleados u horas trabajadas).
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | α y β: elasticidades de la producción respecto al capital y al trabajo, respectivamente.
              p.mb-3 Cuando se suponen rendimientos constantes a escala, se cumple que α + β = 1.
            .row(titulo="Productividad del trabajo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Relaciona las jornadas laborales invertidas con el volumen de producción obtenido. Es especialmente útil en actividades agroforestales que requieren mano de obra intensiva, como las podas de sombrío.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Índices de comercialización y viabilidad económica
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-1(data-aos="fade-right").mb-3
            p.mb-0 Los índices de comercialización y viabilidad económica permiten evaluar los ingresos, los costos y la rentabilidad de los proyectos agroforestales. Su aplicación considera las diferencias entre los ciclos de producción agrícola, que pueden generar ingresos a corto plazo, y los componentes forestales, cuyos rendimientos económicos se obtienen durante periodos más prolongados.
          p.mb-0 Los principales indicadores económicos y comerciales son:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img23.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.mb-5
        .col-xl-10
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="zoom-in")
            .row(titulo="Relación beneficio/costo (B/C)").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Compara los beneficios y los costos de un proyecto agroforestal, considerando actividades como establecimiento, mantenimiento y cosecha. Cuando los valores se actualizan a una misma fecha, una relación superior a 1 indica que los beneficios superan los costos.
            .row(titulo="Valor actual neto (VAN) y tasa interna de retorno (TIR)").ajuste-cajaAcordion.ajuste-vineta
              p El VAN determina el valor actual de los flujos netos de efectivo de una inversión mediante una tasa de descuento. Se calcula así:
              .formula-card-2.formula-card--green.mb-3
                span.formula-text VAN =
                .sigma-block
                  span.sigma-limit n
                  span.sigma-symbol &sum;
                  span.sigma-limit (t =1)
                .dotted-box
                .fraction-block
                  .fraction-numerator
                    | (FNE
                    sub t
                    | )
                  .fraction-denominator
                    | (1+k)
                    sup t
                    | )
                span.formula-text - Inversión inicial
              p Donde:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | FNEₜ: flujo neto de efectivo del periodo t.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | k: tasa de descuento o costo de oportunidad.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | t: periodo de evaluación.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | n: número de periodos.
              p Su interpretación es:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | VAN > 0: el proyecto cubre la inversión y la rentabilidad exigida por la tasa de descuento, y genera valor adicional.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | VAN = 0: el proyecto cubre la inversión y alcanza la rentabilidad exigida por la tasa de descuento, sin generar valor adicional.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | VAN < 0: el proyecto no alcanza la rentabilidad exigida por la tasa de descuento; esto no equivale necesariamente a una pérdida contable.
              p.mb-3 Por su parte, la TIR es una medida de rentabilidad que permite evaluar proyectos de largo plazo, como aquellos que incluyen componentes maderables con ciclos de 10 a 20 años.
            .row(titulo="Índice de diversificación de ingresos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Evalúa la distribución de ingresos entre distintos productos agroforestales, como café, cacao y maíz, frente a productos forestales como madera, resinas y frutas amazónicas. Permite analizar la diversificación económica del sistema.
            .row(titulo="Margen de comercialización").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Mide el porcentaje del precio final pagado por el consumidor que recibe el productor agroforestal y permite evaluar su participación en la cadena de comercialización.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Índices de sostenibilidad y valor agregado comercial
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t2/img24.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .caja-1.color-1(data-aos="fade-left").mb-3
            p.mb-0 Los índices de sostenibilidad permiten evaluar el desempeño ambiental, social y de gobernanza de las organizaciones mediante criterios ESG, utilizados también para orientar la inversión socialmente responsable (ISR). Por su parte, el valor agregado comercial comprende características, servicios o beneficios adicionales que diferencian los productos agroforestales de la competencia y aumentan su valor percibido en el mercado.
          p.mb-0 Los criterios ambientales, sociales y de gobernanza (ESG) comprenden los siguientes aspectos:
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-5
        .py-3.py-md-4(titulo="Ambiental (E)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img25.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Ambiental (E)
              p.mb-0 Evalúa la gestión de emisiones de dióxido de carbono (CO₂), la eficiencia energética, el uso del agua, el reciclaje y la protección de la biodiversidad.
        .py-3.py-md-4(titulo="Social (S)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img26.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Social (S)
              p.mb-0 Considera el desarrollo del capital humano, la salud y seguridad laboral, el respeto de los derechos humanos, la diversidad y la inclusión.
        .py-3.py-md-4(titulo="Gobernanza (G)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img27.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Gobernanza (G)
              p.mb-0 Comprende la ética empresarial, la estructura de los órganos de dirección, la transparencia y la prevención de la corrupción.
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-1(data-aos="fade-right").mb-3
            p.mb-0 La producción sostenible puede generar oportunidades de diferenciación comercial y acceso a mercados que reconocen atributos ambientales y sociales.
          p.mb-0 Los siguientes indicadores relacionan la sostenibilidad agroforestal con el valor agregado comercial:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img28.png', alt='' style="max-width: 500px").m-auto
      .row.align-items-center.mb-0
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img29.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Créditos de carbono").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La captura de carbono puede expresarse en toneladas de dióxido de carbono equivalente (CO₂e) por hectárea. Bajo mecanismos de certificación y comercialización aplicables, esta actividad puede representar una fuente adicional de ingresos en mercados de carbono.
            .row(titulo="Índice de certificación").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Mide el porcentaje de la producción que cumple los requisitos para acceder a certificaciones o sellos de valor agregado, como producción orgánica, comercio justo (Fairtrade), Rainforest Alliance y FSC para productos forestales.
            .row(titulo="Retorno económico de nutrientes").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Representa el ahorro económico potencial en fertilizantes químicos asociado con la fijación biológica de nitrógeno realizada por árboles leguminosos dentro del sistema agroforestal.

</template>

<script>
import audio1 from '@/assets/curso/temas/t2/audios/audio-ej.mp3'
export default {
  name: 'Tema2',
  data: () => ({
    audio1,
    mostrarIndicadorTarjetaAudio: true,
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
