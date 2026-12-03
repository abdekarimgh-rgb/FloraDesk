import { formAjoute, modifier } from "./form.js";
import { renderPlantes, suppression, statistique } from "./render.js";
import { getPlantes } from "./plantes.js";
import { filter } from "./filter.js";
import { trieAlphabit } from "./filter.js";
import { getWeather, sershVilleMeteo } from "./weather.js";

const data = await getPlantes()

renderPlantes(data)
formAjoute()
modifier()
suppression()
filter(data)
trieAlphabit(data)
statistique(data)
// getWeather()
sershVilleMeteo()