# Project Title (e.g., TIVA TM4C1294XL Microcontroller Projects)

## 1. Project Overview

This project contains a collection of exercises and examples for the TIVA TM4C1294XL Evaluation Board, a microcontroller development platform from Texas Instruments. The primary focus is on learning and demonstrating microcontroller peripherals and programming concepts, with a significant emphasis on UART (Universal Asynchronous Receiver/Transmitter) communication for tasks such as sending data to and receiving commands from a PC.

## 2. Code Structure

The project is organized as follows:

*   `main.c`: This is the main entry point for the application. It initializes the system and runs the task switcher.
*   `src/`: This directory contains the core logic for the different assignments and functionalities.
    *   `aufgaben.h`: A header file that declares the functions for various tasks or assignments (German: "Aufgaben").
    *   `Aufgabe*.c` (e.g., `Aufgabe 1a.c`, `Aufgabe 3.c`): These C files contain the specific implementations for each task or assignment. They handle the detailed logic for UART configuration, GPIO manipulation, and other microcontroller operations.
    *   `task_switcher.c` and `task_switcher.h`: These files implement a simple task switching mechanism, allowing the system to switch between different "Aufgaben" based on user input (e.g., button presses on the evaluation board).
*   `tm4c1294ncpdt.h`: This is a device-specific header file provided by Texas Instruments. It contains definitions for all registers and peripherals of the TM4C1294NCPDT microcontroller.
*   `tm4c1294ncpdt_startup_ccs.c`: This file contains the startup code for the microcontroller when using the Code Composer Studio (CCS) IDE. It sets up the initial state of the microcontroller, including the stack pointer and vector table, before jumping to `main`.
*   `.ccsproject`, `.cproject`: Project files for Code Composer Studio (CCS).
*   `CMakeLists.txt`, `CMakePresets.json`: Files for CMake build system, can be used as an alternative to CCS for building the project.
*   `targetConfigs/`: Contains target configuration files for CCS, specifying debugger and device settings.

## 3. Program Flow

The program execution begins as follows:

1.  **Startup:** The `tm4c1294ncpdt_startup_ccs.c` script runs first, initializing the microcontroller (e.g., setting up the stack and vector table). It then calls the `main()` function.
2.  **Main Function (`main.c`):**
    *   `buttons_init()`: This function is called to configure the GPIO pins connected to the buttons on the TIVA board, enabling them for input.
    *   **Main Loop:** An infinite `while(1)` loop starts, which forms the core of the application.
3.  **Task Switching (`task_switcher.c`):**
    *   Inside the main loop, `task_switcher_check_and_run()` is called repeatedly.
    *   This function checks the state of the configured buttons.
    *   Based on which button is pressed, it selects and executes the corresponding task (e.g., `execute_aufgabe_1a()`, `execute_aufgabe_3()`, etc.) defined in the `src/Aufgabe*.c` files. Each task typically initializes its required peripherals (like UART, GPIOs) and then enters its own loop or performs its specific actions.

## 4. Configuration and Modifying Values

This project allows for various configurations, primarily by modifying the source code within the `src/` directory.

*   **Task Selection:**
    *   The active task is determined by the `task_switcher.c` logic, which responds to button presses on the TIVA board. To change which task runs or how tasks are selected, you would modify `task_switcher.c` and potentially `task_switcher.h`.
    *   Each task (e.g., `Aufgabe 1a`, `Aufgabe 3`) is implemented in its own `.c` file (e.g., `src/Aufgabe 1a.c`).

*   **Task-Specific Parameters:**
    *   **UART Configuration:** Parameters like baud rate, data bits, parity, and stop bits for UART communication are configured within the specific `src/Aufgabe*.c` files. For example, in `src/Aufgabe 1a.c`, the `config_uart_1a()` function sets these values using register manipulations (e.g., `UART6_IBRD_R`, `UART6_FBRD_R`, `UART6_LCRH_R`). You can change these values directly in the respective task's configuration function.
    *   **GPIO Configuration:** Pin configurations for LEDs, buttons, or other peripherals are also handled within each task's C file (e.g., `config_port_1a()` in `src/Aufgabe 1a.c`). This involves setting pin direction, enabling digital functions, and selecting alternate functions using GPIO registers.
    *   **Constants and Definitions:** Look for `#define` directives within the C files or relevant header files (like `src/aufgaben.h`) for constants that might affect program behavior (e.g., `IDLETIME` in `src/Aufgabe 1a.c`, or buffer sizes if defined).

*   **Adding New Tasks:**
    *   To add a new task, you would typically:
        1.  Create a new `YourNewTask.c` file in the `src/` directory.
        2.  Implement `init_YourNewTask()` and `execute_YourNewTask()` functions similar to the existing "Aufgabe" files.
        3.  Declare these functions in `src/aufgaben.h`.
        4.  Update `task_switcher.c` and `task_switcher.h` to include and handle your new task.

*   **System Clock:**
    *   The system clock frequency can be a critical setting. It's often defined as a constant (e.g., `SYSTEM_CLOCK` in `src/Aufgabe 1a.c` was `16000000U`). If the actual clock configuration of the microcontroller is different (e.g., if a PLL is configured in startup code not shown here, or a different crystal is used), these definitions might need adjustment for correct peripheral operation (especially UART baud rates).

## 5. Building and Running

This project is primarily intended to be built and run using **Code Composer Studio (CCS)**, Texas Instruments' integrated development environment (IDE).

1.  **Software Requirements:**
    *   Code Composer Studio (CCS): Download and install the latest version from the Texas Instruments website.
    *   TivaWare for C Series: This software package from TI provides drivers, libraries, and examples for Tiva microcontrollers. It's often installed as part of CCS or can be downloaded separately. Ensure your CCS installation has support for TM4C129x devices.

2.  **Importing the Project into CCS:**
    *   Open CCS.
    *   Go to `File > Import...`.
    *   Choose `CCS > CCS Projects` and click `Next`.
    *   Browse to the root directory of this project and select it.
    *   The project (e.g., identified by the `.ccsproject` file) should appear in the "Discovered projects" list.
    *   Ensure the project is checked and click `Finish`.

3.  **Building the Project:**
    *   Once imported, the project should appear in the Project Explorer view.
    *   Right-click on the project name.
    *   Select `Build Project`. CCS will compile the code and link it.
    *   Check the Console window for any build errors or warnings.

4.  **Running and Debugging the Project:**
    *   **Hardware Setup:**
        *   Connect the TIVA TM4C1294XL Evaluation Board to your computer via the USB "DEBUG" port. This provides power and the debug interface.
        *   If your tasks involve UART communication with a PC, you might need to connect another USB cable to the "UART" port on the board, or ensure drivers for the virtual COM port via the debug USB are installed. Refer to the board's user guide.
    *   **Launch Configuration:**
        *   CCS typically creates a default launch/debug configuration for the project. You can inspect or create new ones via `Run > Debug Configurations...`. The project includes `.launch` files in the `.launches` directory which might already be configured.
        *   Ensure the correct target configuration (e.g., `Tiva TM4C1294NCPDT.ccxml` found in `targetConfigs/`) is selected in your project settings or debug configuration.
    *   **Start Debug Session:**
        *   Click the "Debug" icon (often a green bug) in the toolbar, or right-click the project and select `Debug As > Code Composer Debug Session`.
        *   CCS will connect to the board, load the compiled program into the microcontroller's flash memory, and halt at the beginning of the `main` function.
    *   **Running:**
        *   Use the debugger controls (Resume, Step Over, Step Into, etc.) to execute the code.
        *   To let the program run freely, click the "Resume" button.

*   **Alternative (CMake):**
    *   This project also contains `CMakeLists.txt` and `CMakePresets.json`. This allows for building using CMake and a compatible C compiler for ARM (like GCC for ARM).
    *   Building with CMake is a more advanced option and typically involves command-line operations or a CMake-aware IDE (like VS Code with CMake Tools extension).
    *   You would need to have an ARM cross-compiler toolchain installed and configured. The `ti-arm-toolchain.cmake` file suggests that specific TI ARM compilers are intended.
    *   Running and debugging a CMake-built project would require separate tools like OpenOCD and GDB, or integration with an IDE that supports these for ARM targets.

For detailed instructions on using Code Composer Studio, refer to the official CCS documentation and TIVA TM4C1294XL Evaluation Board user guides.
