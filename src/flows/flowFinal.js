import { addKeyword } from '@builderbot/bot'
import {simulateTyping} from "./utils/delay.util.js"
import { getNombre, deleteNombre } from './utils/nombre.util.js'
//const {iniciarTimer} = require('./utils/timer.util')
import flowEncuesta from './flowEncuesta.js';




export default addKeyword(['2', '3'])

/*Inicia timer
.addAction(async (ctx, {gotoFlow}) => {
        iniciarTimer(ctx, gotoFlow);
        console.log(`🕒 Tempooooorizador iniciado `);
        
    })*/

.addAction(async (ctx, { provider }) => {
    const jid = ctx?.key?.remoteJid;
     // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
    await simulateTyping(provider, jid); // Simula escritura antes de responder                    
    })

.addAction(async (ctx, {flowDynamic, gotoFlow}) => {
        const userId = ctx.from;
    await flowDynamic([{               
       body: `${getNombre(userId)} gracias por contactarte con la EAM, fue un gusto poder comunicarnos y quedo a tu disposición...`//+
             //'🫡 ¡Saludos!'         
       
      }]);

      console.log(`❌Eliminado usuario ${userId}`);    
      deleteNombre(userId); 
      
       return gotoFlow(flowEncuesta,1)
      
    
}) 








/* Este esta anulado ya que ahora el endflow lo dispara el fin del timer
   Al finalizar el timer sin respuesta a proposito en este caso
   dispara la encuesta finalizando en endflow

.addAction(async (ctx, {endFlow}) => {
    try {
        console.log(`⚡Ejecutando exit flow `);
        return endFlow(); 
    } catch (e) {
        await postSlack({
            text: `Error en el FLOW timeoutFlow: ${e.message}`
        });
        console.error(("Error en el flujo timeoutFlow"), e.message)
    }
});*/







