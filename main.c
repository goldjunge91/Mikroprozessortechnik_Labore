// // #include <stdio.h>
// // #define MACRO_SWITCH
// // #define CHECK_ZERO(X)(X==0)
// // #define ANTIVALENZ(X,Y)((X)^(Y))
// //
// // void main(void) {
// //     int OxFF;
// //     if (CHECK_ZERO(OxFF)) {
// //         printf("A");
// //     } else printf("B ");
// // #ifndef MACRO_SWITCH
// //     if (ANTIVALENZ(1, 3) == 0x02
// //     )
// //         printf("C");
// //     else
// //         printf("D ");
// // #endif
// //     if CHECK_ZERO(ANTIVALENZ(3,3))
// //         printf("E ");
// //     else
// //         printf("F");
// //     if (ANTIVALENZ(CHECK_ZERO(0x01), 0x1) == 0x1) {
// //         printf("G");
// //     }
// //     else {
// //         printf("H");
// //     }
// //     int c = CHECK_ZERO(0x01);
// //     int d=ANTIVALENZ(CHECK_ZERO(0), 0) == 1;
// //
// //
// //     printf("%i", c);
// //     printf("%i", d);
// //
// // }
// #include <stdio.h>
//

int main(void) {
    // Variablen deklarieren und 'd' initialisieren
    unsigned char a, b, c, d = 0xAA;

    // Bitweise Operationen durchführen
    a = d ^ 0xBB; // XOR
    b = d & 0xCC; // AND
    c = d | 0xDD; // OR
    d = (a ^ d) >> 1; // XOR, dann Rechts-Shift

    // Ergebnisse ausgeben
    printf("a= 0x%02x b= 0x%02x c= 0x%02x d= 0x%02x\n", a, b, c, d);

    return 0;
}
#include <stdio.h>

int main1(void) {
    // Variablen deklarieren und 'd' initialisieren
    unsigned char a, b, c, d = 0xAA;

    // Bitweise Operationen durchführen
    a = d & 0xBB;

    b = d | 0xCC;
    c = d ^ 0xDD; // Interpretiert als XOR, da '~' ein unärer Operator ist
    d = 0x03 | ((a & d) << 3);

    // Ergebnisse ausgeben
    printf("a= 0x%02x b= 0x%02x c= 0x%02x d= 0x%02x\n", a, b, c, d);

    return 0;
}