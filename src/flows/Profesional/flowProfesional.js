import { addKeyword } from '@builderbot/bot'
import flowInscripcion from './flowInscripcion.js'
import flowIncorporacion from './flowIncorporacion.js'
//const flowFechas = require('./flowEspecialidades')
import flowEspecialidades from './flowEspecialidades.js'
import flowDestinos from './flowDestinos.js'
import flowConsulta from './flowConsulta.js'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import {simulateTyping} from "../utils/delay.util.js"
import { getNombre } from '../utils/nombre.util.js'
import flowWelcome from '../flowWelcome.js';


export default addKeyword('3')

.addAction(async (ctx, { provider }) => {
    const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
    await simulateTyping(provider, jid); // Simula escritura antes de responder                    
     })

.addAction(async (ctx, {flowDynamic}) => {
            const userId = ctx.from;
        await flowDynamic([{               
           body: `${getNombre(userId)} es un gusto poder informarte que la FAA convoca anualmente a profesionales con estudios terciarios y/o universitarios para realizar un curso de formación militar e incorporarse como *Oficiales del Cuerpo de los Servicios Profesionales*, para desempeñar cargos directamente relacionados con su especialidad (a diferencia de los Oficiales del Cuerpo Comando que cursan 4 años en la EAM para desempeñar cargos directamente relacionados con su especialidad y ejercen funciones de comando).`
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
    [ '*Para orientarte mejor, indicá el número que corresponda:*\n',
        '1- Requisitos y Fechas Importantes',
        '2- Pasos de la Incorporación',
        '3- Especialidades Convocadas',
        '4- Otorgamiento de Destinos',
        '5- Otras consultas',
        '6- Volver al menú anterior',
    ],
    {capture:true},
    async(ctx,{fallBack, gotoFlow}) => {

        let respuesta = ctx.body
       
        if (!['1','2','3','4','5','6'].includes(ctx.body)){
            return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
        }

        else if (respuesta == 6){
            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
            console.log(`Timer cancelado, opcion recibida`);
            return gotoFlow(flowWelcome,7)
        }

        else {
            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
            console.log(`Timer cancelado, opcion recibida`);
        }

    },
    [flowInscripcion, flowIncorporacion, flowEspecialidades, flowDestinos, flowConsulta ]     
   
)