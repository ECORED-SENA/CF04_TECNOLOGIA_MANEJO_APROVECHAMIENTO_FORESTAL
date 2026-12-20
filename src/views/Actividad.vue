<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Microcontroladores y sensores',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> evaluar la comprensión y el uso adecuado de las herramientas básicas en la ventana <em>Board</em> del <em>software</em> EAGLE.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál es la finalidad del control de inventarios en una unidad productiva agroforestal?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Registrar solo las ventas finales de cada cosecha.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Controlar las existencias y movimientos de insumos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Programar únicamente las tareas de cada cuadrilla.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sustituir los conteos físicos por estimaciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto: '¿Qué caracteriza al sistema de inventario permanente?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Efectuar conteos físicos al cierre de cada semestre.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Estimar existencias según las compras previstas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Registrar de forma continua las entradas y salidas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Contar únicamente los productos ya cosechados.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto: '¿Qué indica el punto de reorden de un insumo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Nivel de existencias que activa una nueva compra.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Cantidad máxima que admite el área de bodega.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Volumen cosechado en el último ciclo productivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Precio límite establecido para adquirir insumos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            '¿Cuál de las siguientes asociaciones corresponde a un sistema silvopastoril?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Árboles, pasturas y ganado en un mismo terreno.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Árboles y cultivos agrícolas sin criar ganado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Árboles maderables sin pasturas ni animales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Cultivos agrícolas y ganado sin árboles asociados.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Qué documento debe consultarse cuando existe duda sobre la compatibilidad de dos agroquímicos?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El registro diario de asistencia de trabajadores.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La factura de adquisición de cada agroquímico.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La ficha de datos de seguridad de cada producto.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'El cronograma de cosecha del sistema productivo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto: '¿Qué permite definir una matriz RACI?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La asignación de dosis de insumos por área cultivada y lote.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Las funciones de responsable, aprobador, consultado e informado.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Los costos de depreciación de la maquinaria y las herramientas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Los tiempos de germinación y cosecha de cada especie sembrada.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            '¿Para qué se utiliza un profesiograma en las labores agroforestales?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Definir los requisitos físicos y técnicos de cada cargo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Establecer los precios de venta de cada cultivo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Calcular los márgenes financieros de la cosecha.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Determinar la rotación de insumos en el almacén.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Cuál de estas acciones forma parte del mantenimiento preoperacional de una motosierra?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Calcular los costos y la rentabilidad de la operación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Estimar las cosechas de la siguiente temporada.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Comprobar la tensión de cadena y el freno de seguridad.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Actualizar los precios de comercialización del lote.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Qué propósito cumple la estratificación temporal en un sistema agroforestal?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Unificar la fecha de cosecha de todas las especies.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Combinar ciclos distintos para escalonar la producción.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Restringir la siembra a cultivos de ciclo corto.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Posponer el mantenimiento hasta la cosecha final.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto: '¿Qué expresa el rendimiento por jornal?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La cosecha o superficie trabajada por jornal utilizado.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'El porcentaje del precio que recibe el intermediario.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La cantidad de agua almacenada por área cultivada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El valor de los costos fijos por unidad de producción.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto: 'Si un sistema asociado tiene un LER de 1,25, ¿qué indica?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Menor eficiencia del sistema asociado frente al monocultivo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Igual uso de la superficie en los dos sistemas productivos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Un 25 % más de tierra en monocultivos para igualar la producción.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Una pérdida del 25 % de la cosecha en el sistema asociado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto:
            '¿Qué evalúa la relación beneficio/costo de un proyecto agroforestal?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La cantidad de personas contratadas por cada cuadrilla.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La relación entre los beneficios y costos del proyecto.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'La distancia de siembra utilizada entre los árboles.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La periodicidad de mantenimiento de herramientas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto: '¿Cuál es un ejemplo de costo fijo de la unidad productiva?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El consumo de semillas para cada lote establecido.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La compra de fertilizantes para cada ciclo agrícola.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El pago del impuesto predial de la unidad productiva.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La cantidad de envases utilizados durante la cosecha.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto:
            '¿En qué se diferencia el costeo basado en actividades (ABC) del costeo tradicional?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Asigna costos indirectos según actividades realizadas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Distribuye costos solo según volumen de producción.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Estima los costos indirectos según el precio de venta.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Clasifica costos según el total de cosecha obtenida.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto: '¿Qué representa el margen de contribución unitario?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La suma del precio unitario y el costo fijo total.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La diferencia entre precio unitario y costo variable.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'El valor total de la madera obtenida en el año.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El costo acumulado de las existencias finales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto: '¿Cuándo se alcanza el punto de equilibrio?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Cuando las existencias llegan al nivel mínimo previsto.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cuando los cultivos completan su ciclo de cosecha.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Cuando los ingresos totales igualan los costos totales.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Cuando el precio de venta supera la tasa de descuento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto: '¿Qué permite la sistematización de información financiera?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Prescindir de los comprobantes y facturas de compra.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Reemplazar los registros de supervisión de campo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Omitir la clasificación de los costos de producción.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Organizar registros y elaborar informes financieros.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            '¿Cuál es una medida preventiva frente al déficit hídrico en una unidad agroforestal?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Instalar coberturas vegetales y riego por goteo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Interrumpir el seguimiento de las lluvias y sequías.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Suspender las labores de mantenimiento del cultivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Reducir la diversidad de productos del sistema.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto: '¿Cuál es el orden de las etapas del ciclo PHVA?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Hacer, verificar, actuar y después planificar.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Planificar, hacer, verificar y finalmente actuar.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Verificar, planificar, actuar y después hacer.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Actuar, verificar, hacer y después planificar.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Cuál es la finalidad de una lista de chequeo operativa agroforestal?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Sustituir las normas técnicas de calidad vigentes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Definir los precios finales de toda la producción.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Comprobar los criterios establecidos para una labor.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Calcular el rendimiento de todos los factores.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
