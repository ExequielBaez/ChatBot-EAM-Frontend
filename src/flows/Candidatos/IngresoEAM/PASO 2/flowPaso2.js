import { addKeyword } from '@builderbot/bot'
import flowAV_Preparacion from './flowAV_Preparacion.js'
import flowCalificaciones from './flowCalificaciones.js'
import flowCentrosExamen from './flowCentrosExamen.js'
import flowModEvaluacion from './flowModEvaluacion.js'
import flowPresentacion from './flowPresentacion.js'
import flowExceptuados from './flowExceptuados.js'
import flowLiceistas from './flowLiceistas.js'
import { iniciarTimer, cancelarTimer} from '../../../utils/timer.util.js'
import {simulateTyping} from "../../../utils/delay.util.js"
import { getNombre } from '../../../utils/nombre.util.js'
import flowIngreso from '../flowIngreso.js';
import flowWelcome from '../../../flowWelcome.js';


export default addKeyword('5')

.addAction(async (ctx, { provider }) => {
    const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
    await simulateTyping(provider, jid); // Simula escritura antes de responder                    
    })

.addAnswer(
    [ 'Se lleva a cabo durante *dos jornadas* a finales del año previo al cursado de la Carrera (generalmente en diciembre).\n',
      'El candidato debe presentarse en uno de los *Subcentros* de toma de examen de la FAA que optó convenientemente al inscribirse.\n',
      '*Las materias que se evalúan son:* Matemática, Física, Lengua, Historia e Inglés. Los temas a evaluar se encuentran en el Cuadernillo de Ingreso. ',
     ] 
    )  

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
           body: `${getNombre(userId)} *¡Hay más información muy importante sobre el Examen Intelectual!.*`,
           media: 'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744653228/5_zlg3sj.jpg'
          }]);
        
    })     

.addAction(async (ctx, { provider }) => {
        const jid = ctx?.key?.remoteJid;
         // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
        await simulateTyping(provider, jid); // Simula escritura antes de responder                    
         })

.addAnswer(
        [   '*Registrá el número que corresponda:*\n',
            '1- Preparación y Aula Virtual',
            '2- Subcentros de Toma de Examen',
            '3- Modalidad de Evaluación',
            '4- Calificaciones',
            '5- Presentación y Elementos necesarios ',
            '6- Exceptuados de rendir',
            '7- Liceístas ',
            '8- Volver al menú anterior '
        ] ,
        {capture:true},
        async(ctx,{fallBack,gotoFlow}) => {
    
            if (!['1','2','3','4','5','6','7','8'].includes(ctx.body)){
                return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
            }

            else if (ctx.body == 8){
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
        [flowAV_Preparacion, flowCentrosExamen, flowModEvaluacion, flowCalificaciones, 
         flowPresentacion, flowExceptuados, flowLiceistas] )
    