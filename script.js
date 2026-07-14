

const locInput=document.querySelector(`.locInput`)

async function chackWeather() {
  const locationInput=locInput.value;
console.log(locationInput)


const apiKey = "d318a4dfb46d36ea165f29f01e758a20";
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${locationInput}`;


  const respons = await fetch(apiUrl + `&appid=${apiKey}`);
  console.log(apiUrl + `&appid=${apiKey}`);
  var data = await respons.json();


  document.querySelector('.city').innerHTML = data.name;
  document.querySelector('.temp').innerHTML = data.name;
  document.querySelector('#humidity').innerHTML = data.main.humidity
  document.querySelector(".wind").innerHTML = data.wind.speed
  locInput.value=``
}
 chackWeather()