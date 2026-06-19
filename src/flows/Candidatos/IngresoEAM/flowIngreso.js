import { addKeyword } from '@builderbot/bot'
import flowReqIngreso from './flowReqIngreso.js'
import flowCuadernillo from './flowCuadernillo.js'
import flowFechas from './flowFechas.js'
import flowPaso1 from './flowPaso1.js'
import flowPaso2 from './PASO 2/flowPaso2.js'
import flowPaso3  from './PASO 3/flowPaso3.js'
import {simulateTyping} from "../../utils/delay.util.js"
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import flowCandidato from '../flowCandidato.js';



export default addKeyword('1')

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
    [  '*Para ayudarte a que este proceso sea lo más claro posible, por favor elegí una opción:*\n',
        '1- Requisitos de Ingreso a la Carrera',
        '2- Cuadernillo de Ingreso', 
        '3- Fechas Importantes',
        '4- PASO 1: Inscripción y Costo', 
        '5- PASO 2: Examen Intelectual', 
        '6- PASO 3: Examen Definitivo',
        '7- Volver al menú anterior '
    ] ,
    {capture:true},
    async(ctx,{fallBack,gotoFlow}) => {

        
        if (!['1','2','3','4', '5','6', '7'].includes(ctx.body)){
            return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
        }

        else if (ctx.body == 7){
            console.log ('valor = ', ctx.body)
            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
            console.log(`Timer cancelado, opcion recibida`);
            return gotoFlow(flowCandidato,4)
           
        }

        else {
            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
            console.log(`Timer cancelado, opcion recibida`);
        }

    },
    [flowReqIngreso, flowCuadernillo, flowFechas, flowPaso1, flowPaso2, flowPaso3]     
)