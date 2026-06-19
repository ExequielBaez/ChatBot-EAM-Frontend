import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import flowFinal from '../../../flowFinal.js'
import flowPaso2 from './flowPaso2.js';
import flowWelcome from '../../../flowWelcome.js';

export default addKeyword('3')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
     await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

.addAnswer(
    [ 'Tipo de examen según asignatura:',
     '*- Matemática y Física:* contiene 25 ejercicios y/o problemas conceptuales con resultado de opción múltiple, valorados en 0,4 puntos cada una. Total: 10 puntos. ',
     '*- Historia:* contiene 50 preguntas, con respuesta de opción múltiple, valoradas en 0,20 puntos cada una. Total: 10 puntos.',
     '*- Lengua y Literatura:* contiene 40 enunciados valorados en 0,25 puntos. Total: 10 puntos.',
     '*- Inglés:* contiene 50 preguntas con respuesta de opción múltiple, valoradas en 0,20 puntos cada una. Total: 10 puntos.'
     ] 
    )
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
   