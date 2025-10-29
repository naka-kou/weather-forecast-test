const citySelect = document.getElementById("city-select");
const button = document.getElementById("get-weather");

const publishingOfficeTd = document.querySelector("#publishingOffice td");
const reportDatetimeTd = document.querySelector("#reportDatetime td");
const targetAreaTd = document.querySelector("#targetArea td");
const todayHighTemperatureTd = document.querySelector("#todayHighTemperature td");
const todayLowTemperatureTd = document.querySelector("#todayLowTemperature td");
const todayTd = document.querySelector("#today td");
const tomorrowTd = document.querySelector("#tomorrow td");
const dayAfterTomorrowTd = document.querySelector("#dayAfterTomorrow td");

button.addEventListener("click", () => {
    const cityCode = citySelect.value;
    if (cityCode === "") {
        return;
    }

    const url = `https://www.jma.go.jp/bosai/forecast/data/forecast/${cityCode}.json`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            const weatherArea = data[0].timeSeries[0].areas[0];
            publishingOfficeTd.textContent = data[0].publishingOffice;
            reportDatetimeTd.textContent = data[0].reportDatetime;
            targetAreaTd.textContent = weatherArea.area.name;
            todayTd.textContent = weatherArea.weathers[0];
            tomorrowTd.textContent = weatherArea.weathers[1]
            dayAfterTomorrowTd.textContent = weatherArea.weathers[2];

            const tempsArea = data[1].tempAverage.areas[0];
            todayHighTemperatureTd.textContent = tempsArea.max + "℃";
            todayLowTemperatureTd.textContent  = tempsArea.min + "℃";
        })
        .catch(error => {
            console.error(error);
        });
});
