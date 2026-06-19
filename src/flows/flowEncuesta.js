import { addKeyword, EVENTS } from '@builderbot/bot'
import {simulateTyping} from "./utils/delay.util.js"
import { iniciarTimerBasic, cancelarTimer} from './utils/timer.util.js'

export default addKeyword(EVENTS.ACTION,{})

    .addAnswer("El tiempo de respuesta ha finalizado. Aquí estaré cuando decidas contactarme nuevamente...")
    
    .addAction(async (ctx, { provider }) => {
                const jid = ctx?.key?.remoteJid;
                 // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
                await simulateTyping(provider, jid); // Simula escritura antes de responder                    
                })     
                
     //Inicia timer basico (no va a encuesta)
    .addAction(async (ctx, {gotoFlow}) => {
        iniciarTimerBasic(ctx, gotoFlow);
        console.log(`🕒 Tempooooorizador iniciado `);       
    })

    .addAnswer(
        ['Por favor, *¿Podrías responder con un número cómo calificarías tu experiencia* utilizando este asistente virtual?',
        '\n*4* Obtuve todas las respuestas a mis consultas o me informé sobre el canal para gestionarlas.' ,       
        '\n*3* Respondió parcialmente a mis consultas.',
        '\n*2* No supe cómo interactuar o resolver mis dudas.',
        '\n*1* El asistente no respondió, se interrumpió la conversación o dió error.'        
     ],
          {capture: true},
  
           async (ctx,{gotoFlow, fallBack}) =>
          {
                if(!['1','2','3','4'].includes(ctx.body)){
                return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
              } 
              else{ 
              cancelarTimer(ctx); 
              console.log(`✔Timer cancelado, 📊continua encuesta`)
              }
          }  
        
        )

    .addAction(async (ctx, { provider }) => {
                const jid = ctx?.key?.remoteJid;
                 // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
                await simulateTyping(provider, jid); // Simula escritura antes de responder                    
                })     
                
     //Inicia timer basico (no va a encuesta)
    .addAction(async (ctx, {gotoFlow}) => {
        iniciarTimerBasic(ctx, gotoFlow);
        console.log(`🕒 Tempooooorizador iniciado `);       
    })    

    .addAnswer(
        ['¿Qué sugerís para mejorar este servicio? *Aquí podés escribir* lo que consideres necesario.',
        ],
          {capture: true},
  
           async (ctx, {}) =>
          {
              //todo aqui ira un endpoint
          }  
        
        )
    .addAnswer(
        ['Muchas gracias. Aquí estaré cuando decidas contactarme nuevamente...\n 🫡 ¡Saludos!',
        
        ],
          null,
  
           async (ctx, {endFlow}) =>
          {
              
              cancelarTimer(ctx); 
              console.log(`✔Timer cancelado, 📊encuesta finalizada, ❌flujo finalizado`)
              return endFlow();
          }  
        
        )    