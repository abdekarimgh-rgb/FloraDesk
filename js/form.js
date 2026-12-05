import { critiquecheckbox, trieAlphabit } from "./filter.js";
import { pagination, messageCritique, statistique } from "./render.js";
import { sauvguarder, sauvguarderId } from "./storage.js"

let fakeId = null;

export function formAjoute() {

    const ajoutePlante = document.getElementById("ajoute-plante")
    ajoutePlante.addEventListener("click", Event => {
        const donnesLocalstorage = JSON.parse(localStorage.getItem("plantesData"))
        const body = document.querySelector("body")

        const parentForm = document.createElement("div")
        parentForm.className = "fixed inset-0 bg-black/50 z-50 flex items-center justify-center"

        const form1 = document.createElement("form")
        form1.id = "form-AJO-MODIF"
        form1.className = " z-3 inset-0 flex flex-col gap-4 w-full h-[100dvh] bg-green-100 border border-green-950 rounded-lg p-4 text-gray-900 overflow-y-auto md:w-[80%] md:max-w-3xl md:h-auto md:max-h-[85vh] md:rounded-lg"
        form1.innerHTML = `
        <h2 class="text-lg font-bold flex gap-1"><img src="assets/image/plus.svg" alt="add">Ajouter une plante</h2>
        <hr class="text-gray-300/50 m-2">
        <div class="flex flex-col gap-2 md:flex-row">
            <div class="flex flex-col flex-1">
                <label for="nameFormAjoute" class="font-semibold">Nom commun :</label>
                <input type="text" name="nameFormAjoute" id="nameFormAjoute" 
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5"
                placeholder="Ex: Menthe Verte">
                <p class="alertName text-red-700"></p>
            </div>
            <div class="flex flex-col flex-1">
                <label for="scientifiqueNameForm" class="font-semibold">Nom scientifique :</label>
                <input type="text" name="scientifiqueNameForm" id="scientifiqueNameForm"
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5"
                placeholder="scientific Name">
                <p class="alertscientifiqueNameForm text-red-700"></p>
            </div>
        </div>

        <div class="flex flex-col gap-2 md:flex-row">
            <div class="flex flex-col flex-1">
                <label for="CategorieForm" class="font-semibold">Catégorie :</label>
                <select name="CategorieForm" id="CategorieForm" 
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                    <option value="">Selectionner...</option>
                </select>
                <p class="alertCategorieForm text-red-700"></p>
            </div>
            <div class="flex flex-col flex-1">
                <label for="expositionForm" class="font-semibold">Exposition :</label>
                <select name="expositionForm" id="expositionForm"
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                    <option value="">Selectionner...</option>
                </select>
                <p class="alertexpositionForm text-red-700"></p>
            </div>
        </div>
        <div class="flex flex-col w-full">
            <label for="wateringForm" class="font-semibold">Besoin en arrosage :</label>
            <select name="wateringForm" id="wateringForm"
            class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                <option value="">Selectionner...</option>
            </select>
            <p class="alertwateringForm text-red-700"></p>
        </div>
        <div class="flex flex-col gap-2 md:flex-row">
            <div class="flex flex-col flex-1">
                <label for="quentiteForm" class="font-semibold">Quantité en stock :</label>
                <input type="number" name="quentiteForm" id="quentiteForm"
                min="0"
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                <p class="alertquentiteForm text-red-700"></p>
            </div>
            <div class="flex flex-col flex-1">
                <label for="prixForm" class="font-semibold">Price :</label>
                <input type="text" name="prixForm" id="prixForm"
                placeholder=""
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                <p class="alertprixForm text-red-700"></p>
            </div>
        </div>
        <div class="flex flex-col w-full">
            <label for="URLImg-form" class="font-semibold">URL de l'image :</label>
            <input type="text" name="URLImg-form" id="URLImg-form"
            placeholder="https://images.unsplash.com/..."
            class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
            <p class="alertURLImg text-red-700"></p>
        </div>
        <p id="statusOperation" class="none text-green-600 border border-green-500 rounded-lg"></p>
        <hr class="text-gray-300/50 m-2">
        <div class="flex gap-2">
            <button type="button" id="AnnulerForm"
            class="flex border px-6 text-gray-900 p-1.5 rounded-lg font-semibold items-center justify-center cursor-pointer hover:bg-green-300">Annuler</button>
            <button id="EnregestrerForm"
            type="submit"
            class="flex flex-1 bg-amber-700 p-1.5 rounded-lg font-semibold items-center justify-center text-green-50 cursor-pointer hover:bg-green-900">Enregestrer</button>
        </div>
        `
        body.appendChild(parentForm)
        parentForm.append(form1)
        replisSelectFom()

        const annuler = document.getElementById("AnnulerForm")
        annuler.addEventListener("click", e => {
            e.preventDefault()
            parentForm.remove()
        });

        form1.addEventListener('submit', event => {
            event.preventDefault()
            if (validationFOrm() === false) return;

            const newPlate = recuperationObjet()

            donnesLocalstorage.unshift(newPlate)
            console.log(donnesLocalstorage)
            
            sauvguarder(donnesLocalstorage)
            pagination(donnesLocalstorage, 1)
            statistique(donnesLocalstorage)
            trieAlphabit(donnesLocalstorage)
            critiquecheckbox(donnesLocalstorage)
            messageCritique()

            const statusOperation = document.getElementById('statusOperation')
            statusOperation.textContent = "Element a ete ajoute avec succes"
            setTimeout(() => {
                statusOperation.textContent = ""
            }, 3000)
            form1.reset()
        })
    })
}


function validationFOrm() {
    const name = document.getElementById("nameFormAjoute")
    const scientificName = document.getElementById('scientifiqueNameForm')
    const category = document.getElementById("CategorieForm")
    const exposition = document.getElementById("expositionForm")
    const watering = document.getElementById("wateringForm")
    const quantity = document.getElementById("quentiteForm")
    const price = document.getElementById("prixForm")
    const image = document.getElementById("URLImg-form")

    const alertName = document.querySelector(".alertName")
    const regexName = /^[a-zA-ZÀ-ÿ\s-]{3,}$/

    if (!regexName.test(name.value)) {
        alertName.textContent = "Le nom doit contient plus de 2 caracteres"
        return false
    }
    else {
        alertName.textContent = ""
    }


    const alertscientifiqueNameForm = document.querySelector(".alertscientifiqueNameForm")
    const regexscientifiaueName = /^[a-zA-Z\s-]{3,}$/

    if (!regexscientifiaueName.test(scientificName.value)) {
        alertscientifiqueNameForm.textContent = "Le nom doit contient plus de 2 caracteres"
        return false
    }
    else {
        alertscientifiqueNameForm.textContent = ""
    }

    const alertCategorieForm = document.querySelector(".alertCategorieForm")
    if (category.value === "") {
        alertCategorieForm.textContent = "Veuillez selectionner une catégorie"
        return false
    }
    else {
        alertCategorieForm.textContent = ""
    }

    const alertexpositionForm = document.querySelector(".alertexpositionForm")
    if (exposition.value === "") {
        alertexpositionForm.textContent = "Veuillez selectionner une exposition"
        return false
    }
    else {
        alertexpositionForm.textContent = ""
    }

    const alertwateringForm = document.querySelector(".alertwateringForm")
    if (watering.value === "") {
        alertwateringForm.textContent = "Veuillez selectionner une watering"
        return false
    }
    else {
        alertwateringForm.textContent = ""
    }

    //la quantite number deja;

    const alertprixForm = document.querySelector(".alertprixForm")
    const regexPrice = /^\d+(\.\d{1,2})?$/
    if (!regexPrice.test(price.value)) {
        alertprixForm.textContent = "Veuillez saisir un prix validé"
        return false
    }
    else {
        alertprixForm.textContent = ""
    }

    const regexURLimg = /^https?:\/\/.+/
    const alertURLImg = document.querySelector(".alertURLImg")
    if (!image.value === "" && !regexURLimg.test(image.value)) {
        alertURLImg.textContent = "Veuillez entre un URL image valide"
        return false
    }
    else {
        alertURLImg.textContent = ""
    }
    return true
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
    const image = document.getElementById("URLImg-form").value.trim()

    let newId = null
    if (fakeId === null) {
        const nmbr = JSON.parse(localStorage.getItem("saveId"))
        sauvguarderId(nmbr + 1)
        newId = `plt-${nmbr + 1}`
    }
    else {
        newId = fakeId;
    }

    const objet = {
        id: newId,
        name: name,
        scientificName: scientificName,
        category: category,
        exposition: exposition,
        watering: watering,
        quantity: quantity,
        price: price,
        image: image
    }

    if (objet.id === null || objet.name === "" || objet.scientificName === "" || objet.category === "" || objet.exposition === "" || objet.watering === "" || objet.quantity === "" || objet.price === ""
        
    ) {
        return false
    }
    return objet
}

function replisSelectFom() {
    const donnesLocalstorage = JSON.parse(localStorage.getItem("plantesData"))
    const category = document.getElementById("CategorieForm")
    const exposition = document.getElementById("expositionForm")
    const watering = document.getElementById("wateringForm")

    const option1 = donnesLocalstorage.map(Element => {
        return Element.category
    })
    const cat = new Set(option1)
    cat.forEach(Element => {
        const option = document.createElement("option")
        option.value = Element
        option.textContent = Element
        category.appendChild(option)
    })

    const option2 = donnesLocalstorage.map(Element => {
        return Element.exposition
    })
    const expos = new Set(option2)
    expos.forEach(Element => {
        const option = document.createElement("option")
        option.value = Element
        option.textContent = Element
        exposition.appendChild(option)
    })

    const option3 = donnesLocalstorage.map(Element => {
        return Element.watering
    })
    const water = new Set(option3)
    water.forEach(Element => {
        const option = document.createElement("option")
        option.value = Element
        option.textContent = Element
        watering.appendChild(option)
    })
}

function replisageForModif(card) {
    document.getElementById("nameFormAjoute").value = card.name
    document.getElementById('scientifiqueNameForm').value = card.scientificName
    document.getElementById("CategorieForm").value = card.category
    document.getElementById("expositionForm").value = card.exposition
    document.getElementById("wateringForm").value = card.watering
    document.getElementById("quentiteForm").value = card.quantity
    document.getElementById("prixForm").value = card.price
    document.getElementById("URLImg-form").value = card.image
}

//modification

export function modifier() {
    
    const container = document.getElementById("container")
    container.addEventListener('click', event => {
        const donnesLocalstorage = JSON.parse(localStorage.getItem("plantesData"))
        const btnModifier = event.target.closest(".btnModiffer")
        if (btnModifier) {
            const id = btnModifier.dataset.id

            fakeId = id

            const card = donnesLocalstorage.find(Element => {
                return Element.id === id
            })

            const body = document.querySelector("body")

            const parentForm = document.createElement("div")
            parentForm.className = "fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
            const form2 = document.createElement("form")
            form2.id = "form-MODIF"
            form2.className = " z-3 inset-0 flex flex-col gap-4 w-full h-[100dvh] bg-green-100 border border-green-950 rounded-lg p-4 text-gray-900 overflow-y-auto  md:w-[80%] md:max-w-3xl md:h-auto md:max-h-[85vh]"
            form2.innerHTML = `
        <h2 class="text-lg font-bold flex gap-1"><img src="assets/image/plus.svg" alt="add">Modification d'une plante</h2>
        <hr class="text-gray-300/50 m-2">
        <div class="flex flex-col gap-2 md:flex-row">
            <div class="flex flex-col flex-1">
                <label for="nameFormAjoute" class="font-semibold">Nom commun :</label>
                <input type="text" name="nameFormAjoute" id="nameFormAjoute" 
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5"
                placeholder="Ex: Menthe Verte">
                <p class="alertName text-red-700"></p>
            </div>
            <div class="flex flex-col flex-1">
                <label for="scientifiqueNameForm" class="font-semibold">Nom scientifique :</label>
                <input type="text" name="scientifiqueNameForm" id="scientifiqueNameForm"
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5"
                placeholder="scientific Name">
                <p class="alertscientifiqueNameForm text-red-700"></p>
            </div>
        </div>

        <div class="flex flex-col gap-2 md:flex-row">
            <div class="flex flex-col flex-1">
                <label for="CategorieForm" class="font-semibold">Catégorie :</label>
                <select name="CategorieForm" id="CategorieForm" 
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                    <option value="">Selectionner...</option>
                </select>
                <p class="alertCategorieForm text-red-700"></p>
            </div>
            <div class="flex flex-col flex-1">
                <label for="expositionForm" class="font-semibold">Exposition :</label>
                <select name="expositionForm" id="expositionForm"
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                    <option value="">Selectionner...</option>
                </select>
                <p class="alertexpositionForm text-red-700"></p>
            </div>
        </div>
        <div class="flex flex-col w-full">
            <label for="wateringForm" class="font-semibold">Besoin en arrosage :</label>
            <select name="wateringForm" id="wateringForm"
            class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                <option value="">Selectionner...</option>
            </select>
            <p class="alertwateringForm text-red-700"></p>
        </div>
        <div class="flex flex-col gap-2 md:flex-row">
            <div class="flex flex-col flex-1">
                <label for="quentiteForm" class="font-semibold">Quantité en stock :</label>
                <input type="number" name="quentiteForm" id="quentiteForm"
                min="0"
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                <p class="alertquentiteForm text-red-700"></p>
            </div>
            <div class="flex flex-col flex-1">
                <label for="prixForm" class="font-semibold">Price :</label>
                <input type="text" name="prixForm" id="prixForm"
                placeholder=""
                class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
                <p class="alertprixForm text-red-700"></p>
            </div>
        </div>
        <div class="flex flex-col w-full">
            <label for="URLImg-form" class="font-semibold">URL de l'image :</label>
            <input type="text" name="URLImg-form" id="URLImg-form"
            placeholder="https://images.unsplash.com/..."
            class="border border-gray-400 bg-green-200 rounded-lg p-1.5">
            <p class="alertURLImg text-red-700"></p>
        </div>
        <p id="statusOperation" class=" text-green-600 border border-green-500 rounded-lg"></p>
        <hr class="text-gray-300/50 m-2">
        <div class="flex gap-2">
            <button id="AnnulerForm"
            type="button"
            class="flex border px-6 text-gray-900 p-1.5 rounded-lg font-semibold items-center justify-center cursor-pointer hover:bg-green-300">Annuler</button>
            <button id="EnregestrerForm"
            type="submit"
            class="flex flex-1 bg-amber-700 p-1.5 rounded-lg font-semibold items-center justify-center text-green-50 cursor-pointer hover:bg-green-900">Enregestrer</button>
        </div>
        `
            body.appendChild(parentForm)
            parentForm.append(form2)
            replisSelectFom()

            const annuler = document.getElementById("AnnulerForm")
            annuler.addEventListener("click", e => {
                e.preventDefault()
                parentForm.remove()
                fakeId = null
            });
            replisageForModif(card)

            form2.addEventListener("submit", event => {
                event.preventDefault()

                if(validationFOrm() === false) return;

                const cardModifier = recuperationObjet()
                
                if (cardModifier) {
                    const newDonnesModif = donnesLocalstorage.map(Element => {
                        if (Element.id === fakeId) {
                            return cardModifier
                        }
                        else {
                            return Element
                        }
                    })
                    form2.reset()
                    fakeId = null;
                    const statusOperation = document.getElementById('statusOperation')
                    statusOperation.textContent = "Modification ajoute avec succes"
                    setTimeout(() => {

                        statusOperation.textContent = ""
                    }, 3000)
                    pagination(newDonnesModif, 1)
                    trieAlphabit(newDonnesModif)
                    critiquecheckbox(newDonnesModif)
                    
                    //renderPlantes(newDonnesModif)
                    sauvguarder(newDonnesModif)
                    messageCritique()
                }
            })
        }
    })
}