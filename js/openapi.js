

// display sections
const entire_historical_div = document.querySelector('.entire_historical_div');
const historical_radio = document.querySelector('#historical_radio');
const forecast_radio = document.querySelector('#forecast_radio');

const historical_div = document.querySelector('.historical-div');
const forecast_div = document.querySelector('.forecast-div');

const historical_button = document.querySelector('.historical_button');
const forecast_button = document.querySelector('.forecast_button');

// historical button display event listener
historical_button.addEventListener('click', (e) => {
    historical_radio.checked = true;
    historical_div.style.border = "2px solid green";
    forecast_div.style.border = "";
    entire_historical_div.style.display = "block";
    
})

// forecast button display event listener
forecast_button.addEventListener('click', (e) => {
    forecast_radio.checked = true;
    forecast_div.style.border = "2px solid green";
    historical_div.style.border = "";
    entire_historical_div.style.display = "none";
})




async function fetchopenmeteo_historical(params) {
    let url = "https://archive-api.open-meteo.com/v1/archive";
    let param_keys = Object.keys(params);
    for (let i = 0; i < param_keys.length; i++) {
        if (i == 0) {
            url += `?${param_keys[0]}=${params[param_keys[0]]}&`
        } else if (i == param_keys.length -1) {
            url += `${param_keys[i]}=${params[param_keys[i]]}`
        } else {
            url += `${param_keys[i]}=${params[param_keys[i]]}&`
        }
    }
    try {
        let result = await fetch(url);
        
        if (!result.ok) {
            throw new Error (`Error, status code: ${result.status}.`);
        }
        return result
    } catch (error) {
        console.error('Something went wrong: ', error.message);
    }
    
    

};





// create an onclick event listener for the submit button
// if we click, it takes the inputted lat / long and requests with those
// as the parameters.
const btn = document.querySelector('#submit-btn');
btn.addEventListener('click', (e) => {
    //get lat long parameters from input fields
    e.preventDefault();
    let form = document.querySelector('.lat_long_form');
    let lat_input = form.querySelector('#lat');
    let long_input = form.querySelector('#long');

    const lat = lat_input.value;
    const long = long_input.value;
    

    //get start / end dates
    let startDate = document.querySelector('#start-date').value;
    console.log('START DATE: ', startDate);
    console.log('This is TYPEOF STARTDATE: ', typeof startDate);
    let endDate = document.querySelector('#end-date').value;
    console.log('END DATE: ', endDate);


    // create parameters object from lat/long values
    const parameters = {
	latitude: lat,
	longitude: long,
	start_date: startDate,
	end_date: endDate,
	daily: "temperature_2m_mean",
    };
    

    // check if it is historical or forecast call


    // wrap the two fetch calls below in an if / else to check for historical
    // or forecast
    // Historical call asynchronous fetch function we created with parameters
    fetchopenmeteo_historical(parameters)
    .then (response => {
        console.log("This is the response: ", response);
        return response.json();
    })
    .then(data => {
        console.log("This is the data: ", data);
        console.log("Type of data: ", typeof data);
        data.daily.temperature_2m_mean.forEach((temp, index) => {
            const temp_item = document.createElement('li');
            temp_item.textContent += `${index}. ${data.daily.time[index]}: ${temp}`;
            const dataList = document.querySelector('.data-list');
            dataList.appendChild(temp_item);
        })
    })
    .catch(error => {
        console.error("This is the error: ", error);
    });

    // Forecast call asynchronous fetch function with parameters


})

const startDate_input = document.querySelector('#start-date');
const endDate_input = document.querySelector('#end-date');
startDate_input.addEventListener('change', (e) => {
    const selectedDate = e.target.value;
    const header = document.querySelector('.info-h2');
    header.textContent = "These are the dates: "
    header.innerHTML += selectedDate;
})



/*
if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
    },
    (error) => {
      console.error("Error getting location:", error.message);
    }
  );
} else {
  console.error("Geolocation is not supported by this browser.");
}
*/




/*
const url = "https://archive-api.open-meteo.com/v1/archive"
const responses = await fetch(url, params);
const response = responsese[0];
console.log(response);
*/



// test
const parameters = {
	latitude: "12",
	longitude: "34",
	start_date: "2026-11-10",
	end_date: "2026-11-24",
	daily: "temperature_2m_mean",
    };

// call asynchronous fetch function we created with parameters




// function for fetching forecast future API data
async function fetchopenmeteo_future(params) {
    let url = "https://api.open-meteo.com/v1/forecast";
    let param_keys = Object.keys(params);
    for (let i = 0; i < param_keys.length; i++) {
        if (i == 0) {
            url += `?${param_keys[0]}=${params[param_keys[0]]}&`
        } else if (i == param_keys.length -1) {
            url += `${param_keys[i]}=${params[param_keys[i]]}`
        } else {
            url += `${param_keys[i]}=${params[param_keys[i]]}&`
        }
    }
    let result = await fetch(url);
    return result
}