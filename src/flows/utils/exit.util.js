import { addKeyword, EVENTS } from '@builderbot/bot'



const exit= addKeyword(EVENTS.ACTION,{})
    .addAction(async (ctx, {extensions,provider,endFlow}) => {
        try {
            console.log(`Ejecutando exit flow `);
            return endFlow(); 
        } catch (e) {
            await postSlack({
                text: `Error en el FLOW timeoutFlow: ${e.message}`
            });
            console.error(chalk.red.bold("Error en el flujo timeoutFlow"), e.message)
        }
    });
