import { createBot, createProvider, createFlow } from '@builderbot/bot'
import { MemoryDB as Database } from '@builderbot/bot'
import { BaileysProvider as Provider } from '@builderbot/provider-baileys'

import flowWelcome from './flows/flowWelcome.js'
import flowEncuesta from './flows/flowEncuesta.js'

import pino from 'pino'

// 👇 FILTRO NIVEL BAJO (stdout / stderr)
const originalStdoutWrite = process.stdout.write.bind(process.stdout)
const originalStderrWrite = process.stderr.write.bind(process.stderr)

process.stdout.write = (chunk, encoding, callback) => {
    const message = chunk.toString()

    if (
        message.includes('Closing session') ||
        message.includes('SessionEntry')
    ) {
        return true // 👈 lo bloquea
    }

    return originalStdoutWrite(chunk, encoding, callback)
}

process.stderr.write = (chunk, encoding, callback) => {
    const message = chunk.toString()

    if (
        message.includes('Closing session') ||
        message.includes('SessionEntry')
    ) {
        return true
    }

    return originalStderrWrite(chunk, encoding, callback)
}


const logger = pino({ level: 'error' })

const PORT = process.env.PORT ?? 3000

const main = async () => {
    const adapterFlow = createFlow([flowWelcome, flowEncuesta])

    const adapterProvider = createProvider(Provider, {
        version: [2,3000,1045969508],
        syncFullHistory: false, // 👈 importante    
        logger        
    })

    const adapterDB = new Database()

    const { handleCtx, httpServer } = await createBot({
        flow: adapterFlow,
        provider: adapterProvider,
        database: adapterDB,
    })

    adapterProvider.server.post(
        '/v1/messages',
        handleCtx(async (bot, req, res) => {
            const { number, message, urlMedia } = req.body
            await bot.sendMessage(number, message, { media: urlMedia ?? null })
            return res.end('sended')
        })
    )

    httpServer(+PORT)
}

main()
    
   
   

  