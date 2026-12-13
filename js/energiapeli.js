const kysymysPatteri = 
[
    {
        kysymys: "Mikä seuraavista on uusiutuva energianlähde?",
        vVaihtoehdot: ["Kivihiili", "Öljy", "Tuulivoima", "Maakaasu"],
        oikeaVastaus: 2
    },
    {
        kysymys: "Mikä energialähde käyttää veden liikettä sähkön tuottamiseksi?",
        vVaihtoehdot: ["Aurinkovoima", "Vesivoima", "Kivihiili", "Tuulivoima"],
        oikeaVastaus: 1
    },
    {
        kysymys: "Miksi uusiutuvat energialähteet ovat tärkeitä?",
        vVaihtoehdot: ["Eivät lopu kokonaan kesken helposti", "Saastuttavat ympäristöä enemmän", "On tehty muovista", "Toimivat vain yöllä"],
        oikeaVastaus: 0
    },
    {
        kysymys: "Mikä seuraavista energialähteistä tuottaa eniten kasvihuonekaasuja poltettaessa?",
        vVaihtoehdot: ["Tuulivoima", "Aurinkovoima", "Kivihiili", "Vesivoima"],
        oikeaVastaus: 2
    },
    {
        kysymys: "Uusiutumattomien energialähteiden etu aurinkovoimaan ja tuulivoimaan nähden?",
        vVaihtoehdot: ["Niistä saa energiaa aina kun polttoainetta on saatavilla", "Ne eivät vapauta hiilidioksidia ilmakehään", "Ne eivät voi loppua kesken", "Ne aktivoituvat auringon valosta"],
        oikeaVastaus: 0
    },
        {
        kysymys: "Miksi monet valtiot käyttävät uusiutumattomia energialähteitä paljon edelleen?",
        vVaihtoehdot: ["Eivät saastuta lainkaan", "Toimivat vain päiväsaikaan", "Eivät voi loppua kokonaan kesken", "Ovat hyvin saatavilla ja tuottavat luotettavasti energiaa"],
        oikeaVastaus: 3
    },
        {
        kysymys: "Mikä energialähde voi tuottaa sähköä, kun sää on pilvinen eikä tuule lainkaan?",
        vVaihtoehdot: ["Kivihiili", "Aurinkovoima", "Tuulivoima", "Vesivoima"],
        oikeaVastaus: 0
    },
];                                                                  // luo immutable kysymysPatteri array, jonka sisään jokainen kysymys objectina

let kysymysIndex = 0;
let pisteTilanne = 0;

const kysEle = document.getElementById("kysymys");
const ptsEle = document.getElementById("pts");
const vastausLaatikkoEle = document.querySelector(".vastauslaatikko");
const vastausEle = document.querySelectorAll(".vaihtoehto");
const aloitaEle = document.querySelector("#energianavgo");
const infoEle = document.querySelector(".infonavilaatikko");


aloitaEle.addEventListener("click", () => {
    infoEle.style.display = "none";
    vastausLaatikkoEle.style.display = "grid";
});

function asetaKysymys() {

    vastausEle.forEach(button => {
        button.classList.remove("energiatruev");
        button.classList.remove("energiafalsev");
        button.disabled = false;                                    // katso :67
    }   );


    const kys = kysymysPatteri[kysymysIndex];                       // alkutilanteessa kys = kysymysPatteri[0]

    kysEle.textContent = kys.kysymys;                               // aseta kysEle html tekstiksi kysymysPatteri[0]:n property "kysymys"

    vastausEle.forEach((button, index) => {                         // for-looppaa jokainen .vaihtoehto html-elementti > aseta tekstiksi vVaihtoehto[n]
        button.textContent = kys.vVaihtoehdot[index];       
        button.dataset.index = index;                               // lisää html-elementtiin data-index="n" (<class="vaihtoehto" data-index="n"/>)
    }   );

}

vastausLaatikkoEle.addEventListener("click", (e) => {               // aseta click eventlistener koko vastauslaatikko-elementtiin (joka sisältää kaikki vastausvaihtoehdot)

        if (!e.target.matches(".vaihtoehto")) return;               // jos klikatulla event objectilla ei ole .vaihtoehto > false > poistu funktiosta

        if (kysymysIndex >= kysymysPatteri.length) return;

        const valittu = Number(e.target.dataset.index);             // valittu = klikatun event objectin dataset-index html:stä :46 numeroksi muunnettuna
        const oikein = kysymysPatteri[kysymysIndex].oikeaVastaus;   // oikein = kysymysPatteri[n].oikeaVastaus :1-6

        vastausEle.forEach(button => {                              // disableta vastausnapit asetaKysymys() uudelleenajoon tai pelin päättymiseen asti
            button.disabled = true;
        });

        if (valittu === oikein) {
            pisteTilanne += 1;
            ptsEle.textContent = `${pisteTilanne}/7`;
            e.target.classList.add("energiatruev")
        }
        else {
            e.target.classList.add("energiafalsev")
        }

        setTimeout(() => {

            kysymysIndex++;

            if (kysymysIndex < kysymysPatteri.length) {
                asetaKysymys();
            }
            else {
                kysEle.textContent = "Peli päättyi! Seuraavaksi pistesivulle ..";
                vastausLaatikkoEle.style.display = "none";

                sessionStorage.setItem("loppuPisteetEnergia", pisteTilanne);    // loppupisteiden tallentaminen pelin päätyttyä avaimeen loppuPisteetEnergia

                setTimeout(() => {
                    window.location.href = "pistesivu.html";                    // automaattinen ohjaus piste/koostesivulle pelin päätyttyä 3s viiveellä
                }, 3000);
            }
        }, 600);

    });

    asetaKysymys();