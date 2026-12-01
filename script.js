// Del 1
const personElement = document.getElementById("person");
if (personElement) {
    const text = '{"name": "Leah", "age": 17, "city": "Norway"}';
    const data = JSON.parse(text);

    document.getElementById("person").textContent = data.name + " is " + data.age + " years old and lives in " + data.city + ".";
}

// Del 2
const dateElement = document.getElementById("date");
if (dateElement) {
    const today = new Date();

    // Formats date as DD.MM.YYYY
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();

    const formattedDate = `${day}.${month}.${year}`;

    dateElement.textContent = " todays date is " + formattedDate + ".";
}

// Del 3

// SIKT Task

// Arrays
const resultatAElement = document.getElementById("resultatA");
if (resultatAElement) {
    const games = [];
    games[0]= "Minecraft";
    games[1]= "Brawlhalla";
    games[2]= "Roblox";

    resultatAElement.textContent = " my 2nd favourite game is " + games[1] + "." ;
}

// Objects
const resultatOElement = document.getElementById("resultatO");
if (resultatOElement) {
    const car = {
        brand: "Volkswagen",
        model: "Bora",
        year: "1999"
    };

    resultatOElement.textContent = "The model of the car is " + car.model + ".";
}

// Json
const resultatJElement = document.getElementById("resultatJ");
if (resultatJElement) {
    const text = '{"name": "Amina", "age": 17}';
    const person = JSON.parse(text);

    resultatJElement.textContent = "my name is " + person.name + " and I am " + person.age;
}

// Get File
const antallEleverElement = document.getElementById("antallElever");
if (antallEleverElement) {
    async function GetData() {

    const response = await fetch("data.json")
    const data = await response.json();

    antallEleverElement.textContent = "there are " + data.elevar.length + " students.";

GetData();
}
}
// find oldest student