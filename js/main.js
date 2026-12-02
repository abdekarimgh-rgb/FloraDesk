import { formAjoute, modifier } from "./form.js";
import { renderPlantes, suppression } from "./render.js";
import { getPlantes } from "./plantes.js";

const data = await getPlantes()
renderPlantes(data)
formAjoute()
modifier()
suppression()

