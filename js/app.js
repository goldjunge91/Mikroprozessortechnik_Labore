// Main Application Logic
import QuestionEngine from './question-engine.js';

// Utility functions for better code organization
const createElement = (tag, className = '', content = '') => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.innerHTML = content;
    return element;
};

const debounce = (func, wait = 100) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

class MicroprocessorQuizApp {
    constructor() {
        this.questionEngine = new QuestionEngine();
        this.elements = new Map(); // Use Map for better performance
        this.isShowingScore = false;
        this.templateCache = new Map(); // Cache for template strings
        
        // Modern approach - fewer manual bindings needed with arrow functions
        this.handleEvent = this.handleEvent.bind(this);
        this.handleKeyPress = debounce(this.handleKeyPress.bind(this), 100);
    }

    async init() {
        // Load questions
        const loaded = await this.questionEngine.loadQuestions();
        if (!loaded) {
            console.error('Failed to initialize question engine');
            return false;
        }

        // Cache DOM elements
        this.cacheElements();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Initialize first topic - temporarily set to 'interactive' for testing
        this.selectTopic('interactive');
        
        return true;
    }

    cacheElements() {
        // Use Map for better performance and modern approach
        const elementIds = [
            'questionArea', 'progressFill', 'scoreDisplay', 
            'prevBtn', 'nextBtn', 'skipBtn'
        ];
        
        elementIds.forEach(id => {
            const element = document.getElementById(id);
            if (element) this.elements.set(id, element);
        });
        
        // Cache frequently used selectors
        this.elements.set('navigation', document.querySelector('.navigation'));
        this.elements.set('topicBtns', document.querySelectorAll('.topic-btn'));
    }

    setupEventListeners() {
        // Use event delegation for better performance and cleaner code
        document.addEventListener('click', this.handleEvent);
        document.addEventListener('keypress', this.handleKeyPress);
    }

    handleEvent = (e) => {
        const { target } = e;
        const { classList, dataset, id, textContent } = target;
        
        // Topic button handling with modern Map lookup
        if (classList.contains('topic-btn')) {
            const topicMap = new Map([
                ['bitoperationen', 'bitops'],
                ['serielle übertragung', 'serial'],
                ['frame-konvertierung', 'frames'],
                ['interaktive bit-löser', 'interactive']
            ]);
            
            const topic = textContent.toLowerCase();
            const mappedTopic = topicMap.get(topic) || topic;
            console.log('Topic button clicked:', topic, '→', mappedTopic);
            this.selectTopic(mappedTopic);
            return;
        }
        
        // Navigation buttons with action map
        const actionMap = new Map([
            ['prevBtn', () => this.previousQuestion()],
            ['nextBtn', () => this.nextQuestion()],
            ['skipBtn', () => this.skipQuestion()]
        ]);
        
        if (actionMap.has(id)) {
            actionMap.get(id)();
            return;
        }
        
        // Question interaction buttons
        if (classList.contains('option')) {
            this.selectOption(Number(dataset.index));
        } else if (classList.contains('check-btn')) {
            this.checkInput();
        } else if (classList.contains('show-answer-btn')) {
            this.showAnswer();
        } else if (classList.contains('reset-btn')) {
            this.resetQuiz();
        } else if (classList.contains('bit-box') && classList.contains('editable')) {
            this.toggleBit(target);
        } else if (classList.contains('interactive-bit-box') && classList.contains('editable')) {
            this.toggleInteractiveBit(target);
        } else if (classList.contains('step-bit-box') && classList.contains('editable')) {
            this.toggleStepBit(target);
        } else if (classList.contains('reset-c-program-btn')) {
            this.resetCProgram();
        } else if (classList.contains('reset-manual-btn')) {
            this.resetManualBitOperations();
        } else if (classList.contains('reset-interactive-btn')) {
            this.resetInteractiveBitSolving();
        } else if (classList.contains('reset-step-btn')) {
            this.resetStepByStep();
        }
    }

    selectTopic(topic) {
        console.log('Selecting topic:', topic);
        if (!this.questionEngine.selectTopic(topic)) {
            console.error('Failed to select topic:', topic);
            return;
        }
        console.log('Topic selected successfully:', topic);

        // Update topic button states using modern Map approach
        const topicBtns = this.elements.get('topicBtns');
        topicBtns?.forEach(btn => btn.classList.remove('active'));

        // Find and activate the correct button with Map for better performance
        const topicNames = new Map([
            ['bitops', 'Bitoperationen'],
            ['serial', 'Serielle Übertragung'],
            ['frames', 'Frame-Konvertierung'],
            ['interactive', 'Interaktive Bit-Löser']
        ]);

        const targetName = topicNames.get(topic);
        if (targetName && topicBtns) {
            const targetBtn = Array.from(topicBtns)
                .find(btn => btn.textContent === targetName);
            targetBtn?.classList.add('active');
        }

        this.hideScore();
        this.displayQuestion();
        this.updateProgress();
    }

    displayQuestion() {
        const questionData = this.questionEngine.getCurrentQuestion();
        if (!questionData) {
            console.error('No question data available');
            return;
        }

        // Use template caching for better performance
        const cacheKey = `${questionData.type}-${questionData.options?.length || 'input'}`;
        let template = this.templateCache.get(cacheKey);
        
        if (!template) {
            template = this.createQuestionTemplate(questionData.type);
            this.templateCache.set(cacheKey, template);
        }

        // More efficient DOM creation using DocumentFragment
        const fragment = document.createDocumentFragment();
        const container = createElement('div', 'question-container active');
        
        // Question text
        const questionDiv = createElement('div', 'question', questionData.question);
        container.appendChild(questionDiv);

        // Question-specific content
        if (questionData.type === 'multiple-choice') {
            this.renderMultipleChoice(container, questionData.options);
        } else if (questionData.type === 'c-program-execution') {
            this.renderCProgramExecution(container, questionData);
        } else if (questionData.type === 'manual-bit-operations') {
            this.renderManualBitOperations(container, questionData);
        } else if (questionData.type === 'interactive-bit-solving') {
            this.renderInteractiveBitSolving(container, questionData);
        } else if (questionData.type === 'step-by-step-interactive') {
            this.renderStepByStepInteractive(container, questionData);
        } else {
            this.renderInputQuestion(container);
        }

        // Explanation area
        const explanationDiv = createElement('div', 'explanation');
        explanationDiv.id = 'explanation';
        container.appendChild(explanationDiv);

        fragment.appendChild(container);
        
        // Single DOM update
        const questionArea = this.elements.get('questionArea');
        questionArea.innerHTML = '';
        questionArea.appendChild(fragment);
        
        // Focus input field if it's an input question
        if (questionData.type === 'input') {
            const input = questionArea.querySelector('#answerInput');
            if (input) setTimeout(() => input.focus(), 100);
        }
    }

    createQuestionTemplate(type) {
        // Template factory for different question types
        const templates = {
            'multiple-choice': () => 'multiple-choice-template',
            'input': () => 'input-template'
        };
        return templates[type]?.() || 'default-template';
    }

    renderMultipleChoice(container, options) {
        const optionsDiv = createElement('div', 'options');
        
        options.forEach((option, index) => {
            const optionDiv = createElement('div', 'option', option);
            optionDiv.dataset.index = index;
            optionsDiv.appendChild(optionDiv);
        });
        
        container.appendChild(optionsDiv);
        
        // Show answer button container
        const buttonContainer = createElement('div', '', `
            <div style="text-align: center; margin-top: 20px;">
                <button class="show-answer-btn">Antwort zeigen</button>
            </div>
        `);
        container.appendChild(buttonContainer);
    }

    renderInputQuestion(container) {
        const inputContainer = createElement('div', 'input-container', `
            <input type="text" class="input-field" id="answerInput" placeholder="Ihre Antwort...">
            <button class="check-btn">Prüfen</button>
            <button class="show-answer-btn">Antwort zeigen</button>
        `);
        container.appendChild(inputContainer);
    }

    renderCProgramExecution(container, questionData) {
        const programContainer = createElement('div', 'c-program-container');
        
        // Create code display section
        const codeSection = createElement('div', 'c-code-section');
        const codeBlock = createElement('pre', 'c-code-block', `<code>${questionData.code}</code>`);
        codeSection.appendChild(codeBlock);
        programContainer.appendChild(codeSection);
        
        // Create variables input section
        const variablesSection = createElement('div', 'variables-section');
        const variablesTitle = createElement('h3', 'variables-title', 'Geben Sie die finalen Werte ein:');
        variablesSection.appendChild(variablesTitle);
        
        // Create input for each variable
        questionData.variables.forEach(variable => {
            const variableSection = this.createVariableInputSection(variable);
            variablesSection.appendChild(variableSection);
        });
        
        programContainer.appendChild(variablesSection);
        
        // Add control buttons
        const buttonContainer = createElement('div', 'c-program-controls', `
            <button class="check-btn">Prüfen</button>
            <button class="show-answer-btn">Antwort zeigen</button>
            <button class="reset-c-program-btn">Zurücksetzen</button>
        `);
        programContainer.appendChild(buttonContainer);
        
        container.appendChild(programContainer);
    }

    renderManualBitOperations(container, questionData) {
        const manualContainer = createElement('div', 'manual-bit-operations-container');
        
        // ASCII Art Header
        const asciiHeader = createElement('div', 'ascii-header', `
            <pre class="ascii-box">+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
+                  Manueller Bit-Operationen Löser (ASCII UI)               +
+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++</pre>
        `);
        manualContainer.appendChild(asciiHeader);
        
        // Code Block Display
        const codeSection = createElement('div', 'ascii-code-section');
        const codeHeader = createElement('div', 'ascii-code-header', `
            <pre class="ascii-box">--[ Code-Block ]-----------------------------------------------------------
|                                                                           |</pre>
        `);
        codeSection.appendChild(codeHeader);
        
        const codeContent = createElement('pre', 'ascii-code-content');
        const codeLines = questionData.codeBlock.split('\n');
        let codeHTML = '';
        codeLines.forEach(line => {
            codeHTML += `|   ${line.padEnd(71)} |\n`;
        });
        codeHTML += '|                                                                           |';
        codeContent.innerHTML = codeHTML;
        codeSection.appendChild(codeContent);
        
        const codeFooter = createElement('div', 'ascii-code-footer', `
            <pre class="ascii-box">-----------------------------------------------------------------------------</pre>
        `);
        codeSection.appendChild(codeFooter);
        manualContainer.appendChild(codeSection);
        
        // Work Area Header
        const workAreaHeader = createElement('div', 'ascii-work-header', `
            <pre class="ascii-box">--[ Ihr Arbeitsbereich ]---------------------------------------------------</pre>
        `);
        manualContainer.appendChild(workAreaHeader);
        
        // Steps Display
        const stepsContainer = createElement('div', 'manual-steps-container');
        let currentStepIndex = 0;
        
        questionData.steps.forEach((step, index) => {
            const stepDiv = createElement('div', 'manual-step');
            stepDiv.dataset.stepIndex = index;
            
            if (step.operation === 'init') {
                // Initialization step
                stepDiv.innerHTML = `
                    <div class="step-description">
                        <strong>Initialisierung:</strong><br>
                        ${step.variable} = ${step.hex} --> Binär: [${this.formatBinary(step.value)}]
                    </div>
                `;
            } else if (step.operation === 'COMPLEX') {
                // Complex multi-step operation
                stepDiv.innerHTML = `
                    <div class="step-description">
                        <strong>Berechnung von '${step.variable}' (neu):</strong><br>
                        ${step.description}
                    </div>
                    <div class="substeps-container">
                        ${step.substeps.map((substep, subIndex) => `
                            <div class="substep">
                                <strong>Schritt ${subIndex + 1}:</strong> ${substep.description}<br>
                                ${this.renderOperationVisual(substep)}
                                Zwischenergebnis: Hex [${substep.resultHex}], Binär [${this.formatBinary(substep.result)}]
                            </div>
                        `).join('')}
                    </div>
                    <div class="step-result">
                        ${step.variable} = Hex: [<span class="result-hex" data-variable="${step.variable}">${step.resultHex}</span>] --> Binär: [<span class="result-binary" data-variable="${step.variable}">${this.formatBinary(step.result)}</span>]
                    </div>
                `;
            } else {
                // Simple operation
                stepDiv.innerHTML = `
                    <div class="step-description">
                        <strong>Berechnung von '${step.variable}':</strong><br>
                        ${step.description}
                    </div>
                    <div class="operation-visual">
                        ${this.renderOperationVisual(step)}
                    </div>
                    <div class="step-result">
                        ${step.variable} = Hex: [<span class="result-hex" data-variable="${step.variable}">${step.resultHex}</span>] --> Binär: [<span class="result-binary" data-variable="${step.variable}">${this.formatBinary(step.result)}</span>]
                    </div>
                `;
            }
            
            stepsContainer.appendChild(stepDiv);
        });
        
        manualContainer.appendChild(stepsContainer);
        
        // Final Results Section
        const finalResultsHeader = createElement('div', 'ascii-results-header', `
            <pre class="ascii-box">--[ Endergebnis für printf ]-----------------------------------------------
|                                                                           |</pre>
        `);
        manualContainer.appendChild(finalResultsHeader);
        
        const finalResults = createElement('div', 'final-results');
        const results = questionData.finalResults;
        let resultLine = '|   ';
        Object.keys(results).forEach((variable, index) => {
            resultLine += `${variable} = ${results[variable].hex}`;
            if (index < Object.keys(results).length - 1) {
                resultLine += '    ';
            }
        });
        resultLine += resultLine.length < 75 ? ''.padEnd(75 - resultLine.length) + '|' : '   |';
        
        finalResults.innerHTML = `<pre class="ascii-box">${resultLine}
|                                                                           |
-----------------------------------------------------------------------------</pre>`;
        manualContainer.appendChild(finalResults);
        
        // Interactive Controls
        const controlsContainer = createElement('div', 'manual-controls', `
            <div class="control-buttons">
                <button class="check-btn">Überprüfen</button>
                <button class="show-answer-btn">Lösung zeigen</button>
                <button class="reset-manual-btn">Zurücksetzen</button>
            </div>
        `);
        manualContainer.appendChild(controlsContainer);
        
        container.appendChild(manualContainer);
    }
    
    renderInteractiveBitSolving(container, questionData) {
        const interactiveContainer = createElement('div', 'interactive-bit-solving-container');
        
        // Code Display Section
        const codeSection = createElement('div', 'interactive-code-section');
        const codeHeader = createElement('h3', 'code-header', 'C-Programm:');
        codeSection.appendChild(codeHeader);
        
        const codeBlock = createElement('pre', 'interactive-code-block');
        codeBlock.innerHTML = `<code>${questionData.code}</code>`;
        codeSection.appendChild(codeBlock);
        
        interactiveContainer.appendChild(codeSection);
        
        // Variables Input Section
        const variablesSection = createElement('div', 'interactive-variables-section');
        const variablesHeader = createElement('h3', 'variables-header', 'Geben Sie die Ausgabewerte ein:');
        variablesSection.appendChild(variablesHeader);
        
        // Create input section for each variable
        questionData.variables.forEach(variable => {
            const variableSection = this.createInteractiveVariableSection(variable);
            variablesSection.appendChild(variableSection);
        });
        
        interactiveContainer.appendChild(variablesSection);
        
        // Control buttons
        const controlsContainer = createElement('div', 'interactive-controls', `
            <div class="control-buttons">
                <button class="check-btn">Prüfen</button>
                <button class="show-answer-btn">Lösung zeigen</button>
                <button class="reset-interactive-btn">Zurücksetzen</button>
            </div>
        `);
        interactiveContainer.appendChild(controlsContainer);
        
        container.appendChild(interactiveContainer);
    }
    
    createInteractiveVariableSection(variable) {
        const section = createElement('div', 'interactive-variable-group');
        section.id = `interactive-variable-${variable}`;
        section.dataset.variable = variable;
        
        const sectionHTML = `
            <div class="interactive-variable-label">Variable ${variable} =</div>
            <div class="interactive-binary-bits">
                ${this.createInteractiveBitBoxes('00000000')}
            </div>
            <div class="interactive-hex-display">
                <span class="hex-value">0x00</span>
                <span class="decimal-value">(0)</span>
            </div>
        `;
        
        section.innerHTML = sectionHTML;
        return section;
    }
    
    createInteractiveBitBoxes(binaryString) {
        // Ensure 8-bit representation
        const bits = binaryString.padStart(8, '0');
        let html = '';
        
        for (let i = 0; i < 8; i++) {
            const bit = bits[i];
            const classes = `interactive-bit-box editable ${bit === '1' ? 'active' : ''}`;
            const dataAttrs = `data-bit-index="${i}" data-value="${bit}"`;
            html += `<div class="${classes}" ${dataAttrs}>${bit}</div>`;
            
            // Add space after 4th bit for readability
            if (i === 3) html += '<div class="bit-separator"></div>';
        }
        
        return html;
    }
    
    renderStepByStepInteractive(container, questionData) {
        const stepContainer = createElement('div', 'step-by-step-container');
        
        // Code Display Section
        const codeSection = createElement('div', 'step-code-section');
        const codeHeader = createElement('h3', 'code-header', 'C-Programm:');
        codeSection.appendChild(codeHeader);
        
        const codeBlock = createElement('pre', 'step-code-block');
        codeBlock.innerHTML = `<code>${questionData.code}</code>`;
        codeSection.appendChild(codeBlock);
        
        stepContainer.appendChild(codeSection);
        
        // Variables Section
        const variablesSection = createElement('div', 'step-variables-section');
        const variablesHeader = createElement('h3', 'variables-header', 'Lösen Sie schrittweise:');
        variablesSection.appendChild(variablesHeader);
        
        // Render each variable (a, b, c, d)
        Object.keys(questionData.variables).forEach(variableName => {
            const variableData = questionData.variables[variableName];
            
            if (variableData.type === 'simple_operation') {
                const variableSection = this.renderSimpleOperationVariable(variableName, variableData);
                variablesSection.appendChild(variableSection);
            } else if (variableData.type === 'multi_step_operation') {
                const variableSection = this.renderMultiStepVariable(variableName, variableData);
                variablesSection.appendChild(variableSection);
            }
        });
        
        stepContainer.appendChild(variablesSection);
        
        // Control buttons
        const controlsContainer = createElement('div', 'step-controls', `
            <div class="control-buttons">
                <button class="check-btn">Prüfen</button>
                <button class="show-answer-btn">Lösung zeigen</button>
                <button class="reset-step-btn">Zurücksetzen</button>
            </div>
        `);
        stepContainer.appendChild(controlsContainer);
        
        container.appendChild(stepContainer);
    }
    
    renderSimpleOperationVariable(variableName, variableData) {
        const section = createElement('div', 'step-variable-section');
        section.id = `step-variable-${variableName}`;
        section.dataset.variable = variableName;
        
        const sectionHTML = `
            <div class="step-variable-header">
                <h4>Variable ${variableName} = ${variableData.description}</h4>
            </div>
            
            <div class="three-field-operation">
                <div class="operand-field">
                    <div class="field-label">Operand 1: ${variableData.operand1.description}</div>
                    <div class="step-binary-bits readonly">
                        ${this.createStepBitBoxes(variableData.operand1.value, true)}
                    </div>
                    <div class="step-hex-display">
                        <span class="hex-value">${variableData.operand1.hex}</span>
                        <span class="decimal-value">(${parseInt(variableData.operand1.value, 2)})</span>
                    </div>
                </div>
                
                <div class="operation-symbol">
                    <div class="operator-display">${this.getOperatorSymbol(variableData.operation)}</div>
                </div>
                
                <div class="operand-field">
                    <div class="field-label">Operand 2: ${variableData.operand2.description}</div>
                    <div class="step-binary-bits readonly">
                        ${this.createStepBitBoxes(variableData.operand2.value, true)}
                    </div>
                    <div class="step-hex-display">
                        <span class="hex-value">${variableData.operand2.hex}</span>
                        <span class="decimal-value">(${parseInt(variableData.operand2.value, 2)})</span>
                    </div>
                </div>
                
                <div class="equals-symbol">
                    <div class="operator-display">=</div>
                </div>
                
                <div class="result-field">
                    <div class="field-label">Ergebnis: ${variableName}</div>
                    <div class="step-binary-bits editable" data-variable="${variableName}">
                        ${this.createStepBitBoxes('00000000', false)}
                    </div>
                    <div class="step-hex-display">
                        <span class="hex-value">0x00</span>
                        <span class="decimal-value">(0)</span>
                    </div>
                </div>
            </div>
        `;
        
        section.innerHTML = sectionHTML;
        return section;
    }
    
    renderMultiStepVariable(variableName, variableData) {
        const section = createElement('div', 'multi-step-variable-section');
        section.id = `step-variable-${variableName}`;
        section.dataset.variable = variableName;
        
        let stepsHTML = `
            <div class="step-variable-header">
                <h4>Variable ${variableName} = ${variableData.description}</h4>
            </div>
        `;
        
        // Render each step
        variableData.steps.forEach((stepData, stepIndex) => {
            stepsHTML += `
                <div class="multi-step" data-step="${stepIndex}">
                    <h5>${stepData.description}</h5>
                    
                    <div class="three-field-operation">
                        <div class="operand-field">
                            <div class="field-label">Operand 1: ${stepData.operand1.description}</div>
                            <div class="step-binary-bits readonly">
                                ${this.createStepBitBoxes(stepData.operand1.value, true)}
                            </div>
                            <div class="step-hex-display">
                                <span class="hex-value">${stepData.operand1.hex}</span>
                                <span class="decimal-value">(${parseInt(stepData.operand1.value, 2)})</span>
                            </div>
                        </div>
                        
                        <div class="operation-symbol">
                            <div class="operator-display">${this.getOperatorSymbol(stepData.operation)}</div>
                        </div>
                        
                        ${stepData.operation !== 'SHIFT_LEFT' ? `
                        <div class="operand-field">
                            <div class="field-label">Operand 2: ${stepData.operand2?.description || ''}</div>
                            <div class="step-binary-bits readonly">
                                ${this.createStepBitBoxes(stepData.operand2?.value || '00000000', true)}
                            </div>
                            <div class="step-hex-display">
                                <span class="hex-value">${stepData.operand2?.hex || '0x00'}</span>
                                <span class="decimal-value">(${parseInt(stepData.operand2?.value || '00000000', 2)})</span>
                            </div>
                        </div>
                        ` : `
                        <div class="shift-positions">
                            <div class="field-label">Positionen: ${stepData.positions}</div>
                        </div>
                        `}
                        
                        <div class="equals-symbol">
                            <div class="operator-display">=</div>
                        </div>
                        
                        <div class="result-field">
                            <div class="field-label">Ergebnis Schritt ${stepIndex + 1}</div>
                            <div class="step-binary-bits editable" data-variable="${variableName}" data-step="${stepIndex}">
                                ${this.createStepBitBoxes('00000000', false)}
                            </div>
                            <div class="step-hex-display">
                                <span class="hex-value">0x00</span>
                                <span class="decimal-value">(0)</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        
        section.innerHTML = stepsHTML;
        return section;
    }
    
    createStepBitBoxes(binaryString, readOnly = false) {
        // Ensure 8-bit representation
        const bits = binaryString.padStart(8, '0');
        let html = '';
        
        for (let i = 0; i < 8; i++) {
            const bit = bits[i];
            const classes = `step-bit-box ${readOnly ? 'read-only' : 'editable'} ${bit === '1' ? 'active' : ''}`;
            const dataAttrs = `data-bit-index="${i}" data-value="${bit}"`;
            html += `<div class="${classes}" ${dataAttrs}>${bit}</div>`;
            
            // Add space after 4th bit for readability
            if (i === 3) html += '<div class="bit-separator"></div>';
        }
        
        return html;
    }
    
    getOperatorSymbol(operation) {
        const symbols = {
            'AND': '&',
            'OR': '|',
            'XOR': '^',
            'NOT': '~',
            'SHIFT_LEFT': '<<',
            'SHIFT_RIGHT': '>>'
        };
        return symbols[operation] || operation;
    }
    
    renderOperationVisual(step) {
        const op1 = this.formatBinary(step.operand1);
        const op2 = step.operand2 ? this.formatBinary(step.operand2) : '';
        const result = this.formatBinary(step.result);
        
        let operatorSymbol = '';
        switch (step.operation) {
            case 'AND': operatorSymbol = '&'; break;
            case 'OR': operatorSymbol = '|'; break;
            case 'XOR': operatorSymbol = '^'; break;
            case 'NOT': operatorSymbol = '~'; break;
            case 'SHIFT_LEFT': operatorSymbol = `<< ${step.positions || 1}`; break;
            case 'SHIFT_RIGHT': operatorSymbol = `>> ${step.positions || 1}`; break;
        }
        
        if (step.operation === 'SHIFT_LEFT' || step.operation === 'SHIFT_RIGHT') {
            return `
                <div class="operation-display">
                    <span class="operand">${op1}</span>
                    <span class="operator">${operatorSymbol}</span>
                    <span class="equals">=</span>
                    <span class="result">${result}</span>
                </div>
            `;
        } else {
            return `
                <div class="operation-display">
                    <span class="operand">${op1}</span>
                    <span class="operator">${operatorSymbol}</span>
                    <span class="operand">${op2}</span>
                    <span class="equals">=</span>
                    <span class="result">${result}</span>
                </div>
            `;
        }
    }
    
    formatBinary(binaryString) {
        // Format binary string with space after 4th bit for readability
        if (binaryString.length === 8) {
            return binaryString.substring(0, 4) + ' ' + binaryString.substring(4);
        }
        return binaryString;
    }

    createVariableInputSection(variable) {
        const section = createElement('div', 'variable-input-group');
        section.id = `variable-${variable}`;
        section.dataset.variable = variable;
        
        const sectionHTML = `
            <div class="variable-label">Variable ${variable} =</div>
            <div class="binary-bits">
                ${this.createBitBoxes('00000000', false)}
            </div>
            <div class="hex-display">
                <span class="hex-value">0x00</span>
                <span class="decimal-value">(0)</span>
            </div>
        `;
        
        section.innerHTML = sectionHTML;
        return section;
    }

    createBitBoxes(binaryString, readOnly = false) {
        // Ensure 8-bit representation
        const bits = binaryString.padStart(8, '0');
        let html = '';
        
        for (let i = 0; i < 8; i++) {
            const bit = bits[i];
            const classes = `bit-box ${readOnly ? 'read-only' : 'editable'} ${bit === '1' ? 'active' : ''}`;
            const dataAttrs = `data-bit-index="${i}" data-value="${bit}"`;
            html += `<div class="${classes}" ${dataAttrs}>${bit}</div>`;
            
            // Add space after 4th bit for readability
            if (i === 3) html += '<div class="bit-separator"></div>';
        }
        
        return html;
    }

    hexToBinary(hexString) {
        // Remove 0x prefix if present
        const hex = hexString.replace('0x', '');
        const decimal = parseInt(hex, 16);
        return decimal.toString(2);
    }

    binaryToHex(binaryString) {
        const decimal = parseInt(binaryString, 2);
        return '0x' + decimal.toString(16).toUpperCase().padStart(2, '0');
    }

    toggleBit(bitElement) {
        // Toggle bit value (0 -> 1, 1 -> 0)
        const currentValue = bitElement.dataset.value;
        const newValue = currentValue === '0' ? '1' : '0';
        
        // Update bit element
        bitElement.dataset.value = newValue;
        bitElement.textContent = newValue;
        bitElement.classList.toggle('active', newValue === '1');
        
        // Update hex display for this section
        this.updateHexDisplay(bitElement);
    }

    updateHexDisplay(bitElement) {
        // Find the parent variable-input-group or binary-input-group
        const section = bitElement.closest('.variable-input-group') || bitElement.closest('.binary-input-group');
        if (!section) return;
        
        // Get all bit values from this section
        const bitBoxes = section.querySelectorAll('.bit-box');
        let binaryString = '';
        
        bitBoxes.forEach(box => {
            if (!box.classList.contains('bit-separator')) {
                binaryString += box.dataset.value;
            }
        });
        
        // Update hex and decimal display
        const hexValue = this.binaryToHex(binaryString);
        const decimalValue = parseInt(binaryString, 2);
        
        const hexDisplay = section.querySelector('.hex-value');
        const decimalDisplay = section.querySelector('.decimal-value');
        
        if (hexDisplay) hexDisplay.textContent = hexValue;
        if (decimalDisplay) decimalDisplay.textContent = `(${decimalValue})`;
    }

    resetCProgram() {
        // Reset all variable input sections
        const variableSections = document.querySelectorAll('.variable-input-group');
        variableSections.forEach(section => {
            const bitBoxes = section.querySelectorAll('.bit-box.editable');
            bitBoxes.forEach(box => {
                box.dataset.value = '0';
                box.textContent = '0';
                box.classList.remove('active');
                box.classList.remove('correct-bit', 'incorrect-bit');
                box.style.backgroundColor = '';
                box.style.borderColor = '';
            });
            
            // Update hex display
            if (bitBoxes.length > 0) {
                this.updateHexDisplay(bitBoxes[0]);
            }
        });
    }
    
    resetManualBitOperations() {
        // Reset any interactive elements in manual bit operations
        const manualContainer = document.querySelector('.manual-bit-operations-container');
        if (!manualContainer) return;
        
        // Remove any highlighting or feedback classes
        const steps = manualContainer.querySelectorAll('.manual-step');
        steps.forEach(step => {
            step.classList.remove('step-correct', 'step-incorrect', 'step-shown');
        });
        
        // Clear any explanation
        const explanationDiv = document.getElementById('explanation');
        if (explanationDiv) {
            explanationDiv.classList.remove('show');
            explanationDiv.innerHTML = '';
        }
    }
    
    checkManualBitOperations() {
        const questionData = this.questionEngine.getCurrentQuestion();
        if (!questionData || questionData.type !== 'manual-bit-operations') return;
        
        // For now, this is a display-only question type
        // Students learn by observing the step-by-step process
        this.questionEngine.markQuestionAnswered(true);
        
        // Show explanation
        const explanationDiv = document.getElementById('explanation');
        if (explanationDiv) {
            explanationDiv.innerHTML = `
                <div style="background: #e8f4f8; border-left-color: #3498db;">
                    <strong>Manuelle Bit-Operationen verstanden!</strong><br>
                    ${questionData.explanation}
                </div>
            `;
            explanationDiv.classList.add('show');
        }
        
        // Update navigation
        this.updateNavigation();
    }
    
    toggleInteractiveBit(bitElement) {
        // Toggle bit value (0 -> 1, 1 -> 0)
        const currentValue = bitElement.dataset.value;
        const newValue = currentValue === '0' ? '1' : '0';
        
        // Update bit element
        bitElement.dataset.value = newValue;
        bitElement.textContent = newValue;
        bitElement.classList.toggle('active', newValue === '1');
        
        // Update hex display for this variable section
        this.updateInteractiveHexDisplay(bitElement);
    }
    
    updateInteractiveHexDisplay(bitElement) {
        // Find the parent interactive-variable-group
        const section = bitElement.closest('.interactive-variable-group');
        if (!section) return;
        
        // Get all bit values from this section
        const bitBoxes = section.querySelectorAll('.interactive-bit-box');
        let binaryString = '';
        
        bitBoxes.forEach(box => {
            if (!box.classList.contains('bit-separator')) {
                binaryString += box.dataset.value;
            }
        });
        
        // Update hex and decimal display
        const hexValue = this.binaryToHex(binaryString);
        const decimalValue = parseInt(binaryString, 2);
        
        const hexDisplay = section.querySelector('.hex-value');
        const decimalDisplay = section.querySelector('.decimal-value');
        
        if (hexDisplay) hexDisplay.textContent = hexValue;
        if (decimalDisplay) decimalDisplay.textContent = `(${decimalValue})`;
    }
    
    resetInteractiveBitSolving() {
        // Reset all interactive variable input sections
        const variableSections = document.querySelectorAll('.interactive-variable-group');
        variableSections.forEach(section => {
            const bitBoxes = section.querySelectorAll('.interactive-bit-box.editable');
            bitBoxes.forEach(box => {
                box.dataset.value = '0';
                box.textContent = '0';
                box.classList.remove('active');
                box.classList.remove('correct-bit', 'incorrect-bit');
                box.style.backgroundColor = '';
                box.style.borderColor = '';
            });
            
            // Update hex display
            if (bitBoxes.length > 0) {
                this.updateInteractiveHexDisplay(bitBoxes[0]);
            }
        });
        
        // Clear any explanation
        const explanationDiv = document.getElementById('explanation');
        if (explanationDiv) {
            explanationDiv.classList.remove('show');
            explanationDiv.innerHTML = '';
        }
    }
    
    checkInteractiveBitSolving() {
        const questionData = this.questionEngine.getCurrentQuestion();
        if (!questionData || questionData.type !== 'interactive-bit-solving') return;
        
        // Get user's answers for all variables
        const userAnswers = {};
        let allCorrect = true;
        
        questionData.variables.forEach(variable => {
            const variableSection = document.getElementById(`interactive-variable-${variable}`);
            if (!variableSection) return;
            
            const bitBoxes = variableSection.querySelectorAll('.interactive-bit-box');
            let userBinary = '';
            
            bitBoxes.forEach(box => {
                if (!box.classList.contains('bit-separator')) {
                    userBinary += box.dataset.value;
                }
            });
            
            userAnswers[variable] = userBinary;
            
            // Check if this variable is correct
            if (userBinary !== questionData.correct[variable]) {
                allCorrect = false;
            }
        });
        
        // Mark question as answered
        this.questionEngine.markQuestionAnswered(allCorrect);
        
        // Show result feedback
        this.showInteractiveBitResult(allCorrect, userAnswers, questionData.correct, questionData.explanation);
        
        // Update navigation
        this.updateNavigation();
    }
    
    showInteractiveBitResult(allCorrect, userAnswers, correctAnswers, explanation) {
        const explanationDiv = document.getElementById('explanation');
        if (!explanationDiv) return;

        const statusColor = allCorrect ? '#27ae60' : '#e74c3c';
        const statusText = allCorrect ? 'Richtig!' : 'Falsch!';
        const backgroundColor = allCorrect ? '#d5f4e6' : '#fadbd8';

        let resultHTML = `
            <div style="background: ${backgroundColor}; border-left-color: ${statusColor};">
                <strong style="color: ${statusColor};">${statusText}</strong><br><br>
                <strong>Ihre Antworten:</strong><br>
        `;

        // Show user answers vs correct answers for each variable
        Object.keys(userAnswers).forEach(variable => {
            const userBinary = userAnswers[variable];
            const correctBinary = correctAnswers[variable];
            const userHex = this.binaryToHex(userBinary);
            const correctHex = this.binaryToHex(correctBinary);
            const isVariableCorrect = userBinary === correctBinary;
            const checkMark = isVariableCorrect ? '✓' : '✗';
            
            resultHTML += `
                ${checkMark} ${variable} = ${userBinary} (${userHex}) 
                ${!isVariableCorrect ? `→ Korrekt: ${correctBinary} (${correctHex})` : ''}<br>
            `;
        });

        resultHTML += `<br>${explanation}</div>`;
        explanationDiv.innerHTML = resultHTML;
        explanationDiv.classList.add('show');

        // Highlight correct/incorrect bits for each variable
        Object.keys(userAnswers).forEach(variable => {
            const variableSection = document.getElementById(`interactive-variable-${variable}`);
            if (!variableSection) return;

            const bitBoxes = variableSection.querySelectorAll('.interactive-bit-box');
            const userBinary = userAnswers[variable];
            const correctBinary = correctAnswers[variable];

            bitBoxes.forEach((box, index) => {
                if (box.classList.contains('bit-separator')) return;
                
                const userBit = userBinary[index];
                const correctBit = correctBinary[index];
                
                if (userBit === correctBit) {
                    box.classList.add('correct-bit');
                } else {
                    box.classList.add('incorrect-bit');
                }
            });
        });
    }
    
    showInteractiveBitAnswer(questionData) {
        // Fill in the correct answers for all variables
        questionData.variables.forEach(variable => {
            const variableSection = document.getElementById(`interactive-variable-${variable}`);
            if (!variableSection) return;

            const correctBinary = questionData.correct[variable];
            const bitBoxes = variableSection.querySelectorAll('.interactive-bit-box');
            
            bitBoxes.forEach((box, index) => {
                if (box.classList.contains('bit-separator')) return;
                
                const correctBit = correctBinary[index];
                box.dataset.value = correctBit;
                box.textContent = correctBit;
                box.classList.toggle('active', correctBit === '1');
                
                // Show blue highlighting for shown answer
                box.style.backgroundColor = '#e8f4f8';
                box.style.borderColor = '#3498db';
            });

            // Update hex display
            if (bitBoxes.length > 0) {
                this.updateInteractiveHexDisplay(bitBoxes[0]);
            }
        });
    }

    checkCProgramExecution() {
        const questionData = this.questionEngine.getCurrentQuestion();
        if (!questionData || questionData.type !== 'c-program-execution') return;
        
        // Get user's answers for all variables
        const userAnswers = {};
        let allCorrect = true;
        
        questionData.variables.forEach(variable => {
            const variableSection = document.getElementById(`variable-${variable}`);
            if (!variableSection) return;
            
            const bitBoxes = variableSection.querySelectorAll('.bit-box');
            let userBinary = '';
            
            bitBoxes.forEach(box => {
                if (!box.classList.contains('bit-separator')) {
                    userBinary += box.dataset.value;
                }
            });
            
            userAnswers[variable] = userBinary;
            
            // Check if this variable is correct
            if (userBinary !== questionData.correct[variable]) {
                allCorrect = false;
            }
        });
        
        // Mark question as answered
        this.questionEngine.markQuestionAnswered(allCorrect);
        
        // Show result feedback
        this.showCProgramResult(allCorrect, userAnswers, questionData.correct, questionData.explanation);
        
        // Update navigation
        this.updateNavigation();
    }

    showCProgramResult(allCorrect, userAnswers, correctAnswers, explanation) {
        const explanationDiv = document.getElementById('explanation');
        if (!explanationDiv) return;

        const statusColor = allCorrect ? '#27ae60' : '#e74c3c';
        const statusText = allCorrect ? 'Richtig!' : 'Falsch!';
        const backgroundColor = allCorrect ? '#d5f4e6' : '#fadbd8';

        let resultHTML = `
            <div style="background: ${backgroundColor}; border-left-color: ${statusColor};">
                <strong style="color: ${statusColor};">${statusText}</strong><br><br>
                <strong>Ihre Antworten:</strong><br>
        `;

        // Show user answers vs correct answers for each variable
        Object.keys(userAnswers).forEach(variable => {
            const userBinary = userAnswers[variable];
            const correctBinary = correctAnswers[variable];
            const userHex = this.binaryToHex(userBinary);
            const correctHex = this.binaryToHex(correctBinary);
            const isVariableCorrect = userBinary === correctBinary;
            const checkMark = isVariableCorrect ? '✓' : '✗';
            
            resultHTML += `
                ${checkMark} ${variable} = ${userBinary} (${userHex}) 
                ${!isVariableCorrect ? `→ Korrekt: ${correctBinary} (${correctHex})` : ''}<br>
            `;
        });

        resultHTML += `<br>${explanation}</div>`;
        explanationDiv.innerHTML = resultHTML;
        explanationDiv.classList.add('show');

        // Highlight correct/incorrect bits for each variable
        Object.keys(userAnswers).forEach(variable => {
            const variableSection = document.getElementById(`variable-${variable}`);
            if (!variableSection) return;

            const bitBoxes = variableSection.querySelectorAll('.bit-box');
            const userBinary = userAnswers[variable];
            const correctBinary = correctAnswers[variable];

            bitBoxes.forEach((box, index) => {
                if (box.classList.contains('bit-separator')) return;
                
                const userBit = userBinary[index];
                const correctBit = correctBinary[index];
                
                if (userBit === correctBit) {
                    box.classList.add('correct-bit');
                } else {
                    box.classList.add('incorrect-bit');
                }
            });
        });
    }

    showCProgramAnswer(questionData) {
        // Fill in the correct answers for all variables
        questionData.variables.forEach(variable => {
            const variableSection = document.getElementById(`variable-${variable}`);
            if (!variableSection) return;

            const correctBinary = questionData.correct[variable];
            const bitBoxes = variableSection.querySelectorAll('.bit-box');
            
            bitBoxes.forEach((box, index) => {
                if (box.classList.contains('bit-separator')) return;
                
                const correctBit = correctBinary[index];
                box.dataset.value = correctBit;
                box.textContent = correctBit;
                box.classList.toggle('active', correctBit === '1');
                
                // Show blue highlighting for shown answer
                box.style.backgroundColor = '#e8f4f8';
                box.style.borderColor = '#3498db';
            });

            // Update hex display
            if (bitBoxes.length > 0) {
                this.updateHexDisplay(bitBoxes[0]);
            }
        });
    }


    selectOption(index) {
        if (this.questionEngine.isQuestionAnswered()) return;

        const options = document.querySelectorAll('.option');
        const questionData = this.questionEngine.getCurrentQuestion();

        // Update selection visual feedback
        options.forEach((opt, i) => {
            opt.classList.remove('selected');
            if (i === index) {
                opt.classList.add('selected');
            }
        });

        // Check answer after short delay for visual feedback
        setTimeout(() => {
            const isCorrect = index === questionData.correct;
            this.checkAnswer(isCorrect, questionData.explanation);
            
            // Update option states
            options[index].classList.add(isCorrect ? 'correct' : 'incorrect');
            if (!isCorrect) {
                options[questionData.correct].classList.add('correct');
            }
        }, 300);
    }

    checkInput() {
        if (this.questionEngine.isQuestionAnswered()) return;

        const questionData = this.questionEngine.getCurrentQuestion();
        if (!questionData) return;

        // Handle C program execution questions
        if (questionData.type === 'c-program-execution') {
            this.checkCProgramExecution();
            return;
        }
        
        // Handle manual bit operations questions
        if (questionData.type === 'manual-bit-operations') {
            this.checkManualBitOperations();
            return;
        }
        
        // Handle interactive bit solving questions
        if (questionData.type === 'interactive-bit-solving') {
            this.checkInteractiveBitSolving();
            return;
        }

        // Handle regular input questions
        const input = document.getElementById('answerInput');
        if (!input) return;

        const userAnswer = input.value.trim().toLowerCase();
        const correctAnswer = questionData.correct.toLowerCase();
        const isCorrect = userAnswer === correctAnswer;

        // Visual feedback
        input.style.borderColor = isCorrect ? '#27ae60' : '#e74c3c';
        input.style.backgroundColor = isCorrect ? '#d5f4e6' : '#fadbd8';

        this.checkAnswer(isCorrect, questionData.explanation);
    }

    showAnswer() {
        if (this.questionEngine.isQuestionAnswered()) return;

        const questionData = this.questionEngine.getCurrentQuestion();
        if (!questionData) return;

        // Show the correct answer for multiple choice
        if (questionData.type === 'multiple-choice') {
            const options = document.querySelectorAll('.option');
            options[questionData.correct].classList.add('correct');
        } else if (questionData.type === 'c-program-execution') {
            // Show correct answer in C program execution
            this.showCProgramAnswer(questionData);
        } else if (questionData.type === 'interactive-bit-solving') {
            // Show correct answer in interactive bit solving
            this.showInteractiveBitAnswer(questionData);
        } else if (questionData.type === 'input') {
            // Show correct answer in input field
            const input = document.getElementById('answerInput');
            if (input) {
                input.value = questionData.correct;
                input.style.borderColor = '#3498db';
                input.style.backgroundColor = '#e8f4f8';
            }
        }

        // Show explanation
        const explanationDiv = document.getElementById('explanation');
        if (explanationDiv) {
            explanationDiv.innerHTML = `
                <div style="background: #e8f4f8; border-left-color: #3498db;">
                    <strong>Antwort gezeigt:</strong><br>
                    ${questionData.explanation}
                </div>
            `;
            explanationDiv.classList.add('show');
        }

        // Disable show answer button
        const showAnswerBtn = document.querySelector('.show-answer-btn');
        if (showAnswerBtn) {
            showAnswerBtn.disabled = true;
            showAnswerBtn.style.opacity = '0.5';
            showAnswerBtn.textContent = 'Antwort gezeigt';
        }
    }

    skipQuestion() {
        if (this.questionEngine.isQuestionAnswered() || this.questionEngine.isQuestionSkipped()) return;

        this.questionEngine.markQuestionSkipped();
        
        // Show skip message
        const explanationDiv = document.getElementById('explanation');
        if (explanationDiv) {
            explanationDiv.innerHTML = `
                <div style="background: #fef9e7; border-left-color: #f39c12;">
                    <strong>Frage übersprungen</strong><br>
                    Sie können diese Frage am Ende der Übung noch einmal bearbeiten.
                </div>
            `;
            explanationDiv.classList.add('show');
        }

        this.updateProgress();
        this.disableInteraction();

        // Auto-advance after short delay
        setTimeout(() => {
            this.nextQuestion();
        }, 1500);
    }

    checkAnswer(isCorrect, explanation) {
        this.questionEngine.markQuestionAnswered(isCorrect);

        // Show explanation
        const explanationDiv = document.getElementById('explanation');
        if (explanationDiv) {
            explanationDiv.innerHTML = explanation;
            explanationDiv.classList.add('show');
            if (!isCorrect) {
                explanationDiv.classList.add('error');
            }
        }

        this.updateProgress();

        // Disable further inputs
        this.disableInteraction();
    }

    disableInteraction() {
        // Disable options
        document.querySelectorAll('.option').forEach(opt => {
            opt.style.pointerEvents = 'none';
        });

        // Disable check button
        const checkBtn = document.querySelector('.check-btn');
        if (checkBtn) {
            checkBtn.disabled = true;
            checkBtn.style.opacity = '0.5';
        }

        // Disable show answer button
        const showAnswerBtn = document.querySelector('.show-answer-btn');
        if (showAnswerBtn) {
            showAnswerBtn.disabled = true;
            showAnswerBtn.style.opacity = '0.5';
        }
    }

    nextQuestion() {
        if (this.questionEngine.nextQuestion()) {
            this.displayQuestion();
        } else {
            this.showScore();
        }
    }

    previousQuestion() {
        if (this.questionEngine.previousQuestion()) {
            this.displayQuestion();
        }
    }

    updateNavigation() {
        if (!this.elements.prevBtn || !this.elements.nextBtn) return;

        this.elements.prevBtn.disabled = !this.questionEngine.canGoPrevious();
        
        const canProceed = this.questionEngine.canGoNext() || 
                          (this.questionEngine.isLastQuestion() && this.questionEngine.isQuestionAnswered());
        
        this.elements.nextBtn.disabled = !canProceed;

        if (this.questionEngine.isLastQuestion() && this.questionEngine.isQuestionAnswered()) {
            this.elements.nextBtn.textContent = 'Ergebnis anzeigen';
        } else {
            this.elements.nextBtn.textContent = 'Weiter';
        }
    }

    updateProgress() {
        const progress = this.questionEngine.getProgress();
        if (this.elements.progressFill) {
            this.elements.progressFill.style.width = progress + '%';
        }
        this.updateNavigation();
    }

    showScore() {
        const score = this.questionEngine.getScore();
        
        if (this.elements.scoreDisplay) {
            const incorrect = score.total - score.correct - score.skipped;
            this.elements.scoreDisplay.innerHTML = `
                <h2>Ergebnis</h2>
                <p>Sie haben <strong>${score.correct}</strong> von ${score.total} Fragen richtig beantwortet (${score.percentage}%)</p>
                ${score.skipped > 0 ? `<p style="color: #f39c12;">Übersprungen: ${score.skipped} Fragen</p>` : ''}
                ${incorrect > 0 ? `<p style="color: #e74c3c;">Falsch: ${incorrect} Fragen</p>` : ''}
                <button class="topic-btn" id="resetBtn">Neu starten</button>
            `;
            this.elements.scoreDisplay.style.display = 'block';
        }

        // Hide question area and navigation
        if (this.elements.questionArea) {
            this.elements.questionArea.style.display = 'none';
        }
        if (this.elements.navigation) {
            this.elements.navigation.style.display = 'none';
        }

        // Setup reset button listener
        const resetBtn = document.getElementById('resetBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', this.resetQuiz);
        }

        this.isShowingScore = true;
    }

    hideScore() {
        if (this.elements.scoreDisplay) {
            this.elements.scoreDisplay.style.display = 'none';
        }
        if (this.elements.questionArea) {
            this.elements.questionArea.style.display = 'block';
        }
        if (this.elements.navigation) {
            this.elements.navigation.style.display = 'flex';
        }
        
        this.isShowingScore = false;
    }

    resetQuiz() {
        this.questionEngine.reset();
        this.hideScore();
        this.displayQuestion();
        this.updateProgress();
    }

    handleKeyPress(e) {
        if (e.key === 'Enter') {
            const checkBtn = document.querySelector('.check-btn');
            if (checkBtn && !checkBtn.disabled) {
                checkBtn.click();
            }
        }
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    const app = new MicroprocessorQuizApp();
    const initialized = await app.init();
    
    if (!initialized) {
        console.error('Failed to initialize the quiz application');
        document.body.innerHTML = '<div style="text-align: center; margin-top: 50px;"><h2>Fehler beim Laden der Anwendung</h2><p>Bitte laden Sie die Seite neu.</p></div>';
    }
});