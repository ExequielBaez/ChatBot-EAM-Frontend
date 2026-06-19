import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import {simulateTyping} from "../utils/delay.util.js"
import flowFinal from '../flowFinal.js'
import flowProfesional from './flowProfesional.js';
import flowWelcome from '../flowWelcome.js';

export default addKeyword('1')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ 'Los *requisitos* para ingresar al *Cuerpo de los Servicios Profesionales* de la FAA son:',
             
    ])  

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ '- Título: ser egresado/a de alguna de las carreras convocadas.',
      '- Nacionalidad: ser argentino/a nativo/a o por opción.',
      '- Tener entre 23 y 30 años cumplidos al 30 de junio del año de ingreso. Excepciones:',
      '  - Escalafón medicina: edad máxima de 35 años para aquellos postulantes que acrediten título de especialista reconocido o residencia completa.',
      '  - Escalafón jurídico: edad máxima de 30 años cumplidos al 1º de marzo del año de ingreso',
      
      '\nAl abrir la convocatoria a las diferentes especialidades profesionales, se informan las *fechas importantes* y se habilita la descarga de la documentación en: \n🔗 https://tinyurl.com/8ed9thfb '

        
    ])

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
  
               if (!['1','2','3'].includes(ctx.body)){
                return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
                          }
              else if (respuesta == 1){
                  cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                  console.log(`Timer cancelado, opcion recibida`);
                  return gotoFlow(flowProfesional,2)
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
               
           }  , [flowFinal] ) 
    

  
    