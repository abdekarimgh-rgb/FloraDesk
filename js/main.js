import { formAjoute, modifier } from "./form.js";
import { renderPlantes, suppression, statistique } from "./render.js";
import { getPlantes } from "./plantes.js";
import { filter } from "./filter.js";

const data = await getPlantes()

renderPlantes(data)
formAjoute()
modifier()
suppression()
filter(data)
<<<<<<< Updated upstream

=======
trieAlphabit(data)
statistique(data)
>>>>>>> Stashed changes
