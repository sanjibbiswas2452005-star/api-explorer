
const characterGrid = document.getElementById("characterGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const message = document.getElementById("message");

let currentPage = 1;
let currentSearch = "";
let totalPages = 1;

async function fetchCharacters(page = 1, search = "", append = false) {

    message.textContent = "Loading characters...";
    loadMoreBtn.hidden = true;

    if (!append) {
        characterGrid.innerHTML = "";
    }

    try {

        let url = `https://rickandmortyapi.com/api/character?page=${page}`;

        if (search) {
            url += `&name=${encodeURIComponent(search)}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Characters not found");
        }

        const data = await response.json();

        totalPages = data.info.pages;

        displayCharacters(data.results, append);

        message.textContent =
            `Showing ${characterGrid.children.length} characters`;

        currentPage = page;

        loadMoreBtn.hidden = currentPage >= totalPages;

    } catch (error) {

        message.textContent = error.message;

        if (!append) {
            characterGrid.innerHTML = "";
        }

    }
}

function displayCharacters(characters, append) {

    if (!append) {
        characterGrid.innerHTML = "";
    }

    characters.forEach(character => {

        const card = document.createElement("div");

        card.className = "character-card";

        const statusClass =
            character.status.toLowerCase();

        card.innerHTML = `
            <img src="${character.image}" alt="${character.name}">

            <div class="character-info">

                <h2>${character.name}</h2>

                <p>
                    Status:
                    <span class="${statusClass}">
                        ${character.status}
                    </span>
                </p>

                <p>Species: ${character.species}</p>

                <p>Gender: ${character.gender}</p>

                <p>Origin: ${character.origin.name}</p>

            </div>
        `;

        characterGrid.appendChild(card);

    });
}

function searchCharacters() {

    currentSearch = searchInput.value.trim();

    currentPage = 1;

    fetchCharacters(1, currentSearch);

}

searchBtn.addEventListener("click", searchCharacters);

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchCharacters();
    }

});

loadMoreBtn.addEventListener("click", function() {

    if (currentPage < totalPages) {

        fetchCharacters(
            currentPage + 1,
            currentSearch,
            true
        );

    }

});

fetchCharacters();
