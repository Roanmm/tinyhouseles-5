Tiny House: slimme energie
@diffs true
Welkom @showdialog
In deze les programmeer je de thuisbatterij van jullie tiny house.
Het zonnepaneel meet hoeveel licht er is. Met dat licht laadt een batterij op het scherm van de micro:bit. De warmtepomp (de ventilator) gebruikt de stroom weer.
Je werkt in 3 delen. Na elk deel download je de code en test je hem.
Hint: klik op het gloeilampje als je wilt zien hoe het eruit moet zien.
Deel 1: laden en gebruiken @showdialog
In deel 1 zorg je dat:
de micro:bit meet of de zon schijnt;
de batterij oplaadt als er zon is;
je met knop B de warmtepomp aan en uit zet;
de batterij leegloopt als de warmtepomp draait zonder zon.
Stap 1: elke halve seconde
Pak het blok `||tinyhouse:elke halve seconde||` uit het menu Tiny House en zet het op het werkveld.
Waarom? Een slim huis kijkt steeds opnieuw hoe het ervoor staat. Alles wat je in dit blok zet, doet de micro:bit elke halve seconde.
```blocks
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
})
```
Stap 2: zonlicht meten
Maak een variabele `||variables:licht||`. Zet in `||tinyhouse:elke halve seconde||` het blok `||variables:stel licht in op||` en zet daar `||tinyhouse:zonlicht||` in.
Waarom? Het zonnepaneel geeft een getal: hoe meer licht, hoe hoger het getal. In de variabele `||variables:licht||` onthoudt de micro:bit dat getal.
```blocks
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
    licht = tinyhouse.zonlicht()
})
```
Stap 3: licht laten zien
Zet een blok `||input:wanneer knop A wordt ingedrukt||` op het werkveld. Zet daarin `||tinyhouse:laat zien||` met de variabele `||variables:licht||`.
Waarom? Zo kun je met knop A zien hoeveel licht het paneel nu meet. Handig om te testen.
```blocks
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
    licht = tinyhouse.zonlicht()
})
input.onButtonPressed(Button.A, function () {
    tinyhouse.laatZien(licht)
})
```
Stap 4: schijnt de zon?
Zet onder het meten een `||logic:als dan anders||`. Als `||variables:licht||` groter dan 100 is: `||tinyhouse:zon aan||`. Anders: `||tinyhouse:zon uit||`.
Waarom? Pas boven de 100 is er genoeg licht om stroom te maken. Het lampje linksboven laat zien of de zon aan staat.
Testen in de simulator: houd je muis op het logo van de micro:bit. Dat telt als zon.
```blocks
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
    licht = tinyhouse.zonlicht()
    if (licht > 100) {
        tinyhouse.zonAan()
    } else {
        tinyhouse.zonUit()
    }
})
input.onButtonPressed(Button.A, function () {
    tinyhouse.laatZien(licht)
})
```
Stap 5: batterij laden
Zet eronder een `||logic:als||`-blok. Als `||tinyhouse:er is zon||`: `||tinyhouse:laad batterij met 2||`.
Waarom? Zonnestroom die je niet meteen gebruikt, bewaar je in de thuisbatterij. Het balkje onderaan het scherm loopt vol.
```blocks
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
    licht = tinyhouse.zonlicht()
    if (licht > 100) {
        tinyhouse.zonAan()
    } else {
        tinyhouse.zonUit()
    }
    if (tinyhouse.erIsZon()) {
        tinyhouse.laadBatterij(2)
    }
})
input.onButtonPressed(Button.A, function () {
    tinyhouse.laatZien(licht)
})
```
Stap 6: warmtepomp aan en uit
Zet een blok `||input:wanneer knop B wordt ingedrukt||` op het werkveld. Zet daarin `||tinyhouse:zet warmtepomp aan of uit||`.
Waarom? Met knop B vraagt het huis om warmte. Het lampje rechtsboven laat zien dat de warmtepomp draait.
```blocks
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
    licht = tinyhouse.zonlicht()
    if (licht > 100) {
        tinyhouse.zonAan()
    } else {
        tinyhouse.zonUit()
    }
    if (tinyhouse.erIsZon()) {
        tinyhouse.laadBatterij(2)
    }
})
input.onButtonPressed(Button.A, function () {
    tinyhouse.laatZien(licht)
})
input.onButtonPressed(Button.B, function () {
    tinyhouse.schakelWarmtepomp()
})
```
Stap 7: batterij gebruiken
Zet in `||tinyhouse:elke halve seconde||` nog een `||logic:als||`-blok. Als `||logic:niet||` `||tinyhouse:er is zon||` en `||tinyhouse:warmtepomp draait||`: `||tinyhouse:verbruik batterij 5||`.
Waarom? Zonder zon komt de stroom voor de warmtepomp uit de batterij. Is er wel zon, dan draait de warmtepomp op zonnestroom en blijft de batterij gelijk.
Let op: laat het getal op 5 staan.
```blocks
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
    licht = tinyhouse.zonlicht()
    if (licht > 100) {
        tinyhouse.zonAan()
    } else {
        tinyhouse.zonUit()
    }
    if (tinyhouse.erIsZon()) {
        tinyhouse.laadBatterij(2)
    }
    if (!(tinyhouse.erIsZon()) && tinyhouse.warmtepompDraait()) {
        tinyhouse.verbruikBatterij(5)
    }
})
input.onButtonPressed(Button.A, function () {
    tinyhouse.laatZien(licht)
})
input.onButtonPressed(Button.B, function () {
    tinyhouse.schakelWarmtepomp()
})
```
Test deel 1 @showdialog
Download je code en zet de micro:bit in het huisje. Kijk in je boekje hoe dat gaat.
Test of dit klopt:
Schijn met de zaklamp op het zonnepaneel: het zonlampje gaat aan en de batterij laadt.
Druk op B: de ventilator gaat aan. Nog een keer B: hij gaat uit.
Zaklamp uit en ventilator aan: de batterij loopt leeg.
Zaklamp aan en ventilator aan: de batterij blijft gelijk.
Werkt alles? Ga dan door naar deel 2.
Deel 2: slim gebruik en noodstroom @showdialog
In deel 2 maak je het huis slim:
is de batterij vol en schijnt de zon nog? Dan gaat de warmtepomp vanzelf aan;
is de batterij bijna leeg? Dan stopt de warmtepomp en knippert de batterij.
Stap 8: slim gebruik
Zet in `||tinyhouse:elke halve seconde||` een `||logic:als||`-blok. Als `||tinyhouse:er is zon||` en `||tinyhouse:batterij is vol||`: `||tinyhouse:warmtepomp aan||`.
Waarom? De batterij kan niet voller. Gebruik de extra zonnestroom meteen, in plaats van hem weg te gooien.
```blocks
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
    licht = tinyhouse.zonlicht()
    if (licht > 100) {
        tinyhouse.zonAan()
    } else {
        tinyhouse.zonUit()
    }
    if (tinyhouse.erIsZon()) {
        tinyhouse.laadBatterij(2)
    }
    if (!(tinyhouse.erIsZon()) && tinyhouse.warmtepompDraait()) {
        tinyhouse.verbruikBatterij(5)
    }
    if (tinyhouse.erIsZon() && tinyhouse.batterijVol()) {
        tinyhouse.warmtepompAan()
    }
})
input.onButtonPressed(Button.A, function () {
    tinyhouse.laatZien(licht)
})
input.onButtonPressed(Button.B, function () {
    tinyhouse.schakelWarmtepomp()
})
```
Stap 9: noodstroom
Zet eronder een `||logic:als||`-blok. Als `||logic:niet||` `||tinyhouse:er is zon||` en `||tinyhouse:batterij||` kleiner dan of gelijk aan 25: `||tinyhouse:laat batterij knipperen||`.
Zet daarbinnen nog een `||logic:als||`. Als `||tinyhouse:warmtepomp draait||` en `||tinyhouse:batterij||` groter dan 20: `||tinyhouse:warmtepomp uit||`.
Waarom? Het laatste streepje is noodstroom. Het huis stopt de warmtepomp en waarschuwt je. Wil je toch door? Druk dan nog een keer op B.
```blocks
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
    licht = tinyhouse.zonlicht()
    if (licht > 100) {
        tinyhouse.zonAan()
    } else {
        tinyhouse.zonUit()
    }
    if (tinyhouse.erIsZon()) {
        tinyhouse.laadBatterij(2)
    }
    if (!(tinyhouse.erIsZon()) && tinyhouse.warmtepompDraait()) {
        tinyhouse.verbruikBatterij(5)
    }
    if (tinyhouse.erIsZon() && tinyhouse.batterijVol()) {
        tinyhouse.warmtepompAan()
    }
    if (!(tinyhouse.erIsZon()) && tinyhouse.batterijNiveau() <= 25) {
        tinyhouse.knipperBatterij()
        if (tinyhouse.warmtepompDraait() && tinyhouse.batterijNiveau() > 20) {
            tinyhouse.warmtepompUit()
        }
    }
})
input.onButtonPressed(Button.A, function () {
    tinyhouse.laatZien(licht)
})
input.onButtonPressed(Button.B, function () {
    tinyhouse.schakelWarmtepomp()
})
```
Test deel 2 @showdialog
Download je code en zet de micro:bit in het huisje.
Test of dit klopt:
Schijn met de zaklamp tot de batterij vol is: de ventilator gaat vanzelf aan.
Zaklamp uit: de ventilator stopt.
Druk op B en wacht: bij het laatste streepje stopt de ventilator en knippert het streepje.
Druk nog een keer op B: de ventilator draait op noodstroom door tot de batterij leeg is.
Werkt alles? Ga dan door naar deel 3.
Deel 3: geluid @showdialog
In deel 3 laat je het huis piepen:
1 piepje als de batterij vol is en de warmtepomp vanzelf aangaat;
2 piepjes als de noodstroom begint.
Stap 10: 1 piepje bij een volle batterij
Maak een variabele `||variables:volGepiept||`.
Zet in het blok van stap 8, onder `||tinyhouse:warmtepomp aan||`: als `||logic:niet||` `||variables:volGepiept||`, dan `||tinyhouse:piep 1 keer||` en `||variables:stel volGepiept in op||` `||logic:waar||`.
Klik op het plusje van het blok van stap 8 zodat er anders bij komt. Zet daarin `||variables:stel volGepiept in op||` `||logic:onwaar||`.
Waarom? Zonder die variabele piept het huis elke halve seconde. De variabele onthoudt dat er al gepiept is.
```blocks
let volGepiept = false
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
    licht = tinyhouse.zonlicht()
    if (licht > 100) {
        tinyhouse.zonAan()
    } else {
        tinyhouse.zonUit()
    }
    if (tinyhouse.erIsZon()) {
        tinyhouse.laadBatterij(2)
    }
    if (!(tinyhouse.erIsZon()) && tinyhouse.warmtepompDraait()) {
        tinyhouse.verbruikBatterij(5)
    }
    if (tinyhouse.erIsZon() && tinyhouse.batterijVol()) {
        tinyhouse.warmtepompAan()
        if (!(volGepiept)) {
            tinyhouse.piep(1)
            volGepiept = true
        }
    } else {
        volGepiept = false
    }
    if (!(tinyhouse.erIsZon()) && tinyhouse.batterijNiveau() <= 25) {
        tinyhouse.knipperBatterij()
        if (tinyhouse.warmtepompDraait() && tinyhouse.batterijNiveau() > 20) {
            tinyhouse.warmtepompUit()
        }
    }
})
input.onButtonPressed(Button.A, function () {
    tinyhouse.laatZien(licht)
})
input.onButtonPressed(Button.B, function () {
    tinyhouse.schakelWarmtepomp()
})
```
Stap 11: 2 piepjes bij noodstroom
Zet in het blok van stap 9, onder `||tinyhouse:warmtepomp uit||`: `||tinyhouse:piep 2 keer||`.
Waarom? Hier hoef je niets te onthouden: de warmtepomp stopt meteen, dus dit gebeurt maar één keer.
```blocks
let volGepiept = false
let licht = 0
tinyhouse.elkeHalveSeconde(function () {
    licht = tinyhouse.zonlicht()
    if (licht > 100) {
        tinyhouse.zonAan()
    } else {
        tinyhouse.zonUit()
    }
    if (tinyhouse.erIsZon()) {
        tinyhouse.laadBatterij(2)
    }
    if (!(tinyhouse.erIsZon()) && tinyhouse.warmtepompDraait()) {
        tinyhouse.verbruikBatterij(5)
    }
    if (tinyhouse.erIsZon() && tinyhouse.batterijVol()) {
        tinyhouse.warmtepompAan()
        if (!(volGepiept)) {
            tinyhouse.piep(1)
            volGepiept = true
        }
    } else {
        volGepiept = false
    }
    if (!(tinyhouse.erIsZon()) && tinyhouse.batterijNiveau() <= 25) {
        tinyhouse.knipperBatterij()
        if (tinyhouse.warmtepompDraait() && tinyhouse.batterijNiveau() > 20) {
            tinyhouse.warmtepompUit()
            tinyhouse.piep(2)
        }
    }
})
input.onButtonPressed(Button.A, function () {
    tinyhouse.laatZien(licht)
})
input.onButtonPressed(Button.B, function () {
    tinyhouse.schakelWarmtepomp()
})
```
Test deel 3 @showdialog
Download je code en zet de micro:bit in het huisje.
Test of dit klopt:
Laad de batterij vol met de zaklamp: je hoort 1 piepje als de ventilator vanzelf aangaat.
Zaklamp uit, druk op B en wacht: bij het laatste streepje hoor je 2 piepjes.
Werkt alles? Dan is jullie tiny house klaar!


> Open deze pagina op [https://roanmm.github.io/tinyhouseles-5/](https://roanmm.github.io/tinyhouseles-5/)

## Gebruiken als extensie

Deze repository kan worden toegevoegd als **extensie** in MakeCode.

* open [https://makecode.microbit.org/](https://makecode.microbit.org/)
* klik op **Nieuw project**
* klik op **Extensies** onder het tandwielmenu
* zoeken naar **https://github.com/roanmm/tinyhouseles-5** en importeren

## Dit project bewerken

Om deze repository te bewerken in MakeCode.

* open [https://makecode.microbit.org/](https://makecode.microbit.org/)
* klik op **Importeren** en klik vervolgens op **Importeer URL**
* plak **https://github.com/roanmm/tinyhouseles-5** en klik op importeren

#### Metadata (gebruikt voor zoeken, rendering)

* for PXT/microbit
<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
