const puppeteer = require('puppeteer');
const fs = require('fs-extra');
const path = require('path');

exports.cloneSystem = async (req, res) => {
    const { url, option } = req.body; 

    if (!url) {
        return res.status(400).json({ error: "URL parameter matrix vector is required." });
    }

    try {
        const browser = await puppeteer.launch({ 
            headless: true,
            executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-web-security',
                '--disable-features=IsolateOrigins,site-per-process'
            ]
        });
        const page = await browser.newPage();
        
        await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
        await page.setBypassCSP(true);
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });

        let htmlContent = await page.content();
        await browser.close();

        const urlObj = new URL(url);
        const baseUrlTag = `<head><base href="${urlObj.origin}/">`;
        htmlContent = htmlContent.replace('<head>', baseUrlTag);

        // --- CUMULATIVE MULTI-SELECT PROCESSING MATRIX ---

        // LAYER 1: Frontend Isolated View
        if (option.includes('frontend') && !option.includes('customization') && !option.includes('backend') && !option.includes('whole')) {
            htmlContent = htmlContent.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
        }

        // LAYER 2: Mock Backend Log Interceptions
        if (option.includes('backend') || option.includes('whole')) {
            const mockScript = `
                <script>
                    console.log("[DOPPELGANGER CORE]: Injected backend simulation engine running safely.");
                    document.querySelectorAll("form").forEach(form => {
                        form.addEventListener("submit", (e) => {
                            e.preventDefault();
                            alert("Data intercepted successfully by Doppelganger Virtual Simulation Database.");
                        });
                    });
                </script>
            `;
            htmlContent = htmlContent.replace('</body>', `${mockScript}</body>`);
        }

        // LAYER 3: ADVANCED DESIGN ENGINE CUSTOMIZATION CANVAS
        if (option.includes('customization')) {
            const canvasScript = `
                <script>
                    console.log("[DOPPELGANGER ADVANCED CANVAS]: Design suite fully operational.");
                    
                    // Style sheet overrides for the panel and layout markers
                    const canvasStyle = document.createElement('style');
                    canvasStyle.innerHTML = \`
                        .canvas-selected { border: 2px dashed #00f0ff !important; outline: none; box-shadow: 0 0 10px rgba(0, 240, 255, 0.5) !important; }
                        #canvas-floating-panel {
                            position: fixed; top: 15px; right: 15px; z-index: 1000000;
                            background: #121420; color: #fff; padding: 20px;
                            border-radius: 12px; border: 1px solid #00f0ff;
                            font-family: 'Orbitron', sans-serif; box-shadow: 0 20px 40px rgba(0,0,0,0.6);
                            width: 250px; font-size: 11px; max-height: 85vh; overflow-y: auto;
                        }
                        #canvas-floating-panel label { display: block; margin-top: 10px; font-weight: bold; color: #8fa0b5; letter-spacing: 0.5px; }
                        #canvas-floating-panel input[type="color"] { width: 100%; margin: 4px 0; padding: 2px; background: transparent; border: 1px solid rgba(255,255,255,0.1); height: 28px; cursor: pointer; }
                        #canvas-floating-panel input[type="range"] { width: 100%; margin: 6px 0; accent-color: #00f0ff; }
                        #canvas-floating-panel button {
                            width: 100%; padding: 8px; margin-top: 12px; font-weight: bold; border-radius: 6px; cursor: pointer; transition: all 0.2s;
                        }
                        #panel-delete-btn { background: #ff0055; border: none; color: white; }
                        #panel-delete-btn:hover { background: #cc0044; }
                        .tip-text { font-size: 9px; color: #5f758e; margin-top: 12px; text-align: center; font-family: sans-serif; }
                    \`;
                    document.head.appendChild(canvasStyle);

                    // Complete Editor Interface Builder
                    const controlPanel = document.createElement('div');
                    controlPanel.id = 'canvas-floating-panel';
                    controlPanel.innerHTML = \`
                        <div style="font-weight:bold; color:#00f0ff; margin-bottom:12px; font-size: 13px; text-shadow: 0 0 5px rgba(0,240,255,0.3);">STUDIO COMPOSER</div>
                        
                        <label>BACKGROUND COLOR</label>
                        <input type="color" id="panel-bg-color">
                        
                        <label>TEXT COLOR</label>
                        <input type="color" id="panel-text-color">
                        
                        <label>FONT SIZE</label>
                        <input type="range" id="panel-font-size" min="8" max="72" value="16">
                        
                        <label>BORDER RADIUS</label>
                        <input type="range" id="panel-border-radius" min="0" max="50" value="0">

                        <label>PADDING ELEMENTS</label>
                        <input type="range" id="panel-padding" min="0" max="60" value="10">
                        
                        <button id="panel-delete-btn">DELETE ELEMENT</button>
                        <div class="tip-text">💡 Double-click any element block to modify text layouts live.</div>
                    \`;
                    document.body.appendChild(controlPanel);

                    let targetNode = null;
                    let activeDrag = false;
                    let initialMouseX, initialMouseY, elementOffsetX, elementOffsetY;

                    // Select and Map styles to Panel Inputs
                    document.addEventListener('click', (e) => {
                        if (controlPanel.contains(e.target)) return;
                        e.preventDefault(); e.stopPropagation();
                        
                        if (targetNode) targetNode.classList.remove('canvas-selected');
                        targetNode = e.target;
                        targetNode.classList.add('canvas-selected');

                        // Synchronize values smoothly on selection change
                        const computedStyle = window.getComputedStyle(targetNode);
                        document.getElementById('panel-font-size').value = parseInt(computedStyle.fontSize) || 16;
                        document.getElementById('panel-border-radius').value = parseInt(computedStyle.borderRadius) || 0;
                        document.getElementById('panel-padding').value = parseInt(computedStyle.padding) || 0;
                    });

                    // Live Direct Text Modification Layer
                    document.addEventListener('dblclick', (e) => {
                        if (controlPanel.contains(e.target)) return;
                        e.preventDefault(); e.stopPropagation();
                        
                        const currentText = e.target.innerText || e.target.textContent;
                        const newText = prompt("Modify Element Text Content Pathway:", currentText);
                        if (newText !== null) {
                            if (e.target.children.length === 0) {
                                e.target.innerText = newText;
                            } else {
                                e.target.firstChild.textContent = newText;
                            }
                        }
                    });

                    // Relocation Coordinate Logic Loops
                    document.addEventListener('mousedown', (e) => {
                        if (!targetNode || controlPanel.contains(e.target) || e.target !== targetNode) return;
                        activeDrag = true;
                        targetNode.style.position = 'absolute';
                        targetNode.style.zIndex = '99999';
                        initialMouseX = e.clientX; initialMouseY = e.clientY;
                        elementOffsetX = targetNode.offsetLeft || 0; elementOffsetY = targetNode.offsetTop || 0;
                    });

                    document.addEventListener('mousemove', (e) => {
                        if (!activeDrag || !targetNode) return;
                        const deltaX = e.clientX - initialMouseX; const deltaY = e.clientY - initialMouseY;
                        targetNode.style.left = (elementOffsetX + deltaX) + 'px';
                        targetNode.style.top = (elementOffsetY + deltaY) + 'px';
                    });

                    document.addEventListener('mouseup', () => { activeDrag = false; });

                    // Element Properties Subscription Hooks
                    document.getElementById('panel-bg-color').addEventListener('input', (e) => {
                        if (targetNode) targetNode.style.backgroundColor = e.target.value;
                    });
                    document.getElementById('panel-text-color').addEventListener('input', (e) => {
                        if (targetNode) targetNode.style.color = e.target.value;
                    });
                    document.getElementById('panel-font-size').addEventListener('input', (e) => {
                        if (targetNode) targetNode.style.fontSize = e.target.value + 'px';
                    });
                    document.getElementById('panel-border-radius').addEventListener('input', (e) => {
                        if (targetNode) targetNode.style.borderRadius = e.target.value + 'px';
                    });
                    document.getElementById('panel-padding').addEventListener('input', (e) => {
                        if (targetNode) targetNode.style.padding = e.target.value + 'px';
                    });
                    document.getElementById('panel-delete-btn').addEventListener('click', () => {
                        if (targetNode) { targetNode.remove(); targetNode = null; }
                    });
                </script>
            `;
            htmlContent = htmlContent.replace('</body>', `${canvasScript}</body>`);
        }

        return res.status(200).json({ 
            message: "Multi-layered synthesis finalized successfully.", 
            data: htmlContent 
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Failed to cleanly execute replication matrix." });
    }
};