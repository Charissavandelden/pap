// De verschillende div containers
let pokedex = document.getElementById('pokedex');
let welcomePage = document.getElementById("welcomepage");
let namePage = document.getElementById("namepage");
let typePage = document.getElementById("typepage");
let movePage = document.getElementById("movepage");
let pokedexNumberPage = document.getElementById("pokedexnumberpage");

// Volg de huidige pagina
let currentPage = 'welcome';

// Hulpfunctie om een specifieke pagina te tonen
function showPage(pageName) {
    pokedex.style.display = 'none';
    welcomePage.style.display = 'none';
    namePage.style.display = 'none';
    typePage.style.display = 'none';
    movePage.style.display = 'none';
    pokedexNumberPage.style.display = 'none';

    switch(pageName) {
        case 'welcome':
            welcomePage.style.display = 'block';
            pokedex.style.display = 'block';
            break;
        case 'name':
            namePage.style.display = 'block';
            break;
        case 'type':
            typePage.style.display = 'block';
            break;
        case 'move':
            movePage.style.display = 'block';
            break;
        case 'pokedexNumber':
            pokedexNumberPage.style.display = 'block';
            break;
    }
    currentPage = pageName;
}

// Navigeer naar een nieuwe pagina en zet deze in de geschiedenis via de History API.
function navigateTo(pageName) {
    showPage(pageName);
    history.pushState({ page: pageName }, '', '#' + pageName);
}

// Terugknop van de browser
window.addEventListener('popstate', function(event) {
    if (event.state && event.state.page) {
        showPage(event.state.page);
    } else {
        showPage('welcome');
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const backButtons = document.querySelectorAll('[id^="back-button-"]');
    backButtons.forEach(button => {
        button.addEventListener('click', goBack);
    });
});

function goBack() {
    history.back();
}

function clearPokemonToSession() {
	console.log("Stringified: " + stringifiedJSON)
	console.log("JSON: " + pokemonJSON)
	
	sessionStorage.removeItem("pokeName")
	sessionStorage.removeItem("pokeType")
	sessionStorage.removeItem("pokeMove")
	sessionStorage.removeItem("pokeNumber")
	
	sessionStorage.setItem("pokemon", pokemonJSON)
	console.log("Saving the following pokemon to sessionStorage: " + pokemonJSON)
}

// Initialize
history.replaceState({ page: 'welcome' }, '', '');

// Submit om te beginnen met registratie
document.getElementById('registratie-form').addEventListener('submit', function (event) {
    event.preventDefault();
	console.log('Start registration')
	
    navigateTo('name');
});

document.getElementById('name-form').addEventListener('submit', function (event) {
    event.preventDefault();

	let pokeName = document.getElementsByName("pokeName").item(0).value
	sessionStorage.setItem("pokeName", pokeName)
	console.log('Setting sessionStorage pokeName: ' + pokeName)
	
    navigateTo('type');
});

document.getElementById('type-form').addEventListener('submit', function (event) {
	event.preventDefault();

	let pokeType = document.getElementsByName("pokeType").item(0).value
	sessionStorage.setItem("pokeType", pokeType)
	console.log('Setting sessionStorage pokeType: ' + pokeType)

    navigateTo('move');
});

document.getElementById('move-form').addEventListener('submit', function (event) {
	event.preventDefault();

	let pokeMove = document.getElementsByName("pokeMove").item(0).value
	sessionStorage.setItem("pokeMove", pokeMove)
	console.log('Setting sessionStorage pokeMove: ' + pokeMove)

    navigateTo('pokedexNumber');
});

document.getElementById('pokedex-form').addEventListener('submit', function (event) {
    event.preventDefault();

	let pokeNumber = document.getElementsByName("pokeNumber").item(0).value
	sessionStorage.setItem("pokeNumber", pokeNumber)
	console.log('Setting sessionStorage pokeNumber: ' + pokeNumber)
	
	let stringifiedJSON = JSON.stringify({
		"name": sessionStorage.getItem("pokeName"),
		"type": sessionStorage.getItem("pokeType"),
		"move": sessionStorage.getItem("pokeMove"),
		"pokedexNumber": sessionStorage.getItem("pokeNumber")
	})
	
	console.log('Posting JSON: ' + stringifiedJSON)
	fetch("/pap", {
        method: 'POST',
		headers: {
			"Content-Type": "application/json",
		},
        body: stringifiedJSON,
    });
	
	document.location.href = "/pap"
});

// place holder voor dropdown
function selectPokemon(pokemonValue) {
    console.log('Selected Pokemon:', pokemonValue);

    if (pokemonValue === 'pikachu') {
        console.log('Displaying Pikachu');
    } else if (pokemonValue.startsWith('placeholder')) {
        console.log('Empty slot selected');
    } else {
        console.log('Displaying other Pokemon:', pokemonValue);
    }
}
