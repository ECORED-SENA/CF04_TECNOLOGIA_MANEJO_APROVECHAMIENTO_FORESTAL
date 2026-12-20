<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 4
        h1 Planes de contingencia, mejora continua y normalización de procesos
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t4/img1.png', alt='' style="width: 500px").m-auto
          .col-xl.caja-2_p
            p.mb-0 La gestión de riesgos y los planes de contingencia permiten anticipar y atender situaciones que pueden interrumpir la producción agroforestal, comprometer la seguridad de los trabajadores o afectar la viabilidad económica del proyecto. En Colombia, la Ley 1523 de 2012 establece el marco general de gestión del riesgo de desastres, mientras que el Decreto 2157 de 2017 define directrices específicas para las entidades públicas y privadas comprendidas en su ámbito de aplicación. Estas disposiciones, junto con la mejora continua y la normalización de procesos, contribuyen a fortalecer la prevención, la calidad y la continuidad de las operaciones agroforestales.
      p.mb-5 La gestión del riesgo agroforestal comprende los siguientes componentes:
      .bg-slider.mb-0
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Identificación de riesgos
                  p Consiste en reconocer las amenazas que pueden afectar el sistema agroforestal, clasificadas en:
                  ul.fa-ul.estilo___ul.mb-0
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Riesgos climáticos: sequías prolongadas, heladas y vendavales.
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Riesgos bióticos: plagas masivas y enfermedades de los cultivos.
                    li.mb-0
                      span.fa-li
                        i.fas.fa-check-circle
                      | Riesgos de mercado: caída de precios y quiebra de compradores.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img2.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Análisis y evaluación
                  p.mb-0 Permite estimar la vulnerabilidad de los cultivos, árboles y animales frente a las amenazas identificadas, considerando sus posibles efectos sobre el sistema productivo.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img3.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Reducción y mitigación
                  p.mb-0 Comprende la implementación de obras físicas, la selección de especies resistentes y el manejo adecuado de la biomasa para disminuir los posibles daños.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img4.png', alt='' style="max-width: 500px").m-auto
      Separador
      #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.1 Protocolos de respuesta y asignación de recursos de emergencia
      .caja-1.color-3(data-aos="zoom-in").mb-3
        p.mb-0 Los protocolos de respuesta permiten organizar las acciones operativas y los recursos necesarios para atender contingencias que afectan la producción agroforestal. Comprenden la detección temprana de amenazas, el monitoreo de condiciones climáticas y la aplicación de medidas preventivas y correctivas frente a situaciones como sequías, plagas o variaciones de precios.
      p.mb-5 Las principales contingencias y sus respectivas medidas de respuesta son:
      .row.justify-content-center.mb-5
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 6.
            span Medidas de prevención y respuesta ante contingencias agroforestales
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Tipo de contingencia
                  th.ajuste-border-tabla.texto-left Medida preventiva
                  th.ajuste-border-tabla.texto-left Acción de respuesta
                  th.texto-left Recursos requeridos
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Déficit hídrico (sequía)
                  td.ajuste-border-tabla.texto-left Instalación de coberturas vegetales (mulch) y sistemas de riego por goteo.
                  td.ajuste-border-tabla.texto-left Riego de auxilio por turnos priorizados y podas de regulación del follaje.
                  td.texto-left Tanques de almacenamiento, bombas de agua y mangueras.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Brote epidémico (hongos o plagas)
                  td.ajuste-border-tabla.texto-left Monitoreo fitosanitario semanal y rotación de ingredientes activos.
                  td.ajuste-border-tabla.texto-left Aislamiento del área, erradicación o aplicación focalizada de productos de control permitidos.
                  td.texto-left Elementos de protección personal (EPP) especializados, bombas de espalda e insumos permitidos.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Volatilidad de precios de venta
                  td.ajuste-border-tabla.texto-left Diversificación de productos agroforestales, como frutas, madera, granos y miel.
                  td.ajuste-border-tabla.texto-left Almacenamiento temporal, transformación primaria (secado o molienda) o venta directa en canales cortos.
                  td.texto-left Silos, secadores e infraestructura de empaque.
      p.mb-0 El monitoreo de las condiciones climáticas y la consulta de los sistemas de alerta temprana del Instituto de Hidrología, Meteorología y Estudios Ambientales (IDEAM) contribuyen a anticipar situaciones que puedan afectar las operaciones agroforestales.
      Separador
      #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.2 Metodologías de mejora continua en la producción
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-2(data-aos="fade-right").mb-3
            p.mb-0 Las metodologías de mejora continua permiten optimizar los procesos productivos, reducir desperdicios y fortalecer la calidad de las operaciones agroforestales. Mediante el análisis de fallas y la implementación de acciones correctivas, contribuyen a mejorar la eficiencia y la rentabilidad. Una de las herramientas utilizadas es el ciclo PHVA, que comprende cuatro etapas de aplicación continua.
          p.mb-0 El ciclo PHVA se desarrolla mediante las siguientes etapas:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t4/img5.png', alt='' style="max-width: 500px").m-auto
      .bg-1
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Planificar (P)
                    p.mb-0 Se establecen los objetivos, se identifican los problemas y se define un plan de acción con los recursos necesarios para implementar las mejoras.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img6.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img7.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Hacer (H)
                    p.mb-0 Se ejecuta el plan establecido, de manera controlada o a pequeña escala, para implementar los cambios propuestos.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Verificar (V)
                    p.mb-0 Se evalúan los resultados obtenidos y se comparan con las metas establecidas para identificar posibles desviaciones.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img8.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img9.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Actuar (A)
                    p.mb-0 Se corrigen los errores identificados o se estandarizan las mejoras cuando los resultados son satisfactorios, dando continuidad al ciclo.
      p.mb-5 Para comprender la aplicación del ciclo PHVA en la mejora continua de los procesos productivos agroforestales, se invita a consultar el siguiente video:
      figure(data-aos="zoom-in").mb-0
        .video
          iframe(width="560" height="315" src="https://www.youtube.com/embed/2L91WMqw96A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption Video. Aplicación del ciclo PHVA en la mejora continua de los procesos agroforestales
      Separador
      #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.3 Análisis de causa raíz
      .caja-1.color-1(data-aos="zoom-in").mb-3
        p.mb-0 El análisis de causa raíz permite identificar el origen de los problemas que afectan la calidad y productividad de los sistemas agroforestales. En lugar de atender únicamente sus síntomas, busca determinar las causas que los generan para establecer soluciones duraderas. Se aplica ante situaciones como la alta mortalidad de plántulas o la disminución del rendimiento de las cosechas.
      p.mb-5 Las principales herramientas de análisis de causa raíz y sus aplicaciones son:
      .row.justify-content-center.mb-5
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 7.
            span Herramientas para el análisis de causa raíz
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Herramienta o método
                  th.ajuste-border-tabla.texto-left En qué consiste
                  th.texto-left Cuándo se utiliza
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Los cinco porqués
                  td.ajuste-border-tabla.texto-left Consiste en preguntar sucesivamente «¿por qué?» hasta identificar el origen del problema.
                  td.texto-left Ante problemas sencillos o con una causa principal claramente identificable.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Diagrama de espina de pescado (Ishikawa)
                  td.ajuste-border-tabla.texto-left Organiza las posibles causas de un problema mediante un diagrama de causa y efecto.
                  td.texto-left Cuando intervienen múltiples factores que requieren un análisis conjunto.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Diagrama de flujo de causa y efecto
                  td.ajuste-border-tabla.texto-left Descompone el problema en síntomas, posibles causas y causas reales.
                  td.texto-left Cuando se necesita analizar paso a paso la relación entre causas y efectos.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Análisis modal de fallos y efectos (FMEA)
                  td.ajuste-border-tabla.texto-left Identifica posibles fallos y prioriza aquellos que presentan mayor riesgo.
                  td.texto-left Para prevenir fallos en procesos o productos críticos.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Gráfico de Pareto
                  td.ajuste-border-tabla.texto-left Ordena las causas según su frecuencia o impacto, utilizando el principio 80/20.
                  td.texto-left Cuando es necesario priorizar las causas más relevantes de un problema.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Análisis de impacto
                  td.ajuste-border-tabla.texto-left Evalúa las ventajas y desventajas de las posibles causas raíz.
                  td.texto-left Cuando se requiere reducir una lista amplia de causas y seleccionar las más relevantes.
      p.mb-0 La selección de estas herramientas depende de la complejidad del problema y de la información disponible. En algunos casos, pueden combinarse métodos, como los cinco porqués y el diagrama de Ishikawa, para obtener un análisis más completo.
      Separador
      #t_4_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.4 Normalización y documentación de procesos agroforestales
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t4/img10.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .caja-1.color-3(data-aos="fade-left").mb-3
            p.mb-0 La normalización y la documentación de procesos agroforestales permiten estandarizar las actividades productivas, conservar las buenas prácticas y garantizar la continuidad operativa ante cambios de personal. Para ello, se utilizan documentos que establecen procedimientos, criterios de ejecución y mecanismos de verificación, con el propósito de mantener la calidad y facilitar el control de las labores de campo.
          p.mb-0 La normalización de procesos comprende las siguientes herramientas:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t4/img11.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img12.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Manuales de funciones y procedimientos
                    p.mb-0.text-center Documentan paso a paso la ejecución de las labores, como el injerto de cacao o el afilado de herramientas.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img13.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Listas de chequeo
                    p.mb-0.text-center Permiten verificar condiciones antes de realizar una labor, como la revisión preoperacional de una guadañadora o del botiquín de primeros auxilios.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img14.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Guías técnicas y estándares de calidad
                    p.mb-0.text-center Establecen parámetros aceptables para las actividades productivas, como la humedad final del grano o el diámetro mínimo del fuste para aprovechamiento.
      p.mb-5 La siguiente lista de chequeo permite verificar las condiciones durante una labor de fertilización:
      .row.justify-content-center.mb-0
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 8.
            span Lista de chequeo para la aplicación de fertilizantes
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Criterio de verificación
                  th.ajuste-border-tabla.texto-left Cumple
                  th.texto-left No cumple
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold ¿El operario cuenta con los elementos de protección personal (EPP) adecuados?
                  td.ajuste-border-tabla.texto-left 
                  td.texto-left 
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold ¿El fertilizante corresponde a la fórmula requerida?
                  td.ajuste-border-tabla.texto-left 
                  td.texto-left 
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold ¿La báscula o el dosificador está calibrado?
                  td.ajuste-border-tabla.texto-left 
                  td.texto-left 
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold ¿Se mantiene la distancia de aplicación respecto al tallo?
                  td.ajuste-border-tabla.texto-left 
                  td.texto-left 
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold ¿Se registraron las cantidades aplicadas en la hoja de control?
                  td.ajuste-border-tabla.texto-left 
                  td.texto-left 

</template>

<script>
export default {
  name: 'Tema4',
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
