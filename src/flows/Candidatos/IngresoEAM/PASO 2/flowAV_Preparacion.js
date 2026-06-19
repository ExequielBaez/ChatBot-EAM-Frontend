import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import flowFinal from '../../../flowFinal.js'
import flowPaso2 from './flowPaso2.js';
import flowWelcome from '../../../flowWelcome.js';

export default addKeyword('1')
.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
     await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

.addAnswer(
    [ 'Una vez consultados en el Cuadernillo de Ingreso todos los temas a evaluar, el candidato puede estudiar de manera individual o en alguna academia especializada en el ingreso a las Fuerzas Armadas, quedando esta decisión a criterio de cada postulante.' ,
    ] )
.addAction(async (ctx, { provider }) => {
    const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
       await simulateTyping(provider, jid); // Simula escritura antes de responder                    
     })

.addAnswer(
      ['Al abrir las inscripciones la EAM pone a disposición de los candidatos el *Aula Virtual de Apoyo Educativo.* ',
      'Este es un espacio optativo, gratuito y de acceso voluntario.',
      'Allí se dispone del programa de cada materia, desarrollo de cada tema, videos explicativos actividades de autoevaluación, modelos de exámenes, bibliografía sugerida, una casilla de mail para consultas, etc. que facilitarán el estudio de las asignaturas Historia, Lengua y Literatura, Matemática y Física e Inglés.',
    ] )
 .addAction(async (ctx, { provider }) => {
    const jid = ctx?.key?.remoteJid;
        // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
        await simulateTyping(provider, jid); // Simula escritura antes de responder                    
      })
.addAnswer(
      [
      'El *acceso* se realiza únicamente durante el período de inscripciones abiertas, desde:\n',
      '🌐 https://tinyurl.com/yvjvy8v9 '
      //'🌐 https://tinyurl.com/mr4d7e5k (USAR ESTE CUANDO ESTE DESHABILITADO)'
     ] )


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
  


    