
const searchbtn=document.getElementById("searchbtn")
const inputTag=document.getElementById("inputTag")


function getWeather(code){
    if (code <= 1) return { text: "Clear sky", emoji: "☀️" };
            if (code <= 3) return { text: "Cloudy", emoji: "☁️" };
            if (code <= 48) return { text: "Fog", emoji: "🌫️" };
            if (code <= 55) return { text: "Drizzle", emoji: "🌦️" };
            if (code <= 57) return { text: "Freezing drizzle", emoji: "🧊" };
            if (code <= 65) return { text: "Rain", emoji: "🌧️" };
            if (code <= 67) return { text: "Freezing rain", emoji: "🧊" };
            if (code <= 77) return { text: "Snow", emoji: "❄️" };
            if (code <= 82) return { text: "Rain showers", emoji: "🌧️" };
            if (code <= 86) return { text: "Snow showers", emoji: "🌨️" };
            return { text: "Thunderstorm", emoji: "⛈️" };
}



searchbtn.addEventListener("click",acceptcity)
    inputTag.addEventListener("keydown",(e)=>{
        if(e.key==="Enter"){
            acceptcity()
        }
    })
    async function acceptcity() {
 const city=inputTag.value
    if(city.trim().length<=0){
        alert("Add Valid City Name")
        return
    }

    if(!navigator.onLine){
        alert("No internet connection")
        return
    }

    try {
         const response=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`)
    const data=await response.json()
    if(!data.results){
        alert("city not found,check spelling")
        return
    }
    console.log(data)
    

    const lat=data.results[0].latitude
    const lon=data.results[0].longitude
    const weatherResponse=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&forecast_days=5`)
    const weatherdata=await weatherResponse.json()
    console.log(weatherdata)

    const current=weatherdata.current

    document.getElementById("temp").textContent=current.temperature_2m+"°C"

    document.getElementById("cityName").textContent=data.results[0].name

    document.getElementById("humidity").textContent=current.relative_humidity_2m+"%"

    document.getElementById("wind").textContent=current.wind_speed_10m+" km/hr"

    document.getElementById("feels").textContent=current.apparent_temperature+"°C"

    const weather=getWeather(current.weather_code)

    document.getElementById("condition").textContent=weather.text
    document.getElementById("emoji").textContent=weather.emoji


    const forecast= document.getElementById("forecast")
    forecast.innerHTML=""
   

    for (let i = 0; i < weatherdata.daily.time.length; i++) {
         const day=new Date(weatherdata.daily.time[i]+"T00:00").toLocaleDateString("en-US",{weekday:"short"})
        const emojishot=getWeather(weatherdata.daily.weather_code[i])
     forecast.innerHTML+=`<div>
        <div>${day}</div>   
        <div>${emojishot.emoji}</div>
        <div>${weatherdata.daily.temperature_2m_max[i]+"°"}</div> 
        <div>${weatherdata.daily.temperature_2m_min[i]+"°"}</div> 

        </div>`
        
    }

    } catch (error) {
        alert("shot he developer sir no internet or other issues")
    }
  
    }
   
