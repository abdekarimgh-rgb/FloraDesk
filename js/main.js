import { formAjoute, modifier } from "./form.js";
import { suppression, statistique, pagination, messageCritique } from "./render.js";
import { getPlantes } from "./plantes.js";
import { filter } from "./filter.js";
import { trieAlphabit } from "./filter.js";
import { sershVilleMeteo, lastVille } from "./weather.js";

const data = await getPlantes()

lastVille()
pagination(data, 1)
messageCritique()
formAjoute()
modifier()
suppression()
filter()
trieAlphabit(data)
statistique(data)
sershVilleMeteo()