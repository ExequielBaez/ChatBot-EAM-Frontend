import { addKeyword } from '@builderbot/bot'
import flowUbicacion from './flowUbicacion.js'
import flowProfesor from './flowProfesor.js'
import flowColegios from './flowColegios.js'
import flowMediosContacto from './flowMediosContacto.js'
import flowPreguntas from './flowPreguntas.js'
import flowOtras from './flowOtras.js'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import {simulateTyping} from "../utils/delay.util.js"
import { getNombre } from '../utils/nombre.util.js'
import flowWelcome from '../flowWelcome.js';


export default addKeyword('4')

.addAction(async (ctx, { provider }) => {
        const jid = ctx?.key?.remoteJid;
         // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
        await simulateTyping(provider, jid); // Simula escritura antes de responder                    
        })  

 
.addAction(async (ctx, {flowDynamic}) => {
            const userId = ctx.from;
        await flowDynamic([{               
           body: `${getNombre(userId)} en caso de tener otro tipo de inquietud distinta a las brindadas en el menú inicial...`
              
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
    [   '*Escribí alguna de las siguientes opciones:*\n',
        '1- Ubicación de la EAM',
        '2- Quiero ser profesor en la EAM',
        '3- Colegios Secundarios y otras Instituciones',
        '4- Medios de Contacto',
        '5- Preguntas Frecuentes',
        '6- Otras consultas',
        '7- Volver al menú anterior'
    ] ,
    {capture:true},
        async(ctx,{fallBack, gotoFlow}) => {

            let respuesta = ctx.body
    
            if (!['1','2','3','4','5','6','7'].includes(ctx.body)){
                return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
            }           

            else if (respuesta == 7){
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                return gotoFlow(require('../flowWelcome'),7)
            }

            else {
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
            }
    
        },
    [ flowUbicacion, flowProfesor, flowColegios, flowMediosContacto,flowPreguntas, flowOtras]     
)