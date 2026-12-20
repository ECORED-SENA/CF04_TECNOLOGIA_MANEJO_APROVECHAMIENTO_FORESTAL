<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      p La planeación de la producción en sistemas agroforestales constituye un proceso fundamental para organizar y aprovechar eficientemente los recursos disponibles en las unidades productivas. Permite anticipar las necesidades de insumos, maquinaria, mano de obra y recursos financieros, así como coordinar las actividades agrícolas, pecuarias y forestales. Su adecuada implementación favorece la continuidad de las operaciones, la sostenibilidad ambiental y la viabilidad económica de los sistemas productivos.
      .row.justify-content-center.align-items-center.mb-0
        .col-xl.mb-4.mb-lg-0
          .caja-1(data-aos="fade-right").mb-3
            p.mb-0 La gestión eficiente de estos sistemas requiere herramientas de planificación, modelos de pronóstico y mecanismos de control de inventarios que faciliten la disponibilidad oportuna de recursos. Asimismo, comprende la asignación de responsabilidades, la programación de labores de campo y el seguimiento de costos e indicadores de rendimiento, elementos necesarios para optimizar los procesos y fortalecer la capacidad operativa de las unidades agroforestales.
          p.mb-0 Por otra parte, la identificación de riesgos, la formulación de planes de contingencia y la aplicación de metodologías de mejora continua contribuyen a prevenir interrupciones, reducir pérdidas y fortalecer la calidad de las operaciones. La integración de estos conocimientos permite tomar decisiones fundamentadas, mejorar el desempeño productivo y promover una gestión agroforestal eficiente, segura y sostenible.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/intro/img1.png', alt='' style="max-width: 500px").m-auto
      
</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
