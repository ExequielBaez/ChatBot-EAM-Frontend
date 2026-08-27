import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import flowFinal from '../../../flowFinal.js'
import flowPaso3 from './flowPaso3.js'
import flowWelcome from '../../../flowWelcome.js'


export default addKeyword('3')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
     await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

.addAnswer(
    ['Es requisito obligatorio presentarse con DNI para acreditar tu identidad.\n',
     'La documentación y listados de elementos necesarios para esta instancia están detallados en el Capítulo correspondiente al Examen Definitivo del Cuadernillo de Ingreso, y se refieren a:',
     '- Anexos de la inscripción impresos y completos.',
     '- Documentación personal.',
     '- Estudios médicos.',
     '- Elementos necesarios (vestimenta, higiene, etc.).',
    ] )

    .addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
         // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
         await simulateTyping(provider, jid); // Simula escritura antes de responder                    
       })

.addAnswer(
      [  '⚠️ *NO podrán continuar con el proceso de selección quienes:*',
     '- Presenten la documentación y/o estudios médicos requeridos de manera *incompleta.*',
     '- Adeuden *3 o más asignaturas* del colegio secundario.',
      '\nSi sos desafectado del proceso de selección en alguna de las instancias de evaluación, deberás retirarte del Instituto por tus propios medios.',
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

       async (ctx,{gotoFlow}) =>
      {
           let respuesta = ctx.body

           if (respuesta == 1){
            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
            console.log(`Timer cancelado, opcion recibida`);
            return gotoFlow(flowPaso3,5)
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
             // return gotoFlow(require('../../../flowFinal'))
               }  
               
           else{
               return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
               }       
         
     }  , [flowFinal] ) 

    

    

    