

// display sections
const entire_historical_div = document.querySelector('.entire_historical_div');
const entire_forecast_div = document.querySelector('.entire_forecast_div');
const historical_radio = document.querySelector('#historical_radio');
const forecast_radio = document.querySelector('#forecast_radio');

const historical_div = document.querySelector('.historical-div');
const forecast_div = document.querySelector('.forecast-div');

const historical_button = document.querySelector('.historical_button');
const forecast_button = document.querySelector('.forecast_button');

const historical_nav_link = document.querySelector('#historical_nav_link');
const forecast_nav_link = document.querySelector('#forecast_nav_link');

const forecast_indicator_div = document.querySelector('.forecast_indicator_div');
const historical_indicator_div = document.querySelector('.historical_indicator_div');

// prevent default action on nav links
historical_nav_link.addEventListener('click', (e) => {
    e.preventDefault();
    entire_forecast_div.style.display = "none";
    entire_historical_div.style.display = "block";
    forecast_indicator_div.style.display = "none";
    historical_indicator_div.style.display = "block";
    
})

forecast_nav_link.addEventListener('click', (e) => {
    e.preventDefault();
    entire_historical_div.style.display = "none";
    entire_forecast_div.style.display = "block";
    historical_indicator_div.style.display = "none";
    forecast_indicator_div.style.display = "block";

})





/*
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
*/




// ----------------Historical Section below--------------------------------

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


//  ------------- input event listeners and checks -----------------
// historical form input checks

// historical lat
let historical_form = entire_historical_div.querySelector('.lat_long_form');
let hlat_input = historical_form.querySelector('#lat');
let hlong_input = historical_form.querySelector('#long');
hlat_input.addEventListener('change', (e) => {
    const min = Number(hlat_input.min);
    const max = Number(hlat_input.max);
    const value = Number(hlat_input.value);

    if (hlat_input.value === "") return;
    if (value > max) hlat_input.value = max;
    if (value < min) hlat_input.value = min;
});


// historical long
hlong_input.addEventListener('change', (e) => {
    const min = Number(hlong_input.min);
    const max = Number(hlong_input.max);
    const value = Number(hlong_input.value);

    if (hlong_input.value === "") return;
    if (value > max) hlong_input.value = max;
    if (value < min) hlong_input.value = min;
});

// forecast form input checks

//forecast lat
let forecast_form = entire_forecast_div.querySelector('.lat_long_form');
let flat_input = forecast_form.querySelector('#flat');
let flong_input = forecast_form.querySelector('#flong');
flat_input.addEventListener('change', (e) => {
    const min = Number(flat_input.min);
    const max = Number(flat_input.max);
    const value = Number(flat_input.value);

    if (flat_input.value === "") return;
    if (value > max) flat_input.value = max;
    if (value < min) flat_input.value = min;
})

//forecast long
flong_input.addEventListener("change", (e) => {
    const min = Number(flong_input.min);
    const max = Number(flong_input.max);
    const value = Number(flong_input.value);

    if (flong_input.value === "") return;
    if (value > max) flong_input.value = max;
    if (value < min) flong_input.value = min;
})





// create an onclick event listener for the submit button
// if we click, it takes the inputted lat / long and requests with those
// as the parameters.
const btn = document.querySelector('#historical-submit-btn');
btn.addEventListener('click', (e) => {
    //get lat long parameters from input fields
    e.preventDefault();
    let form = document.querySelector('.lat_long_form');
    let lat_input = form.querySelector('#lat');
    let long_input = form.querySelector('#long');

    const lat = lat_input.value;
    const long = long_input.value;

    // check for invalid lat / long inputs
    const herror_p = entire_historical_div.querySelector('.fieldset-p');
    herror_p.textContent = "";
    if (lat === "" || long === "") {
        herror_p.textContent = "Error: Please type inputs for lat/long."
        return;
    }
    

    //get start / end dates
    let startDate = document.querySelector('#start-date').value;
    let endDate = document.querySelector('#end-date').value;

    // check for invalid dates
    function hcompareDates() {
        if (endDate > startDate) return true;
        else return false;
    }
    if (!hcompareDates()) {
        herror_p.textContent = `Error: Please put an end date that is later than
                                the start date.`
        return;     // if endDate is equal to or sooner than startDate
                    // then we just return and cancel the button click
    }


    // create parameters object from lat/long values and start/end date values
    const parameters = {
	latitude: lat,
	longitude: long,
	start_date: startDate,
	end_date: endDate,
	daily: "temperature_2m_mean",
    };
    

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
        const dataList = document.querySelector('.data-list');
        dataList.innerHTML = "";
        data.daily.temperature_2m_mean.forEach((temp, index) => {
            const temp_item = document.createElement('li');
            temp_item.textContent += `${index}. Date(YY-MM-DD): ${data.daily.time[index]}, Temperature: ${temp}(C°)`;
            dataList.appendChild(temp_item);
        })
    })
    .catch(error => {
        console.error("This is the error: ", error);
    });
    

    const startDate_input = document.querySelector('#start-date');
    const endDate_input = document.querySelector('#end-date');
    let startDateValue = startDate_input.value;
    let endDateValue = endDate_input.value;
    let hinfo_div = document.querySelector('.hinfo-div');
    let info_h4 = hinfo_div.querySelector('.info-h4');
    info_h4.textContent = `Start Date: ${startDateValue}, End Date: ${endDateValue}`;


})




// --------------------------------Forecast Section below ----------------------




// function for fetching forecast future API data
async function fetchopenmeteo_forecast(params) {
    let url = "https://api.open-meteo.com/v1/forecast";
    let param_keys = Object.keys(params);
    for (let i = 0; i < param_keys.length; i++) {
        if (i == 0) {
            if (param_keys[0] == "timezone") {
                let substring = `?timezone=${params[param_keys[0]]}`;
                substring = substring.replace('/', '%2F');
                url += substring;
            } else {
                url += `?${param_keys[0]}=${params[param_keys[0]]}&`
            }
        } else if (i == param_keys.length -1) {
            if (param_keys[i] == "timezone") {
                let substring = `timezone=${params[param_keys[i]]}`;
                substring = substring.replace('/', '%2F');
                url += substring;
            } else {
                url += `${param_keys[i]}=${params[param_keys[i]]}`
            }
            } else {
                if (param_keys[i] == "timezone") {
                    let substring = `timezone=${params[param_keys[i]]}&`
                    substring = substring.replace("/", "%2F");
                    url += substring;
            } else {
                url += `${param_keys[i]}=${params[param_keys[i]]}&`
            }
        }
    }
    try {
        let result = await fetch(url);
        if (!result.ok) {
            throw new Error(`Error. Status Code: ${result.status}.`)
        }
        return result;
    }
         catch(error) {
            console.error("Something went wrong: ", error.message)
        }
    
    
}






// forecast submit button call back
const fbtn = document.querySelector('#forecast-submit-btn');
const timezone_select = document.querySelector('#select-timezone');
fbtn.addEventListener('click', (e) => {
    e.preventDefault();
    const timezone = timezone_select.value;
    
    // get form input values and add them to params
    const flat = document.querySelector('#flat');
    const flatValue = flat.value;

    const flong = document.querySelector('#flong');
    const flongValue = flong.value;

    //check for empty lat/long inputs
    const error_p = entire_forecast_div.querySelector('.fieldset-p');
    error_p.textContent = "";
    if (flatValue === "") {
        error_p.textContent = "Error: Please type inputs for lat/long."
        return;
    }
    if (flongValue === "") {
        error_p.textContent = "Error: Please type inputs for lat/long."
        return;
    }

    const params = {
        latitude: flatValue,
        longitude: flongValue,
        daily: "temperature_2m_mean",
        timezone: timezone,
    };

    // call fetch with our params
    fetchopenmeteo_forecast(params)
    .then(response => {
        console.log("This is the response: ", response);
        return response.json();
    })
    .then(data => {
        console.log("This is the data: ", data);
        const temps = data.daily.temperature_2m_mean;
        const times= data.daily.time;
        const fdata_list = document.querySelector('.fdata-list');
        fdata_list.innerHTML = "";
        for (let i=0; i < temps.length; i++) {
            let new_item = document.createElement('li');
            new_item.innerText += `Date: ${times[i]}, Temperature(C°): ${temps[i]}`;
            fdata_list.appendChild(new_item);
        }
    })
    .catch(error => {
        console.error("This is the error: ", error);
    })

    const finfo_h4 = document.querySelector('.finfo-h4');
    finfo_h4.textContent = "";
    finfo_h4.textContent = `Lat: ${flatValue}, Long: ${flongValue}, Timezone: ${timezone_select.options[timezone_select.selectedIndex].text}`;

})