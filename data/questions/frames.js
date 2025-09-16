// Frame-Konvertierung Questions
export const framesQuestions = [
    {
        type: 'input',
        question: 'Konvertieren Sie das ASCII-Zeichen "A" in Hexadezimal (Format: 0x..)',
        correct: '0x41',
        explanation: `
            <strong>ASCII-Tabelle für Großbuchstaben:</strong><br>
            "A" = 65 (dezimal) = 0x41 (hexadezimal)<br><br>
            Merkhilfe:<br>
            • A-Z beginnen bei 0x41 (65 dezimal)<br>
            • a-z beginnen bei 0x61 (97 dezimal)<br>
            • 0-9 beginnen bei 0x30 (48 dezimal)<br><br>
            Differenz Groß-/Kleinbuchstaben: 0x20 (32)
        `
    },
    {
        type: 'multiple-choice',
        question: 'Welches ASCII-Zeichen entspricht 0x20?',
        options: ['Null-Zeichen', 'Leerzeichen', 'Neue Zeile', 'Tab'],
        correct: 1,
        explanation: `
            <strong>Wichtige ASCII-Steuerzeichen:</strong><br>
            • 0x00 = NUL (Null)<br>
            • 0x09 = TAB (Horizontal Tab)<br>
            • 0x0A = LF (Line Feed / Neue Zeile)<br>
            • 0x0D = CR (Carriage Return)<br>
            • 0x20 = SPACE (Leerzeichen) ← Erstes druckbares Zeichen!<br><br>
            ASCII 0x00-0x1F sind Steuerzeichen<br>
            ASCII 0x20-0x7E sind druckbare Zeichen
        `
    },
    {
        type: 'input',
        question: 'Konvertieren Sie 0x48 in das entsprechende ASCII-Zeichen (nur das Zeichen eingeben)',
        correct: 'H',
        explanation: `
            <strong>Hex zu ASCII Konvertierung:</strong><br>
            0x48 = 72 (dezimal)<br><br>
            In der ASCII-Tabelle:<br>
            • 0x41 = A (65)<br>
            • 0x42 = B (66)<br>
            • ...<br>
            • 0x48 = H (72) ← 8. Buchstabe des Alphabets<br><br>
            Formel: 0x41 + (Position im Alphabet - 1)
        `
    },
    {
        type: 'multiple-choice',
        question: 'Wie viele Bits werden für ein Standard ASCII-Zeichen verwendet?',
        options: ['6 Bits', '7 Bits', '8 Bits', '16 Bits'],
        correct: 1,
        explanation: `
            <strong>ASCII Zeichenkodierung:</strong><br>
            • Standard ASCII: 7 Bits (0-127)<br>
            • Extended ASCII: 8 Bits (0-255)<br><br>
            Original ASCII verwendet nur 7 Bits:<br>
            • Bit 0-6: Zeichencode<br>
            • Bit 7: Oft für Parität oder erweiterte Zeichen<br><br>
            Moderne Systeme verwenden meist 8-Bit (1 Byte) pro Zeichen, aber nur die ersten 128 Zeichen (0x00-0x7F) sind standardisiert.
        `
    },
    {
        type: 'input',
        question: 'Konvertieren Sie die Ziffer "7" in ihre ASCII-Hex-Repräsentation:',
        correct: '0x37',
        explanation: `
            <strong>ASCII-Ziffern Konvertierung:</strong><br>
            Ziffern 0-9 beginnen bei ASCII 0x30<br><br>
            "0" = 0x30 (48 dezimal)<br>
            "1" = 0x31 (49 dezimal)<br>
            ...<br>
            "7" = 0x37 (55 dezimal)<br>
            "9" = 0x39 (57 dezimal)<br><br>
            Formel: ASCII_Ziffer = 0x30 + Ziffer_Wert<br>
            Beispiel: "7" = 0x30 + 7 = 0x37
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was ist der dezimale ASCII-Wert für das Zeichen "?"',
        options: ['60', '63', '58', '64'],
        correct: 1,
        explanation: `
            <strong>ASCII Sonderzeichen:</strong><br>
            Einige wichtige Sonderzeichen:<br>
            • "!" = 33 (0x21)<br>
            • "?" = 63 (0x3F)<br>
            • "@" = 64 (0x40)<br>
            • ":" = 58 (0x3A)<br>
            • "<" = 60 (0x3C)<br><br>
            Das "?" steht direkt vor "@" (64) in der ASCII-Tabelle,<br>
            daher ist "?" = 63.<br><br>
            Merkhilfe: "?" kommt direkt vor "A" (65)
        `
    },
    {
        type: 'input',
        question: 'Dekodieren Sie die Hex-Sequenz: 0x48 0x65 0x6C 0x6C 0x6F (als Text):',
        correct: 'Hello',
        explanation: `
            <strong>Multi-Byte ASCII Dekodierung:</strong><br>
            0x48 = 72 = 'H'<br>
            0x65 = 101 = 'e'<br>
            0x6C = 108 = 'l'<br>
            0x6C = 108 = 'l'<br>
            0x6F = 111 = 'o'<br><br>
            <div class="frame-display">
            48 65 6C 6C 6F (hex)<br>
            H  e  l  l  o  (ASCII)
            </div><br>
            Zusammengefügt: "Hello"
        `
    },
    {
        type: 'multiple-choice',
        question: 'Welcher ASCII-Code ist das Line Feed (LF) Zeichen?',
        options: ['0x0A', '0x0D', '0x09', '0x08'],
        correct: 0,
        explanation: `
            <strong>Wichtige ASCII-Steuerzeichen:</strong><br>
            • 0x08 = BS (Backspace)<br>
            • 0x09 = HT (Horizontal Tab)<br>
            • 0x0A = LF (Line Feed) ← Unix Zeilentrenner<br>
            • 0x0D = CR (Carriage Return) ← Mac Zeilentrenner<br><br>
            <strong>Zeilentrenner in verschiedenen Systemen:</strong><br>
            • Unix/Linux: LF (0x0A)<br>
            • Windows: CR+LF (0x0D 0x0A)<br>
            • Classic Mac: CR (0x0D)<br><br>
            LF = 10 dezimal, bewegt Cursor eine Zeile nach unten
        `
    },
    {
        type: 'input',
        question: 'Wie lautet das ASCII-Zeichen für 0x2A?',
        correct: '*',
        explanation: `
            <strong>ASCII Sonderzeichen:</strong><br>
            0x2A = 42 (dezimal) = '*' (Asterisk)<br><br>
            Bereich 0x20-0x2F (32-47) enthält Sonderzeichen:<br>
            • 0x20 = Leerzeichen<br>
            • 0x21 = !<br>
            • 0x22 = "<br>
            • 0x23 = #<br>
            • ...<br>
            • 0x2A = *<br>
            • 0x2B = +<br>
            • 0x2C = ,<br><br>
            Das Asterisk (*) wird oft als Platzhalter verwendet.
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was ist die Besonderheit von ASCII-Code 0x7F?',
        options: [
            'Letztes druckbares Zeichen',
            'DEL (Delete) Steuerzeichen',
            'Erstes Extended ASCII Zeichen',
            'Escape-Zeichen'
        ],
        correct: 1,
        explanation: `
            <strong>ASCII-Code 0x7F (127 dezimal):</strong><br>
            • DEL (Delete) Steuerzeichen<br>
            • Letztes 7-Bit ASCII Zeichen<br>
            • Ursprünglich zum Löschen von Lochband-Zeichen<br>
            • Nicht druckbar!<br><br>
            <strong>ASCII-Bereiche:</strong><br>
            • 0x00-0x1F: Steuerzeichen (0-31)<br>
            • 0x20-0x7E: Druckbare Zeichen (32-126)<br>
            • 0x7F: DEL Steuerzeichen (127)<br>
            • 0x80-0xFF: Extended ASCII (128-255)
        `
    },
    {
        type: 'input',
        question: 'Enkodieren Sie den Text "Hi!" als Hex-Bytes (Format: 0x.. 0x.. 0x..):',
        correct: '0x48 0x69 0x21',
        explanation: `
            <strong>Text zu Hex Konvertierung:</strong><br>
            "H" = 72 = 0x48<br>
            "i" = 105 = 0x69<br>
            "!" = 33 = 0x21<br><br>
            <div class="frame-display">
            H  i  !   (Text)<br>
            48 69 21  (Hex)
            </div><br>
            Antwort: 0x48 0x69 0x21<br><br>
            Merkhilfe: Kleinbuchstaben beginnen bei 0x61 ('a'),<br>
            daher 'i' = 0x61 + 8 = 0x69
        `
    },
    {
        type: 'multiple-choice',
        question: 'Welche Eigenschaft hat UTF-8 im Vergleich zu ASCII?',
        options: [
            'UTF-8 ist vollständig ASCII-kompatibel für Zeichen 0-127',
            'UTF-8 verwendet immer 8 Bits pro Zeichen',
            'UTF-8 ist schneller als ASCII',
            'UTF-8 kann nur lateinische Zeichen darstellen'
        ],
        correct: 0,
        explanation: `
            <strong>UTF-8 vs ASCII:</strong><br><br>
            <strong>ASCII-Kompatibilität:</strong><br>
            • UTF-8 Zeichen 0-127 sind identisch zu ASCII<br>
            • Ein-Byte-Kodierung für ASCII-Bereich<br>
            • Bestehende ASCII-Texte bleiben gültig<br><br>
            <strong>UTF-8 Eigenschaften:</strong><br>
            • Variable Länge: 1-4 Bytes pro Zeichen<br>
            • ASCII (0x00-0x7F): 1 Byte<br>
            • Erweiterte Zeichen: 2-4 Bytes<br>
            • Über 1 Million mögliche Zeichen<br><br>
            Dies macht UTF-8 zum Standard im Internet.
        `
    },
    {
        type: 'input',
        question: 'Was ist der binäre Wert von ASCII "5"?',
        correct: '0110101',
        explanation: `
            <strong>ASCII zu Binär Konvertierung:</strong><br>
            "5" = ASCII 53 (dezimal) = 0x35 (hex)<br><br>
            Dezimal zu Binär:<br>
            53 ÷ 2 = 26 Rest 1<br>
            26 ÷ 2 = 13 Rest 0<br>
            13 ÷ 2 = 6 Rest 1<br>
            6 ÷ 2 = 3 Rest 0<br>
            3 ÷ 2 = 1 Rest 1<br>
            1 ÷ 2 = 0 Rest 1<br><br>
            Von unten nach oben: 110101<br>
            Mit 7-Bit: 0110101
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was bedeutet "Big Endian" bei der Byte-Reihenfolge?',
        options: [
            'Most Significant Byte (MSB) wird zuerst gespeichert',
            'Least Significant Byte (LSB) wird zuerst gespeichert',
            'Bytes werden rückwärts gespeichert',
            'Nur für ASCII relevant'
        ],
        correct: 0,
        explanation: `
            <strong>Endianness (Byte-Reihenfolge):</strong><br><br>
            Beispiel: 32-Bit Wert 0x12345678<br><br>
            <strong>Big Endian (Network Byte Order):</strong><br>
            Adresse: [0x00][0x01][0x02][0x03]<br>
            Inhalt:  [ 12 ][ 34 ][ 56 ][ 78 ]<br>
            MSB zuerst → "menschlich lesbar"<br><br>
            <strong>Little Endian:</strong><br>
            Adresse: [0x00][0x01][0x02][0x03]<br>
            Inhalt:  [ 78 ][ 56 ][ 34 ][ 12 ]<br>
            LSB zuerst → x86 Prozessoren<br><br>
            Wichtig bei Netzwerkprotokollen und Datenaustausch!
        `
    },
    {
        type: 'input',
        question: 'Dekodieren Sie 0x0D 0x0A als ASCII-Steuerzeichen (abgekürzt):',
        correct: 'CRLF',
        explanation: `
            <strong>Windows Zeilentrenner:</strong><br>
            0x0D = CR (Carriage Return)<br>
            0x0A = LF (Line Feed)<br><br>
            <div class="frame-display">
            0x0D 0x0A = CR + LF = CRLF
            </div><br>
            <strong>Historischer Hintergrund:</strong><br>
            • CR: Cursor an Zeilenanfang (Schreibmaschine)<br>
            • LF: Papier eine Zeile nach oben<br>
            • Windows nutzt beide für Zeilenumbruch<br><br>
            <strong>System-Unterschiede:</strong><br>
            • Windows: CRLF (0x0D 0x0A)<br>
            • Unix/Linux: LF (0x0A)<br>
            • Classic Mac: CR (0x0D)
        `
    },
    {
        type: 'multiple-choice',
        question: 'Welches ist KEIN gültiges ASCII-Zeichen?',
        options: ['0x41 (A)', '0x7F (DEL)', '0x80', '0x20 (SPACE)'],
        correct: 2,
        explanation: `
            <strong>ASCII-Bereich Definition:</strong><br>
            Standard ASCII: 0x00 - 0x7F (0-127 dezimal)<br><br>
            <strong>Gültige ASCII-Zeichen:</strong><br>
            • 0x41 = 'A' ✓<br>
            • 0x7F = DEL ✓ (letztes ASCII-Zeichen)<br>
            • 0x20 = SPACE ✓<br><br>
            <strong>Ungültiges ASCII:</strong><br>
            • 0x80 = 128 dezimal ✗<br>
            • Liegt außerhalb des 7-Bit ASCII-Bereichs<br>
            • Gehört zu Extended ASCII (8-Bit)<br><br>
            Original ASCII verwendet nur 7 Bits (0-127).
        `
    },
    {
        type: 'input',
        question: 'Berechnen Sie die Simple Checksum der Bytes: 0x12 0x34 0x56 (Ergebnis in Hex):',
        correct: '0x9C',
        explanation: `
            <strong>Simple Checksum Berechnung:</strong><br>
            Addiere alle Bytes und verwende nur die unteren 8 Bits:<br><br>
            0x12 + 0x34 + 0x56<br>
            = 18 + 52 + 86 (dezimal)<br>
            = 156 (dezimal)<br>
            = 0x9C (hex)<br><br>
            Da 156 < 256, kein Überlauf → direkt 0x9C<br><br>
            <strong>Bei Überlauf:</strong><br>
            Wenn Summe > 255 → nur untere 8 Bits nehmen<br>
            Beispiel: 300 → 300 & 0xFF = 44 = 0x2C
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was ist der Zweck eines NULL-Terminators (0x00) in C-Strings?',
        options: [
            'Markiert das Ende des Strings',
            'Trennt Wörter voneinander',
            'Zeigt einen Fehler an',
            'Reserviert Speicherplatz'
        ],
        correct: 0,
        explanation: `
            <strong>NULL-Terminator in C-Strings:</strong><br>
            C verwendet 0x00 (NULL) um String-Ende zu markieren<br><br>
            <strong>Beispiel "Hi":</strong><br>
            <div class="frame-display">
            Memory: [H][i][\\0]<br>
            Hex:    48 69 00<br>
            Index:   0  1  2
            </div><br>
            <strong>Warum notwendig?</strong><br>
            • C hat keine String-Längen-Information<br>
            • Funktionen wie strlen() zählen bis NULL<br>
            • Ohne NULL → undefiniertes Verhalten<br><br>
            Andere Sprachen (Python, Java) speichern Länge separat.
        `
    },
    {
        type: 'input',
        question: 'Konvertieren Sie den String "OK" mit NULL-Terminator zu Hex-Bytes:',
        correct: '0x4F 0x4B 0x00',
        explanation: `
            <strong>C-String zu Hex Konvertierung:</strong><br>
            "OK" + NULL-Terminator<br><br>
            'O' = 79 = 0x4F<br>
            'K' = 75 = 0x4B<br>
            '\\0' = 0 = 0x00<br><br>
            <div class="frame-display">
            "OK\\0"  (C-String)<br>
            4F 4B 00 (Hex-Bytes)
            </div><br>
            Speicher-Layout:<br>
            [0x4F][0x4B][0x00]<br>
            Der NULL-Terminator ist essentiell für C-String-Funktionen.
        `
    },
    {
        type: 'multiple-choice',
        question: 'Welcher Bereich repräsentiert die druckbaren ASCII-Zeichen?',
        options: ['0x00-0x1F', '0x20-0x7E', '0x7F-0xFF', '0x30-0x39'],
        correct: 1,
        explanation: `
            <strong>ASCII-Zeichen Bereiche:</strong><br><br>
            <strong>0x00-0x1F (0-31):</strong><br>
            Steuerzeichen (nicht druckbar)<br>
            NUL, TAB, LF, CR, ESC, etc.<br><br>
            <strong>0x20-0x7E (32-126):</strong><br>
            Druckbare Zeichen ✓<br>
            SPACE, !"#$%...ABC...xyz...~<br><br>
            <strong>0x7F (127):</strong><br>
            DEL (nicht druckbar)<br><br>
            <strong>0x80-0xFF (128-255):</strong><br>
            Extended ASCII (systemabhängig)<br><br>
            Gesamt: 95 druckbare Standard-ASCII-Zeichen
        `
    }
];