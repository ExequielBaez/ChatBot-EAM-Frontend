import dayjs from "dayjs"
import utc from "dayjs/plugin/utc.js"
import timezone from "dayjs/plugin/timezone.js"

dayjs.extend(utc);
dayjs.extend(timezone);


export const getSaludo = () => {
    const hora = dayjs().tz("America/Argentina/Buenos_Aires").hour();
    console.log("Hora en Argentina:", hora); 

    if (hora >= 6 && hora < 12) {        
        return "¡Buenos días";
    } else if (hora >= 12 && hora < 20) {
        return "¡Buenas tardes";
    } else {
        return "¡Buenas noches";
    }
};

export default { getSaludo };
