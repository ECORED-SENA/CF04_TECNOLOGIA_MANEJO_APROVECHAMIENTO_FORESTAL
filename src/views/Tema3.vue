<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 3
        h1 Costos agropecuarios, sistematización (ABC) y monitoreo financiero
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p El control financiero en las unidades agroforestales permite evaluar la rentabilidad de las actividades productivas, analizar el uso de los recursos económicos e identificar el punto de equilibrio. La combinación de actividades agrícolas, pecuarias y forestales requiere considerar tanto los ingresos a corto plazo como las inversiones a largo plazo para orientar las decisiones productivas.
      p.mb-5 La gestión económica de las unidades agroforestales se fundamenta en los siguientes principios:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t3/img2.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img3.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Ley de los rendimientos decrecientes
                    p.mb-0.text-center Establece que, al incrementar un factor productivo variable, como los fertilizantes, mientras otros permanecen constantes, el rendimiento adicional puede disminuir. Por ello, se busca alcanzar el nivel económicamente óptimo de producción.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img4.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Costo de oportunidad
                    p.mb-0.text-center Representa el beneficio al que se renuncia al elegir una alternativa productiva. Permite comparar la rentabilidad de una actividad agroforestal con otras opciones, como el arrendamiento de tierras o la inversión financiera.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Economías de escala
                    p.mb-0.text-center Se presentan cuando el aumento de la producción permite distribuir los costos fijos, como maquinaria y administración, entre un mayor volumen de productos, reduciendo el costo por unidad.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t3/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Riesgo e incertidumbre
                    p.mb-0.text-center Comprenden factores climáticos y bióticos, como sequías y plagas, y variaciones del mercado, como la disminución de precios. Su gestión puede incluir herramientas como seguros agrícolas o contratos a futuro.
      Separador
      #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.1 Estructura de costos
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-2(data-aos="fade-right").mb-3
            p.mb-0 La estructura de costos permite identificar y clasificar los recursos económicos necesarios para desarrollar las actividades productivas agroforestales. Comprende costos fijos y variables, así como aquellos asociados directamente con la mano de obra, los materiales y los insumos. También incluye costos indirectos que contribuyen al funcionamiento de la unidad productiva.
          p.mb-0 Los costos se clasifican según su comportamiento frente al nivel de producción:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t3/img7.png', alt='' style="max-width: 500px").m-auto
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-4.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img8.png', alt="" ).m-auto
              h4.text-center Costos fijos
              .caja-4_p
                p.mb-0.text-center Son aquellos que permanecen constantes dentro de un periodo determinado, independientemente del volumen de producción o ventas. Un ejemplo es el impuesto predial.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .caja-4.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t3/img9.png', alt="" ).m-auto
              h4.text-center Costos variables
              .caja-4_p
                p.mb-0.text-center Cambian según el nivel de producción o el volumen de ventas de la unidad productiva. Entre ellos se encuentran los fertilizantes y las semillas.
      p.mb-5 La estructura de costos también comprende los siguientes elementos:
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-0
        .py-3.py-md-4(titulo="Mano de obra directa (MOD)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img10.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Mano de obra directa (MOD)
              p.mb-0 Corresponde a los jornales y salarios del personal que participa directamente en la producción, mediante labores como ahoyado, siembra, fertilización, poda y recolección.
        .py-3.py-md-4(titulo="Materiales e insumos directos (MD)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img11.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Materiales e insumos directos (MD)
              p.mb-0 Son los elementos utilizados directamente durante el proceso productivo, como plántulas, fertilizantes, enmiendas, bolsas para vivero y plaguicidas.
        .py-3.py-md-4(titulo="Costos indirectos de fabricación o producción (CIF)")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img12.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Costos indirectos de fabricación o producción (CIF)
              p.mb-0 Comprenden los costos necesarios para el funcionamiento de la unidad productiva que no pueden asignarse fácilmente a un cultivo o lote específico. Incluyen mantenimiento de vías internas, depreciación de herramientas, papelería administrativa y combustible para supervisión.
      Separador
      #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.2 Metodologías de costeo: costeo tradicional frente al costeo por actividades (ABC)
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t3/img13.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .caja-1.color-1(data-aos="fade-left").mb-3
            p.mb-0 En los sistemas agroforestales, las metodologías de costeo permiten distribuir los costos indirectos entre las actividades productivas. El costeo tradicional utiliza criterios generales, como el volumen de producción, mientras que el costeo basado en actividades (ABC) considera los recursos consumidos por cada proceso, lo que facilita una asignación más detallada de los costos.
          p.mb-0 Las principales diferencias entre ambas metodologías son:
      .row.justify-content-center.mb-0
        .col-xl-12
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 5.
            span Comparación entre el costeo tradicional y el costeo por actividades (ABC)
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Criterio
                  th.ajuste-border-tabla.texto-left Costeo tradicional
                  th.texto-left Costeo por actividades (ABC)
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Asignación de costos
                  td.ajuste-border-tabla.texto-left Utiliza bases generales, como horas de mano de obra, horas de máquina o volumen de producción.
                  td.texto-left Emplea generadores de costos, como órdenes de compra, preparaciones y horas de máquina.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Enfoque
                  td.ajuste-border-tabla.texto-left Se concentra en centros de costos o departamentos.
                  td.texto-left Se centra en los procesos y las actividades que consumen recursos.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Complejidad
                  td.ajuste-border-tabla.texto-left Es más sencillo y económico de implementar.
                  td.texto-left Requiere mayor análisis de los procesos y costos de implementación más elevados.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Precisión en sistemas agroforestales
                  td.ajuste-border-tabla.texto-left Puede distorsionar los costos de cultivos secundarios o componentes leñosos.
                  td.texto-left Permite distribuir los costos con mayor precisión entre las actividades y los componentes productivos.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Aplicación principal
                  td.ajuste-border-tabla.texto-left Contabilidad general e informes financieros.
                  td.texto-left Toma de decisiones, optimización de procesos e identificación de actividades que no agregan valor.
      Separador
      #t_3_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.3 Indicadores financieros y fórmulas de rendimiento
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .caja-1.color-3(data-aos="fade-right").mb-3
            p.mb-0 Los indicadores financieros permiten evaluar la rentabilidad de una unidad productiva agroforestal mediante la relación entre sus ingresos, costos y utilidades. Su aplicación facilita el seguimiento del desempeño económico y la identificación de resultados que orientan la toma de decisiones. Entre los principales indicadores se encuentran el margen bruto, el margen operacional y el margen neto.
          p.mb-0 Los principales indicadores de rentabilidad se calculan mediante las siguientes fórmulas:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t3/img14.png', alt='' style="max-width: 500px").m-auto
      TabsC.color-acento-contenido(data-aos="zoom-in").mb-5
        .py-3.py-md-4(titulo="Margen bruto")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img15.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Margen bruto
              p Expresa la proporción de las ventas netas que queda después de descontar el costo de ventas.
              .box___formula.mb-0
                .row.align-items-center
                  .col.p-0
                    p.mb-0.texto-right Margen bruto =
                  .col-auto
                    .text-center
                      p.mb-0.line--bottom Ventas netas - Costo de ventas
                      p.mb-0 Ventas netas
        .py-3.py-md-4(titulo="Margen operacional")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img16.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Margen operacional
              p Mide la rentabilidad de las operaciones de la unidad productiva, sin considerar los gastos financieros ni los impuestos.
              .box___formula.mb-0
                .row.align-items-center
                  .col.p-0
                    p.mb-0.texto-right Margen operacional =
                  .col-auto
                    .text-center
                      p.mb-0.line--bottom Utilidad operacional
                      p.mb-0 Ventas netas
        .py-3.py-md-4(titulo="Margen neto")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img17.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Margen neto
              p Indica la proporción de las ventas que se convierte en utilidad después de descontar todos los costos y gastos correspondientes.
              .box___formula.mb-0
                .row.align-items-center
                  .col.p-0
                    p.mb-0.texto-right Margen neto =
                  .col-auto
                    .text-center
                      p.mb-0.line--bottom Utilidad neta
                      p.mb-0 Ventas netas
      p.mb-0 Nota: Para expresar los márgenes de rentabilidad en porcentaje, el resultado de cada fórmula se multiplica por 100.
      Separador
      #t_3_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.4 Punto de equilibrio
      p.mb-5 El punto de equilibrio (PE) permite determinar el nivel de ventas en el que los ingresos totales igualan los costos fijos y variables, sin generar pérdidas ni ganancias. En las unidades agroforestales, este cálculo facilita la identificación del volumen mínimo de producción que debe comercializarse para cubrir los costos de la actividad productiva.
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t3/img18.png', alt='' style="width: 500px").m-auto
          .col-xl.caja-2_p
            p El punto de equilibrio en unidades se calcula mediante la siguiente expresión:
            .box___formula.mb-3
              .row.align-items-center
                .col.p-0
                  p.mb-0.texto-right PE =
                .col-auto
                  .text-center
                    p.mb-0.line--bottom CFT
                    p.mb-0 P - CVU
            p Donde:
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | PE: punto de equilibrio en unidades.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | CFT: costos fijos totales.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | P: precio de venta unitario.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | CVU: costo variable unitario.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img13.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Margen de contribución
      p.mb-5 
      .caja-5(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-5_p
            p El margen de contribución (MC) representa la diferencia entre el precio de venta unitario y el costo variable unitario. Este valor indica cuánto aporta cada unidad vendida para cubrir los costos fijos y, una vez recuperados, generar utilidades en la unidad productiva.
            p El margen de contribución unitario se determina mediante la siguiente fórmula:
            .row.justify-content-center(data-aos="zoom-in").mb-3
              .col-xl-4
                .caja-6
                  h5.mb-0 MC = P - CVU
            p Donde:
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | MC: margen de contribución unitario.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | P: precio de venta unitario.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | CVU: costo variable unitario.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t3/img19.png', alt='' style="width: 500px").m-auto
      p.mb-0 Nota. Para obtener un punto de equilibrio positivo y finito, el precio de venta unitario (P) debe ser mayor que el costo variable unitario (CVU). Si ambos valores son iguales o el costo variable supera el precio de venta, no se alcanza un punto de equilibrio positivo con esa estructura de costos.
      Separador
      #t_3_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.5 Sistematización de datos y presentación de informes financieros
      .caja-1(data-aos="zoom-in").mb-3
        p.mb-0 La sistematización de datos y la presentación de informes financieros permiten organizar, clasificar y comunicar digitalmente el desempeño económico de una unidad productiva agroforestal. Este proceso comprende el registro de información contable, la elaboración de estados financieros y el análisis de resultados para facilitar la toma de decisiones y la comunicación con los responsables de la gestión.
      p.mb-5 La sistematización y la presentación de la información financiera comprenden las siguientes fases:
      .bg-1
        .px-5
          .row.justify-content-center.mb-0
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Recopilación de datos
                    p.mb-0 Se reúnen las facturas, comprobantes y registros de ingresos, costos y gastos correspondientes a un periodo determinado.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img20.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img21.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Sistematización de la información
                    p.mb-0 Se ingresan y clasifican los datos en un sistema contable, como SIIGO u otro programa similar, para organizar la información relacionada con activos, pasivos y patrimonio.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Generación de estados financieros
                    p.mb-0 Se elaboran los principales informes contables, como el balance general, el estado de resultados y el estado de flujo de efectivo.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img22.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t3/img23.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Análisis y presentación de resultados
                    p.mb-0 Se interpretan las variaciones financieras, la rentabilidad y la liquidez para comunicar los resultados a los responsables de la gestión o a entidades externas, según corresponda.

</template>

<script>
export default {
  name: 'Tema3',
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
