import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config/api';

export default function Dashboard() {
  const [url, setUrl] = useState('');
  const [option, setOption] = useState(['frontend']); // Initialized as an array for multi-select pipelines
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState(['[SYSTEM READY]: Awaiting target parameters...']);
  const [isFullscreenCanvas, setIsFullscreenCanvas] = useState(false);

  // Simulate automated log streams when processing
  useEffect(() => {
    if (!loading) return;
    
    const logs = [
      "Connecting to deep matrix via Puppeteer proxy...",
      "Injecting canvas interceptors...",
      "Bypassing perimeter obfuscations...",
      "Extracting stylesheet matrices...",
      "Compiling replica system layers...",
      "Injecting Doppelganger mock backend core..."
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < logs.length) {
        setTerminalLogs(prev => [...prev, `[INFO]: ${logs[i]}`]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [loading]);

  const handleCloneSubmit = async (e) => {
    e.preventDefault();

    // Safe array extraction check (Prevents uncaught crashes if option is empty)
    const safeOptions = option || [];
    const handlesCustom = safeOptions.includes('customization');
    
    if (safeOptions.length === 0) {
      alert("Please select at least one replication layer before executing synthesis!");
      return;
    }

    setLoading(true);
    setTerminalLogs(['[INITIALIZING]: Processing target URL redirection structure...']);
    setOutput('');
    setIsFullscreenCanvas(false);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_BASE_URL}/api/clone`, { url, option: safeOptions }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setOutput(response.data.data);
      setTerminalLogs(prev => [...prev, '[SUCCESS]: Replication procedure completely finalized.']);
      
      // Automatically transition to full-screen studio view if Customization mode is selected
      if (handlesCustom) {
        setIsFullscreenCanvas(true);
      }
    } catch (err) {
      setTerminalLogs(prev => [...prev, `[CRITICAL ERROR]: ${err.response?.data?.error || "Connection failed."}`]);
    } finally {
      setLoading(false);
    }
  };

  // FULL SCREEN WORKSPACE VIEW MODE OVERLAY TRIPPED BY STATE
  if (isFullscreenCanvas && output) {
    return (
      <div style={styles.fullscreenStudio}>
        {/* Dynamic Studio Header Workspace Panel */}
        <div style={styles.studioHeader}>
          <div style={styles.studioTitleBlock}>
            <span style={styles.pulseDot}></span>
            <h2 style={styles.studioLogo}>DOPPELGANGER // LIVE CANVAS WORKSPACE</h2>
          </div>
          <div style={styles.studioActionGroup}>
            <span style={styles.hudBadge}>MODE: ABSOLUTE MANIPULATION</span>
            
            {/* LIVE EXTRACTION SYNC INTERFACE BUTTON */}
            <button 
              onClick={() => {
                try {
                  const iframe = document.querySelector('iframe');
                  if (iframe && iframe.contentWindow) {
                    const freshHtml = iframe.contentWindow.document.documentElement.outerHTML;
                    setOutput(freshHtml);
                    alert("Source code view dynamically unified with live canvas elements!");
                  }
                } catch (err) {
                  alert("Unable to forcefully sync DOM tree structures due to frame constraints.");
                }
              }}
              style={{...styles.studioMiniBtn, borderColor: '#00f0ff', color: '#00f0ff'}}
            >
              SYNC CODE VIEW
            </button>

            {/* NEW INTERACTIVE DATA COMMIT OPERATION */}
            <button 
              onClick={async () => {
                try {
                  const token = localStorage.getItem('token');
                  const iframe = document.querySelector('iframe');
                  const modifiedHtml = iframe.contentWindow.document.documentElement.outerHTML;

                  await axios.post(`${API_BASE_URL}/api/clone/save`, 
                    { url, customHtml: modifiedHtml }, 
                    { headers: { Authorization: `Bearer ${token}` } }
                  );
                  
                  setOutput(modifiedHtml);
                  alert("System configurations saved securely inside project database clusters!");
                } catch (err) {
                  alert("Failed to safely bundle canvas state data configurations.");
                }
              }} 
              style={{...styles.studioMiniBtn, borderColor: '#4cd964', color: '#4cd964'}}
            >
              SAVE CONFIG MATRIX
            </button>

            <button 
              onClick={() => {
                navigator.clipboard.writeText(output);
                alert("Canvas state source captured successfully!");
              }} 
              style={styles.studioMiniBtn}
            >
              COPY SOURCE
            </button>
            
            <button 
              onClick={() => setIsFullscreenCanvas(false)} 
              style={{...styles.studioMiniBtn, borderColor: '#ff0055', color: '#ff0055'}}
            >
              EXIT CANVAS
            </button>
          </div>
        </div>

        {/* Live Matrix Core Workspace Layout */}
        <div style={styles.canvasFrameContainer}>
          
          {/* FLOATING RUNTIME DIAGNOSTIC HUD LAYER */}
          <div style={styles.hudOverlayBox}>
            <div style={{ color: '#00f0ff', fontWeight: 'bold', marginBottom: '8px', fontSize: '0.75rem', letterSpacing: '1px' }}>
              REPLICATION STATE TELEMETRY
            </div>
            <div style={styles.telemetryLine}>⚡ PIPELINE STATUS: <span style={{color: '#4cd964'}}>ACTIVE</span></div>
            <div style={styles.telemetryLine}>🌐 PROXY HOST: <span style={{color: '#fff'}}>localhost:5000</span></div>
            <div style={styles.telemetryLine}>🎯 TARGET HOVER: <span style={{color: '#a5b4fc'}}>CAPTURING DOM NODE</span></div>
            <div style={{...styles.telemetryLine, borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '6px', marginTop: '6px'}}>
              <span style={{color: '#8fa0b5'}}>Click any item inside the browser viewport below to reposition or delete elements instantly.</span>
            </div>
          </div>

          <iframe
            srcDoc={output}
            title="Doppelganger Live Canvas Engine"
            sandbox="allow-scripts allow-same-origin allow-forms"
            style={styles.fullscreenIframe}
            onLoad={(e) => {
              try {
                const iframeDoc = e.target.contentWindow.document;
                
                // Mutation observer intercepts custom element adjustments instantly
                const observer = new e.target.contentWindow.MutationObserver(() => {
                  const liveHtml = iframeDoc.documentElement.outerHTML;
                  setOutput(liveHtml);
                });

                observer.observe(iframeDoc.body, {
                  attributes: true,
                  childList: true,
                  subtree: true,
                  attributeFilter: ['style', 'class']
                });
                
                iframeDoc.addEventListener('input', () => {
                  setOutput(iframeDoc.documentElement.outerHTML);
                });

              } catch (err) {
                console.warn("Cross-origin sandbox boundaries pending load initialization: ", err);
              }
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div style={styles.dashboardContainer}>
      
      {/* LIVE PROCESSING MATRIX HUD OVERLAY */}
      {loading && (
        <div style={styles.processingOverlay}>
          <div style={styles.processingCard}>
            <div style={styles.spinner}></div>
            <h3 style={styles.processingTitle}>FABRICATING TARGET SYSTEM REPLICA</h3>
            <p style={styles.processingSub}>DO NOT CLOSE MATRIX LINK TERMINAL CONNECTIONS</p>
            
            {/* Live Scrolling Status Monitor */}
            <div style={styles.hudTerminalBox}>
              {terminalLogs.map((log, idx) => (
                <div key={idx} style={styles.hudLogText}>
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Background Ambient Glows */}
      <div style={styles.glowCyan}></div>
      <div style={styles.glowPurple}></div>

      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.logoText}>THE DOPPELGANGER</h1>
        <div style={styles.statusIndicator}>
          <span style={styles.pulseDot}></span> CORE ENGINE ACTIVE
        </div>
      </header>

      {/* Main Grid */}
      <main style={styles.mainGrid}>
        
        {/* Control Panel Card */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>Target Settings</h2>
          <form onSubmit={handleCloneSubmit}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>TARGET NETWORK URL</label>
              <input 
                type="url" 
                value={url} 
                onChange={(e) => setUrl(e.target.value)} 
                placeholder="https://matrix-target.com" 
                required 
                disabled={loading}
                style={styles.textInput}
              />
            </div>

            <label style={styles.label}>REPLICATION DEPTH (MULTI-SELECT UNLOCKED)</label>
            <div style={styles.optionsContainer}>
              
              {/* Option 1: Frontend View */}
              <div 
                onClick={() => {
                  if (!loading) {
                    setOption(prev => 
                      prev.includes('frontend') ? prev.filter(item => item !== 'frontend') : [...prev, 'frontend']
                    );
                  }
                }}
                style={{
                  ...styles.optionCard, 
                  ...(option.includes('frontend') ? styles.optionCardActive : { border: '1px solid rgba(255, 255, 255, 0.05)' })
                }}
              >
                <div style={styles.optionIcon}>🎨</div>
                <div style={styles.optionTitle}>Frontend View</div>
                <div style={styles.optionDesc}>Visual style & pixel layout assets mapping</div>
              </div>

              {/* Option 2: Mock Backend */}
              <div 
                onClick={() => {
                  if (!loading) {
                    setOption(prev => 
                      prev.includes('backend') ? prev.filter(item => item !== 'backend') : [...prev, 'backend']
                    );
                  }
                }}
                style={{
                  ...styles.optionCard, 
                  ...(option.includes('backend') ? styles.optionCardActive : { border: '1px solid rgba(255, 255, 255, 0.05)' })
                }}
              >
                <div style={styles.optionIcon}>⚙️</div>
                <div style={styles.optionTitle}>Mock Backend</div>
                <div style={styles.optionDesc}>Intercept logic & simulate system endpoints</div>
              </div>

              {/* Option 3: Full Synthesis */}
              <div 
                onClick={() => {
                  if (!loading) {
                    setOption(prev => 
                      prev.includes('whole') ? prev.filter(item => item !== 'whole') : [...prev, 'whole']
                    );
                  }
                }}
                style={{
                  ...styles.optionCard, 
                  ...(option.includes('whole') ? styles.optionCardActive : { border: '1px solid rgba(255, 255, 255, 0.05)' })
                }}
              >
                <div style={styles.optionIcon}>🧬</div>
                <div style={styles.optionTitle}>Full Synthesis</div>
                <div style={styles.optionDesc}>Merged presentation layer & simulation logic</div>
              </div>

              {/* Option 4: Customization Canvas */}
              <div 
                onClick={() => {
                  if (!loading) {
                    setOption(prev => 
                      prev.includes('customization') ? prev.filter(item => item !== 'customization') : [...prev, 'customization']
                    );
                  }
                }}
                style={{
                  ...styles.optionCard, 
                  ...(option.includes('customization') ? styles.optionCardActive : { border: '1px solid rgba(255, 255, 255, 0.05)' })
                }}
              >
                <div style={styles.optionIcon}>🛠️</div>
                <div style={styles.optionTitle}>Customization Canvas</div>
                <div style={styles.optionDesc}>Interact, drag, relocate, or redesign viewport elements</div>
              </div>

            </div>

            <button type="submit" disabled={loading} style={styles.actionButton}>
              {loading ? "FABRICATING REPLICA..." : "EXECUTE REPLICATION"}
            </button>
          </form>
        </section>

        {/* Live Status and Terminal Mirror */}
        <section style={styles.terminalSection}>
          <h2 style={styles.cardTitle}>Matrix Output Streams</h2>
          
          <div style={styles.terminalBox}>
            {terminalLogs.map((log, idx) => (
              <div key={idx} style={log.includes('ERROR') ? styles.logError : log.includes('SUCCESS') ? styles.logSuccess : styles.logText}>
                {log}
              </div>
            ))}
          </div>

          {output && (
            <div style={styles.codeOutputContainer}>
              <div style={styles.codeHeader}>
                <span>COMPILED DOM SOURCE</span>
                
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(output);
                    const btn = document.getElementById('copy-btn');
                    btn.innerText = 'COPIED!';
                    btn.style.color = '#4cd964';
                    btn.style.borderColor = '#4cd964';
                    setTimeout(() => {
                      btn.innerText = 'COPY SOURCE';
                      btn.style.color = 'var(--text-muted)';
                      btn.style.borderColor = 'rgba(255,255,255,0.15)';
                    }, 2000);
                  }}
                  id="copy-btn"
                  style={styles.copyButton}
                >
                  COPY SOURCE
                </button>
              </div>
              
              <textarea 
                value={output} 
                readOnly 
                style={styles.codeTextArea}
              />

              <div style={styles.codeHeader}>
                <span>LIVE SYSTEM MIRROR PREVIEW</span>
                {option.includes('customization') && (
                  <button 
                    onClick={() => setIsFullscreenCanvas(true)}
                    style={styles.copyButton}
                  >
                    ENTER FULL CANVAS VIEW
                  </button>
                )}
              </div>
              <iframe
                srcDoc={output}
                title="Doppelganger Live Mirror"
                sandbox={option.includes('customization') ? "allow-scripts allow-same-origin allow-forms" : "allow-same-origin allow-forms"}
                style={{
                  width: '100%',
                  height: '500px',
                  border: 'none',
                  backgroundColor: '#fff'
                }}
              />
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

// Inline styling configurations layout matrices
const styles = {
  dashboardContainer: {
    minHeight: '100vh',
    padding: '40px 60px',
    boxSizing: 'border-box',
    position: 'relative',
    backgroundColor: 'var(--bg-dark)',
  },
  glowCyan: {
    position: 'absolute',
    top: '-10%',
    left: '10%',
    width: '400px',
    height: '400px',
    background: 'var(--neon-cyan)',
    filter: 'blur(160px)',
    opacity: '0.15',
    pointerEvents: 'none',
  },
  glowPurple: {
    position: 'absolute',
    bottom: '10%',
    right: '5%',
    width: '500px',
    height: '500px',
    background: 'var(--neon-purple)',
    filter: 'blur(180px)',
    opacity: '0.12',
    pointerEvents: 'none',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    paddingBottom: '20px',
    marginBottom: '40px',
  },
  logoText: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '1.8rem',
    fontWeight: '700',
    letterSpacing: '3px',
    background: 'linear-gradient(90deg, #00f0ff, #9d00ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  statusIndicator: {
    fontSize: '0.8rem',
    fontFamily: "'Orbitron', sans-serif",
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(255,255,255,0.03)',
    padding: '8px 16px',
    borderRadius: '20px',
    border: '1px solid rgba(255,255,255,0.05)',
  },
  pulseDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#00ff66',
    boxShadow: '0 0 10px #00ff66',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 0.9fr',
    gap: '30px',
    alignItems: 'start',
  },
  card: {
    background: 'var(--bg-card)',
    borderRadius: '16px',
    padding: '30px',
    border: '1px solid rgba(255,255,255,0.05)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
  },
  cardTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '1.1rem',
    letterSpacing: '1px',
    marginTop: '0',
    marginBottom: '25px',
    color: 'var(--text-main)',
  },
  inputGroup: {
    marginBottom: '25px',
  },
  label: {
    display: 'block',
    fontSize: '0.75rem',
    fontWeight: '600',
    letterSpacing: '1.5px',
    color: 'var(--neon-cyan)',
    marginBottom: '10px',
  },
  textInput: {
    width: '100%',
    padding: '14px 16px',
    backgroundColor: 'rgba(0,0,0,0.2)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px',
    color: 'var(--text-main)',
    fontSize: '0.95rem',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
    outline: 'none',
  },
  optionsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '30px',
  },
  optionCard: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.02)',
    borderRadius: '10px',
    padding: '16px',
    cursor: 'pointer',
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  optionCardActive: {
    background: 'linear-gradient(135deg, rgba(0,240,255,0.08), rgba(157,0,255,0.03))',
    borderColor: '#00f0ff',
    boxShadow: '0 0 15px rgba(0,240,255,0.15)',
  },
  optionIcon: {
    fontSize: '1.3rem',
    marginBottom: '6px',
  },
  optionTitle: {
    fontWeight: '600',
    fontSize: '0.95rem',
    marginBottom: '4px',
  },
  optionDesc: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
  },
  actionButton: {
    width: '100%',
    padding: '16px',
    background: 'linear-gradient(90deg, var(--neon-cyan), var(--neon-purple))',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontFamily: "'Orbitron', sans-serif",
    fontWeight: 'bold',
    fontSize: '0.95rem',
    cursor: 'pointer',
    letterSpacing: '2px',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 4px 20px rgba(157,0,255,0.3)',
  },
  terminalSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  terminalBox: {
    background: '#05060a',
    border: '1px solid rgba(0, 240, 255, 0.15)',
    borderRadius: '12px',
    padding: '20px',
    fontFamily: "'Courier New', Courier, monospace",
    fontSize: '0.85rem',
    height: '180px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.8)',
  },
  logText: {
    color: '#8fa0b5',
  },
  logError: {
    color: '#ff3b30',
    fontWeight: 'bold',
  },
  logSuccess: {
    color: '#4cd964',
    textShadow: '0 0 5px rgba(76,217,100,0.4)',
  },
  codeOutputContainer: {
    background: 'var(--bg-card)',
    borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.05)',
    overflow: 'hidden',
  },
  codeHeader: {
    background: 'rgba(255,255,255,0.02)',
    padding: '10px 16px',
    fontSize: '0.7rem',
    letterSpacing: '1px',
    fontFamily: "'Orbitron', sans-serif",
    color: 'var(--text-muted)',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  codeTextArea: {
    width: '100%',
    height: '220px',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#a5b4fc',
    padding: '16px',
    fontFamily: 'monospace',
    fontSize: '0.85rem',
    resize: 'none',
    outline: 'none',
    boxSizing: 'border-box',
  },
  copyButton: {
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.15)',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '0.65rem',
    fontFamily: "'Orbitron', sans-serif",
    letterSpacing: '1px',
    transition: 'all 0.2s',
  },

  // LIVE LOADING OVERLAY FRAME STYLES
  processingOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(5, 6, 10, 0.95)',
    backdropFilter: 'blur(8px)',
    zIndex: 2000000,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxSizing: 'border-box',
  },
  processingCard: {
    background: '#121420',
    border: '1px solid #00f0ff',
    borderRadius: '16px',
    padding: '40px',
    width: '100%',
    maxWidth: '500px',
    textAlign: 'center',
    boxShadow: '0 25px 50px rgba(0,0,0,0.6)',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '3px solid rgba(0, 240, 255, 0.1)',
    borderTop: '3px solid #00f0ff',
    borderRadius: '50%',
    margin: '0 auto 20px auto',
    animation: 'spin 1s linear infinite',
  },
  processingTitle: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '1.1rem',
    color: '#fff',
    letterSpacing: '2px',
    margin: '0 0 8px 0',
  },
  processingSub: {
    fontSize: '0.75rem',
    color: '#ff0055',
    fontFamily: "'Orbitron', sans-serif",
    letterSpacing: '1px',
    marginBottom: '24px',
  },
  hudTerminalBox: {
    background: '#05060a',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '8px',
    padding: '16px',
    height: '150px',
    overflowY: 'auto',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  hudLogText: {
    fontFamily: "'Courier New', Courier, monospace",
    fontSize: '0.8rem',
    color: '#00f0ff',
  },

  // FULLSCREEN STUDIO CANVAS OBJECTS
  fullscreenStudio: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#0a0b10',
    zIndex: 99999,
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
  },
  studioHeader: {
    height: '60px',
    background: '#121420',
    borderBottom: '1px solid rgba(0, 240, 255, 0.2)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 24px',
  },
  studioTitleBlock: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  studioLogo: {
    margin: 0,
    fontSize: '0.9rem',
    fontFamily: "'Orbitron', sans-serif",
    letterSpacing: '2px',
    color: '#fff',
  },
  studioActionGroup: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  studioMiniBtn: {
    background: 'transparent',
    border: '1px solid #00f0ff',
    color: '#00f0ff',
    padding: '8px 16px',
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.75rem',
    fontWeight: 'bold',
    borderRadius: '6px',
    cursor: 'pointer',
    letterSpacing: '1px',
    transition: 'all 0.2s ease',
    outline: 'none',
  },
  canvasFrameContainer: {
    flex: 1,
    background: '#1a1b26',
    padding: '20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative'
  },
  hudOverlayBox: {
    position: 'absolute',
    bottom: '40px',
    left: '40px',
    zIndex: 1000001,
    background: 'rgba(18, 20, 32, 0.85)',
    backdropFilter: 'blur(10px)',
    border: '1px solid #00f0ff',
    borderRadius: '8px',
    padding: '16px',
    width: '280px',
    fontFamily: "'Courier New', Courier, monospace",
    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
    pointerEvents: 'none',
  },
  telemetryLine: {
    fontSize: '0.75rem',
    color: '#8fa0b5',
    lineHeight: '1.6',
  },
  hudBadge: {
    fontFamily: "'Orbitron', sans-serif",
    fontSize: '0.65rem',
    background: 'rgba(0, 240, 255, 0.1)',
    border: '1px solid rgba(0, 240, 255, 0.3)',
    color: '#00f0ff',
    padding: '8px 12px',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    letterSpacing: '1px',
    marginRight: '8px'
  },
  fullscreenIframe: {
    width: '100%',
    height: '100%',
    border: '2px solid rgba(255,255,255,0.05)',
    borderRadius: '8px',
    backgroundColor: '#ffffff',
    boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
  }
};