async function translateText(text, fromLang = 'en', toLang = 'fr') {
    try {
        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang}|${toLang}`
        );
        const data = await response.json();
        return data.responseData.translatedText;
    } catch (error) {
        console.error('Erreur:', error);
        return text; // Retourne l'original si erreur
    }
}

const btn = document.getElementById("btn");

async function cit() {
    try {
        // const response = await fetch("https://api.quotable.io/random");
        const response = await fetch("https://dummyjson.com/quotes/random");
        const data = await response.json();

        document.getElementById("quote").textContent = `"${data.quote}"`;
        document.getElementById("author").textContent = `— ${data.author}`;

    } catch (error) {
        console.error("Erreur :", error);
        document.getElementById("quote").textContent = "Impossible de charger la citation.";
    }
}

btn.addEventListener("click", cit, detectAndTranslate);
t();

detectAndTranslate();

function detectAndTranslate(text) {
    // Simple détection (amélioration possible)
    if (/^[a-zA-Z\s.,!?'"]+$/.test(text)) {
        return translateText(text, 'en', 'fr');
    }
    return text;
}


//// const btn = document.getElementById("btn");

// // Fonction pour récupérer et afficher une citation
// async function cit() {
//     try {
//         const response = await fetch("https://citation-stoique.vercel.app/api/");
//         const data = await response.json();

//         // Correction : enlever les guillemets et utiliser ${} pour les template literals
//         document.getElementById("quote").textContent = `"${data.text}"`;
//         document.getElementById("author").textContent = `— ${data.author}`;

//     } catch (error) {
//         console.error("Erreur lors de la récupération de la citation :", error);
//         // Correction : utiliser l'id correct "quote" au lieu de "citation"
//         document.getElementById("quote").textContent = "Impossible de charger la citation.";
//     }
// }

// // Événement au clic du bouton
// btn.addEventListener("click", cit);

// // Charger une citation au démarrage de la page
// cit();


// const btn = document.getElementById("btn");

// async function cit() {
//     fetch("https://citation-stoique.vercel.app/api/quote")
//         .then(response => response.json())
//         .then(data => {
//             document.getElementById("quote").textContent = `"data.text"`;
//             document.getElementById("author").textContent = `—{data.author}`;
//         })
//         .catch(error => {
//             console.error("Erreur lors de la récupération de la citation :", error);
//             document.getElementById("citation").textContent = "Impossible de charger la citation.";
//         });
// }
// fetch("https://citation-stoique.vercel.app/api/quote")
//     .then(response => response.json())
//     .then(data => {
//         document.getElementById("quote").textContent = `"data.text"`;
//         document.getElementById("author").textContent = `—{data.author}`;
//     })
//     .catch(error => {
//         console.error("Erreur lors de la récupération de la citation :", error);
//         document.getElementById("citation").textContent = "Impossible de charger la citation.";
//     });


// const fetchQuote = async() => {
//     const response = await fetch('https://citation-stoique.vercel.app/api/quote');
//     return response.json();
// };