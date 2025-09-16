// Bitoperationen Questions
export const bitopsQuestions = [
    {
        type: 'multiple-choice',
        question: 'Was ist das Ergebnis von 0xA5 & 0xF0?',
        options: ['0xA0', '0xF5', '0x50', '0xAF'],
        correct: 0,
        explanation: `
            <strong>Bitweise AND-Operation:</strong><br>
            0xA5 = 10100101 (binär)<br>
            0xF0 = 11110000 (binär)<br>
            <div class="bit-visual">
                <span>1010 0101</span>
                <span class="operator-display">&</span>
                <span>1111 0000</span>
                <span class="operator-display">=</span>
                <span>1010 0000</span>
            </div>
            Ergebnis: 10100000 = 0xA0<br><br>
            Bei AND ist das Ergebnis nur 1, wenn beide Bits 1 sind.
        `
    },
    {
        type: 'c-program-execution',
        question: 'Führen Sie dieses C-Programm Schritt für Schritt aus und bestimmen Sie die finalen Werte:',
        code: `unsigned char a, b, c, d = 0xAA;

a = d ^ 0xBB;  // XOR
b = d & 0xCC;  // AND
c = d | 0xDD;  // OR
d = (a ^ d) >> 1;  // XOR, dann Rechts-Shift`,
        variables: ['a', 'b', 'c', 'd'],
        correct: {
            a: '00010001',  // 0x11
            b: '10001000',  // 0x88
            c: '11111111',  // 0xFF
            d: '01011101'   // 0x5D
        },
        explanation: `
            <strong>Schritt-für-Schritt Ausführung:</strong><br><br>
            <strong>Initial:</strong> d = 0xAA = 10101010<br><br>
            <strong>Schritt 1:</strong> a = d ^ 0xBB<br>
            10101010 ^ 10111011 = 00010001 → a = 0x11<br><br>
            <strong>Schritt 2:</strong> b = d & 0xCC<br>
            10101010 & 11001100 = 10001000 → b = 0x88<br><br>
            <strong>Schritt 3:</strong> c = d | 0xDD<br>
            10101010 | 11011101 = 11111111 → c = 0xFF<br><br>
            <strong>Schritt 4:</strong> d = (a ^ d) >> 1<br>
            (00010001 ^ 10101010) >> 1 = 10111011 >> 1 = 01011101 → d = 0x5D
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was macht der Operator << in C?',
        options: [
            'Bitweise Links-Verschiebung',
            'Kleiner-Gleich Vergleich',
            'Bitweise Rechts-Verschiebung',
            'Logisches UND'
        ],
        correct: 0,
        explanation: `
            <strong>Der << Operator:</strong><br>
            Verschiebt alle Bits nach links und füllt von rechts mit Nullen auf.<br><br>
            Beispiel: 0x05 << 2<br>
            <div class="bit-visual">
                <span>0000 0101</span>
                <span class="operator-display"><< 2</span>
                <span>0001 0100</span>
            </div>
            = 0x14 (dezimal 20)<br><br>
            Jede Links-Verschiebung um 1 Position verdoppelt den Wert.
        `
    },
    {
        type: 'input',
        question: 'Was ist das Ergebnis von ~0x0F? (Einerkomplement, Antwort in Hex mit 8 Bit)',
        correct: '0xF0',
        explanation: `
            <strong>Bitweise NOT-Operation (~):</strong><br>
            Invertiert alle Bits (0 wird 1, 1 wird 0)<br><br>
            0x0F = 00001111 (binär)<br>
            <div class="bit-visual">
                <span>~</span>
                <span>0000 1111</span>
                <span class="operator-display">=</span>
                <span>1111 0000</span>
            </div>
            Ergebnis: 11110000 = 0xF0<br><br>
            Bei 8-Bit Darstellung werden alle 8 Bits invertiert.
        `
    },
    {
        type: 'c-program-execution',
        question: 'Analysieren Sie dieses C-Programm und geben Sie die Endwerte aller Variablen ein:',
        code: `unsigned char a, b, c, d = 0xAA;

a = d & 0xBB;
b = d | 0xCC;
c = d ^ 0xDD;
d = 0x03 | ((a & d) << 3);`,
        variables: ['a', 'b', 'c', 'd'],
        correct: {
            a: '10101010',  // 0xAA
            b: '11101110',  // 0xEE
            c: '01110111',  // 0x77
            d: '01010011'   // 0x53
        },
        explanation: `
            <strong>Schritt-für-Schritt Ausführung:</strong><br><br>
            <strong>Initial:</strong> d = 0xAA = 10101010<br><br>
            <strong>Schritt 1:</strong> a = d & 0xBB<br>
            10101010 & 10111011 = 10101010 → a = 0xAA<br><br>
            <strong>Schritt 2:</strong> b = d | 0xCC<br>
            10101010 | 11001100 = 11101110 → b = 0xEE<br><br>
            <strong>Schritt 3:</strong> c = d ^ 0xDD<br>
            10101010 ^ 11011101 = 01110111 → c = 0x77<br><br>
            <strong>Schritt 4:</strong> d = 0x03 | ((a & d) << 3)<br>
            a & d = 10101010 & 10101010 = 10101010<br>
            << 3 = 01010000<br>
            0x03 | 01010000 = 00000011 | 01010000 = 01010011 → d = 0x53
        `
    },
    {
        type: 'input',
        question: 'Wie viele Bits sind in 0x7A gesetzt? (nur Zahl)',
        correct: '5',
        explanation: `
            <strong>Bits zählen in 0x7A:</strong><br>
            0x7A = 01111010 (binär)<br><br>
            <div class="bit-visual">
                <span>0</span><span class="bit-box highlight">1</span><span class="bit-box highlight">1</span><span class="bit-box highlight">1</span><span class="bit-box highlight">1</span><span>0</span><span class="bit-box highlight">1</span><span>0</span>
            </div>
            Gesetzte Bits (1): Position 6, 5, 4, 3, 1<br>
            Anzahl: 5 Bits sind gesetzt.
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was bewirkt eine Rechtsverschiebung (>>) bei vorzeichenbehafteten Zahlen?',
        options: [
            'Arithmetische Verschiebung (Vorzeichen bleibt erhalten)',
            'Logische Verschiebung (füllt immer mit 0)',
            'Rotation der Bits',
            'Bit-Inversion'
        ],
        correct: 0,
        explanation: `
            <strong>Arithmetische vs. Logische Rechtsverschiebung:</strong><br>
            Bei vorzeichenbehafteten Zahlen (signed):<br>
            • Arithmetisch: MSB wird kopiert (Vorzeichen erhalten)<br>
            • -8 >> 1 = -4<br><br>
            Beispiel mit -8 (8-bit):<br>
            <div class="bit-visual">
                <span>1111 1000</span>
                <span class="operator-display">>> 1</span>
                <span>1111 1100</span>
            </div>
            = -4 (Vorzeichen bleibt)<br><br>
            Bei unsigned: Immer logisch (mit 0 füllen).
        `
    },
    {
        type: 'input',
        question: 'Berechnen Sie 0x85 >> 3 (arithmetische Verschiebung, 8-bit signed). Ergebnis in Hex:',
        correct: '0xF0',
        explanation: `
            <strong>Arithmetische Rechtsverschiebung:</strong><br>
            0x85 = 10000101 (binär, negativ bei signed 8-bit)<br><br>
            <div class="bit-visual">
                <span>1000 0101</span>
                <span class="operator-display">>> 3</span>
                <span>1111 0000</span>
            </div>
            Bei negativen Zahlen wird mit 1 (MSB) aufgefüllt.<br>
            Ergebnis: 11110000 = 0xF0<br><br>
            Dezimal: -123 >> 3 = -16
        `
    },
    {
        type: 'multiple-choice',
        question: 'Welche Bitmaske isoliert die unteren 4 Bits eines 8-Bit Wertes?',
        options: ['0x0F', '0xF0', '0xFF', '0x00'],
        correct: 0,
        explanation: `
            <strong>Bitmasken für Isolation:</strong><br>
            Um die unteren 4 Bits zu isolieren:<br>
            Wert & 0x0F<br><br>
            0x0F = 00001111 (binär)<br>
            Beispiel mit 0xA7:<br>
            <div class="bit-visual">
                <span>1010 0111</span>
                <span class="operator-display">&</span>
                <span>0000 1111</span>
                <span class="operator-display">=</span>
                <span>0000 0111</span>
            </div>
            Ergebnis: 0x07 (nur untere 4 Bits)<br><br>
            0xF0 würde obere 4 Bits isolieren.
        `
    },
    {
        type: 'input',
        question: 'Setzen Sie Bit 3 in 0x20. Ergebnis in Hex (Format: 0x..):',
        correct: '0x28',
        explanation: `
            <strong>Bit setzen mit OR:</strong><br>
            Um Bit 3 zu setzen: Wert | (1 << 3)<br>
            1 << 3 = 0x08<br><br>
            0x20 = 00100000 (binär)<br>
            0x08 = 00001000 (binär)<br>
            <div class="bit-visual">
                <span>0010 0000</span>
                <span class="operator-display">|</span>
                <span>0000 1000</span>
                <span class="operator-display">=</span>
                <span>0010 1000</span>
            </div>
            Ergebnis: 00101000 = 0x28<br><br>
            Bit 3 ist jetzt gesetzt.
        `
    },
    {
        type: 'multiple-choice',
        question: 'Wie löscht man Bit 2 in einem Wert x?',
        options: [
            'x & ~(1 << 2)',
            'x | (1 << 2)',
            'x ^ (1 << 2)',
            'x << 2'
        ],
        correct: 0,
        explanation: `
            <strong>Bit löschen (auf 0 setzen):</strong><br>
            Formel: x & ~(1 << bit_position)<br><br>
            Für Bit 2:<br>
            1 << 2 = 0x04 = 00000100<br>
            ~(1 << 2) = ~0x04 = 11111011<br><br>
            Beispiel mit x = 0xFF:<br>
            <div class="bit-visual">
                <span>1111 1111</span>
                <span class="operator-display">&</span>
                <span>1111 1011</span>
                <span class="operator-display">=</span>
                <span>1111 1011</span>
            </div>
            Bit 2 ist gelöscht, alle anderen bleiben.
        `
    },
    {
        type: 'input',
        question: 'Was ist das Zweierkomplement von 5 (8-bit)? Antwort in Hex:',
        correct: '0xFB',
        explanation: `
            <strong>Zweierkomplement berechnen:</strong><br>
            5 = 00000101 (binär)<br><br>
            Schritt 1: Einerkomplement (invertieren)<br>
            ~00000101 = 11111010<br><br>
            Schritt 2: +1 addieren<br>
            <div class="bit-visual">
                <span>1111 1010</span>
                <span class="operator-display">+</span>
                <span>0000 0001</span>
                <span class="operator-display">=</span>
                <span>1111 1011</span>
            </div>
            Ergebnis: 11111011 = 0xFB = -5<br><br>
            Probe: 5 + (-5) = 0 ✓
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was passiert bei einem Überlauf bei 8-bit unsigned Addition: 0xFF + 0x01?',
        options: ['0x00 (Carry wird ignoriert)', '0x100', 'Fehler', '0xFF'],
        correct: 0,
        explanation: `
            <strong>Unsigned Überlauf:</strong><br>
            0xFF = 255 (dezimal)<br>
            0x01 = 1 (dezimal)<br><br>
            255 + 1 = 256, aber bei 8-bit:<br>
            256 = 0x100 = 1 00000000<br><br>
            <div class="bit-visual">
                <span>1111 1111</span>
                <span class="operator-display">+</span>
                <span>0000 0001</span>
                <span class="operator-display">=</span>
                <span>0000 0000</span>
            </div>
            Bei 8-bit wird das 9. Bit (Carry) verworfen.<br>
            Ergebnis: 0x00 (modulo 256)
        `
    },
    {
        type: 'input',
        question: 'Berechnen Sie die Parität (gerade=0, ungerade=1) von 0xB3:',
        correct: '1',
        explanation: `
            <strong>Paritätsberechnung:</strong><br>
            0xB3 = 10110011 (binär)<br><br>
            Anzahl der gesetzten Bits zählen:<br>
            <div class="bit-visual">
                <span class="bit-box highlight">1</span><span>0</span><span class="bit-box highlight">1</span><span class="bit-box highlight">1</span><span>0</span><span>0</span><span class="bit-box highlight">1</span><span class="bit-box highlight">1</span>
            </div>
            Gesetzte Bits: 5 (ungerade Anzahl)<br><br>
            Parität:<br>
            • Gerade Anzahl → 0<br>
            • Ungerade Anzahl → 1<br><br>
            Ergebnis: 1 (ungerade Parität)
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was ist der Unterschied zwischen logischen (>>) und arithmetischen Rechtsverschiebungen?',
        options: [
            'Logisch füllt mit 0, arithmetisch erhält das Vorzeichen',
            'Kein Unterschied',
            'Arithmetisch ist schneller',
            'Logisch rotiert, arithmetisch verschiebt'
        ],
        correct: 0,
        explanation: `
            <strong>Logische vs. Arithmetische Verschiebung:</strong><br><br>
            <strong>Logische Rechtsverschiebung:</strong><br>
            Füllt immer mit 0 (unabhängig vom MSB)<br>
            1100 1000 >>> 2 = 0011 0010<br><br>
            <strong>Arithmetische Rechtsverschiebung:</strong><br>
            Kopiert das MSB (Vorzeichenbit)<br>
            1100 1000 >> 2 = 1111 0010<br><br>
            Verwendung:<br>
            • Logisch: Unsigned-Zahlen<br>
            • Arithmetisch: Signed-Zahlen (Division durch 2^n)
        `
    },
    {
        type: 'input',
        question: 'Tauschen Sie die oberen und unteren 4 Bits von 0x3C. Ergebnis in Hex:',
        correct: '0xC3',
        explanation: `
            <strong>Nibble (4-Bit) Tausch:</strong><br>
            0x3C = 00111100 (binär)<br>
            Obere 4 Bits: 0011, Untere 4 Bits: 1100<br><br>
            Methode 1: Bit-Operationen<br>
            result = (x << 4) | (x >> 4)<br>
            <div class="bit-visual">
                <span>0011 1100</span>
                <span class="operator-display">→</span>
                <span>1100 0011</span>
            </div><br>
            Methode 2: Masken<br>
            upper = (x & 0xF0) >> 4 = 0x03<br>
            lower = (x & 0x0F) << 4 = 0xC0<br>
            result = upper | lower = 0xC3
        `
    },
    {
        type: 'multiple-choice',
        question: 'Was ist das Ergebnis von einem XOR eines Wertes mit sich selbst (x ^ x)?',
        options: ['0', 'x', '~x', 'Undefiniert'],
        correct: 0,
        explanation: `
            <strong>XOR Eigenschaften:</strong><br>
            x ^ x = 0 (für jeden Wert x)<br><br>
            Beispiel mit 0xA5:<br>
            <div class="bit-visual">
                <span>1010 0101</span>
                <span class="operator-display">^</span>
                <span>1010 0101</span>
                <span class="operator-display">=</span>
                <span>0000 0000</span>
            </div><br>
            Wichtige XOR-Eigenschaften:<br>
            • x ^ 0 = x (Neutralelement)<br>
            • x ^ x = 0 (Selbstinvers)<br>
            • x ^ y ^ y = x (Verwendung in Verschlüsselung)<br>
            • Kommutativ: x ^ y = y ^ x
        `
    },
    {
        type: 'manual-bit-operations',
        question: 'Lösen Sie den folgenden Code-Block schrittweise:',
        codeBlock: `unsigned char a, b, c, d = 0xAA;

a = d ^ 0xBB;
b = d & 0xCC;
c = d | 0xDD;
d = (a ^ d) >> 1;`,
        steps: [
            {
                variable: 'd',
                operation: 'init',
                value: '10101010',
                hex: '0xAA',
                description: 'Initialisierung: d = 0xAA'
            },
            {
                variable: 'a',
                operation: 'XOR',
                operand1: '10101010',
                operand2: '10111011',
                operand2Hex: '0xBB',
                result: '00010001',
                resultHex: '0x11',
                description: 'd (10101010) ^ 0xBB (10111011)'
            },
            {
                variable: 'b',
                operation: 'AND',
                operand1: '10101010',
                operand2: '11001100',
                operand2Hex: '0xCC',
                result: '10001000',
                resultHex: '0x88',
                description: 'd (10101010) & 0xCC (11001100)'
            },
            {
                variable: 'c',
                operation: 'OR',
                operand1: '10101010',
                operand2: '11011101',
                operand2Hex: '0xDD',
                result: '11111111',
                resultHex: '0xFF',
                description: 'd (10101010) | 0xDD (11011101)'
            },
            {
                variable: 'd',
                operation: 'COMPLEX',
                description: '(a ^ d) >> 1',
                substeps: [
                    {
                        operation: 'XOR',
                        operand1: '00010001',
                        operand2: '10101010',
                        result: '10111011',
                        resultHex: '0xBB',
                        description: 'a (00010001) ^ d (10101010)'
                    },
                    {
                        operation: 'SHIFT_RIGHT',
                        operand1: '10111011',
                        positions: 1,
                        result: '01011101',
                        resultHex: '0x5D',
                        description: '(10111011) >> 1'
                    }
                ],
                result: '01011101',
                resultHex: '0x5D'
            }
        ],
        finalResults: {
            a: { binary: '00010001', hex: '0x11' },
            b: { binary: '10001000', hex: '0x88' },
            c: { binary: '11111111', hex: '0xFF' },
            d: { binary: '01011101', hex: '0x5D' }
        },
        explanation: `
            <strong>Schritt-für-Schritt Lösung des Code-Blocks:</strong><br><br>
            Dieses Manual zeigt, wie komplexe Bit-Operationen systematisch gelöst werden.<br>
            Durch das schrittweise Arbeiten mit dem ASCII-Interface lernen Sie die Operationen zu verstehen.
        `
    },
    {
        type: 'manual-bit-operations',
        question: 'Lösen Sie den zweiten Code-Block schrittweise:',
        codeBlock: `unsigned char a, b, c, d = 0xAA;

a = d & 0xBB;
b = d | 0xCC;
c = d ^ 0xDD;
d = 0x03 | ((a & d) << 3);`,
        steps: [
            {
                variable: 'd',
                operation: 'init',
                value: '10101010',
                hex: '0xAA',
                description: 'Initialisierung: d = 0xAA'
            },
            {
                variable: 'a',
                operation: 'AND',
                operand1: '10101010',
                operand2: '10111011',
                operand2Hex: '0xBB',
                result: '10101010',
                resultHex: '0xAA',
                description: 'd (10101010) & 0xBB (10111011)'
            },
            {
                variable: 'b',
                operation: 'OR',
                operand1: '10101010',
                operand2: '11001100',
                operand2Hex: '0xCC',
                result: '11101110',
                resultHex: '0xEE',
                description: 'd (10101010) | 0xCC (11001100)'
            },
            {
                variable: 'c',
                operation: 'XOR',
                operand1: '10101010',
                operand2: '11011101',
                operand2Hex: '0xDD',
                result: '01110111',
                resultHex: '0x77',
                description: 'd (10101010) ^ 0xDD (11011101)'
            },
            {
                variable: 'd',
                operation: 'COMPLEX',
                description: '0x03 | ((a & d) << 3)',
                substeps: [
                    {
                        operation: 'AND',
                        operand1: '10101010',
                        operand2: '10101010',
                        result: '10101010',
                        resultHex: '0xAA',
                        description: 'a (10101010) & d (10101010)'
                    },
                    {
                        operation: 'SHIFT_LEFT',
                        operand1: '10101010',
                        positions: 3,
                        result: '01010000',
                        resultHex: '0x50',
                        description: '(10101010) << 3'
                    },
                    {
                        operation: 'OR',
                        operand1: '00000011',
                        operand2: '01010000',
                        result: '01010011',
                        resultHex: '0x53',
                        description: '0x03 (00000011) | (01010000)'
                    }
                ],
                result: '01010011',
                resultHex: '0x53'
            }
        ],
        finalResults: {
            a: { binary: '10101010', hex: '0xAA' },
            b: { binary: '11101110', hex: '0xEE' },
            c: { binary: '01110111', hex: '0x77' },
            d: { binary: '01010011', hex: '0x53' }
        },
        explanation: `
            <strong>Schritt-für-Schritt Lösung des zweiten Code-Blocks:</strong><br><br>
            Dieser Code-Block zeigt komplexere Operationen mit Kombination von Shift und OR.<br>
            Das manuelle Durcharbeiten hilft beim Verständnis verschachtelter Bit-Operationen.
        `
    },
    {
        type: 'input',
        question: 'Um wie viele Positionen wurde 0x07 nach links verschoben um 0x38 zu erhalten?',
        correct: '3',
        explanation: `
            <strong>Verschiebungsbestimmung:</strong><br>
            0x07 = 00000111 (binär)<br>
            0x38 = 00111000 (binär)<br><br>
            <div class="bit-visual">
                <span>0000 0111</span>
                <span class="operator-display"><< ?</span>
                <span>0011 1000</span>
            </div><br>
            Das Bitmuster 111 ist um 3 Positionen nach links gewandert:<br>
            • 0x07 << 1 = 0x0E (00001110)<br>
            • 0x07 << 2 = 0x1C (00011100)<br>
            • 0x07 << 3 = 0x38 (00111000) ✓<br><br>
            Antwort: 3 Positionen
        `
    },
    {
        type: 'multiple-choice', 
        question: 'Welcher bitweise Operator kann verwendet werden um zu prüfen ob eine Zahl gerade ist?',
        options: ['& 1', '| 1', '^ 1', '<< 1'],
        correct: 0,
        explanation: `
            <strong>Gerade/Ungerade Test:</strong><br>
            Das LSB (Bit 0) bestimmt ob eine Zahl gerade/ungerade ist:<br>
            • LSB = 0 → gerade<br>
            • LSB = 1 → ungerade<br><br>
            Test: (zahl & 1)<br>
            <div class="bit-visual">
                <span>xxxx xxx0</span>
                <span class="operator-display">&</span>
                <span>0000 0001</span>
                <span class="operator-display">=</span>
                <span>0000 0000</span>
            </div>
            Gerade Zahl: (n & 1) == 0<br>
            Ungerade Zahl: (n & 1) == 1<br><br>
            Beispiele: 6 & 1 = 0, 7 & 1 = 1
        `
    },
    {
        type: 'input',
        question: 'Berechnen Sie 13 modulo 8 mit Bitoperationen (nur Zahl):',
        correct: '5',
        explanation: `
            <strong>Modulo mit Bitoperationen:</strong><br>
            Für Modulo mit Potenzen von 2: x % (2^n) = x & (2^n - 1)<br><br>
            13 % 8 = 13 & (8-1) = 13 & 7<br><br>
            13 = 1101 (binär)<br>
            7 = 0111 (binär)<br>
            <div class="bit-visual">
                <span>0000 1101</span>
                <span class="operator-display">&</span>
                <span>0000 0111</span>
                <span class="operator-display">=</span>
                <span>0000 0101</span>
            </div>
            Ergebnis: 0101 = 5<br><br>
            Dies funktioniert nur bei Modulo mit 2^n!
        `
    }
];