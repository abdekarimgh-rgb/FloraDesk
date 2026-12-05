export function sauvguarder(data){
    localStorage.setItem("plantesData", JSON.stringify(data))
}

export function sauvguarderId(id){
    localStorage.setItem("saveId", JSON.stringify(id))
}

export function sauvgarderMeteo(villeMeteo){
    localStorage.setItem("meteo", JSON.stringify(villeMeteo))
}

export function sauvgarderVille(ville){
    localStorage.setItem("ville", JSON.stringify(ville))
}