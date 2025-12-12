let city_name1=document.querySelector("#city");
let btn=document.getElementById("but");
const weather_img=document.querySelector(".weather-icon"); 
const apiKey="576912943c4d3cea174624ed0b82b792";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";




async function checkWeather(city){
    const response=await fetch(apiUrl+city+`&appid=${apiKey}`)
    if(response.status==404){
        document.querySelector(".error").style.display="block"
        document.querySelector(".weather").style.display="none"
    }
    else{


        
   
        let data = await response.json();
        console.log(data)
        document.querySelector(".city").innerHTML=data.name;
        document.querySelector(".temp").innerHTML= Math.round( data.main.temp) + " °C";
        document.querySelector(".humidity").innerHTML=data.main.humidity + " %";
        document.querySelector(".wind").innerHTML=data.wind.speed + "km/h";
    //    if(data.weather[0][1])
        if(data.weather[0].main=="Clouds"){

            weather_img.src="images/clouds.png";
        }
        else if (data.weather[0].main=="Rain"){weather_img.src="images/rain.png";}
        else if (data.weather[0].main=="clear"){weather_img.src="images/clear.png";}
        document.querySelector(".weather").style="display:block"
        document.querySelector(".error").style="display:none"
    }
}

btn.addEventListener("click" ,()=>{
    checkWeather(city_name1.value)
})
