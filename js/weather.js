// https://api.open-meteo.com/v1/elevation?latitude=45.5354&longitude=12.2305

export async function getWeather(city) {

    let URL_weather = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`

    const status = document.getElementById("status")
    try {
        status.textContent = "Chargement..."
        const response = await fetch(URL_weather)
        if (!response.ok) {
            throw new Error(`Erreur de chargement metéo: ${response.status}`)
        }

        const data = await response.json()
        if (data.results.length === 0 || !data.results) {
            throw new Error("ville introvable")
        }

        console.log("data :", data.results)
        const result = data.results[0]

        const latitude = result.latitude
        const longitude = result.longitude

        const resMetio = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m,weather_code`)
        if (!resMetio.ok) {
            throw new Error("Error fetch res metéo :", resMetio.status)
        }
        const meteo = await resMetio.json()
        console.log("resMetio:", resMetio)
        console.log("meteo :", meteo)
        return meteo

    } catch (error) {
        console.error(error.message)
        console.log("feild loading api weather")
        return [];
    }
}

export function sershVilleMeteo() {
    const searchMeteo = document.getElementById("searchMeteo")
    const Actualiser = document.getElementById("Actualiser")
    const weather = document.getElementById("weather")

    Actualiser.addEventListener("click", async event => {
        const city = searchMeteo.value.toLowerCase().trim()
        console.log("test")
        const weatherCity = await getWeather(city)
        const current = weatherCity.current
        console.log(current)
        if(current){
        const temperature = current.temperature_2m
        const vent = current.wind_speed_10m
        const precipitation = current.precipitation
        const code = current.weather_code

            conseilEntretien(precipitation, temperature)

        document.getElementById("ville").textContent = city.toUpperCase()
        document.getElementById("temperature").textContent= `${temperature} °C`
        document.getElementById("status").textContent = ""
        document.getElementById("vent").textContent = `💨 Vent :${vent}km/h`
        document.getElementById("Precip").textContent = `💧 Précip. :${precipitation} mm`}
    })
}

function conseilEntretien(precipitation, temperature){
    const conseilMeteo = document.getElementById("conseilMeteo")

    if(precipitation >= 1){
        conseilEntretien.textContent = "Risque de pluie : réduire l'arrosage extérieur"
    }
    else if(temperature >= 35){
        conseilEntretien.textContent = "Forte chaleur : surveiller l'hydratation des plantes."
    }
    else if(temperature >= 30){
        conseilEntretien.textContent = "temperature élevée: vérifier régulièrement l'humidité du sol."
    }
    else{
        conseilMeteo.textContent = "météo favorable."
    }
    
}