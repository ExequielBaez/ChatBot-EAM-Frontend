import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import flowFinal from '../../../flowFinal.js'
import flowPaso2 from './flowPaso2.js';
import flowWelcome from '../../../flowWelcome.js';


export default addKeyword('7')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ 'Los Cadetes egresados del Liceo Aeronáutico Militar de la ciudad de Funes (Santa Fe), pueden solicitar la aprobación de equivalencias de las materias que integran el Examen Intelectual y rinden el Examen Definitivo durante el proceso de selección, al igual que los demás candidatos.',
     'Asimismo, deben cumplir con el resto de las condiciones para la inscripción y están exceptuados del pago de la misma.'
     ] 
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
   

    