// MAPEAMOS HTML
const SELECCIONAR = document.getElementById('seleccionar');

for (let i = 0; i < tamagotchis.length; i++ ) {
    SELECCIONAR.innerHTML += `<option>${tamagotchis[i].nombre}</option>`;    
}

