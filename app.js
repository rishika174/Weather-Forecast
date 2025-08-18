import readline from "readline";
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const API_KEY = '27cfc8d0c4b8df508069ec450b5cff7';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const getWeather = async (city) => {
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message); // show actual API error
        }
        console.log(`city: ${data.name}`);
        console.log(`temperature: ${data.main.temp}°C`);
        console.log(`Desc: ${data.weather[0].description}`);
        console.log(`humidity: ${data.main.humidity}%`);
        console.log(`speed: ${data.wind.speed} m/s`);
    } catch (error) {
        console.log("Error:", error.message);
    }
};

rl.question('Enter city: ', async (city) => {
    await getWeather(city);
    rl.close();
});
