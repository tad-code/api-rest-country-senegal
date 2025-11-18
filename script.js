document.getElementById("btn").addEventListener("click", async () => {
    const url = "https://restcountries.com/v3.1/name/Senegal";

    try {
        const response = await fetch(url);

        // Afficher le statut HTTP
        document.getElementById("result").textContent =
            "Status: " + response.status;

        const data = await response.json();
        console.log(data);

        // Récupération des infos dans l’objet JSON
        const country = data[0];

        document.getElementById("result").textContent +=
            "\n\nNom du pays : " + country.name.common +
            "\nCapitale : " + country.capital[0] +
            "\nRégion : " + country.region +
            "\nDrapeau : " + country.flag; // emoji trouvé dans "flag"
            
    } catch (error) {
        document.getElementById("result").textContent =
            "Erreur : " + error;
    }
});
