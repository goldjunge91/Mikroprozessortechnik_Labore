// Serielle Übertragung Questions
export const serialQuestions = [
    {
        type: 'multiple-choice',
        question: 'Welche Baudrate ist KEINE Standard-Baudrate für RS232?',
        options: ['9600', '19200', '25000', '115200'],
        correct: 2,
        explanation: `
            <strong>Standard RS232 Baudraten:</strong><br>
            • 110, 300, 600, 1200, 2400, 4800, 9600, 14400, 19200, 38400, 57600, 115200<br><br>
            25000 ist keine Standard-Baudrate!<br><br>
            Die Baudraten folgen meist einem Muster von Verdopplungen oder sind durch 300 teilbar.
        `
    },
    {
        type: 'input',
        question: 'Wie viele Bits hat ein kompletter RS232-Frame mit 8N1 Konfiguration? (nur Zahl)',
        correct: '10',
        explanation: `
            <strong>RS232 Frame mit 8N1:</strong><br>
            • 1 Startbit (immer 0)<br>
            • 8 Datenbits<br>
            • N = No Parity (0 Paritätsbits)<br>
            • 1 Stoppbit (immer 1)<br><br>
            <div class="frame-display">
            [Start | D0 | D1 | D2 | D3 | D4 | D5 | D6 | D7 | Stop]<br>
            [  0   | X  | X  | X  | X  | X  | X  | X  | X  |  1  ]
            </div>
            Gesamt: 1 + 8 + 0 + 1 = 10 Bits
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was sind die typischen Spannungspegel für eine logische "1" bei RS232?',
        options: [
            '+3V bis +15V',
            '-3V bis -15V',
            '0V bis +5V',
            '-15V bis 0V'
        ],
        correct: 1,
        explanation: `
            <strong>RS232 Spannungspegel (invertierte Logik!):</strong><br>
            • Logisch "1" (MARK): -3V bis -15V (typisch -12V)<br>
            • Logisch "0" (SPACE): +3V bis +15V (typisch +12V)<br><br>
            ⚠️ Wichtig: RS232 verwendet invertierte Logik!<br>
            • Hohe positive Spannung = logisch 0<br>
            • Negative Spannung = logisch 1<br><br>
            Der Bereich zwischen -3V und +3V ist undefiniert.
        `
    },
    {
        type: 'input',
        question: 'Bei 9600 Baud, wie lange dauert die Übertragung eines Bits in Mikrosekunden? (gerundet, nur Zahl)',
        correct: '104',
        explanation: `
            <strong>Berechnung der Bitdauer:</strong><br>
            Baudrate = Bits pro Sekunde<br><br>
            Bei 9600 Baud:<br>
            1 Bit = 1 / 9600 Sekunden<br>
            1 Bit = 0.0001041667 Sekunden<br>
            1 Bit = 104.1667 μs ≈ 104 μs<br><br>
            Formel: Bitdauer [μs] = 1.000.000 / Baudrate
        `
    },
    {
        type: 'multiple-choice',
        question: 'Wie viele Bits hat ein RS232-Frame mit 7E2 Konfiguration?',
        options: ['10 Bits', '11 Bits', '12 Bits', '9 Bits'],
        correct: 1,
        explanation: `
            <strong>RS232 Frame mit 7E2:</strong><br>
            • 1 Startbit<br>
            • 7 Datenbits<br>
            • E = Even Parity (1 Paritätsbit)<br>
            • 2 Stoppbits<br><br>
            <div class="frame-display">
            [Start|D0|D1|D2|D3|D4|D5|D6|Par|Stop|Stop]<br>
            [  0  | X| X| X| X| X| X| X| P | 1 | 1 ]
            </div>
            Gesamt: 1 + 7 + 1 + 2 = 11 Bits<br><br>
            Paritätsbit wird so gesetzt, dass Gesamtzahl der 1en gerade ist (Even Parity).
        `
    },
    {
        type: 'input',
        question: 'Bei 115200 Baud, wie lange dauert die Übertragung eines 10-Bit Frames in Mikrosekunden? (gerundet)',
        correct: '87',
        explanation: `
            <strong>Frame-Übertragungszeit berechnen:</strong><br>
            Baudrate: 115200 Bits/s<br>
            Frame: 10 Bits<br><br>
            Zeit pro Bit: 1/115200 = 8.68 μs<br>
            Zeit für 10 Bits: 10 × 8.68 μs = 86.8 μs ≈ 87 μs<br><br>
            Alternative Berechnung:<br>
            Zeit = (Anzahl_Bits × 1.000.000) / Baudrate<br>
            Zeit = (10 × 1.000.000) / 115200 = 86.8 μs
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was bedeutet "Break" Kondition bei RS232?',
        options: [
            'TX-Leitung wird für mindestens 1 Frame-Zeit auf SPACE (0) gehalten',
            'Unterbrechung der Stromversorgung',
            'TX-Leitung wird auf MARK (1) gehalten',
            'Fehler im Paritätsbit'
        ],
        correct: 0,
        explanation: `
            <strong>Break-Kondition bei RS232:</strong><br>
            • TX-Leitung wird kontinuierlich auf SPACE (logisch 0) gehalten<br>
            • Dauer: Mindestens so lange wie ein kompletter Frame<br>
            • Spannungspegel: +3V bis +15V (SPACE)<br><br>
            <div class="frame-display">
            Normal: --[0|DDDDDDDD|1]--[0|DDDDDDDD|1]--<br>
            Break:  ----------------[BREAK]----------------
            </div><br>
            Verwendung:<br>
            • Attention-Signal an Empfänger<br>
            • Reset-Kommando<br>
            • Unterbrechung laufender Übertragung
        `
    },
    {
        type: 'input',
        question: 'Welches Paritätsbit (0 oder 1) wird für 0b1010101 bei Even Parity gesetzt?',
        correct: '0',
        explanation: `
            <strong>Even Parity Berechnung:</strong><br>
            Datenbits: 1010101<br>
            Anzahl der 1en zählen: 1+0+1+0+1+0+1 = 4<br><br>
            Even Parity Regel:<br>
            • Gesamtzahl der 1en (Daten + Parity) muss gerade sein<br>
            • Aktuelle 1en: 4 (bereits gerade)<br>
            • Paritätsbit: 0 (hält Gesamt gerade: 4+0=4)<br><br>
            ✅ Korrekt: Paritätsbit = 0, damit Gesamt gerade bleibt<br>
            Bei 4 Einsen (gerade) muss Paritätsbit 0 sein für Even Parity.
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was ist der Unterschied zwischen RTS/CTS und XON/XOFF Flow Control?',
        options: [
            'RTS/CTS ist Hardware-basiert, XON/XOFF ist Software-basiert',
            'RTS/CTS ist langsamer als XON/XOFF',
            'Kein Unterschied',
            'XON/XOFF verwendet zusätzliche Leitungen'
        ],
        correct: 0,
        explanation: `
            <strong>Flow Control Vergleich:</strong><br><br>
            <strong>RTS/CTS (Hardware Flow Control):</strong><br>
            • Separate Signalleitungen (RTS = Request To Send, CTS = Clear To Send)<br>
            • Keine Bandbreite der Datenleitung belegt<br>
            • Schnelle Reaktion<br>
            • Zusätzliche Pins erforderlich<br><br>
            <strong>XON/XOFF (Software Flow Control):</strong><br>
            • Steuerzeichen in Datenstrom (XON=0x11, XOFF=0x13)<br>
            • Belegt Bandbreite der Datenleitung<br>
            • Nur TX/RX Leitungen erforderlich<br>
            • Problematisch bei binären Daten
        `
    },
    {
        type: 'input',
        question: 'Bei welcher maximalen Kabellänge kann RS232 noch bei 9600 Baud zuverlässig funktionieren? (Meter)',
        correct: '15',
        explanation: `
            <strong>RS232 Kabellängen-Spezifikation:</strong><br>
            Standard EIA-232: Maximal 15 Meter (50 Fuß)<br><br>
            Faktoren die die Länge begrenzen:<br>
            • Kabelkapazität (typisch 2500 pF max)<br>
            • Signaldämpfung<br>
            • Übersprechen zwischen Leitungen<br>
            • EMI/RFI Interferenzen<br><br>
            Praktische Werte:<br>
            • 9600 Baud: bis 15m problemlos<br>
            • 115200 Baud: oft nur 3-5m<br>
            • Mit Qualitätskabeln: bis 30m möglich
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was ist der Zweck des DTR (Data Terminal Ready) Signals?',
        options: [
            'Zeigt an, dass das Terminal bereit zum Kommunizieren ist',
            'Fragt nach Sendeberechtigung',
            'Überträgt Daten',
            'Zeigt Fehler an'
        ],
        correct: 0,
        explanation: `
            <strong>DTR (Data Terminal Ready) Signal:</strong><br>
            • Wird vom DTE (Terminal/Computer) ausgegeben<br>
            • Zeigt DCE (Modem/Gerät) an: "Ich bin bereit"<br>
            • Bleibt aktiv während gesamter Sitzung<br><br>
            Handshake-Sequenz:<br>
            1. DTE aktiviert DTR → "Ich bin da"<br>
            2. DCE aktiviert DSR → "Ich bin auch da"<br>
            3. DCE aktiviert DCD → "Träger erkannt"<br>
            4. Datenübertragung kann beginnen<br><br>
            DTR wird auch für Auto-Reset bei Arduino verwendet!
        `
    },
    {
        type: 'input',
        question: 'Was ist die ASCII-Dezimalzahl für XON (Flow Control Resume)?',
        correct: '17',
        explanation: `
            <strong>XON/XOFF Flow Control Zeichen:</strong><br>
            XON (Transmit On): ASCII 17 (0x11, ^Q)<br>
            XOFF (Transmit Off): ASCII 19 (0x13, ^S)<br><br>
            <div class="frame-display">
            Sender: "Daten..." → XOFF empfangen → Stopp<br>
            Empfänger: Buffer voll → sendet XOFF (19)<br>
            Empfänger: Buffer frei → sendet XON (17)<br>
            Sender: XON empfangen → Weiter senden
            </div><br>
            Problem: Funktioniert nicht bei binären Daten, da 0x11 und 0x13 auch als Daten vorkommen können.
        `
    },
    {
        type: 'multiple-choice',
        question: 'Welche Eigenschaft macht RS485 vorteilhaft gegenüber RS232?',
        options: [
            'Differenzielle Signalübertragung und Multi-Point Fähigkeit',
            'Höhere Spannung',
            'Einfachere Verkabelung',
            'Niedrigere Kosten'
        ],
        correct: 0,
        explanation: `
            <strong>RS485 vs RS232 Vorteile:</strong><br><br>
            <strong>RS485:</strong><br>
            • Differenziell: A/B Leitungspaar (bessere Störfestigkeit)<br>
            • Multi-Point: Bis 32 Geräte an einem Bus<br>
            • Größere Distanzen: bis 1200m<br>
            • Höhere Geschwindigkeiten: bis 10 Mbps<br>
            • Spannungspegel: ±1.5V bis ±6V<br><br>
            <strong>RS232:</strong><br>
            • Single-ended: Referenz zu GND<br>
            • Point-to-Point: nur 2 Geräte<br>
            • Kurze Distanzen: bis 15m<br>
            • Niedrigere Geschwindigkeiten<br>
            • Höhere Spannungen: ±3V bis ±15V
        `
    },
    {
        type: 'input',
        question: 'Wie viele Bytes können bei 9600 Baud mit 8N1 theoretisch pro Sekunde übertragen werden?',
        correct: '960',
        explanation: `
            <strong>Durchsatz-Berechnung:</strong><br>
            Baudrate: 9600 Bits/s<br>
            Frame-Format: 8N1 = 10 Bits pro Zeichen<br><br>
            Berechnung:<br>
            Zeichen/s = Baudrate / Bits_pro_Frame<br>
            Zeichen/s = 9600 / 10 = 960 Zeichen/s<br><br>
            Da 1 Zeichen = 1 Byte:<br>
            → 960 Bytes/s theoretischer Durchsatz<br><br>
            Praktisch meist weniger durch:<br>
            • Inter-Frame-Pausen<br>
            • Flow Control Overhead<br>
            • Protokoll-Overhead
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was passiert, wenn ein Framing Error auftritt?',
        options: [
            'Stoppbit wurde nicht korrekt als 1 erkannt',
            'Paritätsfehler wurde erkannt',
            'Baudrate ist falsch eingestellt',
            'Kabel ist unterbrochen'
        ],
        correct: 0,
        explanation: `
            <strong>Framing Error:</strong><br>
            Tritt auf, wenn das erwartete Stoppbit nicht als logisch 1 empfangen wird.<br><br>
            Mögliche Ursachen:<br>
            • Falsche Baudrate (häufigste Ursache)<br>
            • Elektrische Störungen<br>
            • Break-Kondition<br>
            • Kabelprobleme<br><br>
            <div class="frame-display">
            Erwartet: [0|DDDDDDDD|1]<br>
            Empfangen: [0|DDDDDDDD|0] ← Framing Error!
            </div><br>
            Der UART kann dadurch die Synchronisation verlieren.
        `
    },
    {
        type: 'input',
        question: 'Bei RS232, welche Mindestspannung definiert eine gültige logische "0" (SPACE)?',
        correct: '3',
        explanation: `
            <strong>RS232 Spannungspegel Definition:</strong><br>
            Nach EIA-232 Standard:<br><br>
            <strong>Sender (Driver):</strong><br>
            • Logisch "0" (SPACE): +5V bis +15V<br>
            • Logisch "1" (MARK): -5V bis -15V<br><br>
            <strong>Empfänger (Receiver):</strong><br>
            • Logisch "0" (SPACE): +3V bis +15V<br>
            • Logisch "1" (MARK): -3V bis -15V<br><br>
            Ungültiger Bereich: -3V bis +3V<br><br>
            Die 2V Differenz zwischen Sender und Empfänger schafft Noise Margin.
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was ist der Unterschied zwischen Baud und Bits pro Sekunde (bps)?',
        options: [
            'Baud sind Symbolwechsel/s, bps sind übertragene Bits/s',
            'Baud ist immer höher als bps',
            'Kein Unterschied - sind identisch',
            'Baud wird nur bei RS232 verwendet'
        ],
        correct: 0,
        explanation: `
            <strong>Baud vs. Bits pro Sekunde:</strong><br><br>
            <strong>Baud (Symbolrate):</strong><br>
            • Anzahl Signalwechsel pro Sekunde<br>
            • Ein Symbol kann mehrere Bits repräsentieren<br><br>
            <strong>Bits pro Sekunde (bps):</strong><br>
            • Tatsächlich übertragene Datenbits pro Sekunde<br><br>
            <strong>Beispiele:</strong><br>
            • RS232: 1 Symbol = 1 Bit → Baud = bps<br>
            • QAM-16: 1 Symbol = 4 Bits → 2400 Baud = 9600 bps<br>
            • FSK: 1 Symbol = 1 Bit → Baud = bps<br><br>
            Bei einfacher Modulation: Baud = bps
        `
    },
    {
        type: 'input',
        question: 'Wie viele Stoppbits werden minimal benötigt bei sehr hohen Baudraten (>19200)?',
        correct: '1',
        explanation: `
            <strong>Stoppbit-Anforderungen:</strong><br>
            Minimal immer: 1 Stoppbit<br><br>
            <strong>Historische Entwicklung:</strong><br>
            • Alte mechanische Teletypen: 2 Stoppbits bei niedrigen Baudraten<br>
            • Moderne UARTs: 1 Stoppbit reicht aus<br><br>
            <strong>Stoppbit-Auswahl:</strong><br>
            • 1 Stoppbit: Standard für alle Baudraten<br>
            • 1.5 Stoppbits: Selten verwendet<br>
            • 2 Stoppbits: Nur bei sehr alten/langsamen Geräten<br><br>
            Bei hohen Baudraten ist 1 Stoppbit völlig ausreichend für Synchronisation.
        `
    },
    {
        type: 'multiple-choice',
        question: 'Welche Funktion hat das RI (Ring Indicator) Signal?',
        options: [
            'Zeigt eingehenden Anruf bei Modem-Verbindungen an',
            'Zeigt Bereitschaft zum Senden an',
            'Überträgt Uhrsignal',
            'Zeigt Datenende an'
        ],
        correct: 0,
        explanation: `
            <strong>RI (Ring Indicator) Signal:</strong><br>
            • Wird vom DCE (Modem) zum DTE (Computer) gesendet<br>
            • Zeigt eingehende Verbindungsanfrage an<br>
            • Typischerweise bei Telefon-Modem Anwendungen<br><br>
            <strong>Timing bei Telefonmodem:</strong><br>
            1. Telefon klingelt → Modem aktiviert RI<br>
            2. Computer erkennt RI → kann Anruf annehmen<br>
            3. DTR aktivieren → Auto-Answer<br><br>
            <strong>Moderne Verwendung:</strong><br>
            • Selten verwendet (kein Modem mehr)<br>
            • Bei einigen GSM/GPS Modulen: SMS/Call Indication<br>
            • Pin oft nicht angeschlossen
        `
    },
    {
        type: 'input',
        question: 'Bei 4800 Baud, wie viele komplette 11-Bit Frames können pro Sekunde übertragen werden?',
        correct: '436',
        explanation: `
            <strong>Frame-Rate Berechnung:</strong><br>
            Baudrate: 4800 Bits/s<br>
            Frame-Größe: 11 Bits<br><br>
            Frames/s = Baudrate / Bits_pro_Frame<br>
            Frames/s = 4800 / 11 = 436.36...<br><br>
            Da nur komplette Frames zählen: 436 Frames/s<br><br>
            <strong>Überprüfung:</strong><br>
            436 × 11 = 4796 Bits/s (verbraucht)<br>
            4800 - 4796 = 4 Bits/s (übrig)<br>
            Reicht nicht für weiteren Frame (bräuchte 11 Bits)
        `
    }
];