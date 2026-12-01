import { sauvguarder, sauvguarderId } from "./storage.js"

const PLANTS_URL = "./data/plantes.json"
export async function getPlantes() {

    const donnnesLocalStorage = localStorage.getItem("plantesData")
    console.log(JSON.parse(donnnesLocalStorage))
    const container = document.getElementById("container")

    try {
        container.textContent = "Chargement..."
        if (donnnesLocalStorage === null) {
            const response = await fetch(PLANTS_URL)
            if (!response.ok) {
                throw new Error(`Erreur de chargement des plantes: ${response.status}`)
            }

            const data = await response.json()
            console.log(data.plants)
            sauvguarderId(data.plants.length)
            sauvguarder(data.plants)
            return data.plants
        }
        else{
            return JSON.parse(donnnesLocalStorage)
        }

    } catch (error) {
        console.error(error.message)
        return [];
    }
}