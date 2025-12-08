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

// Initialize
history.replaceState({ page: 'welcome' }, '', '');

document.getElementById('registratie-form').addEventListener('submit', function (event) {
    event.preventDefault();
	console.log('Start registration')

    navigateTo('name');
});

document.getElementById('name-form').addEventListener('submit', function (event) {
    event.preventDefault();

	let pokeName = document.getElementsByName("pokeName").item(0).value
	if (pokeName == null || pokeName.length === 0) {
        // this.hideLoading();
    const errorText = "naam mag niet leeg zijn";
        // if (onSuccess) onSuccess(data);
    showErrorPopup(errorText);
	return;
    }

	sessionStorage.setItem("pokeName", pokeName)
	console.log('Setting sessionStorage pokeName: ' + pokeName)

    navigateTo('type');
});

document.getElementById('type-form').addEventListener('submit', function (event) {
	event.preventDefault();

	let pokeType = document.getElementsByName("pokeType").item(0).value

	const types = ["Normal", "Fire", "Water", "Grass", "Electric", "Ice", "Fighting", "Poison", "Ground", "Flying", "Psychic", "Bug", "Rock", "Ghost", "Dragon", "Dark", "Steel", "Fairy"];
	if (pokeType == null) {
        const errorText = "type mag niet leeg zijn";
        showErrorPopup(errorText);
		return;
    }
	if (pokeType != null && !types.includes(pokeType)) {
        const errorText = "type is invalid: " + pokeType;
        showErrorPopup(errorText);
		return;
    }

	sessionStorage.setItem("pokeType", pokeType)
	console.log('Setting sessionStorage pokeType: ' + pokeType)

    navigateTo('move');
});

document.getElementById('move-form').addEventListener('submit', function (event) {
	event.preventDefault();

	let pokeMove = document.getElementsByName("pokeMove").item(0).value
	if (pokeMove == null || pokeMove.length === 0) {
        const errorText = "naam mag niet leeg zijn";
        showErrorPopup(errorText);
		return;
    }

	console.log('Setting sessionStorage pokeMove: ' + pokeMove)
	sessionStorage.setItem("pokeMove", pokeMove)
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
	clearPokemonFromSession()

	console.log('Posting JSON: ' + stringifiedJSON)
	fetch("/pap", {
        method: 'POST',
		headers: {
			"Content-Type": "application/json",
		},
        body: stringifiedJSON,
    })
	.then(response => {
		// Check if we got redirected to an error page
		if (response.url && response.url.includes('/404')) {
			// Server redirected to 404 page, follow the redirect
			window.location.href = response.url;
			return;
		}
		if (!response.ok) {
			throw new Error('Response was not ok: ' + response.statusText)
		}
		// Successful registration, redirect to main page
		document.location.href = "/pap?pokedexNumber=" + pokeNumber
	})
	.catch(error => console.error('Error: ', error));

});

function clearPokemonFromSession() {
	sessionStorage.removeItem("pokeName")
	sessionStorage.removeItem("pokeType")
	sessionStorage.removeItem("pokeMove")
	sessionStorage.removeItem("pokeNumber")
}

function showErrorPopup(s) {
    // The alert() function displays a dialog box with a specified message
    alert(s);
}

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
