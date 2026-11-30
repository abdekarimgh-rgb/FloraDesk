
async function getPlantes(data){
    const container = document.getElementById("container")
    try{
        container.textContent = "Chargement..."
        const response = await fetch(data)
        if(!response.ok){
            throw new Error(`Erreur de chargement des plantes: ${response.status}`)
        }
    
        return response.json()

    } catch(error){
        console.error(error.message)
        return [];
    }
}