import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import flowFinal from '../../../flowFinal.js'
import flowPaso2 from './flowPaso2.js';
import flowWelcome from '../../../flowWelcome.js';


export default addKeyword('4')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
     await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

.addAnswer(
    [ 'Los candidatos deben aprobar cada asignatura con un mínimo de CUATRO puntos y la asistencia a rendir a las cuatro asignaturas es obligatoria.\n',
     'Asimismo, la calificación obtenida en cada una participa en distinto porcentaje en el promedio final del Examen Intelectual, según la siguiente ponderación:',
     '- Matemática y Física: 30 %',
     '- Historia: 20 %',
     '- Lengua y Literatura: 20 %',
     '- Inglés: 30 %',
     '\nDe acuerdo a las calificaciones obtenidas por todos los candidatos se organiza un orden de mérito y se suben las calificaciones a la web de la EAM. ',
    ] )

    .addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
         // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
         await simulateTyping(provider, jid); // Simula escritura antes de responder                    
       })

       
.addAnswer(
      ['En ese momento la cantidad de convocados a la etapa siguiente será según las vacantes para el ingreso a primer año de la Carrera, es decir, desde el candidato que obtuvo la nota más alta, y en orden descendente serán convocados a la siguiente etapa del proceso de incorporación (Examen Definitivo) todos aquellos que estén dentro del rango de la numérica necesaria para completar el cupo, lo cual puede variar de un año al otro y está dispuesto por diferentes variables. '
     ] )
.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
     await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

//Inicia timer
.addAction(async (ctx, {gotoFlow}) => {
  iniciarTimer(ctx, gotoFlow);
  console.log(`🕒 Tempooooorizador iniciado `);
 
})  


.addAnswer(
        [ '¿Te puedo ayudar en algo más?\n',
          '1- *SÍ* para regresar al menú ANTERIOR', 
          '2- *SÍ* para regresar al menú INICIAL ',
          '3- *NO* para finalizar'
        ],
        {capture: true},

         async (ctx,{gotoFlow, fallBack}) =>
        {
             let respuesta = ctx.body

             if (respuesta == 1){
              cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
              console.log(`Timer cancelado, opcion recibida`);
              return gotoFlow(flowPaso2,5)
                      }
             else if (respuesta == 2){
              cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
              console.log(`Timer cancelado, opcion recibida`);
              return gotoFlow(flowWelcome,7)
                } 
              else if (respuesta == 3)
                 {
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                //return gotoFlow(require('../../../flowFinal'))
                 }  
                 
               else{
                   return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
                    }       
           
       }  , [flowFinal] ) 
  