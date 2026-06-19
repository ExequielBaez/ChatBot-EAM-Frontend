import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import {simulateTyping} from "../../utils/delay.util.js"
import flowFinal from '../../flowFinal.js'
import flowProyeccionProf from './flowProyeccionProf.js';
import flowWelcome from '../../flowWelcome.js';



export default addKeyword('5')

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
      })

.addAnswer(
    [ 
        'La educación, en el ámbito de la Fuerza Aérea Argentina, es el proceso de desarrollo integral y armónico, de las potencialidades físicas y espirituales del personal, como ser individual y social, para satisfacer las exigencias propias del ejercicio de su profesión y las del poder aeroespacial militar, tanto en tiempo de paz como en caso de conflicto o durante la participación en operaciones de paz.',
      ] )

.addAction(async (ctx, { provider }) => {
            const jid = ctx?.key?.remoteJid;
             // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
            await simulateTyping(provider, jid); // Simula escritura antes de responder                    
            })

.addAnswer(
      [ 'La característica principal es la *formación continua* que recibe el Oficial durante cada uno de los grados que va transcurriendo a lo largo de su vida profesional y militar.'
        

     ] )

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
      })     

.addAnswer('*Grados Militares de los Oficiales de la Fuerza Aérea Argentina*',
        {media: 'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744657281/13_efmhep.jpg'}
    )

//Inicia timer
.addAction(async (ctx, {gotoFlow}) => {
  iniciarTimer(ctx, gotoFlow);
  console.log(`🕒 Tempooooorizador iniciado `);
 
})

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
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
                return gotoFlow(flowProyeccionProf,4)
                      }
             else if (respuesta == 2){
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                return gotoFlow(flowWelcome,7)
                      } 
             else if (respuesta == 3){
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                //return gotoFlow(require('../../flowFinal'))
                      }  
                 
             else{
                return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
                      }       
           
       }  , [flowFinal] ) 