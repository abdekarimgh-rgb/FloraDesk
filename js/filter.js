import { pagination } from "./render.js"

function remplisFilter() {
    const donnesLocalstorage = JSON.parse(localStorage.getItem("plantesData"))
    const option1 = donnesLocalstorage.map(Element => {
        return Element.category
    })
    const categories = document.getElementById("categories")
    categories.innerHTML=""
    categories.innerHTML = `<option value="Tous">Touts les categories</option>`
    const cat = new Set(option1)
    
    cat.forEach(Element => {
        const option = document.createElement("option")
        option.value = Element
        option.textContent = Element
        categories.appendChild(option)
    })
}


export function filter() {
    remplisFilter()
    const searchName = document.getElementById("searchName")
    const categories = document.getElementById("categories")

    function apliqueFilter() {

        const donnesLocaleStorage = JSON.parse(localStorage.getItem("plantesData"))
        const sershValue = searchName.value.toLowerCase().trim()

        const filterValue = donnesLocaleStorage.filter(Element => {
            
            const sersh = Element.name.toLowerCase().includes(sershValue) || (Element.scientificName).toLowerCase().trim().includes(sershValue)
            const filter = categories.value === "Tous" || Element.category === categories.value
            return sersh && filter
        })

        trieAlphabit(filterValue)
        pagination(filterValue, 1)
    }

    searchName.addEventListener("input", apliqueFilter)
    categories.addEventListener("change", apliqueFilter)
}

export function trieAlphabit(data){
    const trie = document.getElementById("trie")
    trie.addEventListener("change", event=>{
        const value = event.target.value
        if(value === "A-Z"){
            data.sort((a,b) => a.name.localeCompare(b.name))
        }
        else if(value === ("Z-A")){
            data.sort((a,b)=>b.name.localeCompare(a.name))
        }
        else if(value === ("prix croissant")){
            data.sort((a,b)=> a.price - b.price)
        }
        else if(value === ("prix décroissant")){
            data.sort((a,b)=> b.price - a.price)
        }
        else if(value === ("Quantité croissant")){
            data.sort((a,b)=> a.quantity - b.quantity)
        }
        else if(value === ("Quantité décroissant")){
            data.sort((a,b)=> b.quantity - a.quantity)
        }
        else{
            const donnesLocaleStorage = JSON.parse(localStorage.getItem("plantesData"))
            pagination(donnesLocaleStorage, 1)
            return
        }
         pagination(data, 1)
    })
   critiquecheckbox(data)
}

export function critiquecheckbox(data) {
    const critiquecheck = document.getElementById("checkbox_critique")
    critiquecheck.addEventListener("change", event=>{
        const value = critiquecheck.checked
        if(value === true){
            const critiques = data.filter(Element=>{
                return Element.quantity <= 5
            })
            pagination(critiques,1)
        }
        else{
            pagination(data,1)

        }
        filter()
    })
    
}