## UI-suunnitelma

### Värit /color_palette

- tummanvihreä: #1F3A2E
- metsänvihreä: #3E6B4F
- kupari: #8A5A2B
- kerma: #E9E4D4
- salvia: #A7B89A
- vaalea kupari: #C2884B

![alt text](color_palette.png)

### Typografia

- Otsikko: Nunito
- leipäteksti: Lora

### Muotoilu

Painikkeiden + teksti / kuvakenttien pyöristys: border radius: 30%

### Sivun reunat ja maksimileveys (Page Margins & Max-Width)

//Huom tämä osio tekoälyltä ideoitu !

| Näyttökoko             | Sivun reunamarginaali (Margin)   | Sivun maksimileveys (Max-width) |
| :--------------------- | :------------------------------- | :------------------------------ |
| **Työpöytä (Desktop)** | `auto` (Keskittää sisällön)      | `1200px`                        |
| **Tabletti (Tablet)**  | `32px` (Turva-alue sivuilla)     | Joustava / `100%`               |
| **Mobiili (Mobile)**   | `16px` (Maksimoi tilan näytöllä) | Joustava / `100%`               |

---

### Saavutettavuus

Noudatamme sivustolla WCAG 2.2 mukaisia A- ja AA-tason saavutettavuusvaatimuksia. Varmistamme tämän seuraavilla säännöillä:

##### Värit ja kontrasti

- Tekstin ja taustan värikontrasti on riittävän suuri (vähintään 4.5:1).
- Painikkeiden, ikonien ja muiden käyttöliittymän osien kontrasti on vähintään 3:1.

##### Sivuston rakenne

- Sivuston html rakenteessa huomoidaan semaattisuus.
- Käytämme selkeää ja loogista HTML-rakennetta (esim. otsikot h1-h6 järjestyksessä).
- Käytämme oikeita elementtejä oikeisiin asioihin (esim. painike on button ja linkki on a).
- Määrittelemme tekstikoot (font-size) ja tyhjät tilat (padding, margin) rem-yksikköinä px-yksiköiden sijaan (Peruskoko on 1rem = 16px).

##### Kuvat ja videot

- Kuville ja videoille laitamme alt tekstit (jos kuva on koriste jätämme alt tyhjäksi).

### Responsiivisuus

- Tabletti: leveys 768px - 1024px
- Mobiililaite: leveys alle 768px

### Sivun rakenne / wireframe

#### etusivu desktop

![alt text](etusivu_wireframe.png)

#### etusivu mobile (Alle 768px)

![alt text](etusivu_wireframe_mobiili.png)
