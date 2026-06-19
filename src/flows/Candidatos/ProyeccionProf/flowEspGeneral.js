import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../../utils/timer.util.js'
import {simulateTyping} from "../../utils/delay.util.js"
import flowFinal from '../../flowFinal.js'
import flowProyeccionProf from './flowProyeccionProf.js';
import flowWelcome from '../../flowWelcome.js';



export default addKeyword('3')

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
      })

.addAnswer(
    [ 'El Escalafón General comprende al Personal Militar Superior que tiene como función específica y fundamental la planificación, conducción y ejecución de operaciones logísticas y de apoyo directo concurrentes a la operación aeroespacial militar, el desempeño de funciones especializadas en aeronaves militares como tripulante de a bordo y las tareas propias de la defensa antiaérea cumplidas con medios de superficie.\n',
        'Para conocer más acerca de cada Especialidad de este Escalafón, su duración y lugar de formación, por favor ingresá en cada enlace:',
      ])

.addAction(async (ctx, { provider }) => {
            const jid = ctx?.key?.remoteJid;
             // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
            await simulateTyping(provider, jid); // Simula escritura antes de responder                    
            })      

.addAnswer(
        [
        '*Vigilancia y Control Aéreo* \n 🌐https://tinyurl.com/2sfjjey9',
        '\n*Tránsito Aéreo* \n 🌐 https://tinyurl.com/4en7c3yz ',
        '\n*Operador SANT* \n 🌐 https://tinyurl.com/4w44sytu',
        '\n*Operaciones Especiales y de Defensa* \n 🌐 https://tinyurl.com/y68htvf9',
        '\n*Meteorología* \n 🌐 https://tinyurl.com/9dnd55jj',
        '\n*Navegador Militar* \n🌐 https://tinyurl.com/2y4ra4fr',
        '\n*Inteligencia* \n🌐 https://tinyurl.com/bdcvcr79',
        '\n*Exploración y Reconocimiento Aeroespacial* \n 🌐 https://tinyurl.com/34wyw2tw',
        '\n*Comunicaciones e Informática* \n 🌐 https://tinyurl.com/2ksur7r8',
        '\n*Defensa Antiaérea* \n 🌐 https://tinyurl.com/d86bct7u',
        '\n*Administración Financiera* \n 🌐 https://tinyurl.com/2s3845zb',
        '\n*Abastecimiento* \n 🌐 https://tinyurl.com/mvj7wbzn'
     ])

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
      [ '¿Te puedo ayudar en algo más?\n',
          '1- *SÍ* para regresar al menú ANTERIOR', 
          '2- *SÍ* para regresar al menú INICIAL ',
          '3- *NO* para finalizar'
      ],
          {capture: true},
  
           async (ctx,{gotoFlow, fallBack}) =>
          {
               let respuesta = ctx.body
  
               if (respuesta == 1){
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                return gotoFlow(flowProyeccionProf,4)
                      }
             else if (respuesta == 2){
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                return gotoFlow(flowWelcome,7)
                      } 
             else if (respuesta == 3){
                cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                console.log(`Timer cancelado, opcion recibida`);
                //return gotoFlow(require('../../flowFinal'))
                      }  
                 
             else{
                return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
                      }       
           
       }  , [flowFinal] ) 