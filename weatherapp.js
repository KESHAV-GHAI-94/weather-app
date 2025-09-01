let cityname = document.querySelector(".city");
let citytime = document.querySelector(".ctime");
let w_for= document.querySelector(".weather_forecast");
let w_icon = document.querySelector(".weather_icon");
let w_temp = document.querySelector(".weather_temp");
let w_min = document.querySelector(".temp_min");
let w_max = document.querySelector(".temp_max");

let w_feels_like= document.querySelector(".feels_like");
let w_humidity= document.querySelector(".humidity");
let w_wind = document.querySelector(".wind");
let w_pressure= document.querySelector(".pressure");
// city search input
let city__input = document.querySelector(".location_search");
// getting country name from country code
const getcountryname = (countrycode)=>{
    return new Intl.DisplayNames([countrycode],{type:'region'}).of(countrycode);
}
const get_time =(dt)=>{
var curdate = new Date(dt*1000);
console.log(curdate);
const options={
    weekday:"long",
    year:"numeric",
    month:"long",
    day:"numeric",
    hour:"numeric",
    minute:"numeric",
}
const formatter = new Intl.DateTimeFormat("en-US",options);
return formatter.format(curdate);
}
// default city
let city = "Mohali";
// adding event listener to input box
city__input.addEventListener("submit",(e)=>{
    e.preventDefault();
    let cityname = document.querySelector(".cityInput");
    console.log(cityname.value);
    city = cityname.value;
    getweather_data();
    cityname.value="";
});
// fecthing data from api and putting into user interface
const getweather_data= async ()=>{
    const weatherurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=785f15b401e4206d67eb12de4cb624d8`;
    try{
    const res = await fetch(weatherurl);
    const data = await res.json();
    console.log(data);
    const {main,name,weather,wind,sys,dt}= data;
    //putting city name and country name
    cityname.innerHTML = `${name},${getcountryname(sys.country)}`;
    //putting date and time
    citytime.innerHTML = get_time(dt);
    //putting weather forecast icon
    w_for.innerHTML = weather[0].main;
    w_icon.innerHTML=`<img src=https://openweathermap.org/img/wn/${weather[0].icon}@4x.png>`;
    
    // weather temperature
    w_temp.innerHTML=`${main.temp}&#176`;
    // min temp
    w_min.innerHTML=`MIN: ${main.temp_min.toFixed()}&#176`;
    // max temp
    w_max.innerHTML=`MAX: ${Math.ceil(main.temp_max).toFixed()}&#176`;
    // WEATHER DETAILS FULFILL
    // feels like
    w_feels_like.innerHTML =`${main.feels_like.toFixed(2)}&#176`;
    //humidity
    w_humidity.innerHTML =`${main.humidity}%`;
    // wind speed
    w_wind.innerHTML =`${wind.speed}m/s`;
    // pressure
    w_pressure.innerHTML =`${main.pressure}hPa`;


    }catch(error){
        console.log("error");
    }
}
document.body.addEventListener("load", getweather_data());