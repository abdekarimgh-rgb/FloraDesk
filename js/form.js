export function formAjoute() {
    const ajoutePlante = document.getElementById("ajoute-plante")
    ajoutePlante.addEventListener("click", Event => {
        const body = document.querySelector("body")
        const form = document.createElement("form")
        form.id = "form-AJO-MODIF"
        form.className = "fixed z-3 left-[50%] top-50 flex flex-col gap-4 w-auto max-w-60vw bg-green-100 border border-green-950 rounded-lg p-4 text-gray-900"
        form.innerHTML = `
        <h2 class="text-lg font-bold flex gap-1"><img src="assets/image/plus.svg" alt="add">Ajouter une plante</h2>
        <hr class="text-gray-300/50 m-2">
        <div class="flex flex-col gap-2 md:flex-row">
            <div class="flex flex-col">
                <label for="nameFormAjoute" class="font-semibold">Nom commun :</label>
                <input type="text" name="nameFormAjoute" id="nameFormAjoute" 
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5"
                placeholder="Ex: Menthe Verte">
            </div>
            <div class="flex flex-col">
                <label for="scientifiqueNameForm" class="font-semibold">Nom scientifique :</label>
                <input type="text" name="scientifiqueNameForm" id="scientifiqueNameForm"
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5"
                placeholder="scientific Name">
            </div>
        </div>

        <div class="flex flex-col gap-2 md:flex-row">
            <div class="flex flex-col flex-1">
                <label for="CategorieForm" class="font-semibold">Catégorie :</label>
                <select name="CategorieForm" id="CategorieForm" 
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                    <option value="">Selectionner...</option>
                </select>
            </div>
            <div class="flex flex-col flex-1">
                <label for="expositionForm" class="font-semibold">Exposition :</label>
                <select name="expositionForm" id="expositionForm"
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                    <option value="">Selectionner...</option>
                </select>
            </div>
        </div>
        <div class="flex flex-col">
            <label for="wateringForm" class="font-semibold">Besoin en arrosage :</label>
            <select name="wateringForm" id="wateringForm"
            class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                <option value="Selectionner..."></option>
            </select>
        </div>
        <div class="flex flex-col gap-2 md:flex-row">
            <div class="flex flex-col flex-1">
                <label for="quentiteForm" class="font-semibold">Quantité en stock :</label>
                <input type="number" name="quentiteForm" id="quentiteForm"
                min="0"
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
            </div>
            <div class="flex flex-col flex-1">
                <label for="prixForm" class="font-semibold">Quantité en stock :</label>
                <input type="text" name="prixForm" id="prixForm"
                placeholder=""
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
            </div>
        </div>
        <div class="flex flex-col">
            <label for="URLImg-form" class="font-semibold">URL de l'image :</label>
            <input type="text" name="URLImg-form" id="URLImg-form"
            placeholder="https://images.unsplash.com/..."
            class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
        </div>
        <hr class="text-gray-300/50 m-2">
        <div class="flex gap-2">
            <button id="AnnulerForm"
            class="flex border px-6 text-gray-900 p-1.5 rounded-lg font-semibold items-center justify-center cursor-pointer hover:bg-green-300">Annuler</button>
            <button id="EnregestrerForm"
            type="submit"
            class="flex flex-1 bg-amber-700 p-1.5 rounded-lg font-semibold items-center justify-center text-green-50 cursor-pointer hover:bg-green-900">Enregestrer</button>
        </div>
        `
        body.appendChild(form)
    })

    const annuler = document.getElementById("AnnulerForm")
    annuler.addEventListener('click', event => {
        event.preventDefault()
        const form = document.querySelector('form-AJO-MODIF')
        form.remove()
    })
}



//recuperation plant

export function recuperationObjet() {
    const name = document.getElementById("nameFormAjoute").value.trim()
    const scientificName = document.getElementById('scientifiqueNameForm').value.trim()
    const category = document.getElementById("CategorieForm").value
    const exposition = document.getElementById("expositionForm").value
    const watering = document.getElementById("wateringForm").value
    const quantity = document.getElementById("quentiteForm").value
    const price = document.getElementById("prixForm").value.trim()
    const image = document.getElementById("URLImg-form")


    const objet = {
        //"id": "plt-006",
        name: name,
        scientificName: scientificName,
        category: category,
        exposition: exposition,
        watering: watering,
        quantity: quantity,
        price: price,
        image: image
    }
    return objet;
}