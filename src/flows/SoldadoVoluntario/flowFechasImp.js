import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import {simulateTyping} from "../utils/delay.util.js"
import flowFinal from '../flowFinal.js'
import flowSoldVoluntario from './flowSoldVoluntario.js';
import flowWelcome from '../flowWelcome.js';


export default addKeyword('2')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ 'El proceso de inscripción para Soldados Voluntarios se encuentra abierto de forma permanente.\n',
      'Los interesados en formar parte de la tropa voluntaria de la FAA deben comunicarse con el *Centros de Incorporación Zonal más cercano a tu domicilio.*\n',
      'Conocelos al final de la siguiente página:',
      '🔗 https://tinyurl.com/37bjpvyj  o comunicate al:',
      '📞 (011) 43176000 (Interno: 15577).',
      '📞 EAM: (011) 43176000 (Internos: 37281 o 37303).',
      '📧 ayudatropa@eam.iua.edu.ar  ',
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
  
           async (ctx,{gotoFlow,fallBack}) =>
          {
               let respuesta = ctx.body
  
               
                          if (respuesta == 1){
                            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                            console.log(`Timer cancelado, opcion recibida`);
                            return gotoFlow(flowSoldVoluntario,4)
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