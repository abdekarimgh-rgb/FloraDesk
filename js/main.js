import { formAjoute } from "./form.js";
<<<<<<< Updated upstream
formAjoute()
=======
import { renderPlantes, suppression } from "./render.js";
import { getPlantes } from "./plantes.js";

const data = await getPlantes()
renderPlantes(data)
formAjoute()
suppression()
>>>>>>> Stashed changes
