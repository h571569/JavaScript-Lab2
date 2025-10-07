
const startnummer = document.getElementById('startnummer');
const deltagerNavn = document.getElementById('deltagernavn');
const sluttid = document.getElementById('sluttid');
const button = document.querySelector('.registrering button[type="button"]');
const pHidden = document.querySelector('.registrering p.hidden');
const spans = pHidden.querySelectorAll('span');

class DeltagerManager {
    
    constructor(root) {
        this.root = root;
        this.deltagere = [];
    }

    add(startnummer, navn, sluttid) {
        this.deltagere.push({ startnummer, navn, sluttid });
    }

    getAll() {
        return this.deltagere;
    }
}

const rootelement = document.getElementById("root");
const deltagermanager = new DeltagerManager(rootelement);

function deltagerNavmFormat(name) {
    let words = name.split(' ');
    for (let i = 0; i < words.length; i++) {
        let subwords = words[i].split('-');
        for (let j = 0; j < subwords.length; j++) {
            if (subwords[j].length > 0) {
                subwords[j] = subwords[j][0].toUpperCase() + subwords[j].slice(1).toLowerCase();
            }
        }
        words[i] = subwords.join('-');
    }
    return words.join(' ');
}

function showMessage() {
    spans[0].textContent = deltagerNavmFormat(deltagerNavn.value.trim());
    spans[1].textContent = startnummer.value.trim();
    spans[2].textContent = sluttid.value;

    pHidden.classList.remove('hidden');

    deltagermanager.add(startnummer.value, deltagerNavmFormat(deltagerNavn.value.trim()), sluttid.value);

    startnummer.value = '';
    deltagerNavn.value = '';
    sluttid.value = '';

    startnummer.style.borderColor = "lime";
    startnummer.focus();
}



button.addEventListener('click', (e) => {
   e.preventDefault();


    if (startnummer.value <= 0) {
    startnummer.setCustomValidity('Ugyldig startnummer. Startnummer må være et positivt tall.');
    startnummer.reportValidity();
    startnummer.focus();
   } else if (!deltagerNavn.value.checkValidity() || deltagerNavn.value.trim() === '') {
    startnummer.style.borderColor = "lime";
    deltagerNavn.setCustomValidity('Ugyldig navn. Navnet må inneholde minst to bokstaver og kan kun inneholde bokstaver, mellomrom og enkel bindestrek mellom delnavn.');
    deltagerNavn.reportValidity();
    deltagerNavn.focus();
   } else if(!sluttid.value.checkValidity()) {
    deltagerNavn.style.borderColor = "lime";
    startnummer.style.borderColor = "lime";
    sluttid.setCustomValidity('Ugyldig tid. Vennligst velg en tid.');
    sluttid.reportValidity();
    sluttid.focus();
   } else {
    showMessage();
    sluttid.style.borderColor = "lime";
    console.log(deltagermanager.getAll());
   }

});

deltagerNavn.addEventListener('input', () => {
    deltagerNavn.setCustomValidity('');
});