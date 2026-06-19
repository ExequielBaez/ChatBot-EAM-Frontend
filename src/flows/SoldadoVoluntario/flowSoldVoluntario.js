import { addKeyword } from '@builderbot/bot'
import flowInscrpcion from './flowInscrpcion.js'
import flowFechasImp from './flowFechasImp.js'
import flowProcesoIng from './flowProcesoIng.js'
import flowOtrasCons from './flowOtrasCons.js'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import {simulateTyping} from "../utils/delay.util.js"
import { getNombre } from '../utils/nombre.util.js'
import flowSoldVoluntario from './flowSoldVoluntario.js';
import flowWelcome from '../flowWelcome.js';


export default addKeyword('2')

.addAction(async (ctx, { provider }) => {
    const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
    await simulateTyping(provider, jid); // Simula escritura antes de responder                    
    })

.addAction(async (ctx, {flowDynamic}) => {
            const userId = ctx.from;
        await flowDynamic([{               
           body: `${getNombre(userId)} a modo informativo, te voy comentando que el *servicio militar voluntario* es una prestación que se efectúa por decisión propia, con la finalidad de contribuir a la defensa nacional, brindando esfuerzo en las Unidades, Bases, dependencias y organismos de la FAA.`,
           
          }]);
        
    })   
    
.addAction(async (ctx, { provider }) => {
        const jid = ctx?.key?.remoteJid;
         // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
        await simulateTyping(provider, jid); // Simula escritura antes de responder                    
        })    

.addAnswer(
    [ 'Los soldados desarrollan actividades tácticas, técnicas, logísticas y administrativas necesarias para el mantenimiento y funcionamiento cotidiano de las unidades, para lo cual reciben  la educación e instrucción correspondiente.',
        ],)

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
    [ '*Para guiarte mejor, indicanos el número que corresponda:*\n',
        '1- Requisitos de Inscripción',
        '2- Fechas Importantes',
        '3- Proceso de Ingreso',
        '4- Otras consultas',
        '5- Volver al menú anterior'
    ] ,
    {capture:true},
    async(ctx,{fallBack, gotoFlow}) => {

        let respuesta = ctx.body
       
        if (!['1','2','3','4','5'].includes(ctx.body)){
            return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
        }

        else if (respuesta == 5){
            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
            console.log(`Timer cancelado, opcion recibida`);
            return gotoFlow(flowWelcome,7)
        }

        else {
            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
            console.log(`Timer cancelado, opcion recibida`);
        }

    },
    [ flowInscrpcion, flowFechasImp, flowProcesoIng, flowOtrasCons]     
)