import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import {simulateTyping} from "../../utils/delay.util.js"
import flowFinal from '../../flowFinal.js'
import flowCarrera from './flowCarrera.js';
import flowWelcome from '../../flowWelcome.js';


export default addKeyword('3')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ 'Apenas se ingresa como Cadete de Primer Año, *el alumno cursa de manera presencial bajo un régimen de internado* (se aloja en el Instituto) de lunes a sábados, con salidas franco los días sábados a la tarde y regreso el día domingo (también por la tarde).',      
      '\nCabe aclarar que *la salida de franco no es optativa*, sin embargo, puede ocurrir que por algún motivo (por servicio o por incumplimiento del régimen interno), los días domingos se vean afectados, no pudiendo salir franco o, por el contrario, se les otorgue franco los días viernes u otro día, en forma excepcional.'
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
    
             async (ctx,{gotoFlow, fallBack}) =>
            {
                 let respuesta = ctx.body
    
                 if (respuesta == 1){
                    cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                    console.log(`Timer cancelado, opcion recibida`);
                    return gotoFlow(flowCarrera,4)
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
    
      
    
    