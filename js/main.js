const artistsJSON = [
    {
        "artist": "Dax",
        "birthday": "03/22/1994",
        "bestSongs": "Dear Alcohol, Dear God, To Be A Man"
    },
    {
        "artist": "Drew Green",
        "birthday": "McMinnville, TN (Est. 1990)",
        "bestSongs": "Lotta Bit Of You, Good Ol' Man, She Got That"
    },
    {
        "artist": "Disturbed",
        "birthday": "1994 (Formed in Chicago, IL)",
        "bestSongs": "Down with the Sickness, The Sound of Silence, Stricken"
    },
    {
        "artist": "Redferrin",
        "birthday": "11/25/1992",
        "bestSongs": "Just Like Johnny, Jack and Diet Coke, Stuck"
    },
    {
        "artist": "Billy Joel",
        "birthday": "05/09/1949",
        "bestSongs": "Uptown Girl, Piano Man, Vienna"
    }
];
document.addEventListener("DOMContentLoaded", () => {
    const tableBody = document.getElementById("artists-table-body");
    tableBody.innerHTML = "";
    artistsJSON.forEach((item) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td class="fw-bold">${item.artist}</td>
            <td>${item.birthday}</td>
            <td>${item.bestSongs}</td>
        `;
        tableBody.appendChild(row);
    });
});