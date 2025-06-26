# Titel des Projekts (z.B. TIVA TM4C1294XL Mikrocontroller-Projekte)

## 1. Projektübersicht (Kurz)
Dieses Projekt enthält eine Sammlung von Übungen und Beispielen für das TIVA TM4C1294XL Evaluation Board, eine Mikrocontroller-Entwicklungsplattform von Texas Instruments. Der Schwerpunkt liegt auf dem Erlernen und Demonstrieren von Mikrocontroller-Peripheriegeräten und Programmierkonzepten, mit besonderem Fokus auf UART (Universal Asynchronous Receiver/Transmitter) Kommunikation für Aufgaben wie das Senden von Daten an einen PC und das Empfangen von Befehlen von einem PC.

## 2. Code-Struktur und Funktionsweise (`main.c` und `src/` Verzeichnis)

### 2.1 `main.c`
Die Datei `main.c` ist der Haupteinstiegspunkt des Programms.
*   **Includes:**
    *   `src/aufgaben.h`: Enthält Deklarationen für die verschiedenen Übungsaufgaben.
    *   `src/task_switcher.h`: Enthält Deklarationen für den Task-Switcher.
    *   `src/tm4c1294ncpdt.h`: Gerätespezifische Header-Datei für den TIVA Mikrocontroller.
    *   `stdint.h`: Standard-Integer-Typen.
    *   `stdio.h`: Standard-Input/Output-Funktionen (wird hier z.B. für `printf` in den Aufgaben genutzt).
*   **`main()` Funktion:**
    *   Ruft `buttons_init()` auf (definiert in `task_switcher.c`), um die Hardware-Taster auf dem Evaluation Board zu initialisieren. Diese Taster werden verwendet, um zwischen verschiedenen Aufgaben umzuschalten.
    *   Startet eine Endlosschleife (`while(1)`), die den Kern der Anwendung bildet.
    *   Innerhalb der Schleife wird kontinuierlich `task_switcher_check_and_run()` aufgerufen. Diese Funktion (aus `task_switcher.c`) prüft auf Tastendrücke und führt die entsprechende Initialisierungs- (`init_...()`) oder Ausführungs- (`execute_...()`) Funktion der ausgewählten Aufgabe aus.
*   **Auskommentierter Code:** Enthält einen auskommentierten `#define AUFGABE_NUMMER` Block, der ursprünglich möglicherweise für eine statische Auswahl der Aufgabe gedacht war. Die aktuelle Implementierung verwendet jedoch den dynamischen Task-Switcher.

### 2.2 `src/task_switcher.c` und `src/task_switcher.h`
Diese beiden Dateien implementieren einen Mechanismus zum Wechseln zwischen verschiedenen Aufgaben (Tasks) basierend auf Benutzereingaben (Tastendrücke).

**`task_switcher.h`:**
*   Definiert ein `enum TaskID` zur eindeutigen Identifizierung der verschiedenen Aufgaben (z.B. `TASK_1A`, `TASK_1B`, `TASK_3`, etc.) und `NUM_TASKS` für die Gesamtanzahl.
*   Deklariert die Funktionen, die von `main.c` oder anderen Modulen verwendet werden:
    *   `buttons_init(void)`: Initialisiert die GPIO-Pins für die Taster.
    *   `task_switcher_init(void)`: (Nicht implementiert/verwendet im gezeigten `task_switcher.c`) Könnte für eine einmalige Initialisierung des Switchers selbst gedacht sein.
    *   `task_switcher_check_and_run(void)`: Die Hauptfunktion, die Tasten prüft und die aktuelle Aufgabe ausführt.

**`task_switcher.c`:**
*   **Globale Variablen:**
    *   `task_sequence[]`: Ein Array vom Typ `TaskID`, das die Reihenfolge definiert, in der die Aufgaben durchgeschaltet werden.
    *   `current_task_index`: Ein Integer, der den Index der aktuell ausgewählten Aufgabe im `task_sequence`-Array speichert.
    *   `current_task_id`: Speichert die `TaskID` der aktuellen Aufgabe.
    *   `task_changed`: Ein Flag (Standardwert 1), das anzeigt, ob eine neue Aufgabe ausgewählt wurde und deren Initialisierungsfunktion (`init_...()`) aufgerufen werden muss.
*   **`buttons_init(void)`:**
    *   Aktiviert den Takt für Port J (`SYSCTL_RCGCGPIO_R`).
    *   Konfiguriert die Pins PJ0 (USR_SW1) und PJ1 (USR_SW2) als digitale Eingänge mit internen Pull-Up-Widerständen. Diese Pins sind mit den Benutzertastern auf dem TIVA Board verbunden.
*   **`simple_delay()`:** Eine einfache Warteschleife, die zur Entprellung der Taster verwendet wird, um Mehrfachauslösungen bei einem Tastendruck zu verhindern.
*   **`run_task_init(TaskID task)`:**
    *   Nimmt eine `TaskID` als Parameter.
    *   Verwendet eine `switch`-Anweisung, um die spezifische Initialisierungsfunktion für die ausgewählte Aufgabe aufzurufen (z.B. `init_aufgabe_1a()`, `init_aufgabe_3()`).
    *   Gibt eine Meldung über `printf` aus, welche Aufgabe initialisiert wird (nützlich für Debugging über eine serielle Konsole).
*   **`run_task_execute(TaskID task)`:**
    *   Nimmt eine `TaskID` als Parameter.
    *   Verwendet eine `switch`-Anweisung, um die spezifische Ausführungsfunktion für die ausgewählte Aufgabe aufzurufen (z.B. `execute_aufgabe_1a('X', 9600)`, `execute_aufgabe_3(0, 9600, 0x60)`). Die hier übergebenen Parameter (Zeichen, Baudrate, LCRH-Einstellung) sind momentan fest im Code des Task-Switchers für jede Aufgabe hinterlegt.
*   **`task_switcher_check_and_run(void)`:**
    *   Diese Funktion wird kontinuierlich aus der `main()`-Schleife aufgerufen.
    *   **Tastenabfrage:** Überprüft den Zustand der Taster PJ0 und PJ1.
        *   Wenn USR_SW1 (PJ0) gedrückt wird (Signal ist LOW wegen Pull-Up), wird `current_task_index` erhöht (wechselt zur nächsten Aufgabe). Bei Erreichen des Endes der `task_sequence` wird zum Anfang gesprungen.
        *   Wenn USR_SW2 (PJ1) gedrückt wird, wird `current_task_index` verringert (wechselt zur vorherigen Aufgabe). Bei Erreichen des Anfangs wird zum Ende gesprungen.
        *   Das `task_changed` Flag wird auf 1 gesetzt, um den Aufruf der `init_...()` Funktion der neuen Aufgabe zu signalisieren.
        *   Eine `while`-Schleife wartet, bis der Taster wieder losgelassen wird, um Mehrfachschaltungen zu vermeiden.
    *   Aktualisiert `current_task_id` basierend auf dem `current_task_index`.
    *   **Task-Initialisierung:** Wenn `task_changed` gesetzt ist, wird `run_task_init()` mit der `current_task_id` aufgerufen und `task_changed` zurückgesetzt.
    *   **Task-Ausführung:** Ruft `run_task_execute()` mit der `current_task_id` auf, um einen Schritt der aktuellen Aufgabe auszuführen.

### 2.3 `src/aufgaben.h`
Die Header-Datei `aufgaben.h` dient als zentrale Schnittstelle für die verschiedenen Übungsaufgaben. Sie deklariert die Funktionen, die von anderen Teilen des Programms (insbesondere vom `task_switcher.c`) verwendet werden, um die Aufgaben zu initialisieren und auszuführen.

*   **Includes:**
    *   `tm4c1294ncpdt.h`: Notwendig für den Zugriff auf Registerdefinitionen des Mikrocontrollers, falls Aufgaben direkt Hardware ansprechen.
    *   `stdint.h`: Für Standard-Integer-Typen.
*   **Funktionsdeklarationen:**
    *   Das Hauptmuster für jede Aufgabe (z.B. `Aufgabe_1a`, `Aufgabe_3`) ist ein Paar von Funktionen:
        *   `init_AUFGABENAME(void)`: Diese Funktion ist für die einmalige Initialisierung der Hardware oder der Zustandsvariablen gedacht, die für die spezifische Aufgabe benötigt werden. Sie wird vom Task-Switcher aufgerufen, wenn zu dieser Aufgabe gewechselt wird.
        *   `execute_AUFGABENAME(...)`: Diese Funktion enthält die Logik, die wiederholt ausgeführt wird, solange die Aufgabe aktiv ist. Die Parameter können variieren (z.B. `char zeichen, uint32_t baudrate` oder `char zeichen, uint32_t baudrate, uint32_t lcrh_setting`), abhängig davon, was die Aufgabe benötigt. Diese Parameter werden aktuell vom `task_switcher.c` beim Aufruf fest vorgegeben.
    *   **Beispiele für deklarierte Aufgaben-Paare:**
        *   `init_aufgabe_1a(void);` und `execute_aufgabe_1a(char zeichen, uint32_t baudrate);`
        *   `init_aufgabe_1b(void);` und `execute_aufgabe_1b(char zeichen, uint32_t baudrate);`
        *   `init_aufgabe_1c(void);` und `execute_aufgabe_1c(char zeichen, uint32_t baudrate);`
        *   `init_aufgabe_3(void);` und `execute_aufgabe_3(char zeichen, uint32_t baudrate, uint32_t lcrh_setting);`
        *   `init_aufgabe_4(void);` und `execute_aufgabe_4(char zeichen, uint32_t baudrate, uint32_t lcrh_setting);`
        *   `init_aufgabe_4_optional(void);` und `execute_aufgabe_4_optional(char zeichen, uint32_t baudrate, uint32_t lcrh_setting);`
        *   `init_debugging(void);` und `execute_debugging(char zeichen, uint32_t baudrate, uint32_t lcrh_setting);`
    *   **Auskommentierter Code:** Enthält ältere Deklarationen (`run_aufgabe_1a`, etc.), die anscheinend durch das `init_`/`execute_` Muster ersetzt wurden. Die Funktion `testing_uart(void)` ist ebenfalls auskommentiert.
*   **Include Guards:** `#ifndef AUFGABEN_H_ ... #define AUFGABEN_H_ ... #endif /* AUFGABEN_H_ */` verhindern Probleme durch mehrfaches Einbinden der Header-Datei.

### 2.4 `src/Aufgabe*.c` Dateien (Beispielimplementierungen)
Die Dateien mit dem Namensmuster `Aufgabe*.c` (z.B. `Aufgabe 1a.c`, `Aufgabe 3.c`) enthalten die konkreten Implementierungen für die einzelnen Übungsaufgaben. Jede dieser Dateien folgt typischerweise einem ähnlichen Aufbau:

*   **Includes:**
    *   `aufgaben.h`: Um die eigenen Funktionen (z.B. `init_aufgabe_1a`, `execute_aufgabe_1a`) dem Prototyp entsprechend zu implementieren.
    *   `tm4c1294ncpdt.h`: Für den direkten Zugriff auf Hardwareregister des Mikrocontrollers (z.B. `SYSCTL_RCGCGPIO_R`, `GPIO_PORTP_DEN_R`, `UART6_DR_R`).
    *   `stdint.h`: Für standardisierte Integer-Typen.
    *   `stdio.h`: Oft für `printf`-Ausgaben für Debugging-Zwecke über die serielle Konsole (die typischerweise über einen anderen UART-Port des Debuggers läuft oder im Simulator angezeigt wird).
*   **Makrodefinitionen (`#define`):**
    *   Oft werden Konstanten für die jeweilige Aufgabe definiert, z.B.:
        *   `IDLETIME`: Eine Wartezeit für Verzögerungsschleifen.
        *   `SYSTEM_CLOCK`: Die angenommene Systemtaktfrequenz (wichtig für Baudratenberechnung). In `Aufgabe 1a.c` ist dies `16000000U` (16 MHz).
        *   `MAXSIZE`: Maximale Größe für einen Puffer (z.B. in `Aufgabe 3.c` für den Empfang von Zeichen).
*   **Statische Variablen:**
    *   Manchmal werden `static volatile` Zähler (z.B. `wait_counter_1a`) oder `static`-Variablen verwendet, um Zustände zwischen Funktionsaufrufen zu speichern (z.B. `last_baudrate` in `execute_aufgabe_1a` oder `buffer`, `i`, `last_lcrh`, `is_initialized` in `execute_aufgabe_3`).
*   **Hardware-Konfigurationsfunktionen:**
    *   Typischerweise gibt es separate Funktionen zur Konfiguration der benötigten Hardware-Peripherie.
        *   `config_port_X()`: Z.B. `config_port_1a(void)` in `Aufgabe 1a.c` oder `config_port_3()` in `Aufgabe 3.c`. Diese Funktionen initialisieren die GPIO-Ports:
            *   Aktivieren des Takts für den Port (z.B. `SYSCTL_RCGCGPIO_R`).
            *   Warten auf die Stabilisierung des Takts (`SYSCTL_PRGPIO_R`).
            *   Einstellen der Pin-Richtung (Input/Output, `GPIO_PORTX_DIR_R`).
            *   Aktivieren der digitalen Funktion (`GPIO_PORTX_DEN_R`).
            *   Auswählen der alternativen Funktion für Pins (z.B. UART, `GPIO_PORTX_AFSEL_R`, `GPIO_PORTX_PCTL_R`).
        *   `config_uart_X()`: Z.B. `config_uart_1a(uint32_t baudrate)` oder `config_uart_3(uint32_t baudrate, uint32_t lcrh_setting)`. Diese Funktionen konfigurieren einen UART-Controller:
            *   Aktivieren des Takts für das UART-Modul (z.B. `SYSCTL_RCGCUART_R`).
            *   Deaktivieren des UART-Moduls für die Konfiguration (`UARTX_CTL_R`).
            *   Berechnen und Setzen der Baudratenregister (`UARTX_IBRD_R`, `UARTX_FBRD_R`) basierend auf `SYSTEM_CLOCK` und der gewünschten Baudrate.
            *   Konfigurieren des Datenformats (Datenbits, Parität, Stoppbits) über das `UARTX_LCRH_R` Register.
            *   Aktivieren des UART-Moduls, und ggf. Sende-/Empfangsfunktionen (`UARTX_CTL_R`).
*   **Hilfsfunktionen:**
    *   `idle_X()`: Einfache Warteschleifen (z.B. `idle_1a()`).
    *   `send_X(char c)`: Funktion zum Senden eines einzelnen Zeichens über UART (z.B. `send_3(char c)` in `Aufgabe 3.c`). Prüft typischerweise das Transmit FIFO Full Flag (`UARTX_FR_R & 0x20`).
*   **`init_AUFGABENAME(void)` Funktion:**
    *   Wird vom Task-Switcher einmalig aufgerufen, wenn zu dieser Aufgabe gewechselt wird.
    *   Ruft typischerweise die Hardware-Konfigurationsfunktionen auf (z.B. `config_port_1a()` in `init_aufgabe_1a()`). Manchmal wird die UART-Konfiguration hier ausgelassen und erst in der `execute_...` Funktion bei Bedarf durchgeführt, falls sich Parameter wie die Baudrate ändern könnten (obwohl sie aktuell vom Task-Switcher fest vorgegeben werden).
*   **`execute_AUFGABENAME(...)` Funktion:**
    *   Wird vom Task-Switcher wiederholt aufgerufen, solange die Aufgabe aktiv ist.
    *   Enthält die Hauptlogik der Aufgabe.
    *   Beispiel `Aufgabe 1a.c`: `execute_aufgabe_1a(char zeichen, uint32_t baudrate)`
        *   Konfiguriert UART6 beim ersten Aufruf oder wenn sich die Baudrate ändert (über `static uint32_t last_baudrate`).
        *   Wartet, bis das Sende-FIFO nicht voll ist (`UART6_FR_R & 0x20`).
        *   Schreibt das zu sendende `zeichen` in das UART-Datenregister (`UART6_DR_R`).
        *   Ruft `idle_1a()` auf.
    *   Beispiel `Aufgabe 3.c`: `execute_aufgabe_3(char zeichen, uint32_t baudrate, uint32_t lcrh_setting)`
        *   Konfiguriert UART6 bei Parameteränderung oder Erstaufruf.
        *   Sendet einen Prompt (`\r\n>`) beim ersten Initialisieren.
        *   Prüft nicht-blockierend, ob ein Zeichen empfangen wurde (`UART6_FR_R & 0x10`).
        *   Wenn ein Zeichen empfangen wurde:
            *   Liest das Zeichen aus `UART6_DR_R`.
            *   Sendet das empfangene Zeichen zurück (Echo).
            *   Verarbeitet das Zeichen: Speichert es in einem Puffer, bis Enter (`0x0D`) oder EOT (`0x04`) empfangen wird.
            *   Bei Enter/EOT: Nullterminiert den Puffer, gibt ihn über `printf` auf der Debug-Konsole aus, setzt den Pufferindex zurück und sendet einen neuen Prompt.
*   **Auskommentierte `run_AUFGABENAME(...)` Funktionen:**
    *   Viele `Aufgabe*.c` Dateien enthalten noch eine auskommentierte `run_...` Funktion (z.B. `run_aufgabe_1a`). Diese enthielten oft eine Endlosschleife und waren vermutlich die ursprüngliche Art, eine einzelne Aufgabe auszuführen, bevor der Task-Switcher mit `init_`/`execute_` eingeführt wurde.

## 3. Wichtige Funktionen

### 3.1 Funktionen in `main.c`
Die Datei `main.c` enthält primär die `main()`-Funktion, die als Einstiegspunkt des Programms dient.

*   **`void main(void)`**
    *   **Zweck:** Initialisiert das System und startet die Hauptschleife der Anwendung.
    *   **Ablauf:**
        1.  `buttons_init();`: Ruft die Funktion `buttons_init()` (aus `task_switcher.c`) auf, um die Hardware-Taster auf dem Evaluation Board zu konfigurieren. Diese Taster dienen der Auswahl der aktiven Aufgabe.
        2.  `while(1)`: Startet eine Endlosschleife.
        3.  `task_switcher_check_and_run();`: Innerhalb der Schleife wird diese Funktion (aus `task_switcher.c`) kontinuierlich aufgerufen. Sie ist verantwortlich für die Überprüfung von Tastendrücken und die Ausführung der Logik (Initialisierung und wiederholte Ausführung) der aktuell ausgewählten Aufgabe.
    *   **Rückgabewert:** Keiner (`void`).
    *   **Parameter:** Keine (`void`).

### 3.2 Funktionen in `task_switcher.c` / `task_switcher.h`
Diese Dateien sind verantwortlich für die Logik zur Auswahl und Ausführung der verschiedenen Aufgaben.

**`task_switcher.h` (öffentliche Schnittstelle):**

*   **`typedef enum TaskID { ... } TaskID;`**
    *   **Zweck:** Definiert benannte Konstanten für jede Aufgabe (z.B. `TASK_1A`, `TASK_3`, `TASK_DEBUG`) sowie `NUM_TASKS` für die Gesamtzahl der definierten Aufgaben. Dies verbessert die Lesbarkeit und Wartbarkeit im Vergleich zur Verwendung von reinen Zahlen.
*   **`void buttons_init(void);`**
    *   **Zweck:** Deklariert die Funktion zur Initialisierung der Hardware-Taster.
    *   **Parameter:** Keine.
    *   **Rückgabewert:** Keiner.
*   **`void task_switcher_init(void);`**
    *   **Zweck:** Deklariert eine Initialisierungsfunktion für den Task-Switcher selbst.
    *   **Hinweis:** Diese Funktion ist in der bereitgestellten `task_switcher.c` nicht implementiert und wird aktuell nicht verwendet. Sie könnte für zukünftige Erweiterungen gedacht sein, um z.B. den `current_task_index` initial auf einen bestimmten Wert zu setzen oder andere einmalige Setups für den Switcher durchzuführen.
    *   **Parameter:** Keine.
    *   **Rückgabewert:** Keiner.
*   **`void task_switcher_check_and_run(void);`**
    *   **Zweck:** Deklariert die Hauptfunktion des Task-Switchers, die periodisch aufgerufen wird, um Tastendrücke zu erkennen und die entsprechende Aufgabe zu verwalten (Initialisierung und Ausführung).
    *   **Parameter:** Keine.
    *   **Rückgabewert:** Keiner.

**`task_switcher.c` (Implementierung):**

*   **`static const TaskID task_sequence[NUM_TASKS] = { ... };`**
    *   **Zweck:** Ein konstantes Array, das die Reihenfolge festlegt, in der die Aufgaben durchgeschaltet werden, wenn der Benutzer die Taster betätigt.
*   **`static int current_task_index = 0;`**
    *   **Zweck:** Speichert den Index der aktuell ausgewählten Aufgabe innerhalb des `task_sequence`-Arrays.
*   **`static TaskID current_task_id;`**
    *   **Zweck:** Speichert die `TaskID` der aktuell laufenden Aufgabe.
*   **`static uint8_t task_changed = 1;`**
    *   **Zweck:** Ein Flag, das anzeigt, ob eine neue Aufgabe ausgewählt wurde. Wenn `1`, muss die `init_...()` Funktion der neuen Aufgabe aufgerufen werden. Wird nach dem Aufruf der `init_...()` Funktion auf `0` zurückgesetzt.
*   **`void buttons_init(void)`**
    *   **Zweck:** Konfiguriert die GPIO-Pins PJ0 (USR_SW1) und PJ1 (USR_SW2) als digitale Eingänge mit internen Pull-Up-Widerständen.
    *   **Details:**
        1.  Aktiviert den Takt für GPIO Port J (`SYSCTL_RCGCGPIO_R |= (1 << 8);`).
        2.  Wartet, bis der Takt für Port J bereit ist (`SYSCTL_PRGPIO_R`).
        3.  Setzt die Pin-Richtung für PJ0 und PJ1 auf Eingang (`GPIO_PORTJ_AHB_DIR_R &= ~0x03;`).
        4.  Aktiviert die Pull-Up-Widerstände für PJ0 und PJ1 (`GPIO_PORTJ_AHB_PUR_R |= 0x03;`).
        5.  Aktiviert die digitale Funktion für PJ0 und PJ1 (`GPIO_PORTJ_AHB_DEN_R |= 0x03;`).
*   **`void simple_delay()`**
    *   **Zweck:** Eine einfache, blockierende Warteschleife. Dient primär dem Entprellen der Taster, um zu verhindern, dass ein einzelner mechanischer Tastendruck als mehrere Ereignisse interpretiert wird.
    *   **Implementierung:** Eine `for`-Schleife, die einen `volatile uint32_t` Zähler herunterzählt. Die genaue Dauer der Verzögerung ist von der Taktfrequenz und Compiler-Optimierungen abhängig.
*   **`void run_task_init(TaskID task)`**
    *   **Zweck:** Ruft die spezifische Initialisierungsfunktion (`init_AUFGABENAME()`) für die übergebene `TaskID` auf.
    *   **Implementierung:** Eine `switch`-Anweisung, die basierend auf der `task` die jeweilige `init_...()` Funktion ausführt (z.B. `init_aufgabe_1a()` für `TASK_1A`).
    *   Gibt zusätzlich eine informative Meldung über `printf` aus (z.B. "Init: Aufgabe 1a - Zeichen 'X', 9600 bps, Format 7E1"), die Details zur initialisierten Aufgabe anzeigt. Dies ist nützlich für das Debugging.
*   **`void run_task_execute(TaskID task)`**
    *   **Zweck:** Ruft die spezifische Ausführungsfunktion (`execute_AUFGABENAME()`) für die übergebene `TaskID` auf.
    *   **Implementierung:** Eine `switch`-Anweisung, die basierend auf der `task` die jeweilige `execute_...()` Funktion ausführt.
    *   **Wichtig:** Die Parameter für die `execute_...()` Funktionen (wie zu sendendes Zeichen, Baudrate, UART-Format) sind derzeit fest in dieser `switch`-Anweisung für jede Aufgabe codiert (z.B. `execute_aufgabe_1a('X', 9600);` oder `execute_aufgabe_3(0, 9600, 0x60);`).
*   **`void task_switcher_check_and_run(void)`**
    *   **Zweck:** Die zentrale Logik des Task-Switchers. Wird wiederholt aus der `main()`-Schleife aufgerufen.
    *   **Ablauf:**
        1.  **Tastenabfrage:**
            *   Prüft, ob USR_SW1 (PJ0) gedrückt wurde (Pin ist LOW, da Pull-Up). Wenn ja: `simple_delay()` zur Entprellung, erneute Prüfung, `current_task_index` erhöhen (mit Überlauf zu 0), `task_changed` auf 1 setzen, und warten bis der Taster losgelassen wird.
            *   Prüft, ob USR_SW2 (PJ1) gedrückt wurde. Wenn ja: ähnliche Logik wie bei USR_SW1, aber `current_task_index` wird verringert (mit Unterlauf zum letzten Task).
        2.  `current_task_id = task_sequence[current_task_index];`: Aktualisiert die `current_task_id` basierend auf dem Index.
        3.  **Task-Initialisierung:** Wenn `task_changed` (d.h. eine neue Aufgabe wurde ausgewählt):
            *   `run_task_init(current_task_id);`: Ruft die Initialisierungsfunktion der neuen Aufgabe auf.
            *   `task_changed = 0;`: Setzt das Flag zurück.
        4.  **Task-Ausführung:** `run_task_execute(current_task_id);`: Ruft die Ausführungsfunktion der aktuellen Aufgabe auf. Diese wird bei jedem Durchlauf von `task_switcher_check_and_run()` ausgeführt, solange die Aufgabe aktiv ist.

### 3.3 Beispielfunktionen aus `Aufgabe*.c`
Die `Aufgabe*.c` Dateien enthalten die Logik für spezifische Übungen. Hier sind typische Funktionen, illustriert anhand von `Aufgabe 1a.c` (primär Senden) und `Aufgabe 3.c` (Senden und Empfangen):

**Allgemeine Struktur pro Aufgabe (z.B. `Aufgabe_X`):**

*   **`void init_Aufgabe_X(void)`**
    *   **Zweck:** Wird einmalig vom Task-Switcher aufgerufen, wenn die Aufgabe `X` ausgewählt wird.
    *   **Typische Aktionen:** Ruft Funktionen zur Hardwarekonfiguration auf, die nur einmal pro Aktivierung der Aufgabe benötigt werden (z.B. Port-Konfiguration).
    *   **Beispiel (`init_aufgabe_1a`):** Ruft `config_port_1a()` auf.
    *   **Beispiel (`init_aufgabe_3`):** Ruft `config_port_3()` auf.
*   **`void execute_Aufgabe_X(...)`**
    *   **Zweck:** Wird wiederholt vom Task-Switcher aufgerufen, solange Aufgabe `X` aktiv ist. Enthält die Kernlogik der Aufgabe.
    *   **Parameter:** Variieren je nach Aufgabe. Werden aktuell vom `task_switcher.c` fest vorgegeben.
    *   **Beispiel (`execute_aufgabe_1a(char zeichen, uint32_t baudrate)`):**
        1.  Konfiguriert UART6 (`config_uart_1a(baudrate)`) beim ersten Aufruf oder wenn sich die `baudrate` ändert (über eine `static` Variable `last_baudrate`).
        2.  Wartet, bis das UART-Sende-FIFO nicht voll ist (`UART6_FR_R & 0x20`).
        3.  Sendet das übergebene `zeichen` über `UART6_DR_R`.
        4.  Führt eine kurze Wartezeit `idle_1a()` aus.
    *   **Beispiel (`execute_aufgabe_3(char zeichen, uint32_t baudrate, uint32_t lcrh_setting)`):**
        1.  Konfiguriert UART6 (`config_uart_3(baudrate, lcrh_setting)`) bei Parameteränderung oder Erstaufruf.
        2.  Sendet einen Eingabe-Prompt (`\r\n>`) über UART, falls noch nicht geschehen (über `static uint8_t is_initialized`).
        3.  Prüft nicht-blockierend, ob ein Zeichen über UART empfangen wurde (`(UART6_FR_R & 0x10) == 0`).
        4.  Wenn ein Zeichen empfangen wurde:
            *   Liest das Zeichen (`c = UART6_DR_R;`).
            *   Sendet das Zeichen als Echo zurück (`send_3(c);`).
            *   Wenn das Zeichen `Enter` (0x0D) oder `EOT` (0x04) ist:
                *   Beendet den aktuellen String im Puffer mit `\0`.
                *   Gibt den Pufferinhalt über `printf` auf der (Debug-)Konsole aus.
                *   Setzt den Pufferindex zurück.
                *   Sendet einen neuen Prompt.
            *   Andernfalls (und wenn Platz im Puffer ist): Speichert das Zeichen im Puffer.

**Typische Hilfs-/Konfigurationsfunktionen innerhalb einer `AufgabeX.c` Datei:**

*   **`void config_port_X(void)`** (z.B. `config_port_1a`, `config_port_3`)
    *   **Zweck:** Initialisiert die GPIO-Pins, die für die Aufgabe benötigt werden (z.B. für UART).
    *   **Aktionen:** Aktiviert den Port-Takt, konfiguriert Pin-Richtung (Input/Output), digitale Funktion, alternative Funktion (z.B. UART-TX/RX) und Pull-Up/Pull-Down-Widerstände.
*   **`void config_uart_X(uint32_t baudrate, ...)`** (z.B. `config_uart_1a`, `config_uart_3`)
    *   **Zweck:** Konfiguriert ein UART-Modul für die serielle Kommunikation.
    *   **Aktionen:** Aktiviert UART-Takt, deaktiviert UART für Konfiguration, setzt Baudrate (Integer- und Fraktionalteiler `UARTX_IBRD_R`, `UARTX_FBRD_R`), konfiguriert Datenformat (Wortlänge, Parität, Stoppbits über `UARTX_LCRH_R`), aktiviert UART und Sende/Empfangs-Engines (`UARTX_CTL_R`).
*   **`void idle_X()`** (z.B. `idle_1a`, `idle_3`)
    *   **Zweck:** Erzeugt eine einfache, blockierende Verzögerung.
    *   **Implementierung:** Typischerweise eine `for`-Schleife mit einem `volatile` Zähler.
*   **`void send_X(char c)`** (z.B. `send_3` in `Aufgabe 3.c`)
    *   **Zweck:** Sendet ein einzelnes Zeichen über das konfigurierte UART-Modul.
    *   **Aktionen:** Wartet, bis das Sende-FIFO des UART-Moduls Platz hat (z.B. `(UARTX_FR_R & 0x20) == 0`), und schreibt dann das Zeichen in das Datenregister (`UARTX_DR_R`). Kann auch eine `idle_X()` Verzögerung enthalten.

## 4. Konfiguration und Anpassung
Dieses Projekt bietet verschiedene Möglichkeiten zur Konfiguration und Anpassung, die hauptsächlich durch Modifikationen im Quellcode (insbesondere im `src/` Verzeichnis) erfolgen.

*   **Aufgabenauswahl und -sequenz:**
    *   Die aktive Aufgabe wird durch die Taster USR_SW1 und USR_SW2 auf dem TIVA Board ausgewählt. Die Logik hierfür befindet sich in `task_switcher.c` in der Funktion `task_switcher_check_and_run()`.
    *   Die Reihenfolge, in der die Aufgaben durchgeschaltet werden, ist im Array `static const TaskID task_sequence[NUM_TASKS]` in `task_switcher.c` festgelegt. Um die Reihenfolge zu ändern oder Aufgaben aus der Sequenz zu entfernen/hinzuzufügen, muss dieses Array angepasst werden (und `NUM_TASKS` in `task_switcher.h` falls sich die Gesamtzahl ändert).

*   **Parameter einzelner Aufgaben:**
    *   **Festgelegte Parameter im Task-Switcher:** Die spezifischen Parameter, mit denen die `execute_AUFGABENAME()` Funktionen aufgerufen werden (z.B. zu sendendes Zeichen, Baudrate, UART-Format), sind derzeit fest in der Funktion `run_task_execute(TaskID task)` in `task_switcher.c` für jede Aufgabe hinterlegt.
        *   Beispiel: `execute_aufgabe_1a('X', 9600);` oder `execute_aufgabe_3(0, 9600, 0x60);`.
        *   Um diese Werte zu ändern (z.B. ein anderes Zeichen zu senden oder eine andere Baudrate für Aufgabe 1a zu verwenden), müssen diese direkten Aufrufe in `run_task_execute` angepasst werden.
    *   **Konstanten in `Aufgabe*.c` Dateien:** Innerhalb der jeweiligen `Aufgabe*.c` Dateien gibt es oft `#define` Konstanten, die das Verhalten beeinflussen:
        *   `SYSTEM_CLOCK`: (z.B. in `Aufgabe 1a.c` und `Aufgabe 3.c`) Definiert die angenommene Systemtaktfrequenz. Diese ist **kritisch** für die korrekte Berechnung der UART-Baudraten. Wenn der tatsächliche Systemtakt abweicht (z.B. durch Verwendung einer PLL, die im Startup-Code konfiguriert wird), muss dieser Wert angepasst werden, um Kommunikationsfehler zu vermeiden.
        *   `IDLETIME`: (z.B. in `Aufgabe 1a.c`, `Aufgabe 3.c`) Bestimmt die Dauer von Warte-/Verzögerungsschleifen.
        *   `MAXSIZE`: (z.B. in `Aufgabe 3.c`) Definiert die maximale Größe des Zeichenpuffers für Empfangsaufgaben.
    *   **UART-Konfigurationen:** Spezifische UART-Einstellungen (Datenbits, Parität, Stoppbits) werden in den `config_uart_X()` Funktionen der jeweiligen `Aufgabe*.c` Dateien über das `LCRH` Register vorgenommen (z.B. `UART6_LCRH_R = 0x00000046;` in `Aufgabe 1a.c` für 7E1). Diese können direkt in der jeweiligen `config_uart_X()` Funktion geändert werden, falls die festen Werte aus dem `task_switcher.c` nicht ausreichen oder eine andere Logik gewünscht ist.

*   **Hinzufügen neuer Aufgaben:**
    Um eine komplett neue Aufgabe (z.B. "Aufgabe 5") hinzuzufügen, sind folgende Schritte notwendig:
    1.  **Neue `TaskID` definieren:** In `task_switcher.h` eine neue Konstante zum `TaskID` Enum hinzufügen (z.B. `TASK_5`). `NUM_TASKS` muss entsprechend erhöht werden.
    2.  **Neue `Aufgabe5.c` Datei erstellen:**
        *   Implementieren Sie `void init_aufgabe_5(void)` für die einmalige Initialisierung.
        *   Implementieren Sie `void execute_aufgabe_5(...)` mit der Logik, die periodisch ausgeführt werden soll. Definieren Sie benötigte Parameter.
    3.  **Funktionen in `aufgaben.h` deklarieren:** Fügen Sie die Deklarationen für `init_aufgabe_5(void);` und `execute_aufgabe_5(...);` hinzu.
    4.  **Task-Switcher erweitern (`task_switcher.c`):**
        *   Fügen Sie die neue `TASK_5` zur `task_sequence[]` hinzu.
        *   Erweitern Sie die `switch`-Anweisung in `run_task_init()` um einen `case TASK_5: init_aufgabe_5(); break;`. Fügen Sie ggf. eine `printf`-Meldung hinzu.
        *   Erweitern Sie die `switch`-Anweisung in `run_task_execute()` um einen `case TASK_5: execute_aufgabe_5(...); break;`. Legen Sie hier die festen Parameter für den Aufruf von `execute_aufgabe_5` fest.
    5.  **Projekt neu erstellen.**

*   **Debugging-Ausgaben:**
    *   Viele `init_...` Funktionen im `task_switcher.c` und einige `execute_...` Funktionen in den `Aufgabe*.c` Dateien verwenden `printf` für Ausgaben auf einer Konsole. Diese sind nützlich für das Debugging. Die Ausgabe erfolgt typischerweise über eine UART-Schnittstelle, die vom Debugger der IDE (z.B. CCS) bereitgestellt wird.

*   **Port- und Pinbelegung:**
    *   Die verwendeten GPIO-Pins für UART (z.B. PP0/PP1 für UART6) oder Taster (PJ0/PJ1) sind in den `config_port_X()` Funktionen bzw. in `buttons_init()` festgelegt. Bei Verwendung anderer Pins oder Ports müssen diese Konfigurationen angepasst werden.

## 5. Erstellen und Ausführen (Kurz)
Das Projekt wird primär mit **Code Composer Studio (CCS)** von Texas Instruments erstellt und ausgeführt.

1.  **Voraussetzungen:**
    *   Code Composer Studio (CCS) installiert.
    *   TivaWare for C Series (oft mit CCS installiert oder separat).
2.  **Import in CCS:**
    *   `Datei > Importieren... > CCS > CCS Projekte`.
    *   Projektverzeichnis auswählen und importieren.
3.  **Erstellen (Build):**
    *   Rechtsklick auf das Projekt im Project Explorer > `Projekt erstellen`.
4.  **Ausführen/Debuggen:**
    *   TIVA TM4C1294XL Board via USB "DEBUG" Port verbinden.
    *   Debug-Sitzung starten (z.B. über das "Debug"-Symbol). CCS lädt das Programm auf das Board.
    *   Debugger-Steuerelemente (Fortsetzen, Einzelschritt, etc.) verwenden.

Eine alternative Methode zum Erstellen ist via **CMake** (`CMakeLists.txt` vorhanden), was jedoch eine separate ARM Cross-Compiler Toolchain und manuelle Konfiguration für das Debugging (z.B. mit OpenOCD/GDB) erfordert.

Für detaillierte Schritte wird auf die ausführlichere Anleitung im englischen `README.md` oder die offizielle CCS- und TIVA-Board-Dokumentation verwiesen.
