window.addEventListener("load", () => {
  const header1 = document.querySelector("#initial");
  if (header1) header1.classList.add("fade");
});

const description = document.getElementById("description");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");

const cityYourLocation = document.getElementById("cityYourLocation");
const descriptionYourLocation = document.getElementById(
  "descriptionYourLocation"
);
const temperatureYourLocation = document.getElementById(
  "temperatureYourLocation"
);
const feelsLikeYourLocation = document.getElementById("feelsLikeYourLocation");

const cityCity = document.getElementById("cityCity");
const descriptionCity = document.getElementById("descriptionCity");
const temperatureCity = document.getElementById("temperatureCity");
const feelsLikeCity = document.getElementById("feelsLikeCity");

if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude } = position.coords;
      const { longitude } = position.coords;
      console.log(`https://www.google.pt/maps/@${latitude},${longitude}`);

      if (document.querySelector("#map")) {
        const map = L.map("map").setView([latitude, longitude], 13);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);

        async function onMapCLick(e) {
          const latitude = e.latlng.lat;
          const longitude = e.latlng.lng;
          try {
            const response = await axios.get(
              `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=832cee4455fdae0c7df6c5275fcbc09b`
            );
            const result = response.data;
            const _description = result.weather[0].description;
            const { temp: _temperature, feels_like: _feelsLike } = result.main;
            description.innerHTML = `Description: ${_description}`;
            temperature.innerHTML = `Temperature: ${_temperature}`;
            feelsLike.innerHTML = `Feels Like: ${_feelsLike}`;
          } catch (error) {
            console.log(error.message);
          }
        }
        map.on("click", onMapCLick);
      } else if (document.querySelector("#location")) {
        async function yourLocation() {
          try {
            const response = await axios.get(
              `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=832cee4455fdae0c7df6c5275fcbc09b`
            );
            const result = response.data;
            const _description = result.weather[0].description;
            const _city = result.name;
            const { temp: _temperature, feels_like: _feelsLike } = result.main;
            descriptionYourLocation.innerHTML = `Description: ${_description}`;
            cityYourLocation.innerHTML = `City: ${_city}`;
            temperatureYourLocation.innerHTML = `Temperature: ${_temperature}`;
            feelsLikeYourLocation.innerHTML = `Feels Like: ${_feelsLike}`;
          } catch (error) {
            console.log(error.message);
          }
        }
        yourLocation();
      } else if (document.querySelector("#cities")) {
        const form = document.querySelector("form");
        form.addEventListener("submit", async function (e) {
          e.preventDefault();
          const city = document.querySelector("input[name=city]").value;
          console.log(city);
          async function cities() {
            try {
              const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=832cee4455fdae0c7df6c5275fcbc09b`
              );
              const result = response.data;
              if (!result) throw Error("aaaaaa");
              const main = document.querySelector("#cities");
              const errElement = document.querySelector("#error");

              if (errElement) {
                errElement.remove();

                main.style.display = "";
                main.style.justifyContent = "";
                main.style.alignItems = "";
              }

              main.appendChild(cityCity);
              main.appendChild(descriptionCity);
              main.appendChild(temperatureCity);
              main.appendChild(feelsLikeCity);

              if (!response) throw Error("Invalid country name");
              const _description = result.weather[0].description;
              const _city = result.name;
              const { temp: _temperature, feels_like: _feelsLike } =
                result.main;
              cityCity.innerHTML = `City: ${_city}`;
              descriptionCity.innerHTML = `Description: ${_description}`;
              temperatureCity.innerHTML = `Temperature: ${_temperature}`;
              feelsLikeCity.innerHTML = `Feels Like: ${_feelsLike}`;
            } catch (error) {
              console.log(error.message);
              cityCity.remove();
              descriptionCity.remove();
              temperatureCity.remove();
              feelsLikeCity.remove();
              const existingErr = document.querySelector("#error");

              if (existingErr) {
                existingErr.remove();
              }
              const err = document.createElement("h2");
              err.setAttribute("id", "error");
              if (error.message.includes(404))
                err.innerHTML = `&nbspThe city was not found. Please try again.`;
              const main = document.querySelector("#cities");
              main.appendChild(err);
            }
          }
          cities();
        });
      }
    },
    function () {
      alert("Could not get your position");
    }
  );
}
