/**
 * Tiny House: ondersteunende code voor les 5 (slimme energie).
 * VERSIE SERVO:BIT (4tronix).
 * Zonnepaneel: plus op P0, min op GND (gaatjes aan de zijkant).
 * Warmtepomp (ventilator 5 V): servo-uitgang 15. Rood op V, zwart op G, blauw op S.
 * Deze code regelt het scherm, de ventilator en de batterij.
 * De leerlingen bouwen alleen de regels met de blokken hieronder.
 */
//% color="#2283d6" icon="" block="Tiny House"
namespace tinyhouse {
    let batterij = 50
    let zon = false
    let handAan = false
    let aanDezeTik = false
    let laadt = false
    let knipperDezeTik = false
    let bezig = false
    let frame = 0
    let paneelGevonden = false
    let paneelTeller = 0
    let regels: () => void = null

    //% block="elke halve seconde"
    //% weight=100
    export function elkeHalveSeconde(handler: () => void): void {
        regels = handler
    }

    //% block="zonlicht"
    //% weight=95
    export function zonlicht(): number {
        let paneel = pins.analogReadPin(AnalogPin.P0)
        // zonnepaneel gevonden (3 keer achter elkaar een waarde): vanaf nu telt het logo niet meer
        if (!paneelGevonden) {
            if (paneel > 30) {
                paneelTeller += 1
            } else {
                paneelTeller = 0
            }
            if (paneelTeller >= 3) {
                paneelGevonden = true
            }
        }
        // testen zonder bordje: vinger op het logo geeft lichtwaarde 101, net boven de drempel van 100.
        // Het logo laadt dus niet zelf: alleen als de code van de leerling goed is, gaat de batterij laden.
        if (!paneelGevonden && input.logoIsPressed()) {
            return 101
        }
        return paneel
    }

    //% block="laat zien $getal"
    //% weight=90
    export function laatZien(getal: number): void {
        bezig = true
        basic.showNumber(getal)
        bezig = false
    }

    //% block="zon aan"
    //% weight=85
    export function zonAan(): void {
        zon = true
    }

    //% block="zon uit"
    //% weight=84
    export function zonUit(): void {
        zon = false
    }

    //% block="er is zon"
    //% weight=80
    export function erIsZon(): boolean {
        return zon
    }

    //% block="laad batterij met $stap"
    //% stap.defl=2
    //% weight=75
    export function laadBatterij(stap: number): void {
        // keuze: de zonnestroom gaat naar de warmtepomp of naar de batterij, niet allebei
        if (warmtepompDraait()) {
            return
        }
        let voor = batterij
        batterij = Math.constrain(batterij + stap, 0, 100)
        if (batterij > voor) {
            laadt = true
        }
    }

    //% block="zet warmtepomp aan of uit"
    //% weight=70
    export function schakelWarmtepomp(): void {
        handAan = !handAan
    }

    //% block="warmtepomp draait"
    //% weight=65
    export function warmtepompDraait(): boolean {
        return handAan || aanDezeTik
    }

    //% block="verbruik batterij $stap"
    //% stap.defl=5
    //% weight=60
    export function verbruikBatterij(stap: number): void {
        batterij = Math.constrain(batterij - stap, 0, 100)
    }

    //% block="batterij is vol"
    //% weight=55
    export function batterijVol(): boolean {
        return batterij >= 100
    }

    //% block="warmtepomp aan"
    //% weight=50
    export function warmtepompAan(): void {
        aanDezeTik = true
    }

    //% block="warmtepomp uit"
    //% weight=49
    export function warmtepompUit(): void {
        handAan = false
        aanDezeTik = false
    }

    //% block="batterij"
    //% weight=45
    export function batterijNiveau(): number {
        return batterij
    }

    //% block="laat batterij knipperen"
    //% weight=44
    export function knipperBatterij(): void {
        knipperDezeTik = true
    }

    //% block="piep $aantal keer"
    //% aantal.defl=1
    //% weight=40
    export function piep(aantal: number): void {
        control.inBackground(function () {
            for (let i = 0; i < aantal; i++) {
                music.playTone(988, 150)
                basic.pause(100)
            }
        })
    }

    // ===== Servo:Bit: ventilator op servo-uitgang 15 via de PCA9685-chip =====
    let KANAAL = 15
    let ventilatorStand = -1
    function pcaSchrijf(register: number, waarde: number): void {
        let buf = pins.createBuffer(2)
        buf[0] = register
        buf[1] = waarde
        // 0x70 is het adres waarop elke PCA9685 luistert; 0x40 en 0x6A zijn de gangbare eigen adressen
        pins.i2cWriteBuffer(0x70, buf)
        pins.i2cWriteBuffer(0x40, buf)
        pins.i2cWriteBuffer(0x6A, buf)
    }
    function zetVentilator(aan: boolean): void {
        let stand = aan ? 1 : 0
        if (stand == ventilatorStand) {
            return
        }
        ventilatorStand = stand
        let basis = 6 + 4 * KANAAL
        // signaal volledig hoog (aan) of volledig laag (uit), geen servosignaal
        pcaSchrijf(basis, 0)
        pcaSchrijf(basis + 1, aan ? 0x10 : 0)
        pcaSchrijf(basis + 2, 0)
        pcaSchrijf(basis + 3, aan ? 0 : 0x10)
    }

    function zet(x: number, y: number, aan: boolean): void {
        if (aan) {
            led.plot(x, y)
        } else {
            led.unplot(x, y)
        }
    }

    function teken(): void {
        let draait = warmtepompDraait()
        zet(0, 0, zon)
        zet(1, 0, false)
        // middelste lampje bovenaan: zonnepaneel gevonden, logo werkt niet meer
        zet(2, 0, paneelGevonden)
        zet(3, 0, false)
        zet(4, 0, draait)
        let lampjes = Math.round(batterij / 5)
        // knipperen alleen als de code van de leerling daarom vraagt
        let knipper = knipperDezeTik && frame % 6 >= 3
        for (let i = 0; i < 20; i++) {
            zet(i % 5, 4 - Math.floor(i / 5), i < lampjes && !knipper)
        }
    }

    function tik(): void {
        aanDezeTik = false
        laadt = false
        knipperDezeTik = false
        if (regels) {
            regels()
        }
        // geen zon en batterij leeg: dan is er geen stroom
        if (!zon && batterij <= 0) {
            warmtepompUit()
        }
        zetVentilator(warmtepompDraait())
    }

    // zonder zonnepaneel zweeft P0 en geeft hij willekeurige waarden; zo leest hij dan 0
    pins.setPull(DigitalPin.P0, PinPullMode.PullDown)
    // geluid via de ingebouwde speaker van de micro:bit V2
    music.setBuiltInSpeakerEnabled(true)
    // servochip (PCA9685) wakker maken, ventilator uit
    pcaSchrijf(0x00, 0x01)
    basic.pause(5)
    ventilatorStand = -1
    zetVentilator(false)

    control.inBackground(function () {
        while (true) {
            tik()
            basic.pause(500)
        }
    })

    control.inBackground(function () {
        while (true) {
            if (!bezig) {
                teken()
            }
            frame += 1
            basic.pause(100)
        }
    })
}
