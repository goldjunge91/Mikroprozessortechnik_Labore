// Interactive Bit-Solving Questions
export const interactiveQuestions = [
    {
        type: 'step-by-step-interactive',
        question: 'c) Schreiben Sie die Ausgaben nach dem Ablauf folgender Programmzeilen auf',
        code: `int main1(void) {
    // Variablen deklarieren und 'd' initialisieren
    unsigned char a, b, c, d = 0xAA;

    // Bitweise Operationen durchführen
    a = d & 0xBB;
    b = d | 0xCC;
    c = d ^ 0xDD; // Interpretiert als XOR, da '~' ein unärer Operator ist
    d = 0x03 | ((a & d) << 3);

    // Ergebnisse ausgeben
    printf("a= 0x%02x b= 0x%02x c= 0x%02x d= 0x%02x\\n", a, b, c, d);

    return 0;
}`,
        variables: {
            a: {
                type: 'simple_operation',
                operation: 'AND',
                description: 'a = d & 0xBB',
                operand1: { 
                    source: 'd', 
                    value: '10101010',
                    hex: '0xAA',
                    description: 'd'
                },
                operand2: { 
                    source: '0xBB', 
                    value: '10111011',
                    hex: '0xBB',
                    description: '0xBB'
                },
                result: {
                    value: '10101010',
                    hex: '0xAA'
                }
            },
            b: {
                type: 'simple_operation',
                operation: 'OR',
                description: 'b = d | 0xCC',
                operand1: { 
                    source: 'd', 
                    value: '10101010',
                    hex: '0xAA',
                    description: 'd'
                },
                operand2: { 
                    source: '0xCC', 
                    value: '11001100',
                    hex: '0xCC',
                    description: '0xCC'
                },
                result: {
                    value: '11101110',
                    hex: '0xEE'
                }
            },
            c: {
                type: 'simple_operation',
                operation: 'XOR',
                description: 'c = d ^ 0xDD',
                operand1: { 
                    source: 'd', 
                    value: '10101010',
                    hex: '0xAA',
                    description: 'd'
                },
                operand2: { 
                    source: '0xDD', 
                    value: '11011101',
                    hex: '0xDD',
                    description: '0xDD'
                },
                result: {
                    value: '01110111',
                    hex: '0x77'
                }
            },
            d: {
                type: 'multi_step_operation',
                description: 'd = 0x03 | ((a & d) << 3)',
                steps: [
                    {
                        operation: 'AND',
                        description: 'Schritt 1: a & d',
                        operand1: { 
                            source: 'a', 
                            value: '10101010',
                            hex: '0xAA',
                            description: 'a'
                        },
                        operand2: { 
                            source: 'd', 
                            value: '10101010',
                            hex: '0xAA',
                            description: 'd (original)'
                        },
                        result: {
                            value: '10101010',
                            hex: '0xAA'
                        }
                    },
                    {
                        operation: 'SHIFT_LEFT',
                        description: 'Schritt 2: (Ergebnis) << 3',
                        operand1: { 
                            source: 'previous', 
                            value: '10101010',
                            hex: '0xAA',
                            description: 'Ergebnis von Schritt 1'
                        },
                        positions: 3,
                        result: {
                            value: '01010000',
                            hex: '0x50'
                        }
                    },
                    {
                        operation: 'OR',
                        description: 'Schritt 3: 0x03 | (Ergebnis)',
                        operand1: { 
                            source: '0x03', 
                            value: '00000011',
                            hex: '0x03',
                            description: '0x03'
                        },
                        operand2: { 
                            source: 'previous', 
                            value: '01010000',
                            hex: '0x50',
                            description: 'Ergebnis von Schritt 2'
                        },
                        result: {
                            value: '01010011',
                            hex: '0x53'
                        }
                    }
                ],
                finalResult: {
                    value: '01010011',
                    hex: '0x53'
                }
            }
        },
        explanation: `
            <strong>Schritt-für-Schritt Lösung:</strong><br><br>
            <strong>Initial:</strong> d = 0xAA = 10101010<br><br>
            <strong>a = d & 0xBB:</strong><br>
            10101010 & 10111011 = 10101010 → a = 0xAA<br><br>
            <strong>b = d | 0xCC:</strong><br>
            10101010 | 11001100 = 11101110 → b = 0xEE<br><br>
            <strong>c = d ^ 0xDD:</strong><br>
            10101010 ^ 11011101 = 01110111 → c = 0x77<br><br>
            <strong>d = 0x03 | ((a & d) << 3):</strong><br>
            Schritt 1: a & d = 10101010 & 10101010 = 10101010<br>
            Schritt 2: << 3 = 01010000<br>
            Schritt 3: 0x03 | 01010000 = 00000011 | 01010000 = 01010011 → d = 0x53<br><br>
            <strong>Endergebnis:</strong><br>
            printf("a= 0x%02x b= 0x%02x c= 0x%02x d= 0x%02x\\n", a, b, c, d);<br>
            <strong>Ausgabe:</strong> a= 0xAA b= 0xEE c= 0x77 d= 0x53
        `
    }
];