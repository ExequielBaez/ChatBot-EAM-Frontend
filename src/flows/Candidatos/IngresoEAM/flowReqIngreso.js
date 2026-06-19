import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import {simulateTyping} from "../../utils/delay.util.js"
import flowFinal from '../../flowFinal.js'
import flowIngreso from './flowIngreso.js';
import flowWelcome from '../../flowWelcome.js';

export default addKeyword('1')
.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [
        'Para entrar a esta Carrera hay que cumplir con ciertos requisitos que le permiten al Oficial poder desempeñar sus funciones durante toda su proyección profesional.',
        'Algunos están relacionados a necesidades físicas, porque ser parte de la Fuerza Aérea Argentina implica entrenarse y estar preparado para cumplir diferentes roles a lo largo del tiempo:\n',
        'Entrá aquí para conocer todas las condiciones de ingreso: ',
        '🔗 https://tinyurl.com/ajs5vdnr '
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
                      //return gotoFlow(require('../../flowFinal'))
                       }  
                       
                else{
                  return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
                }       
                 
             }  , [flowFinal] ) 
        

