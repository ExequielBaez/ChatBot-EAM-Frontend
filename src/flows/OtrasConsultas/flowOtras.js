import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import {simulateTyping} from "../utils/delay.util.js"
import { getNombre } from '../utils/nombre.util.js'
import flowFinal from '../flowFinal.js'
import flowOtrasConsultas from './flowOtrasConsultas.js';
import flowWelcome from '../flowWelcome.js';

export default addKeyword('6')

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

.addAction(async (ctx, {flowDynamic}) => {
        const userId = ctx.from;
    await flowDynamic([{               
       body: `${getNombre(userId)} en el caso que no haya podido evacuar todas tus dudas, podés comunicarte de lunes a viernes de 9 a 13hs. al 📞 (011) 43176000 interno 37288.`          
      }]);
    
})  

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
  })

.addAnswer(
        [ '¿Te puedo ayudar en algo más?\n',
          '1- *SÍ* ', 
          '2- *NO* ',
          
        ],  {capture: true},
 
        async (ctx,{gotoFlow,fallBack}) =>
       {
            let respuesta = ctx.body

            if (respuesta == 1){
              cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
              console.log(`Timer cancelado, opcion recibida`);
              return gotoFlow(flowWelcome,7)
                    } 
            else if (respuesta == 2){
              cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
              console.log(`Timer cancelado, opcion recibida`);
              //return gotoFlow(require('../flowFinal'),2)
                    }  
               
            else{
              return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
                    }       
         
     }, [flowFinal] )
     
      
      
      