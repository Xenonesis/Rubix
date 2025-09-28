/**
 * Rubik's Cube Solver - Object-Oriented Implementation
 * Represents a 3x3x3 Rubik's Cube with full rotation and visualization capabilities
 */

class RubiksCube {
    constructor() {
        // Initialize solved cube state
        // Each face is represented as a 3x3 array (9 stickers)
        // Colors: w=white, r=red, g=green, b=blue, o=orange, y=yellow
        this.faces = {
            U: [['w','w','w'],['w','w','w'],['w','w','w']], // Up (white)
            D: [['y','y','y'],['y','y','y'],['y','y','y']], // Down (yellow)
            F: [['r','r','r'],['r','r','r'],['r','r','r']], // Front (red)
            B: [['o','o','o'],['o','o','o'],['o','o','o']], // Back (orange)
            L: [['g','g','g'],['g','g','g'],['g','g','g']], // Left (green)
            R: [['b','b','b'],['b','b','b'],['b','b','b']]  // Right (blue)
        };
        
        this.moveHistory = [];
    }

    /**
     * Create a deep copy of the current cube state
     */
    clone() {
        const newCube = new RubiksCube();
        for (let face in this.faces) {
            newCube.faces[face] = this.faces[face].map(row => [...row]);
        }
        newCube.moveHistory = [...this.moveHistory];
        return newCube;
    }

    /**
     * Rotate a face 90 degrees clockwise
     */
    rotateFaceClockwise(face) {
        const temp = this.faces[face][0][0];
        this.faces[face][0][0] = this.faces[face][2][0];
        this.faces[face][2][0] = this.faces[face][2][2];
        this.faces[face][2][2] = this.faces[face][0][2];
        this.faces[face][0][2] = temp;

        const temp2 = this.faces[face][0][1];
        this.faces[face][0][1] = this.faces[face][1][0];
        this.faces[face][1][0] = this.faces[face][2][1];
        this.faces[face][2][1] = this.faces[face][1][2];
        this.faces[face][1][2] = temp2;
    }

    /**
     * Rotate a face 90 degrees counter-clockwise
     */
    rotateFaceCounterClockwise(face) {
        // Rotate clockwise 3 times = counter-clockwise once
        this.rotateFaceClockwise(face);
        this.rotateFaceClockwise(face);
        this.rotateFaceClockwise(face);
    }

    /**
     * Perform U (Up) rotation - clockwise
     */
    U() {
        this.rotateFaceClockwise('U');
        
        // Rotate adjacent edges
        const temp = [this.faces.F[0][0], this.faces.F[0][1], this.faces.F[0][2]];
        this.faces.F[0][0] = this.faces.R[0][0];
        this.faces.F[0][1] = this.faces.R[0][1];
        this.faces.F[0][2] = this.faces.R[0][2];
        
        this.faces.R[0][0] = this.faces.B[0][0];
        this.faces.R[0][1] = this.faces.B[0][1];
        this.faces.R[0][2] = this.faces.B[0][2];
        
        this.faces.B[0][0] = this.faces.L[0][0];
        this.faces.B[0][1] = this.faces.L[0][1];
        this.faces.B[0][2] = this.faces.L[0][2];
        
        this.faces.L[0][0] = temp[0];
        this.faces.L[0][1] = temp[1];
        this.faces.L[0][2] = temp[2];
        
        this.moveHistory.push('U');
    }

    /**
     * Perform U' (Up counter-clockwise) rotation
     */
    Ui() {
        this.rotateFaceCounterClockwise('U');
        
        // Rotate adjacent edges in opposite direction
        const temp = [this.faces.F[0][0], this.faces.F[0][1], this.faces.F[0][2]];
        this.faces.F[0][0] = this.faces.L[0][0];
        this.faces.F[0][1] = this.faces.L[0][1];
        this.faces.F[0][2] = this.faces.L[0][2];
        
        this.faces.L[0][0] = this.faces.B[0][0];
        this.faces.L[0][1] = this.faces.B[0][1];
        this.faces.L[0][2] = this.faces.B[0][2];
        
        this.faces.B[0][0] = this.faces.R[0][0];
        this.faces.B[0][1] = this.faces.R[0][1];
        this.faces.B[0][2] = this.faces.R[0][2];
        
        this.faces.R[0][0] = temp[0];
        this.faces.R[0][1] = temp[1];
        this.faces.R[0][2] = temp[2];
        
        this.moveHistory.push("U'");
    }

    /**
     * Perform D (Down) rotation - clockwise
     */
    D() {
        this.rotateFaceClockwise('D');
        
        const temp = [this.faces.F[2][0], this.faces.F[2][1], this.faces.F[2][2]];
        this.faces.F[2][0] = this.faces.L[2][0];
        this.faces.F[2][1] = this.faces.L[2][1];
        this.faces.F[2][2] = this.faces.L[2][2];
        
        this.faces.L[2][0] = this.faces.B[2][0];
        this.faces.L[2][1] = this.faces.B[2][1];
        this.faces.L[2][2] = this.faces.B[2][2];
        
        this.faces.B[2][0] = this.faces.R[2][0];
        this.faces.B[2][1] = this.faces.R[2][1];
        this.faces.B[2][2] = this.faces.R[2][2];
        
        this.faces.R[2][0] = temp[0];
        this.faces.R[2][1] = temp[1];
        this.faces.R[2][2] = temp[2];
        
        this.moveHistory.push('D');
    }

    /**
     * Perform D' (Down counter-clockwise) rotation
     */
    Di() {
        this.rotateFaceCounterClockwise('D');
        
        const temp = [this.faces.F[2][0], this.faces.F[2][1], this.faces.F[2][2]];
        this.faces.F[2][0] = this.faces.R[2][0];
        this.faces.F[2][1] = this.faces.R[2][1];
        this.faces.F[2][2] = this.faces.R[2][2];
        
        this.faces.R[2][0] = this.faces.B[2][0];
        this.faces.R[2][1] = this.faces.B[2][1];
        this.faces.R[2][2] = this.faces.B[2][2];
        
        this.faces.B[2][0] = this.faces.L[2][0];
        this.faces.B[2][1] = this.faces.L[2][1];
        this.faces.B[2][2] = this.faces.L[2][2];
        
        this.faces.L[2][0] = temp[0];
        this.faces.L[2][1] = temp[1];
        this.faces.L[2][2] = temp[2];
        
        this.moveHistory.push("D'");
    }

    /**
     * Perform F (Front) rotation - clockwise
     */
    F() {
        this.rotateFaceClockwise('F');
        
        const temp = [this.faces.U[2][0], this.faces.U[2][1], this.faces.U[2][2]];
        this.faces.U[2][0] = this.faces.L[2][2];
        this.faces.U[2][1] = this.faces.L[1][2];
        this.faces.U[2][2] = this.faces.L[0][2];
        
        this.faces.L[2][2] = this.faces.D[0][2];
        this.faces.L[1][2] = this.faces.D[0][1];
        this.faces.L[0][2] = this.faces.D[0][0];
        
        this.faces.D[0][2] = this.faces.R[0][0];
        this.faces.D[0][1] = this.faces.R[1][0];
        this.faces.D[0][0] = this.faces.R[2][0];
        
        this.faces.R[0][0] = temp[0];
        this.faces.R[1][0] = temp[1];
        this.faces.R[2][0] = temp[2];
        
        this.moveHistory.push('F');
    }

    /**
     * Perform F' (Front counter-clockwise) rotation
     */
    Fi() {
        this.rotateFaceCounterClockwise('F');
        
        const temp = [this.faces.U[2][0], this.faces.U[2][1], this.faces.U[2][2]];
        this.faces.U[2][0] = this.faces.R[0][0];
        this.faces.U[2][1] = this.faces.R[1][0];
        this.faces.U[2][2] = this.faces.R[2][0];
        
        this.faces.R[0][0] = this.faces.D[0][2];
        this.faces.R[1][0] = this.faces.D[0][1];
        this.faces.R[2][0] = this.faces.D[0][0];
        
        this.faces.D[0][2] = this.faces.L[2][2];
        this.faces.D[0][1] = this.faces.L[1][2];
        this.faces.D[0][0] = this.faces.L[0][2];
        
        this.faces.L[2][2] = temp[0];
        this.faces.L[1][2] = temp[1];
        this.faces.L[0][2] = temp[2];
        
        this.moveHistory.push("F'");
    }

    /**
     * Perform B (Back) rotation - clockwise
     */
    B() {
        this.rotateFaceClockwise('B');
        
        const temp = [this.faces.U[0][0], this.faces.U[0][1], this.faces.U[0][2]];
        this.faces.U[0][0] = this.faces.R[0][2];
        this.faces.U[0][1] = this.faces.R[1][2];
        this.faces.U[0][2] = this.faces.R[2][2];
        
        this.faces.R[0][2] = this.faces.D[2][2];
        this.faces.R[1][2] = this.faces.D[2][1];
        this.faces.R[2][2] = this.faces.D[2][0];
        
        this.faces.D[2][2] = this.faces.L[2][0];
        this.faces.D[2][1] = this.faces.L[1][0];
        this.faces.D[2][0] = this.faces.L[0][0];
        
        this.faces.L[2][0] = temp[0];
        this.faces.L[1][0] = temp[1];
        this.faces.L[0][0] = temp[2];
        
        this.moveHistory.push('B');
    }

    /**
     * Perform B' (Back counter-clockwise) rotation
     */
    Bi() {
        this.rotateFaceCounterClockwise('B');
        
        const temp = [this.faces.U[0][0], this.faces.U[0][1], this.faces.U[0][2]];
        this.faces.U[0][0] = this.faces.L[2][0];
        this.faces.U[0][1] = this.faces.L[1][0];
        this.faces.U[0][2] = this.faces.L[0][0];
        
        this.faces.L[2][0] = this.faces.D[2][2];
        this.faces.L[1][0] = this.faces.D[2][1];
        this.faces.L[0][0] = this.faces.D[2][0];
        
        this.faces.D[2][2] = this.faces.R[0][2];
        this.faces.D[2][1] = this.faces.R[1][2];
        this.faces.D[2][0] = this.faces.R[2][2];
        
        this.faces.R[0][2] = temp[0];
        this.faces.R[1][2] = temp[1];
        this.faces.R[2][2] = temp[2];
        
        this.moveHistory.push("B'");
    }

    /**
     * Perform L (Left) rotation - clockwise
     */
    L() {
        this.rotateFaceClockwise('L');
        
        const temp = [this.faces.U[0][0], this.faces.U[1][0], this.faces.U[2][0]];
        this.faces.U[0][0] = this.faces.B[2][2];
        this.faces.U[1][0] = this.faces.B[1][2];
        this.faces.U[2][0] = this.faces.B[0][2];
        
        this.faces.B[2][2] = this.faces.D[0][0];
        this.faces.B[1][2] = this.faces.D[1][0];
        this.faces.B[0][2] = this.faces.D[2][0];
        
        this.faces.D[0][0] = this.faces.F[0][0];
        this.faces.D[1][0] = this.faces.F[1][0];
        this.faces.D[2][0] = this.faces.F[2][0];
        
        this.faces.F[0][0] = temp[0];
        this.faces.F[1][0] = temp[1];
        this.faces.F[2][0] = temp[2];
        
        this.moveHistory.push('L');
    }

    /**
     * Perform L' (Left counter-clockwise) rotation
     */
    Li() {
        this.rotateFaceCounterClockwise('L');
        
        const temp = [this.faces.U[0][0], this.faces.U[1][0], this.faces.U[2][0]];
        this.faces.U[0][0] = this.faces.F[0][0];
        this.faces.U[1][0] = this.faces.F[1][0];
        this.faces.U[2][0] = this.faces.F[2][0];
        
        this.faces.F[0][0] = this.faces.D[0][0];
        this.faces.F[1][0] = this.faces.D[1][0];
        this.faces.F[2][0] = this.faces.D[2][0];
        
        this.faces.D[0][0] = this.faces.B[2][2];
        this.faces.D[1][0] = this.faces.B[1][2];
        this.faces.D[2][0] = this.faces.B[0][2];
        
        this.faces.B[2][2] = temp[0];
        this.faces.B[1][2] = temp[1];
        this.faces.B[0][2] = temp[2];
        
        this.moveHistory.push("L'");
    }

    /**
     * Perform R (Right) rotation - clockwise
     */
    R() {
        this.rotateFaceClockwise('R');
        
        const temp = [this.faces.U[0][2], this.faces.U[1][2], this.faces.U[2][2]];
        this.faces.U[0][2] = this.faces.F[0][2];
        this.faces.U[1][2] = this.faces.F[1][2];
        this.faces.U[2][2] = this.faces.F[2][2];
        
        this.faces.F[0][2] = this.faces.D[0][2];
        this.faces.F[1][2] = this.faces.D[1][2];
        this.faces.F[2][2] = this.faces.D[2][2];
        
        this.faces.D[0][2] = this.faces.B[2][0];
        this.faces.D[1][2] = this.faces.B[1][0];
        this.faces.D[2][2] = this.faces.B[0][0];
        
        this.faces.B[2][0] = temp[0];
        this.faces.B[1][0] = temp[1];
        this.faces.B[0][0] = temp[2];
        
        this.moveHistory.push('R');
    }

    /**
     * Perform R' (Right counter-clockwise) rotation
     */
    Ri() {
        this.rotateFaceCounterClockwise('R');
        
        const temp = [this.faces.U[0][2], this.faces.U[1][2], this.faces.U[2][2]];
        this.faces.U[0][2] = this.faces.B[2][0];
        this.faces.U[1][2] = this.faces.B[1][0];
        this.faces.U[2][2] = this.faces.B[0][0];
        
        this.faces.B[2][0] = this.faces.D[0][2];
        this.faces.B[1][0] = this.faces.D[1][2];
        this.faces.B[0][0] = this.faces.D[2][2];
        
        this.faces.D[0][2] = this.faces.F[0][2];
        this.faces.D[1][2] = this.faces.F[1][2];
        this.faces.D[2][2] = this.faces.F[2][2];
        
        this.faces.F[0][2] = temp[0];
        this.faces.F[1][2] = temp[1];
        this.faces.F[2][2] = temp[2];
        
        this.moveHistory.push("R'");
    }

    /**
     * Apply a move based on notation (U, U', D, D', etc.)
     */
    applyMove(move) {
        switch(move) {
            case 'U': this.U(); break;
            case "U'": this.Ui(); break;
            case 'D': this.D(); break;
            case "D'": this.Di(); break;
            case 'F': this.F(); break;
            case "F'": this.Fi(); break;
            case 'B': this.B(); break;
            case "B'": this.Bi(); break;
            case 'L': this.L(); break;
            case "L'": this.Li(); break;
            case 'R': this.R(); break;
            case "R'": this.Ri(); break;
            default:
                console.warn(`Unknown move: ${move}`);
        }
    }

    /**
     * Apply a sequence of moves
     */
    applyMoves(moves) {
        moves.forEach(move => this.applyMove(move));
    }

    /**
     * Scramble the cube with random moves
     */
    scramble(numMoves = 25) {
        const moves = ['U', "U'", 'D', "D'", 'F', "F'", 'B', "B'", 'L', "L'", 'R', "R'"];
        this.moveHistory = []; // Reset move history for scramble
        
        for (let i = 0; i < numMoves; i++) {
            const randomMove = moves[Math.floor(Math.random() * moves.length)];
            this.applyMove(randomMove);
        }
    }

    /**
     * Check if the cube is solved
     */
    isSolved() {
        for (let face in this.faces) {
            const centerColor = this.faces[face][1][1];
            for (let row = 0; row < 3; row++) {
                for (let col = 0; col < 3; col++) {
                    if (this.faces[face][row][col] !== centerColor) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    /**
     * Reset cube to solved state
     */
    reset() {
        this.faces = {
            U: [['w','w','w'],['w','w','w'],['w','w','w']],
            D: [['y','y','y'],['y','y','y'],['y','y','y']],
            F: [['r','r','r'],['r','r','r'],['r','r','r']],
            B: [['o','o','o'],['o','o','o'],['o','o','o']],
            L: [['g','g','g'],['g','g','g'],['g','g','g']],
            R: [['b','b','b'],['b','b','b'],['b','b','b']]
        };
        this.moveHistory = [];
    }

    /**
     * Get cube state as flat arrays for visualization
     */
    getCubeState() {
        const state = {};
        for (let face in this.faces) {
            state[face] = this.faces[face].flat();
        }
        return state;
    }
}

/**
 * SVG Visualization function for the Rubik's Cube
 * This function generates an SVG representation of the cube state
 */
function getCubeSvg(cubeState) {
    const colorMap = {
        'w': '#ffffff', // white
        'r': '#ff0000', // red
        'g': '#00ff00', // green
        'b': '#0000ff', // blue
        'o': '#ff8000', // orange
        'y': '#ffff00'  // yellow
    };

    const size = 30;
    const gap = 2;
    const faceSize = size * 3 + gap * 2;

    // Create SVG with proper dimensions
    let svg = `<svg width="400" height="300" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">`;
    
    // Background
    svg += `<rect width="400" height="300" fill="#f0f0f0"/>`;

    // Helper function to draw a face
    function drawFace(face, x, y, colors) {
        let faceStr = '';
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const color = colorMap[colors[row * 3 + col]] || '#cccccc';
                const rectX = x + col * (size + gap);
                const rectY = y + row * (size + gap);
                faceStr += `<rect x="${rectX}" y="${rectY}" width="${size}" height="${size}" 
                           fill="${color}" stroke="#333" stroke-width="1"/>`;
            }
        }
        return faceStr;
    }

    // Draw faces in net layout
    // Up face
    svg += drawFace('U', 100, 20, cubeState.U);
    
    // Left, Front, Right, Back faces (middle row)
    svg += drawFace('L', 20, 100, cubeState.L);
    svg += drawFace('F', 100, 100, cubeState.F);
    svg += drawFace('R', 180, 100, cubeState.R);
    svg += drawFace('B', 260, 100, cubeState.B);
    
    // Down face
    svg += drawFace('D', 100, 180, cubeState.D);

    // Add face labels
    svg += `<text x="130" y="15" text-anchor="middle" font-family="Arial" font-size="12" fill="#333">U</text>`;
    svg += `<text x="50" y="95" text-anchor="middle" font-family="Arial" font-size="12" fill="#333">L</text>`;
    svg += `<text x="130" y="95" text-anchor="middle" font-family="Arial" font-size="12" fill="#333">F</text>`;
    svg += `<text x="210" y="95" text-anchor="middle" font-family="Arial" font-size="12" fill="#333">R</text>`;
    svg += `<text x="290" y="95" text-anchor="middle" font-family="Arial" font-size="12" fill="#333">B</text>`;
    svg += `<text x="130" y="275" text-anchor="middle" font-family="Arial" font-size="12" fill="#333">D</text>`;

    svg += '</svg>';
    return svg;
}