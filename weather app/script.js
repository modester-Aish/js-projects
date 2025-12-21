function getWeatherIcon(weatherMain) {
            const icons = {
                'Clear': '☀️',
                'Clouds': '☁️',
                'Rain': '🌧️',
                'Drizzle': '🌦️',
                'Thunderstorm': '⛈️',
                'Snow': '❄️',
                'Mist': '🌫️',
                'Fog': '🌫️',
                'Haze': '🌫️'
            };
            return icons[weatherMain] || '🌤️';
        }

        function getCurrentDate() {
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            
            const now = new Date();
            const dayName = days[now.getDay()];
            const month = months[now.getMonth()];
            const date = now.getDate();
            const year = now.getFullYear();
            
            return `${dayName}, ${month} ${date}, ${year}`;
        }

        async function getWeather() {
            try {
                const city = document.getElementById("city").value;
                
                if (!city) {
                    showError("Please enter a city name");
                    return;
                }

                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=9b3ed290741d539ad14b376f56854159`
                );

                if (!response.ok) {
                    throw new Error("City not found");
                }

                const data = await response.json();

                // Get 5-day forecast
                const forecastResponse = await fetch(
                    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=9b3ed290741d539ad14b376f56854159`
                );
                
                const forecastData = await forecastResponse.json();

                // Hide error message
                document.getElementById("errorMessage").classList.remove("active");

                // Show main weather
                document.getElementById("mainWeather").classList.add("active");
                document.getElementById("weatherDetails").style.display = "grid";
                document.getElementById("forecastSection").classList.add("active");

                // Update weather data
                document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
                document.getElementById("currentDate").textContent = getCurrentDate();
                document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°`;
                document.getElementById("weatherIcon").textContent = getWeatherIcon(data.weather[0].main);
                
                document.getElementById("feelsLike").textContent = `${Math.round(data.main.feels_like)}°`;
                document.getElementById("humidity").textContent = `${data.main.humidity}%`;
                document.getElementById("wind").textContent = `${Math.round(data.wind.speed)} km/h`;
                document.getElementById("pressure").textContent = `${data.main.pressure} hPa`;
                document.getElementById("visibility").textContent = `${(data.visibility / 1000).toFixed(1)} km`;
                document.getElementById("uvIndex").textContent = data.clouds?.all ? Math.round(data.clouds.all / 10) : 'N/A';

                // Display 5-day forecast
                displayForecast(forecastData);

            } catch (error) {
                showError("City not found or internet issue 😢");
                document.getElementById("mainWeather").classList.remove("active");
                document.getElementById("weatherDetails").style.display = "none";
                document.getElementById("forecastSection").classList.remove("active");
            }
        }

        function displayForecast(forecastData) {
            const forecastGrid = document.getElementById("forecastGrid");
            forecastGrid.innerHTML = '';

            // Get one forecast per day (at 12:00 PM)
            const dailyForecasts = [];
            const processedDates = new Set();

            forecastData.list.forEach(item => {
                const date = new Date(item.dt * 1000);
                const dateString = date.toDateString();
                
                // Get midday forecast for each unique date
                if (!processedDates.has(dateString)) {
                    processedDates.add(dateString);
                    dailyForecasts.push(item);
                }
            });

            // Take only first 5 days
            dailyForecasts.slice(0, 5).forEach(day => {
                const date = new Date(day.dt * 1000);
                const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
                
                const forecastCard = document.createElement('div');
                forecastCard.className = 'forecast-card';
                forecastCard.innerHTML = `
                    <div class="forecast-day">${dayName}</div>
                    <div class="forecast-icon">${getWeatherIcon(day.weather[0].main)}</div>
                    <div class="forecast-temp">${Math.round(day.main.temp_max)}° / ${Math.round(day.main.temp_min)}°</div>
                    <div class="description">${day.weather[0].description}</div>
                `;
                
                forecastGrid.appendChild(forecastCard);
            });
        }

        function showError(message) {
            const errorDiv = document.getElementById("errorMessage");
            errorDiv.textContent = message;
            errorDiv.classList.add("active");
            
            setTimeout(() => {
                errorDiv.classList.remove("active");
            }, 3000);
        }

        // Allow Enter key to search
        document.getElementById("city").addEventListener("keypress", function(event) {
            if (event.key === "Enter") {
                getWeather();
            }
        });