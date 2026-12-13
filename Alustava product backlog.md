Esimerkki issueta mitä puuttuu viel(Lisäsin ne jo). Voidaan poistaa tiedosto, kun kaikki ovat lukeneet. Labelit kirjoitin tällä hetkellä kommentteihin vain.

1. Yhteinen tyylitiedosto (label: yhteinen)

 Värit CSS-muuttujiksi (UI-suunnitelman paletti)
 Fontit Google Fontsista: Nunito ja Lora
 Yhteiset tyylit: otsikot, napit, pyöristykset, marginaalit
 Kaikki sivut käyttävät samaa tyylitiedostoa

2. Pelisivu: oma taso (label: oma sivu). Jokainen tekee tämän itse ja lisää otsikkoon pelinsä nimen.

 Pelin aihe ja mekaniikka (eri kuin muilla)
 Tehtävät ja oikeat vastaukset
 HTML-rakenne yhteisellä navigoinnilla ja footerilla
 JS: vastauksen tarkistus ja oikein/väärin-palaute
 Lopuksi kokonaispisteet ja oikeat ratkaisut
 Pisteet localStorageen sovitulla avaimella

3. Saavutettavuus ja responsiivisuus (label: yhteinen)

 Värikontrastit tarkistettu (teksti 4.5:1, käyttöliittymä 3:1)
 Kuvien alt-tekstit
 Toimii näppäimistöllä
 Testattu mobiilissa, tabletilla ja tietokoneella

4. Kuvalähteet ja lisenssit (label: dokumentointi)

 Tiedosto docs/kuvalahteet.md: kuva, tekijä, lisenssi, linkki
 Lisenssitieto kuvan yhteyteen, jos lisenssi vaatii
 Koodipohjien lähteet kommentteina koodiin

5. Ristiintestaus ja korjaukset (label: yhteinen)

 Jokainen testaa toisen pelisivun
 Löydetyt bugit omiksi issueiksi (label bugi)
 Bugit korjattu

6. Sivuston julkaisu (label: yhteinen)

 Valitaan alusta (students-palvelin tai GitHub Pages)
 Julkaistaan ja testataan julkaistu versio
 Osoite README-tiedostoon

7. Esittelyvideo (label: dokumentointi)

 Käsikirjoitus: tekijät ensin, sitten toiminnallisuudet
 Kuvaus ja editointi
 Palautus Moodleen


**Lyhyesti: mitä siinä käytännössä tehdään ja miksi**

1. Yhteinen tyylitiedosto
Teette yhden CSS-tiedoston, esimerkiksi css/tyyli.css, jota kaikki sivut käyttävät. Sen alkuun kirjoitetaan palettinne värit muuttujiksi, esimerkiksi --tummanvihrea: #1F3A2E;. Sen jälkeen kenenkään ei tarvitse muistaa värikoodeja, vaan väriin viitataan nimellä. Samaan tiedostoon tulevat fonttien lataus Google Fontsista sekä otsikoiden ja nappien tyylit. Näin kaikki sivut näyttävät samalta, mikä on tehtävänannossa vaatimuksena.

2. Pelisivu: oma taso
Tämä on jokaisen oma päätehtävä ja tuo eniten pisteitä. Jokainen tekee yhden pelin, esimerkiksi muistipelin, raahauspelin tai tietovisan, ja pelit eivät saa olla liian samanlaisia keskenään. Pelin pitää kertoa jokaisen vastauksen jälkeen, menikö se oikein vai väärin. Lopussa näytetään pisteet ja oikeat vastaukset. Pisteet tallennetaan selaimen muistiin (localStorage), josta Nikon koontisivu lukee ne. Siksi tallennusavaimen nimi, esimerkiksi taso1, pitää sopia yhdessä.

3. Saavutettavuus ja responsiivisuus
Tarkistatte, että kaikki voivat käyttää sivustoa. Teksti erottuu taustasta riittävästi, mitä voi testata esimerkiksi WebAIM Contrast Checkerillä. Kuvilla on alt-teksti, jonka ruudunlukija lukee näkövammaiselle. Sivustoa voi käyttää pelkällä näppäimistöllä Tab-näppäintä painelemalla. Sivu näyttää hyvältä myös puhelimessa ja tabletissa, mitä voi testata selaimen kehittäjätyökaluilla (F12) vaihtamalla näytön kokoa.

4. Kuvalähteet ja lisenssit
Kun käytätte netistä otettua kuvaa, esimerkiksi Pixabaysta, kirjoitatte sen tiedot yhteiseen tiedostoon: mikä kuva, kuka sen on tehnyt, millä lisenssillä ja mistä se on haettu. Jos käytätte netistä löytynyttä koodiesimerkkiä, sen lähde kirjoitetaan kommentiksi koodiin. Tämä on tehtävänannossa pakollista, ja siitä saa pisteitä.

5. Ristiintestaus ja korjaukset
Kun pelit ovat valmiita, jokainen pelaa jonkun toisen pelin ja yrittää löytää virheitä. Jokaisesta löydetystä bugista, esimerkiksi “pisteet eivät tallennu” tai “nappi ei toimi puhelimessa”, tehdään oma issue bugi-labelilla. Pelin tekijä korjaa omat buginsa.

6. Sivuston julkaisu
Lopuksi sivusto laitetaan verkkoon, jotta kuka tahansa voi avata sen linkistä. Tehtävänanto ehdottaa students-palvelinta tai GitHub Pagesia. Julkaisun jälkeen testataan, että kaikki toimii myös verkossa, ja osoite kirjoitetaan README-tiedostoon.

7. Esittelyvideo
Teette videon, jossa ensin esittäytyvät ryhmän jäsenet ja sitten näytetään, miten sivusto ja pelit toimivat. Kannattaa kirjoittaa etukäteen lyhyt käsikirjoitus siitä, kuka näyttää mitäkin, esimerkiksi niin, että jokainen esittelee oman pelinsä.