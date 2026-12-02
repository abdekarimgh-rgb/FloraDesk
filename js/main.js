import { formAjoute, modifier } from "./form.js";
import { renderPlantes, suppression } from "./render.js";
import { getPlantes } from "./plantes.js";
import { filter } from "./filter.js";
import { trieAlphabit } from "./filter.js";

const data = await getPlantes()
renderPlantes(data)
formAjoute()
modifier()
suppression()
filter(data)
trieAlphabit(data)

