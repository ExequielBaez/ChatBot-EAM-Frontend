import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import flowFinal from '../../../flowFinal.js'
import flowPaso3 from './flowPaso3.js'
import flowWelcome from '../../../flowWelcome.js'

export default addKeyword('1')

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
     await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

.addAnswer(
    [ 'Una de las instancias que componen el Examen Definitivo son las *Pruebas de Aptitud Física:*',
     '- Prueba de Nado en 50 metros.',
     '- Abdominales.',
     '- Flexo extensión de Brazos en el suelo.',
     '- Test de Resistencia Yo-Yo.',
     '- Test de 40 segundos.',
      '\nLos detalles de cada una se encuentran en el Cuadernillo de Ingreso, así como también la tabla de valoración de los requerimientos mínimos y máximos que impactarán en la calificación que obtengas.',
      '\nPara planificar tu entrenamiento podés guiarte con el siguiente *Tutorial* en el canal de YouTube de la EAM donde, entre otra información, se observa la forma correcta e incorrecta de realizar cada ejercicio:\n https://youtu.be/lrWYXZI4vyg?si=DxU01ZIrn66VcI8U',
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

       async (ctx,{gotoFlow}) =>
      {
           let respuesta = ctx.body

           if (respuesta == 1){
            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
            console.log(`Timer cancelado, opcion recibida`);
            return gotoFlow(flowPaso3,5)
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

    