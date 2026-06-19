export const setRandomDelay = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const simulateTyping = async (provider, jid) => {
    //const jid = ctx?.key?.remoteJid;
    if (!provider || !jid) return; // Evita errores si faltan datos

    const delay = setRandomDelay(2000, 4200); // Entre 2s y 4.2s

    console.log(`Simulando escritura por ${delay}ms...`);
    
    await provider.vendor.sendPresenceUpdate("composing", jid);
    await new Promise(resolve => setTimeout(resolve, delay));
    await provider.vendor.sendPresenceUpdate("paused", jid);
};

export default { setRandomDelay, simulateTyping };