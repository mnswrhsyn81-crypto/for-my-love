/* ==========================================================================
   إليكِ يا حبيبتي — Interactive Surprise Experience
   Rich Web Audio Sound Engine • Drag Key-to-Lock Physics • Canvas FX
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Curated Content — 9 Bespoke Poetic Arabic Letters + Final Apology
     ------------------------------------------------------------------------ */
  const CHAPTERS = [
    {
      id: 1,
      badge: "الرسالة الأولى",
      title: "خجلٌ مرسوم بالحنّاء",
      stamp: "الرسالة الأولى",
      img: "images/photo-1.jpg",
      caption: "دلعٌ يسرق القلب دون استئذان",
      heading: "يا لِهٰذهِ النظرة...",
      paragraphs: [
        "حين أرى يدكِ المسندة على خدّكِ بهذا الدلع الهادئ، وورود الحنّاء المرسومة على كفّيكِ كأنها تفتح ربيعاً خاصاً بكِ، أنسى كل ما كنتُ أريد قوله.",
        "ذاك الأزرق المنقوش ولمعة ساعتكِ الذهبية يزيدانكِ أناقة، لكن الأجمل من كل شيء هي تلك النظرة الجانبية التي تقول ألف حكاية ولا تملّ عيناي من تأمّلها."
      ],
      signature: "— مفتونٌ بتفاصيلكِ الصغيرة"
    },
    {
      id: 2,
      badge: "الرسالة الثانية",
      title: "شمسٌ تعرف طريقها",
      stamp: "الرسالة الثانية",
      img: "images/photo-2.jpg",
      caption: "هيبةُ الهدوء ودفء الضوء",
      heading: "الضوء اختار جبينكِ...",
      paragraphs: [
        "في عباءتكِ السوداء التي تحيط بكِ بكل هذا الوقار، لم تستطع الشمس أن تمرّ بصمت... فأرسلت خيطاً من نورها ليقبّل جبينكِ وكأنها تشهد بأنكِ أجمل مَن في المكان.",
        "وقلادة القلب الذهبية على صدركِ، وزهور الحنّاء على يديكِ، كلّها تفاصيل تقول لي إنني أحببتُ امرأةً تجمع بين الهيبة والرقة في لحظةٍ واحدة."
      ],
      signature: "— أنتِ نوري في كل يوم"
    },
    {
      id: 3,
      badge: "الرسالة الثالثة",
      title: "أول نور في الصباح",
      stamp: "الرسالة الثالثة",
      img: "images/photo-3.jpg",
      caption: "صباح الخير الذي يبدأ بكِ",
      heading: "أنتِ الصباح الحقيقي...",
      paragraphs: [
        "لا أحتاج إلى شمسٍ ولا قهوة حين أبدأ يومي بوجهكِ الصافي هذا... بلا تكلّف، بلا زينة، فقط جمالكِ الطبيعي الهادئ الذي يسبق النهار في إشراقه.",
        "عيونكِ وهي تطلّ عليّ مع كلمة «Morning» قادرة على أن تبدّل مزاج يومي كلّه، وتجعلني أبتسم كأن الدنيا بأسرها قد أصبحت لطيفة فجأة."
      ],
      signature: "— صباحي لا يكتمل إلا بكِ"
    },
    {
      id: 4,
      badge: "الرسالة الرابعة",
      title: "ضحكة الصيف في المرآة",
      stamp: "الرسالة الرابعة",
      img: "images/photo-4.jpg",
      caption: "عفويةُ اللون الأحمر والضفائر",
      heading: "كل الألوان تليق بكِ...",
      paragraphs: [
        "بالأحمر المشرق والضفائر المرتّبة التي تزيدكِ جاذبية، تبدين هنا وكأن الصيف بأكمله جمع أجمل ما فيه ووقف أمام مرآتكِ.",
        "أحبّ عفويتكِ هذه... طريقتكِ البسيطة في خطف أنفاسي دون حتى أن تحاولي. معكِ كل نسخةٍ منكِ أجمل من التي قبلها."
      ],
      signature: "— عاشقٌ لعفويتكِ"
    },
    {
      id: 5,
      badge: "الرسالة الخامسة",
      title: "زهرةٌ بين الزهور",
      stamp: "الرسالة الخامسة",
      img: "images/photo-5.jpg",
      caption: "بين الورود وخُضرة الشجر",
      heading: "المرآة لم تعكس ورداً... بل عكستكِ",
      paragraphs: [
        "تجمعين هنا بين خُضرة الشجر خلفكِ والورود الوردية أمامكِ، وشالكِ الأبيض الناعم الذي يلفّكِ برُقيٍّ يشبه السحاب.",
        "لكن صدّقيني... حتى الورود في أسفل الصورة تبدو خجولة أمام جمال عينيكِ ونقش الحنّاء الأسود الذي يزيّن أصابعكِ كتحفةٍ فنية."
      ],
      signature: "— أجمل وردةٍ في عيني"
    },
    {
      id: 6,
      badge: "الرسالة السادسة",
      title: "بريق الليل والحرير",
      stamp: "الرسالة السادسة",
      img: "images/photo-6.jpg",
      caption: "نعومة الوردي ولمعة النجوم",
      heading: "حين يسكت المساء ليسمعكِ...",
      paragraphs: [
        "في نعومة الحرير الوردي، وبين لمعان النجوم الصغيرة على هاتفكِ، وعقدكِ الرقيق الذي يلامس عنقكِ، يبدو جمالكِ وكأنه خُلق من قصيدةٍ هادئة.",
        "أكثر ما يأسرني هنا هو بريق عينيكِ الليلي... فيه هدوءٌ ساحرٌ وجاذبية تجعلني أتمنى لو أستطيع إيقاف الزمن عند هذه اللقطة فقط لأظلّ أتأملكِ."
      ],
      signature: "— نجمتي التي لا تغيب"
    },
    {
      id: 7,
      badge: "الرسالة السابعة",
      title: "هيبةُ ملكة",
      stamp: "الرسالة السابعة",
      img: "images/photo-7.jpg",
      caption: "الأخضر والذهب... ووقار لا يُشبه أحداً",
      heading: "ملكةٌ بلا تاج...",
      paragraphs: [
        "هنا لا أرى مجرّد إطلالةٍ جميلة، بل أرى ملكةً تعرف قيمتها تماماً... الأخضر والذهب والربطة الأنيقة، والأساور التي تلمع مع كل حركةٍ من يدكِ.",
        "حتى حين تلتفتين بنظرةٍ جانبية ولا تنظرين إلى العدسة، تملئين المكان حضوراً وهيبة... وأشعر بفخرٍ لا يوصف لأن قلبي اختاركِ أنتِ من بين نساء الأرض كلّهن."
      ],
      signature: "— تاج رأسي وفخري"
    },
    {
      id: 8,
      badge: "الرسالة الثامنة",
      title: "أدفأ بيتٍ على ضوء الشموع",
      stamp: "الرسالة الثامنة",
      img: "images/photo-8.jpg",
      caption: "أبيض وأسود... ومشاعر حقيقية جداً",
      heading: "هنا حيث يهدأ قلبي تماماً...",
      paragraphs: [
        "من بين كل الصور في العالم، هذه من أقربها إلى روحي... بالأبيض والأسود، والشموع الصغيرة تضيء الخلفية، ونحن نضع أقنعةً تضحكنا، لكن الحقيقة في عينيكِ كانت أصدق من كل كلام.",
        "الطريقة التي تميلين بها في حضني وتنظرين بها إليّ... هي أدفأ بيتٍ عرفته في حياتي. لا أريد أن أخسر هذا الأمان أبداً."
      ],
      signature: "— دِفئي وأماني معكِ"
    },
    {
      id: 9,
      badge: "الرسالة التاسعة",
      title: "حين عادت الألوان لحكايتنا",
      stamp: "الرسالة التاسعة",
      img: "images/photo-9.jpg",
      caption: "معكِ... كل لحظة بسيطة تصبح حياة",
      heading: "ومعكِ تعود الألوان دائماً...",
      paragraphs: [
        "وهذه نفس اللحظة لكن بألوانها الدافئة... كأنني أريد أن أقول لكِ إن الحياة معكِ تختلف تماماً: تمنحين حتى أبسط ليالينا لوناً وبهجة وضحكة لا تُنسى.",
        "انظري إلى قربنا هنا يا حبيبتي... هذا ما أنتمي إليه، وهذا ما أقاتل بقلبي كي يبقى. تبقّت لكِ رسالةٌ واحدة فقط... افتحيها بقلبكِ."
      ],
      signature: "— والآن... إلى رسالتي الأخيرة"
    },
    {
      id: 10,
      isFinale: true,
      badge: "الرسالة الأخيرة",
      title: "من أعماق قلبي لكِ...",
      stamp: "مفتاح قلبي"
    }
  ];

  const ARABIC_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  const toAr = (n) => String(n).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)]);

  /* ------------------------------------------------------------------------
     2. Web Audio API — Romantic Music Box & Foley Sound Engine
     ------------------------------------------------------------------------ */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.reverbSend = null;
      this.musicGain = null;
      this.enabled = true;
      this.unlocked = false;
      this.bgTimer = null;
      this.chordIndex = 0;
      this.stepIndex = 0;
      this.lastSparkleAt = 0;
      this.lastNearAt = 0;
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? 0.85 : 0;
      this.master.connect(this.ctx.destination);

      // Soft algorithmic stereo reverb (impulse response)
      const convolver = this.ctx.createConvolver();
      convolver.buffer = this._createReverbImpulse(2.6, 2.5);
      const reverbGain = this.ctx.createGain();
      reverbGain.gain.value = 0.36;
      convolver.connect(reverbGain);
      reverbGain.connect(this.master);
      this.reverbSend = convolver;

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.24;
      this.musicGain.connect(this.master);
      this.musicGain.connect(this.reverbSend);
    }

    _createReverbImpulse(duration, decay) {
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * duration);
      const impulse = this.ctx.createBuffer(2, length, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
        }
      }
      return impulse;
    }

    async unlock() {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        try {
          await this.ctx.resume();
        } catch (_) {}
      }
      this.unlocked = true;
      if (this.enabled && !this.bgTimer) {
        this.startMusicBox();
      }
    }

    toggle() {
      this.enabled = !this.enabled;
      this.init();
      if (this.ctx && this.master) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(this.enabled ? 0.85 : 0, now, 0.08);
      }
      if (this.enabled) {
        this.unlock();
        this.playBell(784, 0.14, 0.9);
      }
      return this.enabled;
    }

    // Lush D-major romantic music-box progression (Dmaj7 - Bm7 - Gmaj7 - A6/9)
    startMusicBox() {
      if (this.bgTimer) return;
      const chords = [
        [293.66, 369.99, 440.0, 554.37, 659.25], // Dmaj9
        [246.94, 369.99, 440.0, 493.88, 587.33], // Bm7
        [196.0, 293.66, 369.99, 493.88, 587.33], // Gmaj7
        [220.0, 329.63, 369.99, 493.88, 659.25]  // A6/9
      ];
      const pattern = [0, 2, 3, 4, 2, 1, 3, 4];

      this.bgTimer = window.setInterval(() => {
        if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
        const chord = chords[this.chordIndex];
        const notePos = pattern[this.stepIndex];
        const freq = chord[notePos];

        // Bass warmth on beat 1
        if (this.stepIndex === 0) {
          this._playPadNote(chord[0] * 0.5, 0.09, 4.4);
          this._playPadNote(chord[1] * 0.5, 0.06, 4.2);
        }

        // Delicate music-box tine pluck
        this._playMusicBoxNote(freq, this.stepIndex === 0 ? 0.15 : 0.105, 2.3);

        // Occasional high fairy shimmer
        if (this.stepIndex === 3 || this.stepIndex === 7) {
          this._playMusicBoxNote(freq * 2, 0.045, 1.8);
        }

        this.stepIndex++;
        if (this.stepIndex >= pattern.length) {
          this.stepIndex = 0;
          this.chordIndex = (this.chordIndex + 1) % chords.length;
        }
      }, 640);
    }

    _playPadNote(freq, gainLevel, duration) {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(480, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainLevel, now + 0.65);
      g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.musicGain);
      osc.start(now);
      osc.stop(now + duration + 0.1);
    }

    _playMusicBoxNote(freq, gainLevel, duration) {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const over = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      const overG = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      over.type = "triangle";
      over.frequency.setValueAtTime(freq * 2.002, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainLevel, now + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      overG.gain.setValueAtTime(0.0001, now);
      overG.gain.linearRampToValueAtTime(gainLevel * 0.18, now + 0.008);
      overG.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.45);

      osc.connect(g);
      over.connect(overG);
      overG.connect(g);
      g.connect(this.musicGain);

      osc.start(now);
      over.start(now);
      osc.stop(now + duration + 0.05);
      over.stop(now + duration * 0.5 + 0.05);
    }

    playBell(freq, vol = 0.16, dur = 1.4, delay = 0) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const g = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      harm.type = "sine";
      harm.frequency.setValueAtTime(freq * 2.756, now);

      const hGain = this.ctx.createGain();
      hGain.gain.value = 0.14;

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(g);
      harm.connect(hGain);
      hGain.connect(g);
      g.connect(this.master);
      g.connect(this.reverbSend);

      osc.start(now);
      harm.start(now);
      osc.stop(now + dur + 0.05);
      harm.stop(now + dur * 0.6 + 0.05);
    }

    playKeyPickup() {
      this.unlock();
      if (!this.enabled || !this.ctx) return;
      // Golden key tinkling chime
      this.playBell(1318.5, 0.12, 0.45, 0);
      this.playBell(1760.0, 0.09, 0.55, 0.05);
    }

    playDragSparkle() {
      if (!this.enabled || !this.ctx) return;
      const nowMs = performance.now();
      if (nowMs - this.lastSparkleAt < 135) return;
      this.lastSparkleAt = nowMs;
      const scale = [1174.66, 1318.51, 1479.98, 1760.0, 1975.53, 2349.32];
      const f = scale[Math.floor(Math.random() * scale.length)];
      this.playBell(f, 0.032, 0.48, 0);
    }

    playLockNear() {
      if (!this.enabled || !this.ctx) return;
      const nowMs = performance.now();
      if (nowMs - this.lastNearAt < 520) return;
      this.lastNearAt = nowMs;
      this.playBell(587.33, 0.075, 0.65, 0);
    }

    playKeyReturn() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.24);
      g.gain.setValueAtTime(0.06, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.28);
    }

    // Metallic brass key sliding into the barrel + solid seat clink
    playKeyInsert() {
      if (!this.enabled || !this.ctx) return;
      // Smooth brass slide scrape
      this._playNoiseBurst(0.16, 1750, 2.4, 0.085, 0, 2950);
      // Crisp pin push clicks while seating
      this._playNoiseBurst(0.025, 2900, 5.0, 0.09, 0.06);
      this._playNoiseBurst(0.032, 3400, 4.5, 0.12, 0.12);
      // Solid seat metal clink
      const now = this.ctx.currentTime + 0.17;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1180, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.055);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.085);
    }

    // Brass pin-tumbler resistance ticks as the cylinder rotates
    playKeyTurnClicks() {
      if (!this.enabled || !this.ctx) return;
      this._playNoiseBurst(0.026, 2350, 4.2, 0.11, 0);
      this._playNoiseBurst(0.09, 1600, 2.6, 0.055, 0.05, 2500);
      this._playNoiseBurst(0.03, 2850, 4.5, 0.125, 0.18);
      this._playNoiseBurst(0.035, 3150, 4.0, 0.11, 0.30);
    }

    // Heavy latch snap + body thunk + spring-loaded brass shackle release
    playShacklePop() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;

      // Low-mid lock body thunk
      const thunk = this.ctx.createOscillator();
      const thunkG = this.ctx.createGain();
      thunk.type = "sine";
      thunk.frequency.setValueAtTime(210, now);
      thunk.frequency.exponentialRampToValueAtTime(68, now + 0.09);
      thunkG.gain.setValueAtTime(0.0001, now);
      thunkG.gain.linearRampToValueAtTime(0.24, now + 0.006);
      thunkG.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      thunk.connect(thunkG);
      thunkG.connect(this.master);
      thunk.start(now);
      thunk.stop(now + 0.12);

      // Sharp metallic latch clack + spring slide
      this._playNoiseBurst(0.055, 3600, 2.2, 0.22, 0.004);
      this._playNoiseBurst(0.095, 2400, 2.8, 0.12, 0.045, 4200);

      // Resonant brass shackle ring/ping
      const ring = this.ctx.createOscillator();
      const ringOver = this.ctx.createOscillator();
      const ringG = this.ctx.createGain();
      ring.type = "triangle";
      ring.frequency.setValueAtTime(560, now + 0.015);
      ring.frequency.exponentialRampToValueAtTime(920, now + 0.13);
      ringOver.type = "sine";
      ringOver.frequency.setValueAtTime(1680, now + 0.015);
      ringOver.frequency.exponentialRampToValueAtTime(1240, now + 0.22);
      ringG.gain.setValueAtTime(0.0001, now + 0.015);
      ringG.gain.linearRampToValueAtTime(0.16, now + 0.025);
      ringG.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
      ring.connect(ringG);
      ringOver.connect(ringG);
      ringG.connect(this.master);
      ringG.connect(this.reverbSend);
      ring.start(now + 0.015);
      ringOver.start(now + 0.015);
      ring.stop(now + 0.52);
      ringOver.stop(now + 0.52);
    }

    // Crisp mechanical brass lock click + latch pop
    playLockUnlock() {
      this.playKeyInsert();
      window.setTimeout(() => this.playShacklePop(), 220);
    }

    // Parchment paper rustle + ascending magical harp glissando
    playEnvelopeOpen(isFinale = false) {
      if (!this.enabled || !this.ctx) return;
      // Soft paper swoosh
      this._playNoiseBurst(0.58, 950, 0.9, 0.12, 0.15, 2400);

      // Ascending romantic glissando
      const notes = isFinale
        ? [293.66, 369.99, 440, 554.37, 587.33, 739.99, 880, 1108.73, 1174.66, 1479.98]
        : [587.33, 739.99, 880.0, 1108.73, 1174.66, 1318.51, 1479.98];

      notes.forEach((n, i) => {
        this.playBell(n, isFinale ? 0.14 : 0.115, isFinale ? 2.4 : 1.75, 0.12 + i * 0.068);
      });

      if (isFinale) {
        // Deep emotional warm chord bloom
        [146.83, 220, 293.66, 369.99].forEach((n) => {
          this._playPadNote(n, 0.12, 4.8);
        });
      }
    }

    playPageTurn() {
      if (!this.enabled || !this.ctx) return;
      this._playNoiseBurst(0.32, 1250, 1.1, 0.08, 0, 750);
      this.playBell(659.25, 0.07, 0.75, 0.04);
    }

    playCelebration() {
      if (!this.enabled || !this.ctx) return;
      const arpeggio = [
        587.33, 739.99, 880, 1174.66,
        659.25, 880, 1108.73, 1318.51,
        739.99, 987.77, 1174.66, 1479.98, 1760
      ];
      arpeggio.forEach((n, i) => {
        this.playBell(n, 0.13, 2.2, i * 0.08);
      });
    }

    _playNoiseBurst(duration, startFreq, q, volume, delay = 0, endFreq = null) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const bufSize = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        // Soft pink-ish filter
        data[i] = (lastOut + 0.06 * white) / 1.06;
        lastOut = data[i];
        data[i] *= 3.0;
      }

      const src = this.ctx.createBufferSource();
      src.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(startFreq, now);
      if (endFreq) {
        filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      }
      filter.Q.value = q;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(volume, now + duration * 0.18);
      g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(filter);
      filter.connect(g);
      g.connect(this.master);
      g.connect(this.reverbSend);

      src.start(now);
      src.stop(now + duration + 0.05);
    }
  }

  /* ------------------------------------------------------------------------
     3. Dual Canvas Visual FX (Candlelit Motes, Sparkle Trail, Burst, Petals)
     ------------------------------------------------------------------------ */
  class VisualFX {
    constructor(ambientEl, fxEl) {
      this.ambientCanvas = ambientEl;
      this.fxCanvas = fxEl;
      this.aCtx = ambientEl.getContext("2d");
      this.fCtx = fxEl.getContext("2d");
      this.width = 0;
      this.height = 0;
      this.motes = [];
      this.particles = [];
      this.petals = [];
      this.resize();
      window.addEventListener("resize", () => this.resize());
      this._seedMotes();
      this._loop();
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      [this.ambientCanvas, this.fxCanvas].forEach((c) => {
        c.width = Math.floor(this.width * dpr);
        c.height = Math.floor(this.height * dpr);
        c.style.width = `${this.width}px`;
        c.style.height = `${this.height}px`;
      });
      this.aCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    _seedMotes() {
      this.motes = [];
      const count = Math.min(48, Math.floor((this.width * this.height) / 24000) + 18);
      for (let i = 0; i < count; i++) {
        this.motes.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: Math.random() * 2.2 + 0.7,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -(Math.random() * 0.28 + 0.08),
          alpha: Math.random() * 0.55 + 0.15,
          phase: Math.random() * Math.PI * 2,
          gold: Math.random() > 0.25
        });
      }
    }

    spawnTrail(x, y) {
      for (let i = 0; i < 2; i++) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1 - 0.35,
          size: Math.random() * 3.8 + 1.5,
          life: 1,
          decay: 0.025 + Math.random() * 0.02,
          kind: Math.random() > 0.3 ? "star" : "dot",
          color: Math.random() > 0.35 ? "#fae8b4" : "#f2c078",
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.12
        });
      }
    }

    spawnUnlockBurst(x, y, isFinale = false) {
      const count = isFinale ? 88 : 58;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = (Math.random() * 5.8 + 1.6) * (isFinale ? 1.2 : 1);
        const roll = Math.random();
        const kind = roll > 0.72 ? "heart" : roll > 0.35 ? "star" : "dot";
        const palette = isFinale
          ? ["#fff2c6", "#f0c36d", "#e36378", "#f7a3b2", "#ffd98c"]
          : ["#fff3cf", "#e7bf6e", "#f7dc9b", "#e87e8f"];
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.4,
          size: kind === "heart" ? Math.random() * 7 + 5 : Math.random() * 5.2 + 2.2,
          life: 1,
          decay: 0.009 + Math.random() * 0.011,
          gravity: 0.055,
          kind,
          color: palette[Math.floor(Math.random() * palette.length)],
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.1
        });
      }
    }

    spawnPetalShower(count = 26) {
      const colors = ["#b83247", "#d96478", "#f2b6c0", "#8e1f30", "#e6c382"];
      for (let i = 0; i < count; i++) {
        this.petals.push({
          x: Math.random() * this.width,
          y: -20 - Math.random() * this.height * 0.55,
          vx: (Math.random() - 0.5) * 1.4,
          vy: 1.3 + Math.random() * 1.8,
          size: 7 + Math.random() * 8,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.05,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.02 + Math.random() * 0.025,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 0.78 + Math.random() * 0.22
        });
      }
    }

    _drawStar(ctx, x, y, r, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.34), Math.sin(a + Math.PI / 4) * (r * 0.34));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _drawHeart(ctx, x, y, size, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      const s = size / 12;
      ctx.scale(s, s);
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.bezierCurveTo(-12, -5, -10, -14, 0, -7);
      ctx.bezierCurveTo(10, -14, 12, -5, 0, 4);
      ctx.fill();
      ctx.restore();
    }

    _drawPetal(ctx, p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.3, p.size * 0.7, p.size * 0.9, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.9, -p.size * 0.9, -p.size * 0.3, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }

    _loop() {
      // Ambient candlelit dust motes
      this.aCtx.clearRect(0, 0, this.width, this.height);
      const t = performance.now() * 0.001;
      for (const m of this.motes) {
        m.x += m.vx + Math.sin(t + m.phase) * 0.08;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = this.height + 10;
          m.x = Math.random() * this.width;
        }
        if (m.x < -10) m.x = this.width + 10;
        if (m.x > this.width + 10) m.x = -10;
        const twinkle = 0.55 + 0.45 * Math.sin(t * 1.9 + m.phase);
        this.aCtx.globalAlpha = m.alpha * twinkle;
        this.aCtx.fillStyle = m.gold ? "#f6dd9c" : "#e88a9a";
        this.aCtx.beginPath();
        this.aCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        this.aCtx.fill();
      }
      this.aCtx.globalAlpha = 1;

      // Foreground FX layer
      this.fCtx.clearRect(0, 0, this.width, this.height);

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.gravity) p.vy += p.gravity;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.life -= p.decay;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        this.fCtx.globalAlpha = Math.max(0, p.life);
        this.fCtx.fillStyle = p.color;
        if (p.kind === "star") {
          this._drawStar(this.fCtx, p.x, p.y, p.size, p.rot);
        } else if (p.kind === "heart") {
          this._drawHeart(this.fCtx, p.x, p.y, p.size, p.rot);
        } else {
          this.fCtx.beginPath();
          this.fCtx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
          this.fCtx.fill();
        }
      }

      for (let i = this.petals.length - 1; i >= 0; i--) {
        const p = this.petals[i];
        p.swayPhase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 1.1;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > this.height + 30) {
          this.petals.splice(i, 1);
          continue;
        }
        this._drawPetal(this.fCtx, p);
      }

      this.fCtx.globalAlpha = 1;
      requestAnimationFrame(() => this._loop());
    }
  }

  /* ------------------------------------------------------------------------
     4. Application State & DOM References
     ------------------------------------------------------------------------ */
  const sound = new SoundEngine();
  const fx = new VisualFX(
    document.getElementById("ambientCanvas"),
    document.getElementById("fxCanvas")
  );

  const el = {
    soundToggle: document.getElementById("soundToggle"),
    progressWrap: document.getElementById("progressWrap"),
    progressDots: document.getElementById("progressDots"),
    progressText: document.getElementById("progressText"),
    galleryQuickBtn: document.getElementById("galleryQuickBtn"),
    unlockFlash: document.getElementById("unlockFlash"),

    screenGate: document.getElementById("screenGate"),
    gateForm: document.getElementById("gateForm"),
    gateInputWrap: document.getElementById("gateInputWrap"),
    gateInput: document.getElementById("gateInput"),
    gateError: document.getElementById("gateError"),
    gateSubmitBtn: document.getElementById("gateSubmitBtn"),

    screenIntro: document.getElementById("screenIntro"),
    screenChapter: document.getElementById("screenChapter"),
    screenGallery: document.getElementById("screenGallery"),

    startBtn: document.getElementById("startBtn"),

    chapterBadge: document.getElementById("chapterBadge"),
    chapterTitle: document.getElementById("chapterTitle"),

    envelopeStage: document.getElementById("envelopeStage"),
    envelopeWrap: document.getElementById("envelopeWrap"),
    envStampText: document.getElementById("envStampText"),
    peekImg: document.getElementById("peekImg"),
    lockTarget: document.getElementById("lockTarget"),
    padlock: document.getElementById("padlock"),
    padlockCylinder: document.getElementById("padlockCylinder"),
    draggableKey: document.getElementById("draggableKey"),
    keyInstruction: document.getElementById("keyInstruction"),

    revealedCard: document.getElementById("revealedCard"),
    polaroidBtn: document.getElementById("polaroidBtn"),
    revealedImg: document.getElementById("revealedImg"),
    polaroidCaption: document.getElementById("polaroidCaption"),
    letterNumber: document.getElementById("letterNumber"),
    letterHeading: document.getElementById("letterHeading"),
    letterBody: document.getElementById("letterBody"),
    letterSignature: document.getElementById("letterSignature"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    nextBtnText: document.getElementById("nextBtnText"),

    revealedFinale: document.getElementById("revealedFinale"),
    finaleActions: document.getElementById("finaleActions"),
    forgiveBtn: document.getElementById("forgiveBtn"),
    thinkBtn: document.getElementById("thinkBtn"),
    finaleResponse: document.getElementById("finaleResponse"),
    openGalleryBtn: document.getElementById("openGalleryBtn"),
    replayBtn: document.getElementById("replayBtn"),

    galleryGrid: document.getElementById("galleryGrid"),
    closeGalleryBtn: document.getElementById("closeGalleryBtn"),

    lightbox: document.getElementById("lightbox"),
    lightboxClose: document.getElementById("lightboxClose"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxCaption: document.getElementById("lightboxCaption")
  };

  let currentIndex = 0; // 0..9 (0..8 photo letters, 9 finale apology)
  const unlockedSet = new Set();
  let isUnlocking = false;
  let keySelected = false;

  // Preload photos softly so envelope reveals are instant and crisp
  function preloadImages() {
    CHAPTERS.forEach((ch) => {
      if (ch.img) {
        const i = new Image();
        i.src = ch.img;
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Screen Transitions & Progress Dots
     ------------------------------------------------------------------------ */
  function showScreen(target) {
    [el.screenGate, el.screenIntro, el.screenChapter, el.screenGallery].forEach((s) => {
      if (!s) return;
      if (s === target) {
        s.classList.remove("exiting");
        s.classList.add("active");
      } else {
        s.classList.remove("active");
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildProgressDots() {
    el.progressDots.innerHTML = "";
    CHAPTERS.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "progress-dot" + (ch.isFinale ? " finale-dot" : "");
      btn.setAttribute("aria-label", ch.badge);
      btn.title = ch.badge;
      btn.addEventListener("click", () => {
        if (idx === currentIndex) return;
        if (unlockedSet.has(idx) || idx <= maxReachableIndex()) {
          sound.playPageTurn();
          loadChapter(idx);
          showScreen(el.screenChapter);
        }
      });
      el.progressDots.appendChild(btn);
    });
  }

  function maxReachableIndex() {
    let max = 0;
    for (let i = 0; i < CHAPTERS.length; i++) {
      if (unlockedSet.has(i)) max = Math.min(i + 1, CHAPTERS.length - 1);
    }
    return max;
  }

  function updateProgressUI() {
    const ch = CHAPTERS[currentIndex];
    const dots = el.progressDots.querySelectorAll(".progress-dot");
    const maxReach = maxReachableIndex();

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
      dot.classList.toggle("unlocked", unlockedSet.has(i));
      dot.disabled = !(unlockedSet.has(i) || i <= maxReach);
    });

    el.progressText.textContent = ch.isFinale
      ? "الرسالة الأخيرة ♡"
      : `الرسالة ${toAr(currentIndex + 1)} من ٩`;

    // Show quick gallery button once at least 1 photo is unlocked
    const photoUnlockedCount = [...unlockedSet].filter((i) => i < 9).length;
    el.galleryQuickBtn.hidden = photoUnlockedCount === 0;
  }

  /* ------------------------------------------------------------------------
     6. Chapter Rendering (Locked Envelope vs Revealed Letter)
     ------------------------------------------------------------------------ */
  let unlockTimers = [];
  function clearUnlockTimers() {
    while (unlockTimers.length) {
      window.clearTimeout(unlockTimers.pop());
    }
  }
  function scheduleUnlock(fn, delay) {
    unlockTimers.push(window.setTimeout(fn, delay));
  }

  function loadChapter(index) {
    clearUnlockTimers();
    currentIndex = index;
    isUnlocking = false;
    keySelected = false;

    const ch = CHAPTERS[index];
    el.chapterBadge.textContent = ch.badge;
    el.chapterTitle.textContent = ch.title;

    el.envelopeWrap.classList.toggle("is-finale", Boolean(ch.isFinale));
    el.envelopeWrap.classList.remove(
      "is-dragging",
      "is-near",
      "is-key-seating",
      "is-key-turning",
      "is-unlocking",
      "is-opening"
    );
    if (el.padlockCylinder) {
      el.padlockCylinder.classList.remove("is-tension", "is-turned");
    }
    el.envStampText.textContent = ch.stamp || "إلى حبيبتي";

    // Reset draggable key transform & state
    resetKeyVisual(false);

    if (ch.img) {
      el.peekImg.src = ch.img;
      el.peekImg.alt = ch.title;
    } else {
      el.peekImg.removeAttribute("src");
      el.peekImg.alt = "";
    }

    el.keyInstruction.innerHTML = ch.isFinale
      ? '<span class="inst-pulse" aria-hidden="true"></span>اسحبي مفتاح قلبي إلى القفل لفتح الرسالة الأخيرة'
      : '<span class="inst-pulse" aria-hidden="true"></span>اسحبي المفتاح إلى القفل لفتح الظرف';

    // If already unlocked earlier, show revealed card immediately
    if (unlockedSet.has(index)) {
      el.envelopeStage.hidden = true;
      el.envelopeStage.classList.remove("fading-out");
      renderRevealedContent(ch, index);
    } else {
      el.revealedCard.hidden = true;
      el.revealedFinale.hidden = true;
      el.envelopeStage.hidden = false;
      el.envelopeStage.classList.remove("fading-out");
    }

    updateProgressUI();
  }

  function renderRevealedContent(ch, index) {
    if (ch.isFinale) {
      el.revealedCard.hidden = true;
      el.revealedFinale.hidden = false;
      return;
    }

    el.revealedFinale.hidden = true;
    el.revealedCard.hidden = false;

    // Force fresh stagger animation
    el.revealedCard.style.animation = "none";
    void el.revealedCard.offsetWidth;
    el.revealedCard.style.animation = "";

    el.revealedImg.src = ch.img;
    el.revealedImg.alt = ch.title;
    el.polaroidCaption.textContent = ch.caption;
    el.letterNumber.textContent = `${String(index + 1).padStart(2, "0")} / 09`;
    el.letterHeading.textContent = ch.heading;
    el.letterSignature.textContent = ch.signature;

    el.letterBody.innerHTML = "";
    ch.paragraphs.forEach((txt) => {
      const p = document.createElement("p");
      p.textContent = txt;
      el.letterBody.appendChild(p);
    });

    el.prevBtn.disabled = index === 0;
    if (index === 8) {
      el.nextBtnText.textContent = "رسالتي الأخيرة لكِ ♡";
    } else {
      el.nextBtnText.textContent = "الرسالة التالية";
    }
  }

  /* ------------------------------------------------------------------------
     7. Key-to-Lock Drag & Drop Physics (Pointer Events + Tap Fallback)
     ------------------------------------------------------------------------ */
  let dragState = {
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    moved: 0,
    baseRect: null,
    nearLock: false
  };

  function resetKeyVisual(animated = true) {
    el.draggableKey.classList.remove(
      "is-dragging",
      "is-snapping",
      "is-aligning",
      "is-inserting",
      "is-seated",
      "is-turning-tension",
      "is-turning",
      "is-releasing",
      "is-selected"
    );
    el.draggableKey.style.opacity = "";
    if (animated) {
      el.draggableKey.classList.add("is-returning");
      el.draggableKey.style.transform = "translate3d(0px, 0px, 0px) rotate(-14deg)";
      window.setTimeout(() => {
        el.draggableKey.classList.remove("is-returning");
        el.draggableKey.style.transform = "";
      }, 540);
    } else {
      el.draggableKey.classList.remove("is-returning");
      el.draggableKey.style.transform = "";
    }
  }

  function getLockCenter() {
    const r = el.lockTarget.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, radius: Math.max(r.width, r.height) * 0.88 };
  }

  function getKeyTipPoint() {
    const r = el.draggableKey.getBoundingClientRect();
    // Since key is rotated pointing slightly toward lock, center works accurately for touch feel
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  el.draggableKey.addEventListener("pointerdown", (e) => {
    if (isUnlocking || el.envelopeStage.hidden) return;
    e.preventDefault();
    sound.playKeyPickup();
    if (navigator.vibrate) navigator.vibrate(10);

    dragState.active = true;
    dragState.pointerId = e.pointerId;
    dragState.startX = e.clientX;
    dragState.startY = e.clientY;
    dragState.moved = 0;
    dragState.nearLock = false;
    dragState.baseRect = el.draggableKey.getBoundingClientRect();

    el.draggableKey.setPointerCapture(e.pointerId);
    el.draggableKey.classList.remove("is-returning");
    el.draggableKey.classList.add("is-dragging");
    el.envelopeWrap.classList.add("is-dragging");
  });

  el.draggableKey.addEventListener("pointermove", (e) => {
    if (!dragState.active || e.pointerId !== dragState.pointerId) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;
    dragState.moved = Math.hypot(dx, dy);

    // Smoothly tilt the key upward as it moves toward the lock
    const lock = getLockCenter();
    const keyX = dragState.baseRect.left + dragState.baseRect.width / 2 + dx;
    const keyY = dragState.baseRect.top + dragState.baseRect.height / 2 + dy;
    const angleRad = Math.atan2(lock.y - keyY, lock.x - keyX);
    const angleDeg = (angleRad * 180) / Math.PI;
    const dist = Math.hypot(lock.x - keyX, lock.y - keyY);

    el.draggableKey.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${angleDeg}deg) scale(${dist < lock.radius * 1.45 ? 1.08 : 1.02})`;

    // Golden magic dust trail while dragging
    if (dragState.moved > 6) {
      fx.spawnTrail(keyX, keyY);
      sound.playDragSparkle();
    }

    const isNear = dist < lock.radius * 1.35;
    if (isNear !== dragState.nearLock) {
      dragState.nearLock = isNear;
      el.envelopeWrap.classList.toggle("is-near", isNear);
      if (isNear) {
        sound.playLockNear();
        if (navigator.vibrate) navigator.vibrate(14);
      }
    }
  });

  function finishDrag(e) {
    if (!dragState.active || (e.pointerId !== undefined && e.pointerId !== dragState.pointerId)) return;
    const wasTap = dragState.moved < 10;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;

    dragState.active = false;
    el.draggableKey.classList.remove("is-dragging");
    el.envelopeWrap.classList.remove("is-dragging", "is-near");

    try {
      if (el.draggableKey.hasPointerCapture(e.pointerId)) {
        el.draggableKey.releasePointerCapture(e.pointerId);
      }
    } catch (_) {}

    const lock = getLockCenter();
    const keyX = dragState.baseRect.left + dragState.baseRect.width / 2 + dx;
    const keyY = dragState.baseRect.top + dragState.baseRect.height / 2 + dy;
    const dist = Math.hypot(lock.x - keyX, lock.y - keyY);

    if (dist < lock.radius * 1.35) {
      triggerUnlockSequence(dx, dy);
    } else if (wasTap) {
      // Gentle accessibility fallback: tap key then tap lock
      keySelected = true;
      el.draggableKey.classList.add("is-selected");
      el.keyInstruction.innerHTML =
        '<span class="inst-pulse" aria-hidden="true"></span>والآن اضغطي على القفل (أو اسحبي المفتاح إليه)';
    } else {
      sound.playKeyReturn();
      resetKeyVisual(true);
    }
  }

  el.draggableKey.addEventListener("pointerup", finishDrag);
  el.draggableKey.addEventListener("pointercancel", finishDrag);

  // Tap-lock fallback if key was selected (or double-helpful keyboard Enter)
  el.lockTarget.addEventListener("click", () => {
    if (isUnlocking || el.envelopeStage.hidden) return;
    if (keySelected) {
      keySelected = false;
      triggerUnlockSequence(0, 0);
    } else {
      // Friendly wiggle hinting to drag the key
      sound.playLockNear();
      el.envelopeWrap.classList.add("is-near");
      window.setTimeout(() => el.envelopeWrap.classList.remove("is-near"), 420);
    }
  });

  el.draggableKey.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!isUnlocking) triggerUnlockSequence(0, 0);
    }
  });

  function getKeyholeCenter() {
    if (el.padlock) {
      const pr = el.padlock.getBoundingClientRect();
      return {
        x: pr.left + pr.width * (48 / 96),
        y: pr.top + pr.height * (72 / 112)
      };
    }
    const lock = getLockCenter();
    return { x: lock.x, y: lock.y };
  }

  /* ------------------------------------------------------------------------
     8. Realistic Multi-Stage Mechanical Unlock Choreography
     ------------------------------------------------------------------------ */
  function triggerUnlockSequence() {
    if (isUnlocking) return;
    isUnlocking = true;
    clearUnlockTimers();

    const ch = CHAPTERS[currentIndex];
    const isFinale = Boolean(ch.isFinale);

    // Exact resting center of the key inside its cushion
    const cushion = el.draggableKey.parentElement;
    const cushionRect = cushion.getBoundingClientRect();
    const cushionPadTop = parseFloat(window.getComputedStyle(cushion).paddingTop) || 14;
    const keyW = el.draggableKey.offsetWidth || 158;
    const keyH = el.draggableKey.offsetHeight || 68;
    const restX = cushionRect.left + cushionRect.width / 2;
    const restY = cushionRect.top + cushionPadTop + keyH / 2;

    // Exact keyhole cylinder center inside the padlock SVG (48, 72 of 96x112)
    const hole = getKeyholeCenter();
    const holeDx = hole.x - restX;
    const holeDy = hole.y - restY;

    // Key teeth/bit pivot distance from key SVG center (146/176 - 0.5 = 0.33)
    const bitOffset = keyW * 0.33;
    const keyTransform = (angleDeg, shiftX, scaleVal = 0.86) =>
      `translate3d(${holeDx}px, ${holeDy}px, 0) rotate(${angleDeg}deg) scale(${scaleVal}) translateX(${shiftX}px)`;

    // Set radial golden flash origin dead-center at the keyhole
    el.unlockFlash.style.setProperty("--flash-x", `${(hole.x / window.innerWidth) * 100}%`);
    el.unlockFlash.style.setProperty("--flash-y", `${(hole.y / window.innerHeight) * 100}%`);

    // Step 1 (0ms): Fly straight below the keyhole & align vertically pointing UP
    el.draggableKey.classList.remove("is-returning", "is-selected");
    el.draggableKey.classList.add("is-aligning");
    el.draggableKey.style.transform = keyTransform(-90, -(bitOffset + 48), 0.9);

    // Step 2 (240ms): Slide straight UP into the keyhole barrel + seat nudge + brass slide sound
    scheduleUnlock(() => {
      el.draggableKey.classList.remove("is-aligning");
      el.draggableKey.classList.add("is-inserting", "is-seated");
      el.draggableKey.style.transform = keyTransform(-90, -bitOffset, 0.85);
      el.envelopeWrap.classList.add("is-key-seating");
      sound.playKeyInsert();
      if (navigator.vibrate) navigator.vibrate(14);
    }, 240);

    // Step 3 (490ms): Initial clockwise tension twist against brass pin tumblers
    scheduleUnlock(() => {
      el.envelopeWrap.classList.remove("is-key-seating");
      el.draggableKey.classList.remove("is-inserting");
      el.draggableKey.classList.add("is-turning-tension");
      el.draggableKey.style.transform = keyTransform(-72, -bitOffset, 0.85);
      if (el.padlockCylinder) el.padlockCylinder.classList.add("is-tension");
      sound.playKeyTurnClicks();
      if (navigator.vibrate) navigator.vibrate(10);
    }, 490);

    // Step 4 (640ms): Full decisive 90° clockwise turn — key & cylinder rotate together under strain
    scheduleUnlock(() => {
      el.draggableKey.classList.remove("is-turning-tension");
      el.draggableKey.classList.add("is-turning");
      el.draggableKey.style.transform = keyTransform(0, -bitOffset, 0.85);
      el.envelopeWrap.classList.add("is-key-turning");
      if (el.padlockCylinder) {
        el.padlockCylinder.classList.remove("is-tension");
        el.padlockCylinder.classList.add("is-turned");
      }
    }, 640);

    // Step 5 (940ms): Heavy latch pop! Shackle springs up & swings wide, body kicks with recoil!
    scheduleUnlock(() => {
      el.envelopeWrap.classList.remove("is-key-turning");
      el.envelopeWrap.classList.add("is-unlocking");
      sound.playShacklePop();
      if (navigator.vibrate) navigator.vibrate([26, 22, 65]);

      el.unlockFlash.classList.remove("active");
      void el.unlockFlash.offsetWidth;
      el.unlockFlash.classList.add("active");
      fx.spawnUnlockBurst(hole.x, hole.y, isFinale);
    }, 940);

    // Step 6 (1260ms): Gently retract key & fade while wax seal cracks & 3D envelope unfolds
    scheduleUnlock(() => {
      el.draggableKey.classList.remove("is-turning");
      el.draggableKey.classList.add("is-releasing");
      el.draggableKey.style.transform = keyTransform(0, -(bitOffset + 22), 0.85);
      el.draggableKey.style.opacity = "0";
      el.envelopeWrap.classList.add("is-opening");
      sound.playEnvelopeOpen(isFinale);
      fx.spawnPetalShower(isFinale ? 42 : 16);
    }, 1260);

    // Step 7: Smoothly transition into full keepsake reading card
    scheduleUnlock(() => {
      unlockedSet.add(currentIndex);
      el.envelopeStage.classList.add("fading-out");
    }, isFinale ? 2550 : 2300);

    scheduleUnlock(() => {
      el.envelopeStage.hidden = true;
      el.envelopeStage.classList.remove("fading-out");
      renderRevealedContent(ch, currentIndex);
      updateProgressUI();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, isFinale ? 2950 : 2700);
  }

  /* ------------------------------------------------------------------------
     9. Gallery & Lightbox Views
     ------------------------------------------------------------------------ */
  function openGallery() {
    el.galleryGrid.innerHTML = "";
    CHAPTERS.slice(0, 9).forEach((ch, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "gallery-item";
      card.innerHTML = `
        <img src="${ch.img}" alt="${ch.title}" loading="lazy" />
        <p class="gallery-item-title">${toAr(idx + 1)}. ${ch.title}</p>
      `;
      card.addEventListener("click", () => {
        sound.playPageTurn();
        openLightbox(ch.img, `${ch.title} — ${ch.caption}`);
      });
      el.galleryGrid.appendChild(card);
    });
    sound.playPageTurn();
    showScreen(el.screenGallery);
  }

  function openLightbox(src, caption) {
    el.lightboxImg.src = src;
    el.lightboxCaption.textContent = caption;
    el.lightbox.hidden = false;
  }

  function closeLightbox() {
    el.lightbox.hidden = true;
  }

  /* ------------------------------------------------------------------------
     10. Event Bindings
     ------------------------------------------------------------------------ */
  function normalizeSecretWord(raw) {
    return (raw || "")
      .replace(/\s+/g, "")                         // Ignore all spaces (leading/trailing/inner)
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // Ignore Arabic tashkeel & tatweel
      .replace(/[.,!؟،♡♥❤"'_\-]/g, "")             // Ignore common punctuation/hearts
      .replace(/ى/g, "ي")                          // Normalize alif maksura to yaa
      .replace(/\uFE0F/g, "");                     // Ignore emoji variation selector
  }

  let gateUnlocked = false;
  if (el.gateForm) {
    el.gateInput.addEventListener("input", () => {
      if (el.gateError.textContent) el.gateError.textContent = "";
      el.gateInputWrap.classList.remove("is-error");
    });

    el.gateForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (gateUnlocked) return;

      const cleaned = normalizeSecretWord(el.gateInput.value);
      if (cleaned === "حبي") {
        gateUnlocked = true;
        await sound.unlock();
        sound.playCelebration();
        el.soundToggle.classList.add("playing");
        if (navigator.vibrate) navigator.vibrate([20, 40, 60]);

        el.gateError.textContent = "";
        el.gateInputWrap.classList.remove("is-error");
        el.gateInputWrap.classList.add("is-success");
        el.gateInput.blur();

        const rect = el.gateSubmitBtn.getBoundingClientRect();
        fx.spawnUnlockBurst(rect.left + rect.width / 2, rect.top, false);
        fx.spawnPetalShower(20);

        el.screenGate.classList.add("exiting");
        window.setTimeout(() => {
          showScreen(el.screenIntro);
        }, 560);
      } else {
        await sound.unlock();
        sound.playKeyReturn();
        if (navigator.vibrate) navigator.vibrate(45);

        el.gateError.textContent = cleaned.length === 0
          ? "اكتبي الإجابة أولاً يا قلبي ♡"
          : "لا مو كذا يا قلبي... فكّري وش أكثر كلمة يناديك بها منصور ♡";
        el.gateInputWrap.classList.remove("is-error");
        void el.gateInputWrap.offsetWidth;
        el.gateInputWrap.classList.add("is-error");
        el.gateInput.focus();
      }
    });
  }

  el.startBtn.addEventListener("click", async () => {
    await sound.unlock();
    sound.playEnvelopeOpen(false);
    el.soundToggle.classList.add("playing");
    el.progressWrap.classList.add("visible");

    el.screenIntro.classList.add("exiting");
    window.setTimeout(() => {
      loadChapter(0);
      showScreen(el.screenChapter);
    }, 340);
  });

  el.soundToggle.addEventListener("click", () => {
    const on = sound.toggle();
    el.soundToggle.classList.toggle("muted", !on);
    el.soundToggle.classList.toggle("playing", on);
  });

  el.prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      sound.playPageTurn();
      loadChapter(currentIndex - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  el.nextBtn.addEventListener("click", () => {
    if (currentIndex < CHAPTERS.length - 1) {
      sound.playPageTurn();
      loadChapter(currentIndex + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  el.polaroidBtn.addEventListener("click", () => {
    const ch = CHAPTERS[currentIndex];
    if (ch && ch.img) openLightbox(ch.img, `${ch.title} — ${ch.caption}`);
  });

  el.polaroidBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      el.polaroidBtn.click();
    }
  });

  el.lightboxClose.addEventListener("click", closeLightbox);
  el.lightbox.addEventListener("click", (e) => {
    if (e.target === el.lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !el.lightbox.hidden) closeLightbox();
  });

  // WhatsApp handoff helper — opens a pre-filled message to the user's WhatsApp
  const WHATSAPP_NUMBER = "2348103987749";
  const WHATSAPP_ICON =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.17h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.4c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.25-8.24 8.25zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29z"/></svg>';

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function renderWhatsAppButton(message, label) {
    const url = buildWhatsAppUrl(message);
    return `<div class="wa-send-wrap"><a class="wa-send-btn" href="${url}" target="_blank" rel="noopener noreferrer">${WHATSAPP_ICON}<span>${label}</span></a></div>`;
  }

  function openWhatsApp(message) {
    const url = buildWhatsAppUrl(message);
    try {
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (_) {
      // Fallback button inside #finaleResponse stays clickable
    }
  }

  // Finale heartfelt responses
  el.forgiveBtn.addEventListener("click", () => {
    const msg = "اي سامحتك يا حبي ♡";
    sound.playCelebration();
    if (navigator.vibrate) navigator.vibrate([30, 50, 30, 50, 80]);
    fx.spawnUnlockBurst(window.innerWidth / 2, window.innerHeight * 0.45, true);
    fx.spawnPetalShower(65);
    window.setTimeout(() => fx.spawnPetalShower(45), 750);

    el.finaleResponse.hidden = false;
    el.finaleResponse.className = "finale-response response-yes";
    el.finaleResponse.innerHTML =
      "شكراً لكِ من كل قلبي يا حبيبتي ♡<br/>أعدكِ أن هذه الفرصة ستكون أجمل بداية جديدة لنا... وأن أظلّ دائماً الشخص الذي يليق بقلبكِ.<br/>أحبكِ جداً، وإلى النهاية معاً." +
      renderWhatsAppButton(msg, "أرسلي ردّكِ على واتساب");
    el.finaleActions.hidden = true;
    openWhatsApp(msg);
  });

  el.thinkBtn.addEventListener("click", () => {
    const msg = "لا للاسف مافي فرصة ثانية";
    sound.playBell(523.25, 0.1, 1.5, 0);
    fx.spawnPetalShower(18);
    el.finaleResponse.hidden = false;
    el.finaleResponse.className = "finale-response response-think";
    el.finaleResponse.innerHTML =
      "أحترم قراركِ من كل قلبي، حتى لو كان صعباً عليّ...<br/>شكراً على كل ذكرى جميلة جمعناها معاً، وأتمنى لكِ الخير والسعادة دائماً." +
      renderWhatsAppButton(msg, "أرسلي ردّكِ على واتساب");
    openWhatsApp(msg);
  });

  el.openGalleryBtn.addEventListener("click", openGallery);
  el.galleryQuickBtn.addEventListener("click", openGallery);
  el.closeGalleryBtn.addEventListener("click", () => {
    sound.playPageTurn();
    showScreen(el.screenChapter);
  });

  el.replayBtn.addEventListener("click", () => {
    sound.playPageTurn();
    unlockedSet.clear();
    el.finaleActions.hidden = false;
    el.finaleResponse.hidden = true;
    loadChapter(0);
    showScreen(el.screenChapter);
  });

  // Initialize
  buildProgressDots();
  preloadImages();
})();
