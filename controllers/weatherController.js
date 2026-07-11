const {
    getWeatherData
} = require("../services/weatherService");

const getWeather = async (req, res) => {

    try {

        const city = req.query.city;

        if (!city) {
            return res.status(400).json({
                success: false,
                message: "City is required"
            });
        }

        const weather = await getWeatherData(city);

        const formattedData = {

            city: weather.location.name,

            country: weather.location.country,

            temperature: `${weather.current.temp_c} °C`,

            humidity: `${weather.current.humidity}%`,

            wind: `${weather.current.wind_kph} km/h`,

            condition: weather.current.condition.text,

            lastUpdated: weather.current.last_updated

        };

        res.status(200).json({
            success: true,
            data: formattedData
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Unable to fetch weather data",
            error: error.message
        });

    }

};

module.exports = {
    getWeather
};