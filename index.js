

const input=document.getElementById("cityInput");


const temp=document.querySelector(".temp");
const city=document.querySelector(".city");
const humidity=document.querySelector(".humidity");
const wind=document.querySelector(".wind");
const weatherIcon=document.querySelector(".weather-icon");
async function checkWeather(){
    const cityName=input.value.trim();
    if(cityName==="")
    {
    alert("please enter a city name.");
    return;
    }
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=07c8f73543135b1ad87afbb80b2194bd&units=metric`;
    const response=await fetch(apiurl);
    const data=await response.json();
    if(data.cod!=200)
    {
        alert("city not found");
        input.value=""
        return;
    };
    temp.textContent=data["main"]["temp"]+  "°c";
    city.textContent=data["name"];
    humidity.textContent=data["main"]["humidity"] + "%";
    wind.textContent=data["wind"]["speed"] + " m/s";
    console.log(data.weather[0].main);
    
    
    if(data.weather[0].main== "Clouds")
    {
        weatherIcon.src="images/clouds.png";
    }
    else if(data.weather[0].main== "Clear")
    {
        weatherIcon.src="images/clear.png";
    }
    else if(data.weather[0].main== "Drizzle")
    {
        weatherIcon.src="images/drizzle.png";
    }
    else if(data.weather[0].main== "Mist")
    {
        weatherIcon.src="images/mist.png";
    }
    else if(data.weather[0].main== "Rain")
    {
        weatherIcon.src="images/rain.png";
    }
    else if(data.weather[0].main== "Snow")
    {
        weatherIcon.src="images/snow.png";
    }
}
input.addEventListener("keydown",(e)=>{
    if(e.key==="Enter")
    {
        checkWeather();
    }
    

})  


const searchBtn=document.getElementById("searchBtn");
searchBtn.addEventListener("click",()=>{
    checkWeather();
})

