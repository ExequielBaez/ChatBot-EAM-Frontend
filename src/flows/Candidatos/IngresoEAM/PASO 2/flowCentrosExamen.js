import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import flowFinal from '../../../flowFinal.js'
import flowPaso2 from './flowPaso2.js';
import flowWelcome from '../../../flowWelcome.js';

export default addKeyword('2')
.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
     await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

.addAnswer(
    [ 'Los Subcentros son sedes de la Fuerza Aérea Argentina que se encuentran en diferentes provincias del país y es donde los candidatos se presentan para rendir el Examen Intelectual de manera presencial.',
      ]  )

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
     await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

.addAnswer(
      [ 'El Subcentro lo elige cada candidato según su conveniencia al momento de inscribirse. ',
      'La dirección, horario y elementos necesarios para rendir esta instancia están detallados en el Cuadernillo de Ingreso.'
     ]  )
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
  