import { addKeyword, EVENTS } from '@builderbot/bot'
import { deleteNombre } from './nombre.util.js'



let timersActivos = {};


const idleFlow = addKeyword(EVENTS.ACTION,{})

    .addAnswer("El tiempo de respuesta ha finalizado. Aquí estaré cuando decidas contactarme nuevamente...")

    .addAction (async (_, {endFlow}) => {   
        console.log(`⚡Ejecutando exit flow `); 
        return endFlow(`Tiempo agotado`)// si aqui uso un console log  u otra cosa como un gotoflow no funciona
        //no he podido ejecutar nada aqui
        //el endflow parece funcionar ya que me reinicia la conversacion, pero tengo muchas dudas, he probado de todo
    //ya he comprobado que no es que el endflow funcione aqui, sino que el bug mencionado detiene el flujo cuando hay un addaction
    }
)


//sin encuesta
export const iniciarTimerBasic = (ctx, gotoFlow, tiempo = 600000) => {

    
    timersActivos[ctx.from] = setTimeout(() => {
      
        const userId = ctx.from;
        console.log(`❌Eliminado usuario ${userId}`);  
        delete timersActivos[ctx.from];  
        deleteNombre(userId);
        console.log("⏳ Tiempo agotado, cerrando bot...");
        
        
        
        return gotoFlow(idleFlow);//este metodo funiona pero solo llega al addanswer no he podido ejecutarr el addaction

    }, tiempo);

    
}

//con encuesta
export const iniciarTimer = (ctx, gotoFlow, tiempo = 600000) => {

    
    timersActivos[ctx.from] = setTimeout(() => {
      
        const userId = ctx.from;
        console.log(`❌Eliminado usuario ${userId}`);  
        delete timersActivos[ctx.from];  
        deleteNombre(userId);
        console.log("⏳ Tiempo agotado, cerrando bot...");
        console.log(`📊Iniciando Encuesta`)
                
        return gotoFlow(require('../flowEncuesta'))     
        //return gotoFlow(idleFlow);

    }, tiempo);

    
}



export const cancelarTimer = (ctx) => {
    if (timersActivos[ctx.from]) {
        clearTimeout(timersActivos[ctx.from]);
        delete timersActivos[ctx.from];
        console.log(`✅ Temporizador cancelado para ${ctx.from}`);
    }
}    

export const getID = () => {
        return timerID;
}

export default { iniciarTimer, iniciarTimerBasic, cancelarTimer, getID };