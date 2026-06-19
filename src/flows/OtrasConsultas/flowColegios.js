import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import {simulateTyping} from "../utils/delay.util.js"
import flowFinal from '../flowFinal.js'
import flowOtrasConsultas from './flowOtrasConsultas.js';
import flowWelcome from '../flowWelcome.js';


export default addKeyword('3')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ 'Los colegios secundarios interesados en recibir Oficiales o Cadetes de la EAM para brindar información acerca de la Carrera de Oficial de la Fuerza Aérea Argentina, deben completar el siguiente formulario colocando los datos solicitados en todos los campos.',
      '\n🌐 https://tinyurl.com/9kmhkxnr\n',
      'Recibirán la respuesta en su e-mail con la mayor brevedad.', 
      '\nSi tu interés es contactarte con la EAM para enviar una invitación u otro motivo, debe escribir a difusioneam@gmail.com o al mail difusion@eam.iua.edu.ar'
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