import { addKeyword } from '@builderbot/bot'
import flowInstruccion from './flowInstruccion.js'
import flowCursado from './flowCursado.js'
import flowBeca from './flowBeca.js'
import flowPlanEstudio from './flowPlanEstudio.js'
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import {simulateTyping} from"../../utils/delay.util.js"
import { getNombre } from '../../utils/nombre.util.js'



export default addKeyword('2')



.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

.addAnswer(
    [ 'La Carrera que brinda la EAM se encuentra orientada a la formación del futuro Oficial de la Fuerza Aérea como líder del Poder Aeroespacial Militar. \n',
      'Esta formación se realiza a través de un Plan de Estudios de Nivel Universitario con una duración de 4 años, bajo un *enfoque integral por competencias*, en donde el Cadete desarrolla actividades académicas, ético-militares y deportivas.',
      
    ] )

.addAction(async (ctx, { provider }) => {
  const jid = ctx?.key?.remoteJid;
   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
   })

.addAction(async (ctx, {flowDynamic}) => {
  
  await flowDynamic([{               
     body: `*Características de la Carrera*`,
     media: 'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744654594/8_yn3op8.jpg'
    }]);
  
})  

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
    [  `*Para información más detallada, por favor elegí una opción:*\n`,
        '1- Plan de Estudios',
        '2- Plan de Instrucción',
        '3- Modalidad de Cursado',
        '4- Beca y Cobertura Médica',
        '5- Volver al menú anterior '  
      ],
        {capture:true},
        async(ctx,{fallBack,gotoFlow}) => {
    
            if (ctx.body == 5){
                console.log ('valor = ', ctx.body)
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                return gotoFlow(require('../flowCandidato'),4)
               
            }
            else if (!['1','2','3','4'].includes(ctx.body)){
                return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
            }

            else {
              cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
              console.log(`Timer cancelado, opcion recibida`);
          }
    
        },
    [flowPlanEstudio, flowInstruccion, flowCursado, flowBeca]     
)



