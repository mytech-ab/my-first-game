body {
    background: radial-gradient(circle, #1a1a2e 0%, #16213e 100%);
    margin: 0;
    overflow: hidden;
    font-family: 'Segoe UI', sans-serif;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

#game-container {
    position: relative;
    box-shadow: 0 0 50px rgba(0,0,0,0.5);
    border-radius: 20px;
    overflow: hidden;
    border: 4px solid #0f3460;
    background: #0f3460;
}

canvas {
    display: block;
    background: linear-gradient(to bottom, #1a1a2e, #16213e);
    cursor: crosshair;
}

.ui-layer {
    position: absolute;
    top: 20px;
    left: 20px;
    pointer-events: none;
}

.score-box {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    padding: 10px 20px;
    border-radius: 15px;
    border: 1px solid rgba(255,255,255,0.2);
    font-size: 24px;
    font-weight: bold;
    color: #00E5FF;
}

#game-over {
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.85);
    display: none;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 10;
    backdrop-filter: blur(5px);
}

#game-over h1 {
    font-size: 3rem;
    margin-bottom: 10px;
    color: #e94560;
}

.btn {
    background: linear-gradient(45deg, #e94560, #ff2e63);
    color: white;
    padding: 15px 40px;
    border-radius: 30px;
    font-size: 20px;
    font-weight: bold;
    cursor: pointer;
    border: none;
    transition: 0.2s;
    margin-top: 20px;
}

.btn:hover {
    transform: scale(1.1);
    box-shadow: 0 0 20px rgba(233, 69, 96, 0.6);
}