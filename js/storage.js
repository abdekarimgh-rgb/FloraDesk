export function sauvguarder(data){
    localStorage.setItem("plantesData", JSON.stringify(data))
}

export function sauvguarderId(id){
    localStorage.setItem("saveId", JSON.stringify(id))
}