import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import {simulateTyping} from "../../utils/delay.util.js"
import flowFinal from '../../flowFinal.js'
import flowProyeccionProf from './flowProyeccionProf.js';
import flowWelcome from '../../flowWelcome.js';



export default addKeyword('2')

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
      })

.addAnswer(
    [ 
        'El Escalafón Aire comprende al Personal Militar Superior con el título de *Aviador Militar*.',
        'Este título se logra aprobando las exigencias del *Curso de Aviador Militar (CAM),* cuya función principal es la planificación y conducción integral de las operaciones aeroespaciales militares y la ejecución de las mismas.',
        '\nPara conocer más acerca de cada Especialidad de este Escalafón, su duración y lugar de formación, por favor ingresá en cada enlace:',
        '\n*Piloto de Helicóptero* \n🌐 https://tinyurl.com/2jnjn82j',
        '\n*Piloto de Transporte* \n🌐 https://tinyurl.com/4en7c3yz',
        '\n*Piloto de Caza* \n🌐 https://tinyurl.com/2v4a3abn'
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