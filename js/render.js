import { sauvguarder } from "./storage.js"
import { trieAlphabit } from "./filter.js"
export function renderPlantes(data) {
    const container = document.getElementById("container")
    if (data.length === 0) {
        container.innerHTML = `
         <div class="col-span-full flex flex-col items-center p-8 text-2xl text-gray-700 border rounded-xl text-center">
            <h2 class="font-bold text-xl">
                <i>Votre inventaire est vide</i>
            </h2>
            <p class="text-lg"> inventaire est vide</p>
        </div>
        `
        return
    }
    const cards = data.map(card => {
        return `
                <article id="${card.id}" class="plantCard relative rounded-xl bg-green-50 shadow-lg hover:scale-101 hover:shadow-amber-950">
            <div class="relative overflow-hidden w-full h-44">
                <img src="${card.image}"
                    alt="${card.scientificName}" class="rounded-xl h-full w-full object-cover bg-gray-200">
                <span class="categorieCard absolute bg-green-600/50 rounded-lg px-2 top-4 left-4 text-gray-100">${card.category}</span>
            </div>
            <div class="p-4 text-gray-900">
                <div>
                    <div>
                        <h3 class="namePlante text-lg font-semibold">${card.name}</h3>
                        <p class="scientificName text-sm text-gray-600">${card.scientificName}</p>
                    </div>
                    <div class="flex justify-between text-slate-900">
                        <span class="exposition rounded-lg px-2 bg-green-600/50">${card.exposition}</span>
                        <span class="exposition rounded-lg px-2 bg-green-600/50">watering: <b>${card.watering}</b></span>
                    </div>
                    
                </div>
                <hr class="text-green-600 m-4">
                <div class="flex justify-between">
                    <div>
                        <p class="EnStock font-semibold text-gray-600">En stock</p>
                        <span class="text-green-900 font-bold">${card.quantity} unités</span>
                    </div>
                    <div>
                        <p class="font-semibold text-gray-600">Prix unitaire</p>
                        <span class="Prix text-green-900 font-bold">${card.price} DH</span>
                    </div>
                    <span class="badgeCritique absolute top-4 right-4 hidden text-green-100 bg-red-700/80 rounded-lg text-center flex items-center px-2"><span class="material-symbols-outlined">error</span>critique</span>
                </div>
                <hr class="text-green-600 m-4">
                <div class="flex justify-between">
                    <div class="flex gap-1 text-gray-800 w-full">
                        <button data-id="${card.id}"
                        class="btnModiffer flex items-center border p-1 px-2 rounded-lg border-gray-600 cursor-pointer hover:bg-green-500"><span class="material-symbols-outlined">edit_square</span> Modifier</button>
                        <button data-id="${card.id}"
                        class="delete flex items-center border p-1 px-2 rounded-lg border-gray-600 cursor-pointer hover:bg-red-500"><span class="material-symbols-outlined">delete</span></button>
                    </div>
                </div>
            </div>
        </article>

        `
    })
    container.innerHTML = ""
    container.innerHTML = cards.join("")
    badgeCritique(data)
}

// supprission

export function suppression() {
    const container = document.getElementById("container")
    container.addEventListener("click", event => {
        const plantSibling = event.target.closest('.delete')
        if (!plantSibling) return;
        if (!confirm("Voulez-vous supprimer cet élément ?")) return
        const id = plantSibling.dataset.id

        const donnesLocalStorage = JSON.parse(localStorage.getItem("plantesData"))

        const position = donnesLocalStorage.findIndex(Element => Element.id === id)
        donnesLocalStorage.splice(position, 1)
        statistique(donnesLocalStorage)
        sauvguarder(donnesLocalStorage)
        trieAlphabit(donnesLocalStorage)
        pagination(donnesLocalStorage, 1)
        messageCritique()
    })
}

function badgeCritique(data) {
    data.forEach(Element => {
        const card = document.getElementById(Element.id)
        const badge = card.querySelector(".badgeCritique")
        if (Element.quantity <= 5) {
            badge.classList.remove("hidden")
        }
        else {
            badge.classList.add("hidden")
        }
    })
}

export function messageCritique() {
    const data = JSON.parse(localStorage.getItem("plantesData"))
    const criticalBanner = document.getElementById("criticalBanner")
    let plantesCritique = data.reduce((total, Q) => {
        if (Q.quantity <= 5) {
            return total + 1
        }
        return total
    }, 0)
    criticalBanner.textContent = `${plantesCritique} plantes en stock critique (quantité inferieur 6)`
}

export function statistique(data) {
    const References = document.getElementById("References")
    const QteTotale = document.getElementById("Qte-totale")
    const ValeurTotale = document.getElementById("Valeur-totale")

    const referNumber = data.reduce((total, element) => {
        if (element.quantity > 0) {
            return total + 1
        }
        return total
    }, 0)

    let Qte = data.reduce((totale, element) => {
        return totale + Number(element.quantity)
    }, 0)

    let chiffreAffaire = data.reduce((totale, element) => {
        return totale + Number(element.price) * Number(element.quantity)
    }, 0)

    References.textContent = referNumber
    QteTotale.textContent = Qte
    ValeurTotale.textContent = chiffreAffaire
}


export function pagination(data, pageActuelle) {
    const limite = 8;
    const start = (pageActuelle - 1) * limite
    const end = start + limite;
    const dataPagini = data.slice(start, end)

    renderPlantes(dataPagini)

    const pagine = document.querySelector(".pagination")

    const tabIndex = [...Array(Math.ceil(data.length / limite)).keys()]

    const paginAfficher = tabIndex.map(elemnet => {
        let color = ""
        const active = pageActuelle === elemnet + 1 ? color = "bg-green-700" : color = "bg-green-300"
        return `<li class="page ${color} rounded-lg p-3 cursor-pointer" data-page="${elemnet + 1}">${elemnet + 1}</li>`
    })


    pagine.innerHTML = ""
    pagine.innerHTML = paginAfficher.join("")
    catchNUmberPage()
    function catchNUmberPage() {
        pagine.addEventListener("click", event => {
            event.stopPropagation();

            const page = event.target.closest(".page")
            if (!page) return;
            const number = Number(page.dataset.page)
            pagination(data, number)
        })
    }
}