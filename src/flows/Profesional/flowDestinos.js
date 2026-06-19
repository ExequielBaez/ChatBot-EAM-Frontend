import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import {simulateTyping} from "../utils/delay.util.js"
import flowFinal from '../flowFinal.js'
import flowProfesional from './flowProfesional.js';
import flowWelcome from '../flowWelcome.js';

export default addKeyword('4')

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
       })

.addAnswer(
    [ 'Estos profesionales desarrollan actividades de dirección y administración de los organismos específicos según las reglamentaciones vigentes y realizan tareas de carácter profesional afines a su especialización. \n',
      'El régimen de destinos para los distintos Escalafones del Cuerpo Profesional se organiza de acuerdo con los criterios de prioridad para todas las Unidades de la FAA en:',
    ])

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
       })    

.addAnswer( [     
      '- Buenos Aires',
      '- Córdoba',
      '- Mendoza',
      '- San Luis',
      '- Santa Fe',
      '- Entre Rios',
      '- Chaco',
      '- La Rioja',
      '- Chubut',
      '- Santa Cruz'
     ])

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
       })

.addAnswer(
      ['Además integran comisiones en el país o en el exterior en forma transitoria y también cubren destinos en Bases Antárticas.\n',
       'Los Oficiales profesionales cuentan con un *régimen de ascenso, formación y perfeccionamiento* distinto al de los Oficiales del Cuerpo Comando (quienes cursan durante 4 años en la EAM).'
        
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
                  
                 if (respuesta == 1){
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
                     
                 else{
                    return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
                          }       
               
           }  , [flowFinal] ) 
    
