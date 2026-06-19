import { addKeyword } from '@builderbot/bot'
import flowIngreso from './IngresoEAM/flowIngreso.js'
import flowCarrera from './Carrera/flowCarrera.js'
import flowProyeccionProf from './ProyeccionProf/flowProyeccionProf.js'
import flowOtrConsultas from './Opcion 4/flowOtrConsultas.js'
import {simulateTyping} from "../utils/delay.util.js"
import { getNombre } from '../utils/nombre.util.js'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import flowWelcome from '../flowWelcome.js';



export default addKeyword('1')

.addAction(async (ctx, { provider }) => {
        const jid = ctx?.key?.remoteJid;
         // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
        await simulateTyping(provider, jid); // Simula escritura antes de responder                    
        })  

.addAction(async (ctx, {flowDynamic}) => {
            const userId = ctx.from;
            await flowDynamic([{               
               body: `${getNombre(userId)}, al postular para convertirte en *Oficial de la Fuerza Aérea*, ingresás a la *Escuela de Aviación Militar*, donde se forman  los futuros líderes del Poder Aeroespacial Militar, con el legado presente de ser la *Cuna de los Héroes de Malvinas*, y ser una Fuerza Aérea probada en combate.\n\nAl incorporarte como Cadete comenzás la formación militar necesaria para obtener el grado de Alférez de la Fuerza Aérea Argentina, en donde adquirirás conocimientos científicos, técnicos y académicos, desarrollarás tu preparación física - deportiva y asimilarás las actitudes necesarias que caracterizan a un *líder militar* en valores patrióticos sanmartinianos.'`,
               
              }]);
            
        })

.addAction(async (ctx, { provider }) => {
     const jid = ctx?.key?.remoteJid;
        // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
        await simulateTyping(provider, jid); // Simula escritura antes de responder                    
      })
      
.addAnswer(
    [ 'A lo largo de este proceso integral de formación, aprenderás a trabajar en equipo, a servir con vocación, a amar la Patria y a desarrollar el coraje necesario para volar alto, enfrentando los desafíos que cada especialidad y misión requieren.',
      '\nAl finalizar los 4 años de cursado completos como Cadete regular, obtendrás una *Titulación Universitaria como Licenciado en Conducción de Sistemas Aeroespaciales para la Defensa*, que te permitirá iniciar la etapa de perfeccionamiento como Oficial en  el Escalafón Aire, General y Técnico.'],)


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
        '1- Proceso de Ingreso a la EAM',
        '2- Características de la Carrera',
        '3- Proyección Profesional',
        '4- Otras consultas',
        '5- Volver al menú anterior'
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
            return gotoFlow(flowWelcome,7)
           
        }
        
        else {
            cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
            console.log(`Timer cancelado, opcion recibida`);
        }

    },
    [flowIngreso, flowCarrera, flowProyeccionProf, flowOtrConsultas ]     
)