import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import {simulateTyping} from "../../utils/delay.util.js"
import flowFinal from '../../flowFinal.js'
import flowIngreso from './flowIngreso.js';
import flowWelcome from '../../flowWelcome.js';

export default addKeyword('4')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ '*La inscripción es online* y se realiza durante el año previo al cursado (generalmente desde mediados de año hasta finales de noviembre).\n',
       'Corroborá en el Cuadernillo cuál es la documentación que debés adjuntar al momento de inscribirte. Esta gestión que te tomará aproximadamente 15 minutos y te recomendamos hacerla en una PC, desde:',
      '\n🔗 https://tinyurl.com/yyt5s9u4 ',
      //'\n🔗 https://tinyurl.com/2dkffawu (USAR ESTE CUANDO ESTE DESHABILITADO) ',
     ] )

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
  // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
   await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ 'La inscripción a la Carrera es el *único pago* que el candidato deberá abonar para recibir su formación como Oficial de la Fuerza Aérea Argentina.',
      'Se realiza mediante *transferencia bancaria* y los detalles para esta transacción se encuentran detallados en el Cuadernillo de Ingreso.',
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
        ]
        ,
        {capture: true},

         async (ctx,{gotoFlow, fallBack}) =>
          {
             let respuesta = ctx.body

             if (respuesta == 1){
              cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
              console.log(`Timer cancelado, opcion recibida`);
              return gotoFlow(flowIngreso)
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
               // return gotoFlow(require('../../flowFinal'))
                 }  
                 
          else{
            return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
          }       
           
       }  , [flowFinal] ) 




      
      
    

    
    