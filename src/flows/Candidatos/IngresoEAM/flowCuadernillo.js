import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import {simulateTyping} from "../../utils/delay.util.js"
import flowFinal from '../../flowFinal.js'
import flowIngreso from './flowIngreso.js';
import flowWelcome from '../../flowWelcome.js';

export default addKeyword('2')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [
        'Es un archivo PDF que se descarga de la página web de la EAM y es publicado al abrirse la incorporación a la Carrera.\n',
        'Tiene varios capítulos (que detallan con precisión toda la información necesaria para el ingreso) y Anexos o formularios necesarios para realizar la inscripción al Instituto.',
        '\nRecordá que *el Cuadernillo de Ingreso es diferente cada año y su descarga está habilitada únicamente mientras las inscripciones están abiertas.*',
        '\nDescargalo aquí:\n🔗 https://tinyurl.com/ckxfd4e6\n',
        //'\nDescargalo aquí:\n🔗 https://tinyurl.com/2dkffawu\n(USAR ESTE CUANDO ESTE DESHABILITADO)',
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
    ],
        {capture: true},

         async (ctx,{gotoFlow,fallBack}) =>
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
      

