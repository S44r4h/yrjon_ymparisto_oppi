document.getElementById("peliSaaraPisteet").textContent =                                       // x || = 0 javascript pseudo OR operaatio
    `${Number(sessionStorage.getItem("loppuPisteetSaara")) || 0}/5 pistettä`;                   // valitse x vain mikäli arvo on integer, string, array tai object, MUUTEN valitse 0
                                                                                                // 0 tulee valituksi mikäli x = 0, "", null, undefined tai NaN
document.getElementById("peliNikoPisteet").textContent =
    `${Number(sessionStorage.getItem("loppuPisteetEnergia")) || 0}/7 pistettä`;

document.getElementById("peliSusannaPisteet").textContent =
    `${Number(sessionStorage.getItem("loppuPisteetSusanna")) || 0}/20 pistettä`;

document.getElementById("peliPekkaPisteet").textContent =
    `${Number(sessionStorage.getItem("loppuPisteetPekka")) || 0}/? pistettä`;

document.getElementById("peliSallaPisteet").textContent =
    `${Number(sessionStorage.getItem("loppuPisteetSalla")) || 0}/? pistettä`;


const kokonaisPisteet =
    (Number(sessionStorage.getItem("loppuPisteetSaara")) || 0) +
    (Number(sessionStorage.getItem("loppuPisteetEnergia")) || 0) +
    (Number(sessionStorage.getItem("loppuPisteetSusanna")) || 0) +
    (Number(sessionStorage.getItem("loppuPisteetPekka")) || 0) +
    (Number(sessionStorage.getItem("loppuPisteetSalla")) || 0
);

document.getElementById("pkinfosmall").textContent = `${kokonaisPisteet} / ??? yht.`        // KAIKKIEN PELIEN YHTEISPISTEET YHTEENLASKETTUNA ??? SIJAAN !!!