import { addKeyword } from '@builderbot/bot'
import flowAccesoEsp from './flowAccesoEsp.js'
import flowEspAire from './flowEspAire.js'
import flowEspGeneral from './flowEspGeneral.js'
import flowEspTecnico from './flowEspTecnico.js'
import flowGradosMilitares from './flowGradosMilitares.js'
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import {simulateTyping} from "../../utils/delay.util.js"
import { getNombre } from '../../utils/nombre.util.js'
import flowCandidato from '../flowCandidato.js';



export default addKeyword('3')

.addAction(async (ctx, { provider }) => {
    const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
    await simulateTyping(provider, jid); // Simula escritura antes de responder                    
    })

.addAnswer([
    'Mirando hacia el futuro, el Plan de Carrera que brinda la FAA está constituido por *tres Escalafones*, que agrupan diversas *Especialidades* a las que se accede al egresar de la EAM con el grado de Alférez.\n',
    'La duración de cada una es relativa, destinándose al Oficial aproximadamente 1 año a la Unidad o Brigada de la FAA correspondiente para su capacitación y práctica específica.'])


.addAction(async (ctx, { provider }) => {
        const jid = ctx?.key?.remoteJid;
         // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
        await simulateTyping(provider, jid); // Simula escritura antes de responder                    
        })     
     
.addAction(async (ctx, {flowDynamic}) => {
            //const userId = ctx.from;
        await flowDynamic([{               
           body: `*Proyección Profesional*`,
           media: 'https://res.cloudinary.com/dvzux9hvs/image/upload/v1744657151/12_ttnuyn.jpg'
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
    [ '*Elegí una opción para conocer más información sobre esta etapa:*\n',
        '1- Acceso a la Especialidad',
        '2- Especialidades del Escalafón AIRE',
        '3- Especialidades del Escalafón GENERAL',
        '4- Especialidades del Escalafón TÉCNICO', 
        '5- Grados Militares',           
        '6- Volver al menú anterior'
    ],
        {capture:true},
    async(ctx,{fallBack,gotoFlow}) => {
        
        if (!['1','2','3','4', '5', '6'].includes(ctx.body)){
            return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
        }

        else if (ctx.body == 6){
            console.log ('valor = ', ctx.body)
            return gotoFlow(flowCandidato,4)
           
        }
        
        else {
            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
            console.log(`Timer cancelado, opcion recibida`);
        }


    },
    [flowAccesoEsp,flowEspAire, flowEspGeneral, flowEspTecnico, flowGradosMilitares]     
)