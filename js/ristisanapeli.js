let ruudut = []
let kysymykset = []
let ilmoitukset = []
let pkkGrid = document.querySelector('.pkk-grid');
let pkkKysymykset = document.querySelector('.pkk-kysymykset');
let pkkIlmoitukset = document.querySelector('.pkk-ilmoitukset');
let pkkNappi = document.querySelector('.pkk-button');
let pkkPisteet = document.querySelector('.pkk-pisteet');
let pkkAihe = document.querySelector('.pkk-aiheen-nimi');
let pkkSymboli = document.querySelector('#pkk-symboli');
let pkkTallenna = document.querySelector('.pkk-tallenna');

for (let index = 0; index < 81; index++) {
    let input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 0;
    input.disabled = true;
    input.classList.add('pkk-ruutu');
    ruudut.push(input);

    pkkGrid.appendChild(input);
}

for (let index = 0; index < 9; index++) {
    
    let kysymys = document.createElement('div');
    kysymys.classList.add('pkk-kysymys');
    kysymykset.push(kysymys);
    pkkKysymykset.appendChild(kysymys);

}

let ilmoRivi = 1;

for (let index = 0; index < 9; index++) {
    
    let ilmoitus = document.createElement('div');
    ilmoitus.classList.add('pkk-ilmoitus');
    ilmoitus.classList.add('ilmorivi-'+ilmoRivi);
    ilmoitukset.push(ilmoitus);
    let spanPalaute = document.createElement('span');
    spanPalaute.classList.add('material-symbols-outlined');
    ilmoitus.appendChild(spanPalaute);
    pkkIlmoitukset.appendChild(ilmoitus);
    ilmoRivi++
}

import {ristikonSymboli as avaruusSymboli, ristikonNimi as avaruusRistikko, ristikko as avaruus } from "./avaruus.js";
import {ristikonSymboli as maapalloSymboli, ristikonNimi as maapalloRistikko, ristikko as maapallo } from "./maapallo.js";

const ristikot = [
    { nimi: avaruusRistikko, data: avaruus, symboli: "planet"},
    { nimi: maapalloRistikko, data: maapallo, symboli: "public"}
];

let arvottuRistikko = ristikot[Math.floor(Math.random() * ristikot.length)];

let ristikko = arvottuRistikko.data;

pkkSymboli.textContent = arvottuRistikko.symboli; 
pkkAihe.textContent = arvottuRistikko.nimi;

let luku = 0;
let kysymysNro = 1;
for (let kyssa of ristikko) {

    let spanNumero = document.createElement('span');
    spanNumero.textContent = kysymysNro;
    kysymykset[luku].textContent = kyssa.kysymys;
    kysymykset[luku].appendChild(spanNumero);
    luku++;
    kysymysNro++;
    
}

let luku2 = 4;
let pystyrivi = []

while (luku2 < ruudut.length) {
    pystyrivi.push(luku2);
    luku2 += 9;
}

let indeksi = 0;
let rivi = 1;

for (let kyssa of ristikko) {

    let kirjaimenPaikka = kyssa.vastaus.indexOf(kyssa.kirjain);
    let aloitusRuutu = pystyrivi[indeksi] - kirjaimenPaikka;

    for (let index = 0; index < kyssa.vastaus.length; index++) {
        
        ruudut[aloitusRuutu].maxLength = 1;
        ruudut[aloitusRuutu].classList.add('pkk-vastaus');
        ruudut[aloitusRuutu].classList.add('rivi-'+rivi);
        ruudut[aloitusRuutu].addEventListener('input', tallennaVastaus);
        ruudut[aloitusRuutu].addEventListener('keydown', backSpace);
        ruudut[aloitusRuutu].disabled = false;
        ruudut[aloitusRuutu].addEventListener('click', siirryEkaan);
        
        if (index == 0) {
            ruudut[aloitusRuutu].addEventListener('input', ensimmäinenInput);

        }

        if (index == kyssa.vastaus.length - 1) {
            ruudut[aloitusRuutu].addEventListener('input', viimeinenInput);
            ruudut[aloitusRuutu].addEventListener('input', tarkistaVastaus);
        }
        
        aloitusRuutu++
        
    }
    
    rivi++
    indeksi++

}

function siirryEkaan(e) {

    for (let kyssa of ristikko) {

        if (e.target.classList.contains(kyssa.rivi)) {

            let kaikkiInputit = document.querySelectorAll(`.${kyssa.rivi}`);

                if (e.target != kaikkiInputit[0] && annettuVastaus.rivi == "") {
                    kaikkiInputit[0].focus();
                }
        }
    }
}

let vastaukset = [];
let annettuVastaus = {
    vastaus: "",
    rivi: "",
    tarkistettu: ""
};

function tallennaVastaus(e) {
    
    for (let kyssa of ristikko) {
        
            if (e.target.classList.contains(kyssa.rivi)) {

                annettuVastaus.vastaus += e.target.value.toUpperCase();
                e.target.nextElementSibling.focus();
                    
            }
    }
}

function viimeinenInput(e) {
    if (e.target.value !== '') {
        annettuVastaus = {
            vastaus: "",
            rivi: "",
            tarkistettu: ""
        };
    }
}

function ensimmäinenInput(e) {

                let mikaRivi = e.target.classList[e.target.classList.length - 1];
                let numero = mikaRivi[mikaRivi.length - 1];

                    for (let ilmo of ilmoitukset) {
                        if (ilmo.className.endsWith(numero)) {
                            numero--
                            let ilmoSpan = ilmoitukset[numero]?.querySelector('span');
                            ilmoSpan.textContent = "";
                        }

                    }

    if (e.target.value !== '') {
        

        for (let kyssa of ristikko) {
        
            if (e.target.classList.contains(kyssa.rivi) && annettuVastaus.rivi == "") {

                if (annettuVastaus.rivi == "") {
                    annettuVastaus.rivi = kyssa.rivi;
                    vastaukset.push(annettuVastaus);
                }
            }
            
            
        }
    }
}

function backSpace(e) {
    if (e.key === 'Backspace' || e.key === 'Enter') {

        for (let key of vastaukset) {
            
            if (e.target.classList.contains(key.rivi)) {

                let indeksi = vastaukset.indexOf(key);

                if (indeksi !== -1) {
                    vastaukset.splice(indeksi, 1);
                }
                
                let delInputit = document.querySelectorAll(`.${key.rivi}`);

                for (let i of delInputit) {
                    i.value = "";
                    let takaisinAlkuun = document.querySelector(`.${key.rivi}`);
                        takaisinAlkuun.focus();

                }
            }
        }
        annettuVastaus.vastaus = "";
        annettuVastaus.rivi = "";
    }

}

function tyhjennaRivi(rivi) {

    let delInputit = document.querySelectorAll(`.${rivi}`);

    for (let i of delInputit) {
        i.value = "";
        let takaisinAlkuun = document.querySelector(`.${rivi}`);
            takaisinAlkuun.focus();

    }

    for (let key of vastaukset) {
            
        if (key.rivi == rivi) {

            indeksi = vastaukset.indexOf(key);

                if (indeksi !== -1) {
                        vastaukset.splice(indeksi, 1);
                }
        }
    }
}

let pisteet = 0;

function tarkistaVastaus(e) {

    for (let v of vastaukset) {

        let mikaRivi = e.target.classList[e.target.classList.length - 1];

        let vastausOikein = document.querySelectorAll(`.${mikaRivi}`);
        
        for (let kyssa of ristikko) {

            if (mikaRivi == kyssa.rivi && v.tarkistettu == "") {
                if (v.vastaus == kyssa.vastaus) {
                    v.tarkistettu = "Kyllä";

                    let riviNro = `.${mikaRivi}`;
                    let numero = riviNro[riviNro.length - 1];
                    
                    for (let ilmo of ilmoitukset) {
                        if (ilmo.className.endsWith(numero)) {
                            numero--
                            let ilmoSpan = ilmoitukset[numero]?.querySelector('span');
                            console.log(ilmoSpan);
                            ilmoSpan.textContent = "check";
                            /* ilmoitukset[numero].textContent = "Oikein. Hyvä!"; */



                        }

                    }

                    pisteet += Number(1);

                    sessionStorage.setItem("pkk-yhteispisteet", pisteet);
                    pkkPisteet.textContent = sessionStorage.getItem("pkk-yhteispisteet")+"/9";

                    for (let input of vastausOikein) {
                        input.classList.add('pkk-oikein');
                        input.disabled = true;
                    }
                    break;

                } else {

                    let riviNro = `.${mikaRivi}`;
                    let numero = riviNro[riviNro.length - 1];
                    
                    for (let ilmo of ilmoitukset) {
                        if (ilmo.className.endsWith(numero)) {
                            numero--
                            let ilmoSpan = ilmoitukset[numero]?.querySelector('span');
                            ilmoSpan.textContent = "close";
                        }

                    }
                    
                    tyhjennaRivi(mikaRivi);
                }
            }
        }
    }
}

pkkNappi.addEventListener('click', alustaNappi);

function alustaNappi() {
    
    pisteet = 0;
    pkkPisteet.textContent = "0/9";
    sessionStorage.removeItem("pkk-yhteispisteet");

    let kaikkiInputit = document.querySelectorAll('input[class*="rivi-"]');

    for (let input of kaikkiInputit) {
        input.value = "";
        input.classList.remove('pkk-oikein');
        input.disabled = false;

    }
    
    for (let ilmo of ilmoitukset) {
            let ilmoSpan = ilmo.querySelector('span');
            ilmoSpan.textContent = "";
    }

    vastaukset.length = 0;
    kaikkiInputit[0].focus();
}

pkkTallenna.addEventListener('click', tallennaSiirry);

function tallennaSiirry() {

    window.location.href = "pistesivu.html";

}

let h1 = document.querySelector('h1');

let ikkunanLeveys = window.matchMedia("(max-width: 1024px)");
ikkunanLeveys.addEventListener('change', muutaOtsikko);

function muutaOtsikko() {
    if (window.innerWidth <= 1024) {
        h1.textContent = "Rivakka Ripan Ristisanapeli";
    } else {
        h1.textContent = "Ykän Lyhyt Ympäristöoppi";
    }
}