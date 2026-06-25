import { addKeyword, EVENTS } from '@builderbot/bot'

import flowCandidato from './Candidatos/flowCandidato.js'
import flowSoldVoluntario from './SoldadoVoluntario/flowSoldVoluntario.js'
import flowProfesional from './Profesional/flowProfesional.js'
import flowOtrasConsultas from './OtrasConsultas/flowOtrasConsultas.js'

import { simulateTyping } from './utils/delay.util.js'
import { getSaludo } from './utils/saludo.util.js'
import { getNombre, setNombre } from './utils/nombre.util.js'
import { iniciarTimerBasic, cancelarTimer } from './utils/timer.util.js'
import { getRandomImage } from './utils/imagen.util.js'
import { crearRegistroUsuario } from './utils/clienteapi.util.js';

import dayjs from 'dayjs'

const processedMessages = new Set()

export default addKeyword(EVENTS.WELCOME)

    .addAction(async (ctx, { provider, endFlow }) => {
        console.log('Mensaje WELCOME recibido:', ctx?.key?.id)

        if (processedMessages.has(ctx?.key?.id)) {
            console.log('Mensaje duplicado detectado, ignorando...')
            return endFlow()
        }

        processedMessages.add(ctx?.key?.id)

        const jid = ctx?.key?.remoteJid
        await simulateTyping(provider, jid)
    })

    .addAction(async (ctx, { flowDynamic }) => {
        await flowDynamic([{
            body: `🇦🇷🌞🇦🇷\n¡Hola! Te doy la bienvenida a la *Escuela de Aviación Militar (EAM)*.\n\n🫡 Soy un asistente virtual y mi indicativo de vuelo es *HALCÓN-1*.\n\nEstoy para ayudarte con tus consultas sobre el ingreso…`,
            media: getRandomImage()
        }])
    })

    .addAction(async (ctx, { gotoFlow }) => {
        iniciarTimerBasic(ctx, gotoFlow)
        console.log(`🕒 Temporizador iniciado`)
    })

    .addAnswer(
        'Por favor escribí tu nombre para poder brindarte una atención más personalizada.',
        { capture: true },
        async (ctx) => {

            let nombre = ctx.body
            let userId = ctx.from

            if (ctx.message?.hasMedia || !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s\-_']+$/.test(nombre)) {
                nombre = "Candidato/a"
            } else {
                nombre = nombre
                    .toLowerCase()
                    .split(' ')
                    .filter(p => p.trim() !== '')
                    .map(p => p[0].toUpperCase() + p.slice(1))
                    .join(' ')
            }

            if (nombre.length > 0) {
                cancelarTimer(ctx)
                console.log(`Timer cancelado, nombre recibido`)
            }

            setNombre(userId, nombre)
        }
    )

    .addAction(async (ctx, { flowDynamic }) => {
        const userId = ctx.from
        const hora = dayjs().hour()

        let saludo = "Hola"

        if (hora >= 6 && hora < 12) saludo = "¡Buenos días"
        else if (hora < 20) saludo = "¡Buenas tardes"
        else saludo = "¡Buenas noches"

        await flowDynamic([{
            body: `${saludo} ${getNombre(userId)}!\nEs un gusto poder brindarte toda la información que necesites.`
        }])
    })

    .addAction(async (ctx, { provider }) => {
        const jid = ctx?.key?.remoteJid
        await simulateTyping(provider, jid)
    })

    .addAnswer([
        'Esto es muy simple, a medida que vayas leyendo las opciones *SOLAMENTE tendrás que ingresar NÚMEROS…*',
        '\n⚠️Te recuerdo que esta línea *no admite llamadas, videollamadas ni mensajes multimedia.*',
        '\n¡Empecemos! 👍'
    ])

    .addAction(async (ctx, { gotoFlow }) => {
        iniciarTimerBasic(ctx, gotoFlow)
    })

    .addAction(async (ctx, { provider }) => {
        const jid = ctx?.key?.remoteJid
        await simulateTyping(provider, jid)
    })

    .addAnswer(
        [
            '*Por favor ingresá el número que corresponda a tu consulta:*\n',
            '1- Quiero ingresar a la Carrera de Oficial de la Fuerza Aérea Argentina\n',
            '2- Quiero ingresar como Soldado Voluntario\n',
            '3- Soy Profesional y quiero ser Oficial\n',
            '4- Otras consultas'
        ],
        { capture: true },
        async (ctx, { fallBack }) => {

            if (!['1', '2', '3', '4'].includes(ctx.body)) {
                return fallBack("Opción incorrecta. Intentá nuevamente con un número válido.")
            }

            cancelarTimer(ctx)

            // ✅ CUANDO ELIGE OPCIÓN, GUARDAMOS EN BD
                const userId = ctx.from;  // teléfono
                const nombre = getNombre(userId);  // recuperamos el nombre que ya guardó
                const opcionElegida = ctx.body;  // '1', '2', '3' o '4'
        
            // Mapeamos la opción a su descripción
                let descripcionOpcion = '';
                    switch(opcionElegida) {
                        case '1': descripcionOpcion = 'Carrera de Oficial'; break;
                        case '2': descripcionOpcion = 'Soldado Voluntario'; break;
                        case '3': descripcionOpcion = 'Profesional Oficial'; break;
                        case '4': descripcionOpcion = 'Otras consultas'; break;
                        }
        
            // Guardamos en la base de datos
                await crearRegistroUsuario(nombre, userId, descripcionOpcion);
            },
        [flowCandidato, flowSoldVoluntario, flowProfesional, flowOtrasConsultas]
    )


              
    
    

          
         
      
    

        
        
   

   