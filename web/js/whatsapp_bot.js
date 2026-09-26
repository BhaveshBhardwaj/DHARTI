/**
 * DHARTI - WhatsApp Kisan Grievance Bot Simulator (Twilio / Meta Cloud API)
 * Simulates real-time bilingual WhatsApp assistance for Indian farmers & landowners.
 * Allows landowners to query Survey Numbers, Award Dates, PFMS DBT Status,
 * and Court Stays with sub-second automated responses and Hindi Voice Narration.
 */

class WhatsAppKisanBot {
  constructor() {
    this.isOpen = false;
    this.chatContainer = null;
    this.speechSynth = window.speechSynthesis || null;
    this.isCallActive = false;
    this.callTimerInterval = null;
    this.callSeconds = 0;
    this.recognition = null;

    // Database of authentic parcel records for instant intelligent lookup
    this.parcelsDB = {
      "187/2": {
        survey_no: "187/2",
        taluk: "देवनहल्ली",
        district: "बेंगलुरु ग्रामीण",
        award_date: "14-Aug-2026",
        award_amount: "₹ 18,42,000",
        pfms_status: "स्वीकृत (PFMS में पंजीकृत)",
        bank_credit: "प्रतीक्षारत (अगले 3 कार्यदिवसों में संवितरण)",
        court_stay: "कोई स्थगन नहीं (क्लियर)",
        area_acquired: "0.28 हेक्टेयर",
        residual_area: "1.42 हेक्टेयर (KCC लोन हेतु वैध)",
        link: "https://dharti.gov.in/kisan/187-2"
      },
      "118/2a": {
        survey_no: "118/2A",
        taluk: "देवनहल्ली (कुंदाना)",
        district: "बेंगलुरु ग्रामीण",
        award_date: "15-May-2025",
        award_amount: "₹ 45,00,000",
        pfms_status: "न्यायालय एस्क्रो में जमा",
        bank_credit: "अवरुद्ध (WP 4021/2023 के अधीन)",
        court_stay: "⚠️ उच्च न्यायालय स्थगन आदेश सक्रिय (WP 4021/2023)",
        area_acquired: "0.45 हेक्टेयर",
        residual_area: "0.85 हेक्टेयर",
        link: "https://dharti.gov.in/kisan/118-2A"
      },
      "116/1": {
        survey_no: "116/1",
        taluk: "देवनहल्ली",
        district: "बेंगलुरु ग्रामीण",
        award_date: "20-Jan-2026",
        award_amount: "₹ 32,50,000",
        pfms_status: "संवितरित (100% DBT पूर्ण)",
        bank_credit: "सफलतापूर्वक खाते में जमा (Canara Bank)",
        court_stay: "कोई स्थगन नहीं (कब्जा हस्तांतरित)",
        area_acquired: "0.34 हेक्टेयर",
        residual_area: "1.10 हेक्टेयर",
        link: "https://dharti.gov.in/kisan/116-1"
      }
    };
  }

  init() {
    this.createFloatingButton();
    this.bindEvents();
  }

  createFloatingButton() {
    if (document.getElementById("btn-whatsapp-bot-float")) return;

    const btn = document.createElement("button");
    btn.id = "btn-whatsapp-bot-float";
    btn.className = "whatsapp-float-btn";
    btn.setAttribute("aria-label", "Open WhatsApp Kisan Grievance Bot");
    btn.innerHTML = `
      <div class="whatsapp-float-icon">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="#ffffff">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 17.58c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.01 4.54-3.68 8.23-8.22 8.23z"/>
        </svg>
      </div>
      <div class="whatsapp-float-label">
        <span class="whatsapp-badge-pulse">1</span>
        <strong>किसान WhatsApp</strong>
      </div>
    `;

    btn.addEventListener("click", () => this.toggleModal());
    document.body.appendChild(btn);
  }

  toggleModal() {
    this.isOpen = !this.isOpen;
    let modal = document.getElementById("whatsapp-kisan-modal");
    if (!modal) {
      this.renderModal();
      modal = document.getElementById("whatsapp-kisan-modal");
    }

    if (this.isOpen) {
      modal.classList.remove("hidden");
      const input = document.getElementById("whatsapp-input-field");
      if (input) setTimeout(() => input.focus(), 200);
    } else {
      // Always kill any active voice call when modal is dismissed
      if (this.isCallActive) this.endVoiceCall();
      modal.classList.add("hidden");
    }
  }

  renderModal() {
    const overlay = document.createElement("div");
    overlay.id = "whatsapp-kisan-modal";
    overlay.className = "whatsapp-modal-overlay hidden";
    overlay.innerHTML = `
      <div class="whatsapp-phone-frame">
        <!-- Phone Speaker Notch -->
        <div class="phone-speaker-notch"></div>

        <!-- WhatsApp Chat Header -->
        <div class="whatsapp-header">
          <button class="whatsapp-back-btn" onclick="window.whatsappKisanBot.toggleModal()">&larr;</button>
          <div class="whatsapp-avatar-wrap">
            <span class="whatsapp-avatar-icon">🏛️</span>
            <span class="whatsapp-status-dot"></span>
          </div>
          <div class="whatsapp-user-info">
            <div class="whatsapp-name">
              <span>DHARTI किसान साथी</span>
              <span class="whatsapp-verified-badge" title="Official Government Verified">✓</span>
            </div>
            <div class="whatsapp-status-text">ऑनलाइन • MoRTH / NHAI अधिकृत बॉट</div>
          </div>
          <div class="whatsapp-header-actions">
            <span class="wa-action-icon" id="wa-header-call-btn" onclick="window.whatsappKisanBot.toggleVoiceCall()" title="किसान सहायता वॉइस कॉल / Voice Assistance">📞</span>
            <span class="wa-action-icon" onclick="window.whatsappKisanBot.toggleModal()" title="Close">&times;</span>
          </div>
        </div>

        <!-- WhatsApp Chat Body -->
        <div class="whatsapp-chat-body" id="whatsapp-chat-messages">
          <div class="whatsapp-encryption-notice">
            🔒 यह चैट भारत सरकार के अधिकृत NHAI / Bhoomi Rashi पोर्टल से सुरक्षित है। सभी सूचनाएं वास्तविक एवं प्रमाणित हैं।
          </div>

          <!-- Initial Bot Greeting -->
          <div class="whatsapp-msg msg-received">
            <div class="msg-bubble">
              <div class="msg-text">
                🌾 <strong>नमस्ते किसान बंधु!</strong><br><br>
                मैं <strong>धरती (DHARTI)</strong> किसान सहायता बॉट हूँ। आप अपनी भूमि के <strong>सर्वे नंबर, मुआवजा स्थिति, अवार्ड राशि, एवं अवशेष भूमि</strong> की तुरंत जानकारी प्राप्त कर सकते हैं।
              </div>
              <div class="msg-meta">
                <span class="msg-time">10:00 AM</span>
              </div>
            </div>
          </div>
        </div>

        <!-- WhatsApp Quick Prompts Chips -->
        <div class="whatsapp-quick-chips">
          <button class="wa-chip" onclick="window.whatsappKisanBot.sendPreset('मेरा सर्वे नंबर 187/2 है। मुझे मुआवजा कब मिलेगा?')">
            💬 मेरा सर्वे नंबर 187/2 है। मुझे मुआवजा कब मिलेगा?
          </button>
          <button class="wa-chip" onclick="window.whatsappKisanBot.sendPreset('Sy No. 118/2A का स्टेटस क्या है?')">
            💬 Sy No. 118/2A का क्या स्टेटस है?
          </button>
          <button class="wa-chip" onclick="window.whatsappKisanBot.sendPreset('क्या मेरी ज़मीन पर हाई कोर्ट का स्टे है?')">
            💬 क्या मेरी ज़मीन पर कोर्ट स्टे है?
          </button>
          <button class="wa-chip" onclick="window.whatsappKisanBot.sendPreset('अवशेष भूमि (Residual Land) KCC प्रमाण-पत्र')">
            💬 अवशेष भूमि KCC लोन सर्टिफिकेट
          </button>
        </div>

        <!-- WhatsApp Input Footer -->
        <div class="whatsapp-footer">
          <input type="text" id="whatsapp-input-field" class="whatsapp-input" placeholder="सर्वे नंबर या सवाल यहाँ लिखें..." />
          <button id="whatsapp-send-btn" class="whatsapp-send-btn" onclick="window.whatsappKisanBot.handleSend()">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="#ffffff">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    // Enter key listener
    const input = overlay.querySelector("#whatsapp-input-field");
    if (input) {
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") this.handleSend();
      });
    }
  }

  bindEvents() {
    // Escape key closes modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen) {
        this.toggleModal();
      }
    });
  }

  sendPreset(text) {
    const input = document.getElementById("whatsapp-input-field");
    if (input) input.value = text;
    this.handleSend();
  }

  handleSend() {
    const input = document.getElementById("whatsapp-input-field");
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    input.value = "";
    this.appendMessage(text, "sent");

    // Show simulated typing indicator
    this.showTypingIndicator();

    setTimeout(() => {
      this.removeTypingIndicator();
      this.processQuery(text);
    }, 900);
  }

  appendMessage(text, type, audioText = null) {
    const container = document.getElementById("whatsapp-chat-messages");
    if (!container) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msgEl = document.createElement("div");
    msgEl.className = `whatsapp-msg msg-${type}`;

    let audioButtonHtml = "";
    if (type === "received" && audioText) {
      audioButtonHtml = `
        <button class="btn-wa-voice" onclick="window.whatsappKisanBot.speakText('${encodeURIComponent(audioText)}')" title="आवाज़ में सुनें (Voice)">
          🔊 बोलकर सुनाएं
        </button>
      `;
    }

    msgEl.innerHTML = `
      <div class="msg-bubble">
        <div class="msg-text">${text}</div>
        ${audioButtonHtml}
        <div class="msg-meta">
          <span class="msg-time">${timeStr}</span>
          ${type === "sent" ? '<span class="msg-check">✓✓</span>' : ''}
        </div>
      </div>
    `;

    container.appendChild(msgEl);
    container.scrollTop = container.scrollHeight;

    // Automatic speech when voice assistance call is active
    if (this.isCallActive && type === "received") {
      this.speakText(audioText || text.replace(/<[^>]*>?/gm, ' '));
    }
  }

  showTypingIndicator() {
    const container = document.getElementById("whatsapp-chat-messages");
    if (!container) return;

    const typingEl = document.createElement("div");
    typingEl.id = "whatsapp-typing-indicator";
    typingEl.className = "whatsapp-msg msg-received";
    typingEl.innerHTML = `
      <div class="msg-bubble typing-bubble">
        <span>धरती सहायक लिख रहे हैं</span>
        <div class="typing-dots">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;
    container.appendChild(typingEl);
    container.scrollTop = container.scrollHeight;
  }

  removeTypingIndicator() {
    const el = document.getElementById("whatsapp-typing-indicator");
    if (el) el.remove();
  }

  processQuery(query) {
    const cleanQ = query.toLowerCase();

    // Check specific survey numbers
    if (cleanQ.includes("187/2") || cleanQ.includes("187")) {
      const p = this.parcelsDB["187/2"];
      const replyHtml = `
        <strong>सर्वे नं. 187/2 (${p.taluk})</strong> — <strong>अवार्ड दिनांक:</strong> ${p.award_date}<br><br>
        • <strong>स्थिति:</strong> PFMS में <strong>${p.award_amount}</strong> स्वीकृत।<br>
        • <strong>बैंक क्रेडिट:</strong> ${p.bank_credit}<br>
        • <strong>अधिग्रहित भूमि:</strong> ${p.area_acquired}<br>
        • <strong>अवशेष शेष भूमि:</strong> ${p.residual_area}<br><br>
        🔗 <strong>अधिक जानकारी:</strong> <a href="#" onclick="if(window.kisanPortal) { window.kisanPortal.open('187/2'); window.whatsappKisanBot.toggleModal(); } return false;" style="color:#008069; font-weight:700;">dharti.gov.in/kisan/187-2</a>
      `;
      const voiceText = `सर्वे नंबर 187/2 देवनहल्ली। अवार्ड दिनांक 14 अगस्त 2026। स्थिति: पीएफएमएस में 18 लाख 42 हज़ार स्वीकृत। बैंक क्रेडिट प्रतीक्षारत।`;
      this.appendMessage(replyHtml, "received", voiceText);
      return;
    }

    if (cleanQ.includes("118/2a") || cleanQ.includes("118") || cleanQ.includes("स्टे") || cleanQ.includes("stay") || cleanQ.includes("कोर्ट")) {
      const p = this.parcelsDB["118/2a"];
      const replyHtml = `
        ⚠️ <strong>सर्वे नं. 118/2A (${p.taluk}) — न्यायिक स्थगन सूचना:</strong><br><br>
        • <strong>वाद संख्या:</strong> कर्नाटक उच्च न्यायालय WP 4021/2023 (वारिस उत्तराधिकार विवाद)<br>
        • <strong>कुल स्वीकृत राशि:</strong> ${p.award_amount}<br>
        • <strong>भुगतान स्थिति:</strong> धारा 3H(4) के तहत <strong>ज़िला न्यायालय एस्क्रो में पूर्णतः सुरक्षित</strong> जमा है।<br>
        • <strong>परामर्श:</strong> कोर्ट में आपसी सहमति या एस्क्रो आदेश प्राप्त होने पर राशि सीधे आपके खाते में जारी होगी।<br><br>
        🔗 <a href="#" onclick="if(window.kisanPortal) { window.kisanPortal.open('118/2A'); window.whatsappKisanBot.toggleModal(); } return false;" style="color:#008069; font-weight:700;">अदालती आदेश व साक्ष्य देखें ↗</a>
      `;
      const voiceText = `सर्वे नंबर 118/2A पर कर्नाटक उच्च न्यायालय का स्थगन आदेश सक्रिय है। 45 लाख रुपये की राशि जिला न्यायालय एस्क्रो खाते में सुरक्षित जमा है।`;
      this.appendMessage(replyHtml, "received", voiceText);
      return;
    }

    if (cleanQ.includes("residual") || cleanQ.includes("अवशेष") || cleanQ.includes("kcc") || cleanQ.includes("लोन")) {
      const replyHtml = `
        📄 <strong>अवशेष भूमि (Residual Land) KCC प्रमाण-पत्र:</strong><br><br>
        DHARTI स्वचालित रूप से अधिग्रहण के बाद बची हुई भूमि का 'हिस्सा-फणी' डिजिटल प्रमाण-पत्र जारी करता है।<br><br>
        ✓ यह प्रमाण-पत्र SBI, Canara Bank एवं नाबार्ड किसान क्रेडिट कार्ड (KCC) लोन हेतु 100% मान्य है।<br>
        ✓ तहसीलदार / CALA की डिजिटल सील व QR कोड युक्त।<br><br>
        👉 <button class="btn-action btn-primary" onclick="if(window.kisanPortal) { window.kisanPortal.open('116/1'); window.whatsappKisanBot.toggleModal(); }" style="padding:4px 10px; font-size:0.75rem; margin-top:4px;">प्रमाण-पत्र डाउनलोड करें</button>
      `;
      const voiceText = `अधिग्रहण के बाद बची हुई जमीन का डिजिटल अवशेष प्रमाण पत्र तैयार है जो किसान क्रेडिट कार्ड लोन के लिए पूर्णतः मान्य है।`;
      this.appendMessage(replyHtml, "received", voiceText);
      return;
    }

    // Default intelligent guidance
    const replyHtml = `
      📋 <strong>सत्यापन अनुरोध प्राप्त हुआ:</strong> "${query}"<br><br>
      सड़क परिवहन एवं राजमार्ग मंत्रालय (MoRTH) के रिकॉर्ड के अनुसार, कृपया अपना <strong>खसरा / सर्वे नंबर</strong> (उदा. <strong>187/2</strong> या <strong>118/2A</strong>) दर्ज करें।<br><br>
      टोल-फ्री हेल्पलाइन: <strong>1800-11-9988</strong> पर भी संपर्क कर सकते हैं।
    `;
    const voiceText = `कृपया अपना सही खसरा या सर्वे नंबर दर्ज करें, जैसे 187/2 या 118/2A।`;
    this.appendMessage(replyHtml, "received", voiceText);
  }

  toggleVoiceCall() {
    if (this.isCallActive) {
      this.endVoiceCall();
    } else {
      this.startVoiceCall();
    }
  }

  startVoiceCall() {
    this.isCallActive = true;
    this.callSeconds = 0;

    const callBtn = document.getElementById("wa-header-call-btn");
    if (callBtn) {
      callBtn.classList.add("wa-call-active");
      callBtn.setAttribute("title", "वॉइस कॉल समाप्त करें (End Call)");
    }

    const container = document.getElementById("whatsapp-chat-messages");
    if (container) {
      const callCard = document.createElement("div");
      callCard.id = "wa-active-call-msg";
      callCard.className = "whatsapp-msg msg-received wa-call-active-card";
      callCard.innerHTML = `
        <div class="msg-bubble" style="background: linear-gradient(135deg, #064e3b 0%, #022c22 100%); color: #ffffff; border: 1.5px solid #10b981; box-shadow: 0 4px 14px rgba(16, 185, 129, 0.35); padding: 12px 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 1.4rem; display: inline-block; animation: pulse-install 1s infinite alternate;">📞</span>
              <div>
                <div style="font-weight: 800; font-size: 0.88rem; color: #a7f3d0;">धरती किसान वॉइस सहायता कनेक्टेड</div>
                <div id="wa-call-status-timer" style="font-size: 0.74rem; color: #6ee7b7; font-weight: 600;">कॉल चालू • 00:01 • बोलकर पूछें (Listening...)</div>
              </div>
            </div>
            <button onclick="window.whatsappKisanBot.endVoiceCall()" style="background: #ef4444; color: #ffffff; border: none; border-radius: 20px; padding: 4px 12px; font-size: 0.72rem; font-weight: 800; cursor: pointer; box-shadow: 0 2px 6px rgba(239, 68, 68, 0.4);">कॉल समाप्त ✕</button>
          </div>
          <div style="font-size: 0.80rem; color: #e2e8f0; line-height: 1.45; border-top: 1px solid rgba(255, 255, 255, 0.15); padding-top: 6px;">
            🎙️ <em>वॉइस असिस्टेंट सक्रिय है। आप अपना <strong>सर्वे नंबर</strong> या <strong>मुआवजा स्थिति</strong> बोलकर पूछें अथवा नीचे दिए गए विकल्पों पर क्लिक करें।</em>
          </div>
        </div>
      `;
      container.appendChild(callCard);
      container.scrollTop = container.scrollHeight;
    }

    if (this.callTimerInterval) clearInterval(this.callTimerInterval);
    this.callTimerInterval = setInterval(() => {
      this.callSeconds++;
      const mins = String(Math.floor(this.callSeconds / 60)).padStart(2, '0');
      const secs = String(this.callSeconds % 60).padStart(2, '0');
      const timerEl = document.getElementById("wa-call-status-timer");
      if (timerEl) {
        timerEl.innerText = `कॉल चालू • ${mins}:${secs} • बोलकर पूछें (Listening...)`;
      }
    }, 1000);

    const greeting = "नमस्ते किसान भाई! मैं धरती किसान सहायता वॉइस असिस्टेंट हूँ। आपका स्वागत है। आप अपनी भूमि या मुआवजे के बारे में पूछ सकते हैं।";
    this.speakText(greeting);

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        this.recognition = new SpeechRec();
        this.recognition.lang = "hi-IN";
        this.recognition.interimResults = false;
        this.recognition.continuous = true;

        this.recognition.onresult = (e) => {
          if (!this.isCallActive) return;
          const transcript = e.results[e.results.length - 1][0].transcript.trim();
          if (transcript) {
            const inputField = document.getElementById("whatsapp-input-field");
            if (inputField) inputField.value = transcript;
            this.handleSend();
          }
        };

        this.recognition.onerror = (err) => {
          console.warn("[DHARTI Voice Bot] Speech recognition error:", err);
        };

        this.recognition.onend = () => {
          if (this.isCallActive && this.recognition) {
            try { this.recognition.start(); } catch (e) {}
          }
        };

        this.recognition.start();
      } catch (err) {
        console.warn("[DHARTI Voice Bot] Speech recognition start failed:", err);
      }
    }
  }

  endVoiceCall() {
    this.isCallActive = false;

    if (this.callTimerInterval) {
      clearInterval(this.callTimerInterval);
      this.callTimerInterval = null;
    }

    if (this.speechSynth) {
      this.speechSynth.cancel();
    }

    if (this.recognition) {
      try { this.recognition.stop(); } catch (e) {}
      this.recognition = null;
    }

    const callBtn = document.getElementById("wa-header-call-btn");
    if (callBtn) {
      callBtn.classList.remove("wa-call-active");
      callBtn.setAttribute("title", "वॉइस सहायता कॉल / Voice Assistance");
    }

    const timerEl = document.getElementById("wa-call-status-timer");
    if (timerEl) {
      const mins = String(Math.floor(this.callSeconds / 60)).padStart(2, '0');
      const secs = String(this.callSeconds % 60).padStart(2, '0');
      timerEl.innerText = `कॉल समाप्त • कुल समय ${mins}:${secs} (Call Ended)`;
      timerEl.style.color = "#f87171";
    }
  }

  speakText(encodedText) {
    if (!this.speechSynth) return;
    const text = decodeURIComponent(encodedText);

    this.speechSynth.cancel(); // Stop any ongoing speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    utterance.rate = 0.95;

    // Try finding Hindi voice
    const voices = this.speechSynth.getVoices();
    const hiVoice = voices.find(v => v.lang.includes("hi") || v.lang.includes("HI"));
    if (hiVoice) utterance.voice = hiVoice;

    this.speechSynth.speak(utterance);
  }
}

// Global instance
window.whatsappKisanBot = new WhatsAppKisanBot();
