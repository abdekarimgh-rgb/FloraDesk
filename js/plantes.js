const PLANTS_URL = "./data/plantes.json"
export async function getPlantes(){
    const container = document.getElementById("container")
    try{
        container.textContent = "Chargement..."
        const response = await fetch(PLANTS_URL)
        if(!response.ok){
            throw new Error(`Erreur de chargement des plantes: ${response.status}`)
        }
        const data = await response.json()
        console.log(data.plants)
    
        return data.plants

    } catch(error){
        console.error(error.message)
        return {};
    }
}