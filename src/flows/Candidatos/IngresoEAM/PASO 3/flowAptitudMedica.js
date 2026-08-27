import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import flowFinal from '../../../flowFinal.js'
import flowPaso3 from './flowPaso3.js'
import flowWelcome from '../../../flowWelcome.js'

export default addKeyword('2')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
     await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

.addAnswer(
    [ 'Todas las consultas de índole físico y médico debes hacerlas por email a incorporacion@eam.iua.edu.ar  explicando tu duda lo más detallada posible o adjuntar un informe o estudio médico, lo cual será derivado al Área Médica de la EAM para devolverte una respuesta.',
     '\nOtra opción es comunicarte con el Servicio Médico del Escuadrón Sanidad de la EAM de lunes a viernes de 8hs a 14hs. 📞 (011) 43176000, interno 37486.',
    ]  )
    .addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
         // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
         await simulateTyping(provider, jid); // Simula escritura antes de responder                    
       })

.addAnswer(
      ['Recordá que en el Cuadernillo de Ingreso se detallan todas las causas de ineptitud médica para que puedas revisarlas antes de inscribirte y evitar así pérdidas de tiempo y gastos innecesarios.',
        'Si tenés dudas, podés realizarte un control médico voluntario previo a la inscripción en un centro de atención público o privado (de acuerdo a tu conveniencia).' 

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
              //return gotoFlow(require('../../../flowFinal'))
               }  
               
           else{
               return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
               }       
         
     }  , [flowFinal] ) 