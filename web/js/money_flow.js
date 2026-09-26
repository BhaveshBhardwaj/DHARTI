/**
 * DHARTI - Animated Money Flow Engine ("Where Did ₹800 Crore Go?")
 * Interactive Sankey-style financial pipeline with real-time Canvas particle physics.
 * Demonstrates transparent flow from Capex Allocation -> PFMS Disbursement -> Landowners,
 * and visually traps red particles at the litigation bottleneck (WP 4021/2023 Escrow).
 */

class MoneyFlowEngine {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.animationFrameId = null;
    this.isRunning = true;
    this.speed = 1.0;
    this.isStayVacated = false;

    // Financial tree metrics (in Crores INR)
    this.metrics = {
      allocated: 800.0,
      sanctioned: 540.0,
      unallocated: 260.0,
      disbursed: 420.0,
      pendingRelease: 120.0,
      reachedLandowners: 380.0,
      stuckLitigation: 40.0
    };

    this.nodes = [];
    this.pipes = [];
  }

  init(containerId = "money-flow-canvas-container") {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Create Canvas if not exists
    let canvas = document.getElementById("money-flow-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "money-flow-canvas";
      canvas.className = "money-flow-canvas";
      container.appendChild(canvas);
    }
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

    this.resize();
    window.addEventListener("resize", () => this.resize());

    this.buildGraph();
    this.startAnimation();
  }

  resize() {
    if (!this.canvas || !this.canvas.parentElement) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width || 900;
    this.height = Math.max(340, rect.height || 360);

    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    this.ctx.scale(dpr, dpr);
    this.buildGraph();
  }

  buildGraph() {
    const w = this.width;
    const h = this.height;

    // 4 Column Layout: X positions
    const col1X = 60;
    const col2X = w * 0.32;
    const col3X = w * 0.62;
    const col4X = w * 0.88;

    // Nodes definition
    this.nodes = [
      // Col 1: Allocation
      {
        id: "allocated",
        name: "₹800 Cr Allocated",
        sub: "Central Capex Budget",
        x: col1X,
        y: h * 0.45,
        val: 800,
        color: "#1e3a8a",
        type: "source"
      },
      // Col 2: Sanctioned & Unallocated
      {
        id: "sanctioned",
        name: "₹540 Cr Sanctioned",
        sub: "Ministry Approved",
        x: col2X,
        y: h * 0.32,
        val: 540,
        color: "#2563eb",
        type: "intermediate"
      },
      {
        id: "unallocated",
        name: "₹260 Cr Unallocated",
        sub: "Contingency Reserve",
        x: col2X,
        y: h * 0.78,
        val: 260,
        color: "#64748b",
        type: "reserve"
      },
      // Col 3: Disbursed & Pending
      {
        id: "disbursed",
        name: "₹420 Cr Disbursed",
        sub: "PFMS Treasury Release",
        x: col3X,
        y: h * 0.24,
        val: 420,
        color: "#059669",
        type: "intermediate"
      },
      {
        id: "pending",
        name: "₹120 Cr Pending",
        sub: "Awaiting Milestone",
        x: col3X,
        y: h * 0.52,
        val: 120,
        color: "#d97706",
        type: "pending"
      },
      // Col 4: Reached Landowners & Stuck in Litigation
      {
        id: "reached",
        name: this.isStayVacated ? "₹420 Cr Landowners" : "₹380 Cr Landowners",
        sub: this.isStayVacated ? "✓ 100% DBT Complete" : "✓ Direct DBT Cleared",
        x: col4X,
        y: h * 0.18,
        val: this.isStayVacated ? 420 : 380,
        color: "#16a34a",
        type: "success"
      },
      {
        id: "litigation",
        name: this.isStayVacated ? "₹0 Cr Litigation" : "₹40 Cr Stuck",
        sub: this.isStayVacated ? "✓ Injunction Dissolved" : "🔴 WP 4021/2023 Escrow",
        x: col4X,
        y: h * 0.46,
        val: this.isStayVacated ? 0 : 40,
        color: this.isStayVacated ? "#10b981" : "#dc2626",
        type: this.isStayVacated ? "unlocked" : "bottleneck"
      }
    ];

    // Pipes / Connections
    this.pipes = [
      { from: "allocated", to: "sanctioned", flowRate: 1.0, color: "rgba(37, 99, 235, 0.45)", type: "normal" },
      { from: "allocated", to: "unallocated", flowRate: 0.3, color: "rgba(100, 116, 139, 0.25)", type: "static" },
      { from: "sanctioned", to: "disbursed", flowRate: 0.8, color: "rgba(5, 150, 105, 0.45)", type: "normal" },
      { from: "sanctioned", to: "pending", flowRate: 0.3, color: "rgba(217, 119, 6, 0.4)", type: "pending" },
      { from: "disbursed", to: "reached", flowRate: 0.7, color: "rgba(22, 163, 74, 0.55)", type: "success" },
      { from: "disbursed", to: "litigation", flowRate: 0.4, color: this.isStayVacated ? "rgba(16, 185, 129, 0.4)" : "rgba(220, 38, 38, 0.6)", type: this.isStayVacated ? "unlocked" : "blocked" }
    ];
  }

  spawnParticle() {
    if (!this.isRunning) return;

    // Decide which branch to inject
    const rand = Math.random();
    let targetBranch = "reached"; // default bulk flow
    if (rand < 0.22) {
      targetBranch = "litigation"; // goes to court stay
    } else if (rand < 0.35) {
      targetBranch = "pending"; // pending release
    } else if (rand < 0.45) {
      targetBranch = "unallocated";
    }

    const startNode = this.nodes.find(n => n.id === "allocated");
    if (!startNode) return;

    let pColor = "#3b82f6";
    let pSize = 3 + Math.random() * 2;
    if (targetBranch === "litigation") {
      pColor = this.isStayVacated ? "#10b981" : "#ef4444";
      pSize = 4;
    } else if (targetBranch === "reached") {
      pColor = "#22c55e";
    } else if (targetBranch === "pending") {
      pColor = "#f59e0b";
    } else {
      pColor = "#94a3b8";
    }

    this.particles.push({
      x: startNode.x,
      y: startNode.y + (Math.random() * 20 - 10),
      currentSegment: 0,
      targetBranch: targetBranch,
      progress: 0,
      speed: (0.007 + Math.random() * 0.005) * this.speed,
      color: pColor,
      size: pSize,
      isStuck: false,
      stuckTime: 0,
      stuckOffsetX: Math.random() * 18 - 9,
      stuckOffsetY: Math.random() * 18 - 9
    });
  }

  updateParticles() {
    const getNode = (id) => this.nodes.find(n => n.id === id);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];

      if (p.isStuck) {
        p.stuckTime += 1;
        // Jiggle slightly in the litigation queue
        if (this.isStayVacated) {
          // If stay was vacated, unstick and flush to reached
          p.isStuck = false;
          p.targetBranch = "reached";
          p.color = "#10b981";
          p.speed = 0.015 * this.speed;
        } else {
          // Fade out oldest stuck particles if backlog gets too dense (> 120 particles)
          if (p.stuckTime > 400 && this.particles.length > 90) {
            this.particles.splice(i, 1);
          }
          continue;
        }
      }

      p.progress += p.speed;

      // Calculate path according to targetBranch
      let startPt = getNode("allocated");
      let midPt = getNode("sanctioned");
      let endPt = null;

      if (p.targetBranch === "unallocated") {
        midPt = getNode("unallocated");
        endPt = getNode("unallocated");
      } else if (p.targetBranch === "pending") {
        endPt = getNode("pending");
      } else if (p.targetBranch === "reached") {
        endPt = getNode("reached");
      } else if (p.targetBranch === "litigation") {
        endPt = getNode("litigation");
      }

      // 3-Stage Bézier interpolation
      if (p.progress <= 0.4) {
        // Allocated -> Sanctioned (or Unallocated)
        const localT = p.progress / 0.4;
        const target = (p.targetBranch === "unallocated") ? getNode("unallocated") : getNode("sanctioned");
        const cpX = (startPt.x + target.x) / 2;
        p.x = (1 - localT) * (1 - localT) * startPt.x + 2 * (1 - localT) * localT * cpX + localT * localT * target.x;
        p.y = (1 - localT) * (1 - localT) * startPt.y + 2 * (1 - localT) * localT * startPt.y + localT * localT * target.y;
      } else if (p.progress <= 0.7 && p.targetBranch !== "unallocated") {
        // Sanctioned -> Disbursed (or Pending)
        const localT = (p.progress - 0.4) / 0.3;
        const target = (p.targetBranch === "pending") ? getNode("pending") : getNode("disbursed");
        const fromNode = getNode("sanctioned");
        const cpX = (fromNode.x + target.x) / 2;
        p.x = (1 - localT) * (1 - localT) * fromNode.x + 2 * (1 - localT) * localT * cpX + localT * localT * target.x;
        p.y = (1 - localT) * (1 - localT) * fromNode.y + 2 * (1 - localT) * localT * fromNode.y + localT * localT * target.y;
      } else if (p.targetBranch !== "unallocated" && p.targetBranch !== "pending") {
        // Disbursed -> Final (Reached or Litigation)
        const localT = (p.progress - 0.7) / 0.3;
        const fromNode = getNode("disbursed");
        const target = (p.targetBranch === "litigation") ? getNode("litigation") : getNode("reached");
        const cpX = (fromNode.x + target.x) / 2;
        p.x = (1 - localT) * (1 - localT) * fromNode.x + 2 * (1 - localT) * localT * cpX + localT * localT * target.x;
        p.y = (1 - localT) * (1 - localT) * fromNode.y + 2 * (1 - localT) * localT * fromNode.y + localT * localT * target.y;
      }

      // Check for completion or litigation bottleneck trap
      if (p.progress >= 1.0) {
        if (p.targetBranch === "litigation" && !this.isStayVacated) {
          // Trap at litigation bottleneck
          p.isStuck = true;
          p.progress = 1.0;
          p.x = endPt.x + p.stuckOffsetX;
          p.y = endPt.y + p.stuckOffsetY;
        } else {
          // Reached destination cleanly
          this.particles.splice(i, 1);
        }
      }
    }

    // Limit maximum alive particles
    if (this.particles.length > 250) {
      this.particles.splice(0, 10);
    }
  }

  draw() {
    const ctx = this.ctx;
    if (!ctx) return;

    ctx.clearRect(0, 0, this.width, this.height);

    const getNode = (id) => this.nodes.find(n => n.id === id);

    // 1. Draw connecting gradient pipes
    this.pipes.forEach(pipe => {
      const src = getNode(pipe.from);
      const dst = getNode(pipe.to);
      if (!src || !dst) return;

      ctx.beginPath();
      ctx.moveTo(src.x, src.y);
      const cpX = (src.x + dst.x) / 2;
      ctx.bezierCurveTo(cpX, src.y, cpX, dst.y, dst.x, dst.y);

      ctx.lineWidth = pipe.type === "static" ? 14 : (pipe.type === "blocked" ? 18 : 22);
      ctx.strokeStyle = pipe.color;
      ctx.lineCap = "round";
      ctx.stroke();

      // Pipe inner conduit shine
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
      ctx.stroke();
    });

    // 2. Draw Litigation Hazard Lock if stay active
    const litNode = getNode("litigation");
    if (litNode && !this.isStayVacated) {
      ctx.save();
      // Pulsing red danger glow
      const time = Date.now() * 0.004;
      const pulseRadius = 36 + Math.sin(time) * 6;
      const radGrad = ctx.createRadialGradient(litNode.x, litNode.y, 4, litNode.x, litNode.y, pulseRadius);
      radGrad.addColorStop(0, "rgba(239, 68, 68, 0.5)");
      radGrad.addColorStop(1, "rgba(239, 68, 68, 0.0)");
      ctx.fillStyle = radGrad;
      ctx.beginPath();
      ctx.arc(litNode.x, litNode.y, pulseRadius, 0, Math.PI * 2);
      ctx.fill();

      // Barricade barrier lines
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(litNode.x - 24, litNode.y, 16, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Draw Particles
    this.particles.forEach(p => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = p.isStuck ? 8 : 4;
      ctx.fill();
      ctx.restore();
    });

    // 4. Draw Nodes (Hub Cards)
    this.nodes.forEach(n => {
      ctx.save();
      const nodeW = 148;
      const nodeH = 46;
      const nodeX = n.x - nodeW / 2;
      const nodeY = n.y - nodeH / 2;

      // Box shadow & background
      ctx.shadowColor = "rgba(0, 0, 0, 0.12)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 3;

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(nodeX, nodeY, nodeW, nodeH, 8);
      ctx.fill();

      // Border with node color
      ctx.lineWidth = 2;
      ctx.strokeStyle = n.color;
      ctx.stroke();

      // Color accent left pill
      ctx.fillStyle = n.color;
      ctx.beginPath();
      ctx.roundRect(nodeX, nodeY, 6, nodeH, [8, 0, 0, 8]);
      ctx.fill();

      // Title & Subtitle text
      ctx.shadowColor = "transparent";
      ctx.font = "bold 12px Inter, system-ui, sans-serif";
      ctx.fillStyle = "#0f172a";
      ctx.textAlign = "left";
      ctx.fillText(n.name, nodeX + 14, nodeY + 18);

      ctx.font = "500 10px Inter, system-ui, sans-serif";
      ctx.fillStyle = n.type === "bottleneck" && !this.isStayVacated ? "#dc2626" : "#475569";
      ctx.fillText(n.sub, nodeX + 14, nodeY + 34);

      ctx.restore();
    });
  }

  animate() {
    if (this.isRunning) {
      if (Math.random() < 0.6) {
        this.spawnParticle();
      }
      this.updateParticles();
      this.draw();
    }
    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  startAnimation() {
    if (!this.animationFrameId) {
      this.animate();
    }
  }

  togglePause() {
    this.isRunning = !this.isRunning;
    const btn = document.getElementById("btn-money-flow-pause");
    if (btn) {
      btn.innerHTML = this.isRunning ? "⏸ Pause Flow" : "▶ Resume Flow";
    }
  }

  setSpeed(multiplier) {
    this.speed = multiplier;
  }

  vacateLitigationHold() {
    this.isStayVacated = !this.isStayVacated;
    this.buildGraph();

    const banner = document.getElementById("money-flow-alert-banner");
    const btn = document.getElementById("btn-money-flow-vacate");

    if (banner) {
      if (this.isStayVacated) {
        banner.className = "money-flow-alert-banner banner-unlocked";
        banner.innerHTML = `
          <div class="banner-icon">🎉</div>
          <div>
            <strong>WP 4021/2023 INJUNCTION DISSOLVED VIA SECTION 3H(4) ESCROW!</strong>
            <p>₹40 Crore court deposit released to genuine khatedars. Red particle bottleneck cleared — 100% of ₹420 Cr PFMS compensation now reached landowners!</p>
          </div>
        `;
      } else {
        banner.className = "money-flow-alert-banner banner-locked";
        banner.innerHTML = `
          <div class="banner-icon">⚠️</div>
          <div>
            <strong>₹40 CRORE ESCROW FROZEN UNDER HIGH COURT WP 4021/2023!</strong>
            <p>Red particles piling up at Kundana parcel bottleneck. Heavy construction paver machinery halted at Km 5.0 severance point.</p>
          </div>
        `;
      }
    }

    if (btn) {
      btn.innerHTML = this.isStayVacated
        ? "🔒 Re-impose Injunction (Test Bottleneck)"
        : "⚡ Dissolve Injunction & Release ₹40 Cr";
      btn.classList.toggle("is-vacated", this.isStayVacated);
    }

    if (window.app && window.app.showNotification) {
      window.app.showNotification(
        this.isStayVacated
          ? "Court injunction vacated! ₹40 Cr unlocked and flowing to landowners."
          : "Injunction re-engaged. ₹40 Cr escrow locked in litigation bottleneck.",
        this.isStayVacated ? "success" : "warning"
      );
    }
  }
}

// Global instance
window.moneyFlowEngine = new MoneyFlowEngine();
