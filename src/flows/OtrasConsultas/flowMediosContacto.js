import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import {simulateTyping} from "../utils/delay.util.js"
import flowFinal from '../flowFinal.js'
import flowOtrasConsultas from './flowOtrasConsultas.js';
import flowWelcome from '../flowWelcome.js';


export default addKeyword('4')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ 'Te invito a que sigas las actividades de la EAM en las 🤳 Redes Sociales: ',
      '- *Facebook:* @escuela.aviacion.militar https://www.facebook.com/escuela.aviacion.militar ',
      '- *X:* @EAviacionMil https://x.com/EAviacionMil ' ,
      '- *Instagram:* @oficialeam https://www.instagram.com/oficialeam ',
      '- *YouTube:* EAMArgentina https://t.co/Q6v8UQz3ms?amp=1 ', 
      '\nTambién podés enviar un 📧 a incorporacion@eam.iua.edu.ar o contactarte al 📞(011) 43176000 - Interno 37288 (lunes a viernes de 9hs a 13hs).'
      
    ] )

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
  
           async (ctx,{gotoFlow,fallBack}) =>
          {
               let respuesta = ctx.body
  
               if (respuesta == 1){
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                return gotoFlow(flowOtrasConsultas,2)
                      }
             else if (respuesta == 2){
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                return gotoFlow(flowWelcome,7)
                      } 
             else if (respuesta == 3){
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                //return gotoFlow(require('../flowFinal'))
                      }  
                 
             else{
                return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
                      }       
           
       }  , [flowFinal] ) 