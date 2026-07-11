const axios = require("axios");

const getWeatherData = async (city) => {

    const apiKey = process.env.WEATHER_API_KEY;

    const url =
        `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    const response = await axios.get(url);

    return response.data;
};

module.exports = {
    getWeatherData
};

