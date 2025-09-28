/**
 * Rubik's Cube Solver Application
 * Main application logic and UI interactions
 */

class RubiksCubeApp {
    constructor() {
        this.cube = new RubiksCube();
        this.solver = null;
        this.solutionSteps = [];
        this.currentStep = 0;
        this.isAutoSolving = false;
        this.autoSolveInterval = null;
        
        this.initializeElements();
        this.attachEventListeners();
        this.updateDisplay();
    }

    /**
     * Initialize DOM elements
     */
    initializeElements() {
        this.cubeDisplay = document.getElementById('cubeDisplay');
        this.statusText = document.getElementById('statusText');
        this.moveCount = document.getElementById('moveCount');
        this.stepsList = document.getElementById('stepsList');
        
        this.scrambleBtn = document.getElementById('scrambleBtn');
        this.solveBtn = document.getElementById('solveBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.stepBtn = document.getElementById('stepBtn');
        
        this.faceButtons = document.querySelectorAll('.face-btn');
    }

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        this.scrambleBtn.addEventListener('click', () => this.scrambleCube());
        this.solveBtn.addEventListener('click', () => this.solveCube());
        this.resetBtn.addEventListener('click', () => this.resetCube());
        this.stepBtn.addEventListener('click', () => this.nextStep());
        
        // Manual control buttons
        this.faceButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const face = e.target.dataset.face;
                const direction = e.target.dataset.direction;
                this.manualMove(face, direction);
            });
        });
    }

    /**
     * Update the display with current cube state
     */
    updateDisplay() {
        // Update cube visualization
        const cubeState = this.cube.getCubeState();
        this.cubeDisplay.innerHTML = getCubeSvg(cubeState);
        
        // Update status
        if (this.cube.isSolved()) {
            this.statusText.textContent = 'Solved';
            this.statusText.className = '';
            this.solveBtn.disabled = true;
            this.stepBtn.disabled = true;
        } else if (this.isAutoSolving) {
            this.statusText.textContent = 'Solving...';
            this.statusText.className = 'solving';
        } else {
            this.statusText.textContent = 'Scrambled';
            this.statusText.className = 'scrambled';
            this.solveBtn.disabled = false;
        }
        
        // Update move count
        this.moveCount.textContent = this.cube.moveHistory.length;
    }

    /**
     * Scramble the cube
     */
    scrambleCube() {
        this.cube.scramble(25);
        this.solutionSteps = [];
        this.currentStep = 0;
        this.clearStepsList();
        this.updateDisplay();
        
        // Show scramble moves
        this.displayMessage('Cube scrambled with 25 random moves!');
    }

    /**
     * Solve the cube
     */
    async solveCube() {
        if (this.cube.isSolved()) {
            this.displayMessage('Cube is already solved!');
            return;
        }

        this.isAutoSolving = true;
        this.solveBtn.disabled = true;
        this.scrambleBtn.disabled = true;
        this.stepBtn.disabled = false;
        
        this.updateDisplay();
        this.displayMessage('Calculating solution...');

        // Create a copy of the cube to solve
        const cubeCopy = this.cube.clone();
        this.solver = new SimplifiedSolver(cubeCopy);
        
        // Get solution
        this.solutionSteps = this.solver.solve();
        this.currentStep = 0;
        
        if (this.solutionSteps.length === 0) {
            this.displayMessage('Cube is already solved!');
            this.isAutoSolving = false;
            this.solveBtn.disabled = true;
            this.scrambleBtn.disabled = false;
            this.updateDisplay();
            return;
        }

        this.displaySteps();
        this.displayMessage(`Solution found! ${this.solutionSteps.length} moves required.`);
        
        // Start auto-solving
        this.startAutoSolve();
    }

    /**
     * Start automatic solving with animation
     */
    startAutoSolve() {
        this.autoSolveInterval = setInterval(() => {
            if (this.currentStep < this.solutionSteps.length) {
                this.nextStep();
            } else {
                this.stopAutoSolve();
            }
        }, 800); // 800ms between moves
    }

    /**
     * Stop automatic solving
     */
    stopAutoSolve() {
        if (this.autoSolveInterval) {
            clearInterval(this.autoSolveInterval);
            this.autoSolveInterval = null;
        }
        
        this.isAutoSolving = false;
        this.scrambleBtn.disabled = false;
        this.stepBtn.disabled = true;
        
        if (this.cube.isSolved()) {
            this.displayMessage('Cube solved successfully! 🎉');
        }
        
        this.updateDisplay();
    }

    /**
     * Execute next step in solution
     */
    nextStep() {
        if (this.currentStep >= this.solutionSteps.length) {
            this.stopAutoSolve();
            return;
        }

        const move = this.solutionSteps[this.currentStep];
        this.cube.applyMove(move);
        this.currentStep++;
        
        this.updateDisplay();
        this.updateStepsList();
        
        if (this.currentStep >= this.solutionSteps.length) {
            this.stopAutoSolve();
        }
    }

    /**
     * Reset cube to solved state
     */
    resetCube() {
        this.cube.reset();
        this.solutionSteps = [];
        this.currentStep = 0;
        this.stopAutoSolve();
        this.clearStepsList();
        this.updateDisplay();
        this.displayMessage('Cube reset to solved state.');
    }

    /**
     * Handle manual moves
     */
    manualMove(face, direction) {
        if (this.isAutoSolving) {
            return; // Don't allow manual moves during auto-solve
        }

        const move = direction === 'cw' ? face : face + "'";
        this.cube.applyMove(move);
        this.updateDisplay();
        
        // Clear solution steps when manual move is made
        if (this.solutionSteps.length > 0) {
            this.solutionSteps = [];
            this.currentStep = 0;
            this.clearStepsList();
        }
    }

    /**
     * Display solution steps
     */
    displaySteps() {
        this.stepsList.innerHTML = '';
        
        if (this.solutionSteps.length === 0) {
            this.stepsList.innerHTML = '<p class="no-steps">No solution steps yet.</p>';
            return;
        }

        this.solutionSteps.forEach((move, index) => {
            const stepDiv = document.createElement('div');
            stepDiv.className = 'step-item';
            stepDiv.innerHTML = `
                <span>Step ${index + 1}</span>
                <span class="move">${move}</span>
            `;
            this.stepsList.appendChild(stepDiv);
        });
    }

    /**
     * Update steps list to show current progress
     */
    updateStepsList() {
        const stepItems = this.stepsList.querySelectorAll('.step-item');
        stepItems.forEach((item, index) => {
            item.classList.remove('current', 'completed');
            if (index < this.currentStep) {
                item.classList.add('completed');
            } else if (index === this.currentStep) {
                item.classList.add('current');
            }
        });
    }

    /**
     * Clear steps list
     */
    clearStepsList() {
        this.stepsList.innerHTML = '<p class="no-steps">No solution steps yet. Scramble the cube and solve it!</p>';
    }

    /**
     * Display a temporary message
     */
    displayMessage(message) {
        // Create a temporary message element
        const messageDiv = document.createElement('div');
        messageDiv.className = 'temp-message';
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #333;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
            max-width: 300px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        
        document.body.appendChild(messageDiv);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.animation = 'slideOut 0.3s ease-out';
                setTimeout(() => {
                    if (messageDiv.parentNode) {
                        messageDiv.parentNode.removeChild(messageDiv);
                    }
                }, 300);
            }
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RubiksCubeApp();
});

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);