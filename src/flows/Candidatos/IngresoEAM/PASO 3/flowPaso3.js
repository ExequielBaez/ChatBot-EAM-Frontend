import { addKeyword } from '@builderbot/bot'
import flowCandidato from '../../flowCandidato.js'
import flowEntrenamiento from './flowEntrenamiento.js'
import flowAptitudMedica from './flowAptitudMedica.js'
import flowPresentacionP3 from './flowPresentacionP3.js'
import flowCalificacionesP3 from './flowCalificacionesP3.js'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import { getNombre } from '../../../utils/nombre.util.js'
import flowIngreso from '../flowIngreso.js'

export default addKeyword('6')
.addAction(async (ctx, { provider }) => {
    const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
       await simulateTyping(provider, jid); // Simula escritura antes de responder                    
     })

.addAnswer(
    [ 'Los candidatos que aprobaron el Examen Intelectual serán convocados a realizar el Examen Definitivo, que es la última etapa en el proceso de ingreso a la Carrera de Oficial. ',
      '🗓️ A fines de enero o principios de febrero del año de cursado de la Carrera.',
      '⏳ Duración aproximada de dos semanas.',
      '📍 Instalaciones de la EAM.',
      '🗒️ Instancias: Examen Psicotécnico, Examen Médico, Examen de Aptitud Física, Entrevista Personal, Examen de Inglés, Nociones Básicas de la Vida Militar y Junta de Admisión.',
      '🚌 Los candidatos se trasladarán por sus propios medios a la EAM.',
      '🇦🇷 Serán alojados en el Cuerpo de Cadetes.',
      '🪖 Estarán bajo la supervisión y control de Oficiales Instructores.'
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

.addAction(async (ctx, {flowDynamic}) => {
            const userId = ctx.from;
        await flowDynamic([{               
           body: `${getNombre(userId)} *¡Hay más información muy importante sobre el Examen Definitivo!.*`,
           media: 'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744654452/9_ferc89.jpg'
          }]);
        
    })
    
.addAction(async (ctx, { provider }) => {
        const jid = ctx?.key?.remoteJid;
         // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
        await simulateTyping(provider, jid); // Simula escritura antes de responder                    
         })

.addAnswer(
        [   '*Registrá el número que corresponda:*\n',
            '1- Entrenamiento',
            '2- Aptitud Médica',
            '3- Presentación y Elementos necesarios',
            '4- Calificaciones',
            '5- Volver al menú anterior '
        ] ,
        {capture:true},
        async(ctx,{fallBack,gotoFlow}) => {
                
            if (!['1','2','3','4','5'].includes(ctx.body)){
                return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
            }

            else if (ctx.body == 5){
                console.log ('valor = ', ctx.body)
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                return gotoFlow(flowIngreso)
               
            }

            else {
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
            }
    
        },
        [flowEntrenamiento, flowAptitudMedica, flowPresentacionP3, flowCalificacionesP3])