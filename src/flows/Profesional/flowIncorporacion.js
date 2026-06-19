import { addKeyword } from '@builderbot/bot'
import { iniciarTimer, cancelarTimer} from '../utils/timer.util.js'
import {simulateTyping} from "../utils/delay.util.js"
import flowFinal from '../flowFinal.js'
import flowProfesional from './flowProfesional.js';
import flowWelcome from '../flowWelcome.js';

export default addKeyword('2')

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
      })

.addAnswer(
    [ 'Los *pasos* para ingresar al *Cuerpo de los Servicios Profesionales* de la FAA son:'
            ])

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
      })

.addAnswer(
    [ '1- *Inscripción:*',
        'Se debe descargar la documentación pertinente, completar la solicitud/documentación requerida y enviar a través del formulario online para ser matriculado:',
      '🔗Cuadernillo de Ingreso: https://tinyurl.com/2vnybh44 ',
    ])

.addAction(async (ctx, { provider }) => {
      const jid = ctx?.key?.remoteJid;
       // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
      await simulateTyping(provider, jid); // Simula escritura antes de responder                    
      })   
 
.addAnswer(
        [ '2- *Exámenes de Selección:* Se realiza en la EAM y consiste en 4 instancias:\n',
         '- *Examen Académico:* es escrito y se realiza según el Programa de Estudio de cada profesión \n',
         '(PDF disponible para descargar junto con la documentación de ingreso).',
         '🔗Programa de cada Especialidad: https://tinyurl.com/fu6274w5\n',
         '- *Examen Médico:* una Junta Médica examina la aptitud psico-física y los candidatos presentan los estudios médicos especificados en la documentación de ingreso. ',//no romper linea para respetar viñetas
         '- *Examen Físico:* se realizan pruebas de Educación Física. ',
         '- *Entrevista Personal:* es ante la Comisión Selectora. Se evalúan para analizar antecedentes personales, profesionales, culturales y las condiciones naturales que se evidencien para la adaptación a la vida militar, lo cual determinará la calificación definitiva.',//no romper linea para respetar viñetas
            ])

.addAction(async (ctx, { provider }) => {
                  const jid = ctx?.key?.remoteJid;
                   // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
                  await simulateTyping(provider, jid); // Simula escritura antes de responder                    
                  })            

.addAnswer(
         [ '3- *Cursada y Egreso:*',
         'La duración es de aproximadamente 3 meses y está orientado a la formación militar.',
         'El Curso es con régimen de internado y consta de instrucción física, militar y académica para el desempeño del profesional en la Institución (algunas de las disciplinas abordadas son Derecho Humanitario, Reglamento Militar, Armamento y Supervivencia).',
         'Cada cursante egresa de acuerdo a su especialidad con el grado de 1er Teniente, Teniente o Alférez “en Comisión” (este grado determina la base del sueldo a recibir, el cual se percibirá de forma retroactiva).'

        ])

.addAction(async (ctx, { provider }) => {
            const jid = ctx?.key?.remoteJid;
             // Simula escritura con tiempos aleatorios entre 2 y 4.5 segundos
            await simulateTyping(provider, jid); // Simula escritura antes de responder                    
            })        

.addAnswer(
          [ 'Más información en:',
        '🔗 https://tinyurl.com/x6cz449r ',
        //'🔗 https://www.argentina.gob.ar/curso-de-servicios-profesionales-cuserpro  ',
        '📧 cuserpro@eam.iua.edu.ar'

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
                    return gotoFlow(flowProfesional,2)
                          }
                 else if (respuesta == 2){
                    cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                    console.log(`Timer cancelado, opcion recibida`);
                    return gotoFlow(flowWelcome,7)
                          } 
                 else if (respuesta == 3){
                    cancelarTimer(ctx); // Cancelamos el temporizador si el usuario responde                        
                    console.log(`Timer cancelado, opcion recibida`);
                    //return gotoFlow(require('../flowFinal'))
                          }  
                     
                 else{
                    return fallBack("Esa opción es incorrecta y no te puedo comprender. Recordá que soy un asistente virtual y te brindo respuestas limitadas. ¿Podrías intentarlo de nuevo?") 
                          }       
               
           }  , [flowFinal] ) 
  
