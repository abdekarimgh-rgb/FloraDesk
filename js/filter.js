import { renderPlantes } from "./render.js"

function remplisFilter() {
    const donnesLocalstorage = JSON.parse(localStorage.getItem("plantesData"))
    const option1 = donnesLocalstorage.map(Element => {
        return Element.category
    })
    const categories = document.getElementById("categories")
    const cat = new Set(option1)
    console.log(cat)
    cat.forEach(Element => {
        const option = document.createElement("option")
        option.value = Element
        option.textContent = Element
        categories.appendChild(option)
    })
}


export function filter(data) {
    remplisFilter()
    const searchName = document.getElementById("searchName")
    const categories = document.getElementById("categories")

    function apliqueFilter() {

        const sershValue = searchName.value.toLowerCase().trim()

        const filterValue = data.filter(Element => {
            const sersh = Element.name.toLowerCase().includes(sershValue)
            const filter = categories.value === "Tous" || Element.category === categories.value
            return sersh && filter
        })

        renderPlantes(filterValue)
    }

    searchName.addEventListener("input", apliqueFilter)
    categories.addEventListener("change", apliqueFilter)
}

