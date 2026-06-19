import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import flowFinal from '../../../flowFinal.js'
import flowPaso2 from './flowPaso2.js';
import flowWelcome from '../../../flowWelcome.js';

export default addKeyword('6')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ 'Aquellos estudiantes que hayan egresado de Instituciones de Educación Técnica Profesional de Nivel Medio con las especialidades afines de *Tecnicatura en Electrónica, Aeronáutica y Aviónica NO RINDEN el Examen Intelectual*, SOLAMENTE en el caso de que opten por el Escalafón Técnico al momento de su ingreso de la Carrera, sin posibilidad de cambiar de Escalafón (Aire o General), y continuando su formación posterior como Ingeniero (Electrónico o Aeronáutico), debiendo igualmente completar y aprobar la siguiente etapa del proceso de incorporación (Examen Definitivo).'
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
