import { addKeyword } from '@builderbot/bot'
import flowFinal from '../../flowFinal.js'
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import {simulateTyping} from '../../utils/delay.util.js'
import flowCarrera from './flowCarrera.js';
import flowWelcome from '../../flowWelcome.js';


export default addKeyword('4')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
    [ 'La Carrera de Oficial de Fuerza Aérea es *gratuita y becada* por el Estado Nacional, lo que significa que desde que ingresan, los Cadetes perciben un monto equivalente al salario mínimo vital y móvil vigente.\n',
      'Cabe aclarar que a dicha beca se le descuenta una pequeña cuota correspondiente a gastos de equipamiento y capacitación, quedando el resto para utilización personal del Cadete (por ejemplo para el alojamiento de los fines de semana).',
         ])

.addAction(async (ctx, { provider }) => {
          const jid = ctx?.key?.remoteJid;
           // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
          await simulateTyping(provider, jid); // Simula escritura antes de responder                    
          })

.addAnswer(
        ['Ingresá al siguiente link de la RESOL-2021-4-APN-CNEPYSMVYM#MT para consultar el monto actualizado \n 🌐 https://tinyurl.com/4t2s2ds2',
      '\nMás información en: \n 🌐 https://tinyurl.com/4n623rh8',
      '\nLa Beca del Estado Nacional que perciben los Cadetes es para todos igual, es decir que los alumnos con hijos a cargo no perciben ningún adicional, sin embargo, el Cadete y sus hijos poseen cobertura médica.',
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
  
               //if (!['1','2','3'].includes(ctx.body)){
                //return fallBack("Opcion incorrecta!!! Recuerda que soy un bot con respuestas limitadas, podrías intentar de nuevo") 
                 //         }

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
              else if (respuesta == 3)
                  {
                    cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                    console.log(`Timer cancelado, opcion recibida`);
                    //return gotoFlow(require('../../flowFinal'))
                     }  
                     
              else{
                return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
              }       
               
           } , [flowFinal] ) 
    
  

  
    