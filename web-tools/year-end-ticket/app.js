/* ============================================================
   Year-End Ticket — 2026 연말 영수증 · 2027 새해 탑승권
   Single-page Canvas card maker. No dependencies, no network calls.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- themes ---------------- */
  const THEMES = {
    warm: {
      ko: '웜 페이퍼', en: 'Warm Paper',
      bg1: '#E9DDC9', bg2: '#D6C3A6', glow: '#FCF1DE',
      paper: '#FCF7EC', paper2: '#F4EBD9', ink: '#2A241E', ink2: '#75685A',
      line: 'rgba(42,36,30,.30)', accent: '#B2542C', stamp: 'rgba(178,84,44,.86)',
      pill: '#2A241E', pillFg: '#FCF7EC',
      bgInk: '#3A3025', bgInk2: 'rgba(58,48,37,.66)', shadow: 'rgba(60,42,22,.38)',
      paperDark: false
    },
    navy: {
      ko: '미드나잇 네이비', en: 'Midnight Navy',
      bg1: '#0A1322', bg2: '#182944', glow: '#2E4A78',
      paper: '#13223E', paper2: '#0D1A31', ink: '#F4EBD9', ink2: '#9FB2CC',
      line: 'rgba(244,235,217,.30)', accent: '#E3B767', stamp: 'rgba(227,183,103,.88)',
      pill: '#E3B767', pillFg: '#13223E',
      bgInk: '#F1E6D2', bgInk2: 'rgba(241,230,210,.60)', shadow: 'rgba(0,0,0,.58)',
      paperDark: true
    },
    sage: {
      ko: '세이지 리넨', en: 'Sage Linen',
      bg1: '#DAE2D2', bg2: '#C4D1BA', glow: '#F2F6EC',
      paper: '#F7F8F1', paper2: '#EDF1E4', ink: '#232D26', ink2: '#5F6F62',
      line: 'rgba(35,45,38,.28)', accent: '#4E6B52', stamp: 'rgba(78,107,82,.86)',
      pill: '#232D26', pillFg: '#F7F8F1',
      bgInk: '#2C3A2E', bgInk2: 'rgba(44,58,46,.64)', shadow: 'rgba(30,45,30,.34)',
      paperDark: false
    },
    espresso: {
      ko: '에스프레소 크림', en: 'Espresso Cream',
      bg1: '#241710', bg2: '#3B271B', glow: '#5E3D2A',
      paper: '#F3E7D5', paper2: '#E9D8BF', ink: '#2B1C14', ink2: '#7C6555',
      line: 'rgba(43,28,20,.30)', accent: '#A0582F', stamp: 'rgba(160,88,47,.86)',
      pill: '#2B1C14', pillFg: '#F3E7D5',
      bgInk: '#F2E3CE', bgInk2: 'rgba(242,227,206,.58)', shadow: 'rgba(0,0,0,.5)',
      paperDark: false
    }
  };
  const THEME_ORDER = ['warm', 'navy', 'sage', 'espresso'];

  /* ---------------- i18n (UI chrome) ---------------- */
  const I18N = {
    ko: {
      skip: '본문 바로가기', langLabel: '카드 문구',
      heroEyebrow: '2026 → 2027 · FREE CARD MAKER',
      heroTitleA: '올해를 영수증으로,', heroTitleB: '내일을 탑승권으로.',
      heroSub: '항목 몇 줄이면 2026년이 감열지 영수증이 되고, 다짐 한 줄이면 2027년행 탑승권이 됩니다. 4가지 에디토리얼 테마에 한국어·English 문구, 인스타 스토리용 1080×1920과 피드용 1080×1350 PNG 저장까지. 로그인도 설치도 없이 1분이면 끝납니다.',
      s1: '종류', s1s: '오늘의 카드를 고르세요',
      modeReceipt: '2026 연말 영수증', modeReceiptSub: '한 해를 품목처럼 정리',
      modeTicket: '2027 새해 탑승권', modeTicketSub: '2026 → 2027, 새해 첫 비행',
      s2: '테마', s2s: '4가지 에디토리얼 팔레트',
      s3: '비율', s3s: '저장될 PNG 크기',
      ratioStory: '스토리 · 9:16', ratioFeed: '피드 · 4:5',
      s4: '내용', s4s: '적는 대로 카드가 바뀝니다',
      fName: '이름 · 닉네임', fNameOpt: '선택', phName: '예: 재윤',
      fDate: '기준 날짜',
      thItem: '항목', thQty: '횟수 / 시간', thScore: '점수',
      addItem: '+ 항목 추가',
      itemsNote: '2~6개까지. 4~5개일 때 가장 영수증답게 보여요. 점수는 오른쪽 합계에 자동으로 더해집니다.',
      presetLabel: '예시 불러오기', presetStudent: '대학생 한 해', presetWork: '직장인 한 해', presetSolo: '자취 1년',
      fMotto: '한 줄 총평', phMotto: '예: 수고했어, 2026.',
      rFromL: 'FROM · 출발', rToL: 'TO · 도착',
      fPassenger: '탑승객', phPassenger: '예: 김솔로',
      fGoal: '한 줄 다짐', phGoal: '예: 꾸준히, 내 속도로',
      fKeywords: '키워드 3개', phKw1: '키워드 1', phKw2: '키워드 2', phKw3: '키워드 3',
      fTDate: '탑승 날짜', fTime: '탑승 시간', fSeat: '좌석', fGate: '게이트',
      tNote: '출발 2026 → 도착 2027은 고정입니다. 날짜·시간·좌석·게이트는 자유롭게 바꿔 보세요.',
      btnCopyText: '공유 문구 복사', btnCopyLink: '링크 복사',
      hint: '입력한 내용은 서버로 전송되지 않고 이 브라우저 안에서만 그려집니다.',
      downloadFmt: 'PNG 저장 · {w}×{h}',
      toastSaved: '이미지를 저장했어요 ✓',
      toastText: '공유 문구를 복사했어요 ✓',
      toastLink: '링크를 복사했어요 ✓',
      toastFail: '복사가 안 됐어요. 길게 눌러 직접 복사해 주세요.',
      ariaReceipt: '{theme} 테마의 2026 연말 영수증 미리보기',
      ariaTicket: '{theme} 테마의 2027 새해 탑승권 미리보기'
    },
    en: {
      skip: 'Skip to content', langLabel: 'Card language',
      heroEyebrow: '2026 → 2027 · FREE CARD MAKER',
      heroTitleA: 'Your year, as a receipt,', heroTitleB: 'your 2027, as a boarding pass.',
      heroSub: 'A few lines turn 2026 into a thermal-paper year-end receipt; one promise turns 2027 into a vintage boarding pass. Four editorial themes, Korean & English card copy, and 1080×1920 story or 1080×1350 feed PNG — no login, no install, one minute.',
      s1: 'Type', s1s: 'Pick today’s card',
      modeReceipt: '2026 Year-End Receipt', modeReceiptSub: 'Itemize your year',
      modeTicket: '2027 Boarding Pass', modeTicketSub: '2026 → 2027, one way',
      s2: 'Theme', s2s: 'Four editorial palettes',
      s3: 'Ratio', s3s: 'Exported PNG size',
      ratioStory: 'Story · 9:16', ratioFeed: 'Feed · 4:5',
      s4: 'Content', s4s: 'The card updates as you type',
      fName: 'Name · nickname', fNameOpt: 'optional', phName: 'e.g. Jae',
      fDate: 'Reference date',
      thItem: 'ITEM', thQty: 'QTY / TIME', thScore: 'SCORE',
      addItem: '+ Add item',
      itemsNote: '2 to 6 items. 4–5 looks most like a receipt. Scores are added up automatically.',
      presetLabel: 'Try an example', presetStudent: 'Student year', presetWork: 'Work year', presetSolo: 'Solo living',
      fMotto: 'One-line verdict', phMotto: 'e.g. You did well, 2026.',
      rFromL: 'FROM', rToL: 'TO',
      fPassenger: 'Passenger', phPassenger: 'e.g. SOLO KIM',
      fGoal: 'One-line promise', phGoal: 'e.g. Steady, at my own pace',
      fKeywords: 'Three keywords', phKw1: 'START', phKw2: 'STEADY', phKw3: 'REST',
      fTDate: 'Boarding date', fTime: 'Boarding time', fSeat: 'Seat', fGate: 'Gate',
      tNote: '2026 → 2027 is fixed. Change the date, time, seat and gate freely.',
      btnCopyText: 'Copy share text', btnCopyLink: 'Copy link',
      hint: 'Nothing you type is sent to a server. The card is drawn only in this browser.',
      downloadFmt: 'Download PNG · {w}×{h}',
      toastSaved: 'Image saved ✓',
      toastText: 'Share text copied ✓',
      toastLink: 'Link copied ✓',
      toastFail: 'Copy failed. Please select and copy manually.',
      ariaReceipt: 'Preview of the 2026 year-end receipt, {theme} theme',
      ariaTicket: 'Preview of the 2027 boarding pass, {theme} theme'
    }
  };

  /* ---------------- example content ---------------- */
  const PRESETS = {
    ko: {
      receipt: {
        student: {
          items: [
            { label: '좋았던 순간', qty: '12회', score: 96 },
            { label: '웃음 터진 날', qty: '148번', score: 90 },
            { label: '새로 시작한 일', qty: '7번', score: 84 },
            { label: '밤샘 과제', qty: '9번', score: 80 },
            { label: '충분히 쉰 날', qty: '24일', score: 88 }
          ],
          motto: '수고했어, 2026. 2027도 잘 부탁해.'
        },
        work: {
          items: [
            { label: '출근한 날', qty: '248일', score: 82 },
            { label: '점심 고민', qty: '190번', score: 90 },
            { label: '야근한 날', qty: '31회', score: 68 },
            { label: '떠난 여행', qty: '4번', score: 95 },
            { label: '나를 위한 소비', qty: '22번', score: 86 }
          ],
          motto: '안 빠지고 출근했다. 그걸로 충분해.'
        },
        solo: {
          items: [
            { label: '혼밥 성공', qty: '210회', score: 88 },
            { label: '새 레시피', qty: '18번', score: 92 },
            { label: '집에서 보낸 주말', qty: '31일', score: 94 },
            { label: '참은 배달', qty: '46번', score: 80 },
            { label: '이사·정리', qty: '3번', score: 76 }
          ],
          motto: '내 작은 집에서, 제법 잘 살았다.'
        }
      },
      ticket: { goal: '꾸준히, 내 속도로', keywords: ['시작', '꾸준함', '휴식'] }
    },
    en: {
      receipt: {
        student: {
          items: [
            { label: 'Good moments', qty: '×12', score: 96 },
            { label: 'Days I laughed', qty: '×148', score: 90 },
            { label: 'New things started', qty: '×7', score: 84 },
            { label: 'All-nighters', qty: '×9', score: 80 },
            { label: 'Fully rested days', qty: '×24', score: 88 }
          ],
          motto: 'You did well, 2026.'
        },
        work: {
          items: [
            { label: 'Days I showed up', qty: '×248', score: 82 },
            { label: 'Lunch debates', qty: '×190', score: 90 },
            { label: 'Late nights', qty: '×31', score: 68 },
            { label: 'Trips taken', qty: '×4', score: 95 },
            { label: 'Spent on me', qty: '×22', score: 86 }
          ],
          motto: "Showed up anyway. That's enough."
        },
        solo: {
          items: [
            { label: 'Home-cooked meals', qty: '×210', score: 88 },
            { label: 'New recipes', qty: '×18', score: 92 },
            { label: 'Weekends at home', qty: '×31', score: 94 },
            { label: 'Takeout I skipped', qty: '×46', score: 80 },
            { label: 'Moves and cleanup', qty: '×3', score: 76 }
          ],
          motto: 'I lived well in my little home.'
        }
      },
      ticket: { goal: 'Steady, at my own pace', keywords: ['START', 'STEADY', 'REST'] }
    }
  };

  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const FONT = {
    display: '"Instrument Serif", "Noto Serif KR", "Nanum Myeongjo", serif',
    serifKR: '"Noto Serif KR", "Instrument Serif", serif',
    mono: '"IBM Plex Mono", "Pretendard Variable", "Noto Sans KR", ui-monospace, monospace',
    sans: '"Pretendard Variable", "Pretendard", "Noto Sans KR", "Apple SD Gothic Neo", sans-serif'
  };

  /* ---------------- state ---------------- */
  function blankState() {
    return {
      mode: 'receipt', theme: 'warm', ratio: 'story', lang: 'ko', preset: 'student', dirty: false,
      receipt: { name: '', date: '2026-12-19', items: [], motto: '' },
      ticket: { name: '', from: '2026', to: '2027', goal: '', keywords: ['', '', ''], date: '2027-01-01', time: '00:00', seat: '1A', gate: 'G1' }
    };
  }
  let state = blankState();

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const canvas = $('#card');
  const ctx = canvas.getContext('2d');

  /* ---------------- small helpers ---------------- */
  function hexA(hex, a) {
    const h = String(hex || '#000').replace('#', '');
    const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const n = parseInt(full, 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  function clampScore(s) {
    const n = parseInt(String(s == null ? '' : s).replace(/\D/g, ''), 10);
    return Number.isFinite(n) ? Math.min(999, Math.max(0, n)) : 0;
  }
  function hash32(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  function pad(n, w) { let s = String(n); while (s.length < w) s = '0' + s; return s; }

  function setFont(c, weight, size, fam) { c.font = weight + ' ' + Math.max(1, Math.round(size)) + 'px ' + fam; }

  function tracked(c, text, x, y, sp, align) {
    const t = String(text == null ? '' : text);
    const chars = Array.from(t);
    const prevAlign = c.textAlign;
    c.textAlign = 'left';
    let w = 0;
    const ws = [];
    for (let i = 0; i < chars.length; i++) { const cw = c.measureText(chars[i]).width; ws.push(cw); w += cw + sp; }
    w -= chars.length ? sp : 0;
    let cx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    for (let i = 0; i < chars.length; i++) { c.fillText(chars[i], cx, y); cx += ws[i] + sp; }
    c.textAlign = prevAlign;
    return w;
  }

  function measureSpaced(c, text, sp) {
    const chars = Array.from(String(text == null ? '' : text));
    let w = 0;
    for (let i = 0; i < chars.length; i++) w += c.measureText(chars[i]).width + sp;
    return Math.max(0, w - (chars.length ? sp : 0));
  }

  function wrapLines(c, text, maxW) {
    const out = [];
    const paras = String(text == null ? '' : text).split('\n');
    for (let pi = 0; pi < paras.length; pi++) {
      const p = paras[pi];
      if (!p.trim()) { out.push(''); continue; }
      let line = '';
      const chars = Array.from(p);
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        const test = line + ch;
        if (c.measureText(test).width > maxW && line) {
          const sp = line.lastIndexOf(' ');
          if (sp > 0 && /[A-Za-z0-9]/.test(ch) && sp > line.length * 0.35) {
            out.push(line.slice(0, sp));
            line = line.slice(sp + 1) + ch;
          } else {
            out.push(line);
            line = ch === ' ' ? '' : ch;
          }
        } else {
          line = test;
        }
      }
      out.push(line);
    }
    return out;
  }

  function pathRound(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function paperPath(c, x, y, w, h, amp, per) {
    const n = Math.max(2, Math.round(w / per));
    const step = w / n;
    c.beginPath();
    c.moveTo(x, y);
    for (let i = 0; i < n; i++) { c.lineTo(x + (i + 0.5) * step, y - amp); c.lineTo(x + (i + 1) * step, y); }
    c.lineTo(x + w, y + h);
    for (let i = n - 1; i >= 0; i--) { c.lineTo(x + (i + 0.5) * step, y + h + amp); c.lineTo(x + i * step, y + h); }
    c.closePath();
  }

  function dashLine(c, x1, y1, x2, y2, color, lw, dash) {
    c.save();
    c.setLineDash(dash || [7, 6]);
    c.lineWidth = lw || 2;
    c.strokeStyle = color;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    c.restore();
  }

  function sparkle(c, cx, cy, r, color) {
    c.save();
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const rr = i % 2 ? r * 0.26 : r;
      const a = i * Math.PI / 4 - Math.PI / 2;
      const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
      if (i) c.lineTo(px, py); else c.moveTo(px, py);
    }
    c.closePath(); c.fill();
    c.restore();
  }

  function drawPlane(c, cx, cy, size, angle, color) {
    c.save();
    c.translate(cx, cy); c.rotate(angle);
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(size * 0.62, 0);
    c.lineTo(-size * 0.5, -size * 0.42);
    c.lineTo(-size * 0.2, 0);
    c.lineTo(-size * 0.5, size * 0.42);
    c.closePath(); c.fill();
    c.restore();
  }

  function barcode(c, x, y, w, h, seedText, color) {
    let seed = hash32(seedText);
    const rnd = function () { seed ^= (seed << 13) >>> 0; seed ^= seed >>> 17; seed ^= (seed << 5) >>> 0; return (seed >>> 0) / 4294967296; };
    const widths = [1, 1, 1, 1];
    for (let i = 0; i < 30; i++) widths.push(1 + Math.floor(rnd() * 3));
    widths.push(1, 1, 1, 1);
    let total = 0;
    for (let i = 0; i < widths.length; i++) total += widths[i];
    const mw = w / total;
    let cx = x;
    c.save();
    c.fillStyle = color;
    for (let i = 0; i < widths.length; i++) {
      const wd = widths[i] * mw;
      if (i % 2 === 0) c.fillRect(cx, y, Math.max(1, wd - mw * 0.14), h);
      cx += wd;
    }
    c.restore();
  }

  function arcText(c, text, cx, cy, radius, centerAngle, font, color, bottom) {
    c.save();
    c.font = font; c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle';
    const chars = Array.from(String(text || ''));
    const widths = chars.map(function (ch) { return c.measureText(ch).width + 1.2; });
    let total = 0; widths.forEach(function (w) { total += w; });
    const span = total / radius;
    if (bottom) {
      let a = centerAngle + span / 2;
      for (let i = 0; i < chars.length; i++) {
        const w = widths[i]; const ang = a - (w / 2) / radius; a -= w / radius;
        c.save();
        c.translate(cx + Math.cos(ang) * radius, cy + Math.sin(ang) * radius);
        c.rotate(ang - Math.PI / 2);
        c.fillText(chars[i], 0, 0);
        c.restore();
      }
    } else {
      let a = centerAngle - span / 2;
      for (let i = 0; i < chars.length; i++) {
        const w = widths[i]; const ang = a + (w / 2) / radius; a += w / radius;
        c.save();
        c.translate(cx + Math.cos(ang) * radius, cy + Math.sin(ang) * radius);
        c.rotate(ang + Math.PI / 2);
        c.fillText(chars[i], 0, 0);
        c.restore();
      }
    }
    c.restore();
  }

  function drawStampCircle(c, cx, cy, r, lines, color, rotDeg) {
    c.save();
    c.translate(cx, cy); c.rotate(rotDeg * Math.PI / 180);
    c.strokeStyle = color;
    c.lineWidth = Math.max(3, r * 0.06);
    c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();
    c.lineWidth = Math.max(1.2, r * 0.022);
    c.beginPath(); c.arc(0, 0, r * 0.80, 0, Math.PI * 2); c.stroke();
    const arcFont = '600 ' + Math.max(9, Math.round(r * 0.165)) + 'px ' + FONT.mono;
    arcText(c, lines[0], 0, 0, r * 0.62, -Math.PI / 2, arcFont, color, false);
    arcText(c, lines[2], 0, 0, r * 0.62, Math.PI / 2, arcFont, color, true);
    const mid = lines[1] || '';
    const isK = /[가-힣]/.test(mid);
    c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle';
    const maxMid = r * 1.26;
    let ms = isK ? Math.round(r * 0.38) : Math.round(r * 0.62);
    if (isK) c.font = '700 ' + ms + 'px ' + FONT.serifKR; else c.font = '400 ' + ms + 'px ' + FONT.display;
    while (ms > 10 && c.measureText(mid).width > maxMid) {
      ms -= 1;
      if (isK) c.font = '700 ' + ms + 'px ' + FONT.serifKR; else c.font = '400 ' + ms + 'px ' + FONT.display;
    }
    c.fillText(mid, 0, r * 0.03);
    c.textBaseline = 'alphabetic';
    sparkle(c, -r * 0.80, 0, r * 0.085, color);
    sparkle(c, r * 0.80, 0, r * 0.085, color);
    c.restore();
  }

  let grainCanvas = null;
  function grainPattern(c) {
    if (!grainCanvas) {
      grainCanvas = document.createElement('canvas');
      grainCanvas.width = grainCanvas.height = 180;
      const g = grainCanvas.getContext('2d');
      const img = g.createImageData(180, 180);
      for (let i = 0; i < img.data.length; i += 4) {
        const c0 = Math.random() > 0.5 ? 255 : 0;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = c0;
        img.data[i + 3] = Math.floor(Math.random() * 20);
      }
      g.putImageData(img, 0, 0);
    }
    return c.createPattern(grainCanvas, 'repeat');
  }

  function cornerMarks(c, W, H, color) {
    const m = 42, L = 11;
    c.save();
    c.strokeStyle = color; c.lineWidth = 1.4; c.globalAlpha *= 0.8;
    [[m, m], [W - m, m], [m, H - m], [W - m, H - m]].forEach(function (p) {
      c.beginPath();
      c.moveTo(p[0] - L, p[1]); c.lineTo(p[0] + L, p[1]);
      c.moveTo(p[0], p[1] - L); c.lineTo(p[0], p[1] + L);
      c.stroke();
    });
    c.restore();
  }

  /* ---------------- date helpers ---------------- */
  function parseIso(iso, fb) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
    if (m) return { y: m[1], m: m[2], d: m[3] };
    return fb;
  }
  function fmtReceiptDate(iso, ko) {
    const p = parseIso(iso, { y: '2026', m: '12', d: '19' });
    return ko ? (p.y + '.' + p.m + '.' + p.d) : (p.d + ' ' + MONTHS[Math.max(0, Math.min(11, +p.m - 1))] + ' ' + p.y);
  }
  function fmtTicketDate(iso, ko) {
    const p = parseIso(iso, { y: '2027', m: '01', d: '01' });
    return ko ? (p.y + '.' + p.m + '.' + p.d) : (p.d + ' ' + MONTHS[Math.max(0, Math.min(11, +p.m - 1))] + ' ' + p.y);
  }
  function fmtTime(t) {
    const m = /^(\d{1,2}):(\d{2})/.exec(String(t || ''));
    return m ? (pad(m[1], 2) + ':' + m[2]) : '00:00';
  }

  /* ---------------- labels for the card ---------------- */
  function buildLabels(st) {
    const ko = st.lang === 'ko';
    if (st.mode === 'receipt') {
      const items = st.receipt.items || [];
      const p = parseIso(st.receipt.date, { y: '2026', m: '12', d: '19' });
      const name = String(st.receipt.name || '').trim();
      const no = pad(hash32(name + '|' + (st.receipt.motto || '') + '|' + (st.receipt.date || '')) % 10000, 4);
      return {
        isKo: ko,
        rKicker: ko ? 'SOLO STUDIO — 연말 결산 영수증' : 'SOLO STUDIO — YEAR-END DEPARTMENT',
        rSub: ko ? '한 해 결산 영수증' : 'Year in Receipt',
        rMeta: ko ? ['영수증번호', '거래일시', '고객명', '품목수'] : ['RECEIPT NO.', 'DATE', 'CUSTOMER', 'ITEMS'],
        rGuest: ko ? '손님' : 'GUEST',
        rCount: ko ? (items.length + '개') : String(items.length),
        rDate: fmtReceiptDate(st.receipt.date, ko),
        rNo: (ko ? 'NO. ' : '') + p.y + '-' + p.m + p.d + '-' + no,
        rHead: ko ? ['항목', '횟수/시간', '점수'] : ['ITEM', 'QTY', 'SCORE'],
        rTotal: ko ? '합계' : 'TOTAL',
        rUnit: ko ? '점' : 'PTS',
        rSummary: ko ? (items.length + '개 항목 · 2026 한 해') : (items.length + ' ITEMS · ONE YEAR'),
        rVerdict: ko ? '한 줄 총평' : 'ONE-LINE VERDICT',
        rMottoPh: ko ? '여기에 한 줄 총평을 적어보세요.' : 'Write your one-line verdict here.',
        rEmptyLabel: ko ? '항목' : 'ITEM',
        rCode: p.y + ' ' + p.m + ' ' + p.d + ' ' + no + ' 2027',
        rCodeText: p.y + ' ' + p.m + ' ' + p.d + ' ' + no + ' 2027',
        rSig: 'made by solo studio — 2027 slow days planner',
        rStamp: ['YEAR END · 2026', ko ? '결산필' : 'SETTLED', 'DEC ' + p.d + ' · ' + p.y]
      };
    }
    return {
      isKo: ko,
      tHeadline: ko ? '2027에서 만나요' : 'See you in 2027',
      tCaption: ko ? '2027년의 창가석, 미리 예약해 두었어요.' : 'Window seat to 2027, confirmed.',
      tSub: 'FROM 2026 · TO 2027 · ONE WAY',
      tFrom: ko ? 'FROM · 출발' : 'FROM',
      tTo: ko ? 'TO · 도착' : 'TO',
      tPassenger: ko ? 'PASSENGER · 탑승객' : 'PASSENGER',
      tDate: ko ? 'DATE · 날짜' : 'DATE',
      tBoarding: ko ? 'BOARDING · 탑승' : 'BOARDING',
      tSeat: ko ? 'SEAT · 좌석' : 'SEAT',
      tGate: ko ? 'GATE · 게이트' : 'GATE',
      tSeatL: ko ? 'SEAT · 좌석' : 'SEAT',
      tGateL: 'GATE',
      tBoardL: 'BOARDING',
      tFlight: 'SS 2027',
      tClass: 'FIRST CLASS',
      tNamePh: ko ? '이름' : 'YOUR NAME',
      tDateVal: fmtTicketDate(st.ticket.date, ko),
      tStamp: ['HAPPY NEW YEAR', '2027', 'JAN · 01']
    };
  }

  /* ---------------- backdrop ---------------- */
  function drawBackdrop(c, W, H, th, mode, story) {
    const g = c.createLinearGradient(0, 0, W * 0.35, H);
    g.addColorStop(0, th.bg1); g.addColorStop(1, th.bg2);
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    const rg = c.createRadialGradient(W * 0.5, H * 0.30, 0, W * 0.5, H * 0.30, W * 0.95);
    rg.addColorStop(0, hexA(th.glow, .55)); rg.addColorStop(0.55, hexA(th.glow, .16)); rg.addColorStop(1, hexA(th.glow, 0));
    c.fillStyle = rg; c.fillRect(0, 0, W, H);

    const vg = c.createRadialGradient(W / 2, H / 2, H * 0.32, W / 2, H / 2, H * 0.8);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, th.paperDark ? 'rgba(0,0,0,.30)' : 'rgba(0,0,0,.15)');
    c.fillStyle = vg; c.fillRect(0, 0, W, H);

    c.save();
    c.globalAlpha = th.paperDark ? 0.55 : 0.8;
    c.fillStyle = grainPattern(c);
    c.fillRect(0, 0, W, H);
    c.restore();

    cornerMarks(c, W, H, th.bgInk2);

    // side editorial strip (receipt, story only)
    if (mode === 'receipt' && story) {
      c.save();
      c.font = '500 15px ' + FONT.mono; c.fillStyle = th.bgInk2;
      c.translate(50, H / 2); c.rotate(-Math.PI / 2);
      tracked(c, 'YEAR-END RECEIPT — ONE YEAR IN ONE SHEET — 2026', 0, 0, 4, 'center');
      c.restore();
      c.save();
      c.font = '500 15px ' + FONT.mono; c.fillStyle = th.bgInk2;
      c.translate(W - 50, H / 2); c.rotate(Math.PI / 2);
      tracked(c, 'SOLO STUDIO — YEAR-END DEPARTMENT — 2026', 0, 0, 4, 'center');
      c.restore();
    }

    const my = story ? 92 : 54;
    const by = H - (story ? 58 : 38);
    c.font = '500 ' + (story ? 17 : 14) + 'px ' + FONT.mono;
    c.fillStyle = th.bgInk2;
    c.textBaseline = 'alphabetic';
    tracked(c, mode === 'receipt' ? 'YEAR-END RECEIPT · 2026' : 'BOARDING PASS · 2027', 64, my, 4, 'left');
    tracked(c, 'SOLO STUDIO · YEAR-END-TICKET', W - 64, my, 4, 'right');
    tracked(c, 'MADE BY SOLO STUDIO', 64, by, 4, 'left');
    tracked(c, mode === 'receipt' ? 'YEAR-END-TICKET · 2026 EDITION' : 'SOLO STUDIO AIRWAYS · SS 2027', W - 64, by, 4, 'right');
  }

  function drawStack(c, blocks, top, bottom) {
    let sumH = 0, sumG = 0;
    for (let i = 0; i < blocks.length; i++) { sumH += blocks[i].h; if (i) sumG += (blocks[i].gap || 0); }
    const avail = bottom - top;
    const extra = avail - sumH - sumG;
    let gapMul = 1, unit = 0;
    if (extra >= 0) unit = extra / (blocks.length + 1);
    else if (sumG > 0) gapMul = Math.max(0, (avail - sumH) / sumG);
    let y = top + unit;
    for (let i = 0; i < blocks.length; i++) {
      if (i) y += (blocks[i].gap || 0) * gapMul + unit;
      blocks[i].draw(y);
      y += blocks[i].h;
    }
    return { bottom: y, extra: extra };
  }

  /* ============================================================
     RECEIPT
     ============================================================ */
  function drawReceipt(c, W, H, th, st, L) {
    const story = H >= 1500;
    const k = story ? 1 : 0.84;
    const S = function (n) { return Math.max(1, Math.round(n * k)); };

    drawBackdrop(c, W, H, th, 'receipt', story);

    const px = story ? 132 : 96, pw = W - px * 2;
    const y0 = story ? 148 : 84, y1 = H - (story ? 148 : 84);
    const padX = story ? 64 : 54, padT = story ? 58 : 40, padB = story ? 52 : 40;
    const cx0 = px + padX, cx1 = px + pw - padX, cw = cx1 - cx0;

    // paper sheet
    c.save();
    c.shadowColor = th.shadow; c.shadowBlur = story ? 46 : 32; c.shadowOffsetY = story ? 22 : 14;
    paperPath(c, px, y0, pw, y1 - y0, 12, 26);
    c.fillStyle = th.paper; c.fill();
    c.restore();

    c.save();
    paperPath(c, px, y0, pw, y1 - y0, 12, 26); c.clip();
    const pg = c.createLinearGradient(0, y0, 0, y1);
    pg.addColorStop(0, th.paper); pg.addColorStop(1, th.paper2);
    c.fillStyle = pg; c.fillRect(px - 30, y0 - 30, pw + 60, y1 - y0 + 60);
    const hl = c.createLinearGradient(0, y0, 0, y0 + (story ? 240 : 150));
    hl.addColorStop(0, hexA(th.ink, th.paperDark ? 0.08 : 0.035)); hl.addColorStop(1, hexA(th.ink, 0));
    c.fillStyle = hl; c.fillRect(px, y0 - 20, pw, story ? 260 : 170);
    c.restore();

    const items = (st.receipt.items || []).slice(0, 6).map(function (it) {
      return { label: String(it.label || '').trim(), qty: String(it.qty || '').trim(), score: clampScore(it.score) };
    });
    const total = items.reduce(function (a, b) { return a + b.score; }, 0);
    const nameRaw = String(st.receipt.name || '').trim();
    const cust = nameRaw ? nameRaw.slice(0, 14) : L.rGuest;

    const qtyX = cx0 + cw * 0.78;
    c.font = '500 ' + S(24) + 'px ' + FONT.mono;
    let qtyW = 0;
    items.forEach(function (it) { qtyW = Math.max(qtyW, c.measureText(it.qty).width); });
    qtyW = Math.min(qtyW, cw * 0.20);
    const rowH = story ? 80 : (items.length >= 6 ? 45 : items.length === 5 ? 51 : 60);

    const blocks = [];
    let yBar = 0;

    // kicker
    blocks.push({ h: S(24), gap: 0, draw: function (y) {
      c.font = '500 ' + S(18) + 'px ' + FONT.mono; c.fillStyle = th.ink2; c.textBaseline = 'alphabetic';
      tracked(c, L.rKicker, W / 2, y + S(16), S(5), 'center');
    }});

    // year
    blocks.push({ h: S(162), gap: S(2), draw: function (y) {
      c.fillStyle = th.ink; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      c.font = '400 ' + S(190) + 'px ' + FONT.display;
      c.fillText('2026', W / 2, y + S(138));
      const w = c.measureText('2026').width;
      sparkle(c, W / 2 - w / 2 - S(30), y + S(72), S(11), hexA(th.accent, .9));
      sparkle(c, W / 2 + w / 2 + S(30), y + S(72), S(11), hexA(th.accent, .9));
      c.textAlign = 'left';
    }});

    // subtitle
    blocks.push({ h: S(46), gap: S(2), draw: function (y) {
      c.fillStyle = th.accent; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      if (L.isKo) c.font = '600 ' + S(35) + 'px ' + FONT.serifKR;
      else c.font = 'italic 400 ' + S(44) + 'px ' + FONT.display;
      c.fillText(L.rSub, W / 2, y + S(34));
      c.textAlign = 'left';
    }});

    // dashed rule
    blocks.push({ h: 1, gap: S(28), draw: function (y) { dashLine(c, cx0, y, cx1, y, th.line, 2, [S(7), S(6)]); }});

    // meta (2 rows)
    const metaRowH = S(38);
    blocks.push({ h: metaRowH * 2, gap: S(20), draw: function (y) {
      const rows = [
        [L.rMeta[0], L.rNo, L.rMeta[1], L.rDate],
        [L.rMeta[2], cust, L.rMeta[3], L.rCount]
      ];
      rows.forEach(function (r, i) {
        const yy = y + S(20) + i * metaRowH;
        c.textBaseline = 'alphabetic'; c.textAlign = 'left';
        c.font = '500 ' + S(15) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
        const lw = tracked(c, r[0], cx0, yy, S(1.5));
        c.font = '600 ' + S(21) + 'px ' + FONT.mono; c.fillStyle = th.ink;
        c.textAlign = 'left'; c.fillText(r[1], cx0 + lw + S(10), yy);
        c.textAlign = 'right'; c.fillText(r[3], cx1, yy);
        const rvw = c.measureText(r[3]).width;
        c.font = '500 ' + S(15) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
        tracked(c, r[2], cx1 - rvw - S(10), yy, S(1.5), 'right');
        c.textAlign = 'left';
      });
    }});

    blocks.push({ h: 1, gap: S(20), draw: function (y) { dashLine(c, cx0, y, cx1, y, th.line, 2, [S(7), S(6)]); }});

    // table head
    blocks.push({ h: S(26), gap: S(18), draw: function (y) {
      c.font = '500 ' + S(16) + 'px ' + FONT.mono; c.fillStyle = th.ink2; c.textBaseline = 'alphabetic';
      tracked(c, L.rHead[0], cx0, y + S(14), S(2.5));
      tracked(c, L.rHead[1], qtyX, y + S(14), S(2.5), 'right');
      tracked(c, L.rHead[2], cx1, y + S(14), S(2.5), 'right');
    }});

    // item rows
    items.forEach(function (it) {
      blocks.push({ h: rowH, gap: 0, draw: function (y) {
        const base = y + rowH * 0.66;
        const scoreTxt = String(it.score);
        c.font = '600 ' + S(31) + 'px ' + FONT.mono; c.fillStyle = th.ink; c.textAlign = 'right'; c.textBaseline = 'alphabetic';
        c.fillText(scoreTxt, cx1, base);

        // qty
        c.font = '500 ' + S(24) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
        let qfs = S(24);
        const maxQ = cw * 0.20;
        while (qfs > 11 && c.measureText(it.qty).width > maxQ) { qfs -= 1; c.font = '500 ' + qfs + 'px ' + FONT.mono; }
        if (it.qty) { c.textAlign = 'right'; c.fillText(it.qty, qtyX, base); }
        const qLeft = qtyX - (it.qty ? c.measureText(it.qty).width : 0);

        // label
        const label = it.label || L.rEmptyLabel;
        let ls = S(32);
        const maxL = Math.max(S(60), qLeft - S(30) - cx0);
        c.font = '700 ' + ls + 'px ' + FONT.sans;
        while (ls > S(16) && c.measureText(label).width > maxL) { ls -= 1; c.font = '700 ' + ls + 'px ' + FONT.sans; }
        let drawLabel = label;
        if (c.measureText(drawLabel).width > maxL) {
          while (drawLabel.length > 1 && c.measureText(drawLabel + '…').width > maxL) drawLabel = drawLabel.slice(0, -1);
          drawLabel += '…';
        }
        c.fillStyle = th.ink; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
        c.fillText(drawLabel, cx0, base);
        const lEnd = cx0 + c.measureText(drawLabel).width;

        // dot leader
        const dStart = lEnd + S(12), dEnd = qLeft - S(12);
        if (dEnd - dStart > S(14)) {
          c.fillStyle = hexA(th.ink, 0.32);
          const step = S(9);
          for (let dx0 = dStart; dx0 < dEnd; dx0 += step) {
            c.beginPath(); c.arc(dx0, base - S(7), Math.max(1, S(1.6)), 0, Math.PI * 2); c.fill();
          }
        }
        c.textAlign = 'left';
      }});
    });

    blocks.push({ h: 1, gap: S(16), draw: function (y) { dashLine(c, cx0, y, cx1, y, th.line, 2, [S(7), S(6)]); }});

    // total
    blocks.push({ h: S(104), gap: S(20), draw: function (y) {
      c.textBaseline = 'alphabetic'; c.textAlign = 'left';
      c.font = '600 ' + S(19) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
      tracked(c, L.rTotal, cx0, y + S(26), S(4));
      c.font = '500 ' + S(15) + 'px ' + FONT.sans; c.fillStyle = th.ink2;
      c.fillText(L.rSummary, cx0, y + S(54));
      c.font = '600 ' + S(26) + 'px ' + FONT.mono;
      const uw = c.measureText(L.rUnit).width;
      c.fillStyle = th.accent; c.textAlign = 'right';
      c.fillText(L.rUnit, cx1, y + S(86));
      c.font = '600 ' + S(82) + 'px ' + FONT.mono; c.fillStyle = th.ink;
      c.fillText(String(total), cx1 - uw - S(8), y + S(86));
      c.textAlign = 'left';
    }});

    // verdict
    const vFont = L.isKo ? ('600 ' + S(38) + 'px ' + FONT.serifKR) : ('italic 400 ' + S(46) + 'px ' + FONT.display);
    c.font = vFont;
    const mottoRaw = String(st.receipt.motto || '').trim() || L.rMottoPh;
    const vText = '“' + mottoRaw + '”';
    const vLines = wrapLines(c, vText, cw - S(14)).slice(0, 3);
    const vLineH = story ? 54 : 44;
    const vH = S(22) + vLines.length * vLineH + S(2);
    blocks.push({ h: vH, gap: S(24), draw: function (y) {
      c.font = '500 ' + S(15) + 'px ' + FONT.mono; c.fillStyle = th.ink2; c.textBaseline = 'alphabetic';
      tracked(c, L.rVerdict, W / 2, y + S(13), S(4), 'center');
      c.font = vFont; c.fillStyle = th.ink; c.textAlign = 'center';
      vLines.forEach(function (ln, i) {
        c.fillText(ln, W / 2, y + S(22) + vLineH * 0.74 + i * vLineH);
      });
      c.textAlign = 'left';
    }});

    // barcode
    const bh = story ? 86 : 66;
    blocks.push({ h: bh + S(26), gap: S(22), draw: function (y) {
      yBar = y;
      const bw = story ? 440 : 400;
      barcode(c, W / 2 - bw / 2, y + S(2), bw, bh, L.rCode, th.ink);
      c.font = '500 ' + S(17) + 'px ' + FONT.mono; c.fillStyle = th.ink2; c.textBaseline = 'alphabetic';
      tracked(c, L.rCodeText, W / 2, y + bh + S(24), S(4), 'center');
    }});

    // signature
    blocks.push({ h: S(18), gap: S(12), draw: function (y) {
      c.font = '400 ' + S(14) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
      tracked(c, L.rSig, W / 2, y + S(12), S(1.6), 'center');
    }});

    drawStack(c, blocks, y0 + padT, y1 - padB);

    // stamp (overlaps the paper edge, bottom right)
    const sr = story ? 92 : 78;
    drawStampCircle(c, px + pw - 6, yBar + S(34), sr, L.rStamp, th.stamp, -12);
  }

  /* ============================================================
     BOARDING PASS
     ============================================================ */
  function drawTicket(c, W, H, th, st, L) {
    const story = H >= 1500;
    drawBackdrop(c, W, H, th, 'ticket', story);

    const tf = st.ticket || {};
    const nameRaw = String(tf.name || '').trim();
    const passenger = nameRaw ? nameRaw.slice(0, 16) : L.tNamePh;
    const kw = (tf.keywords || []).map(function (s) { return String(s || '').trim(); }).filter(Boolean).slice(0, 3);
    const goal = String(tf.goal || '').trim();
    const fromTxt = String(tf.from || '2026').slice(0, 4) || '2026';
    const toTxt = String(tf.to || '2027').slice(0, 4) || '2027';

    // backdrop headline
    const hlSize = story ? 92 : 64;
    c.fillStyle = th.bgInk; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.font = L.isKo ? ('600 ' + Math.round(hlSize * 0.86) + 'px ' + FONT.serifKR) : ('italic 400 ' + hlSize + 'px ' + FONT.display);
    c.fillText(L.tHeadline, W / 2, story ? 232 : 148);
    c.font = '500 ' + (story ? 17 : 13) + 'px ' + FONT.mono; c.fillStyle = th.bgInk2;
    tracked(c, L.tSub, W / 2, story ? 284 : 186, 5, 'center');
    c.textAlign = 'left';

    // ticket geometry
    const TW = 1000, TH = story ? 640 : 580;
    const tx = (W - TW) / 2, ty = story ? 356 : 222;
    const kf = story ? 1 : 0.9;
    const v = function (a) { return ty + a * (TH / 640); };
    const sw = story ? 236 : 226;
    const dx = tx + TW - sw;
    const mainX = tx + 48, mainR = dx - 44, mainW = mainR - mainX;
    const stubX = dx + 26, stubR = tx + TW - 26, stubW = stubR - stubX;
    const stubCx = (stubX + stubR) / 2;

    // ---- card base on offscreen canvas so the notches are truly transparent ----
    const off = document.createElement('canvas');
    off.width = W; off.height = H;
    const o = off.getContext('2d');
    o.save();
    o.shadowColor = th.shadow; o.shadowBlur = 50; o.shadowOffsetY = 22;
    pathRound(o, tx, ty, TW, TH, 28); o.fillStyle = th.paper; o.fill();
    o.restore();
    o.save();
    pathRound(o, tx, ty, TW, TH, 28); o.clip();
    const cg = o.createLinearGradient(tx, ty, tx, ty + TH);
    cg.addColorStop(0, th.paper); cg.addColorStop(1, th.paper2);
    o.fillStyle = cg; o.fillRect(tx, ty, TW, TH);
    const sh = o.createLinearGradient(tx, ty, tx + TW * 0.7, ty + TH);
    sh.addColorStop(0, hexA(th.ink, th.paperDark ? 0.08 : 0.03)); sh.addColorStop(0.5, hexA(th.ink, 0));
    o.fillStyle = sh; o.fillRect(tx, ty, TW, TH);
    o.restore();
    o.save();
    o.globalCompositeOperation = 'destination-out';
    o.fillStyle = '#000';
    o.beginPath(); o.arc(dx, ty, 20, 0, Math.PI * 2); o.fill();
    o.beginPath(); o.arc(dx, ty + TH, 20, 0, Math.PI * 2); o.fill();
    o.restore();
    c.drawImage(off, 0, 0);

    // card outline + inner frames
    c.save();
    pathRound(c, tx + 0.75, ty + 0.75, TW - 1.5, TH - 1.5, 28);
    c.strokeStyle = th.line; c.lineWidth = 1.5; c.stroke();
    c.restore();
    c.save();
    c.globalAlpha = 0.55;
    pathRound(c, tx + 14, ty + 14, (dx - 14) - (tx + 14), TH - 28, 18);
    c.strokeStyle = th.line; c.lineWidth = 1.2; c.stroke();
    pathRound(c, dx + 14, ty + 14, (tx + TW - 14) - (dx + 14), TH - 28, 18);
    c.stroke();
    c.restore();

    // perforation
    c.save();
    c.setLineDash([4, 8]); c.lineWidth = 2; c.strokeStyle = th.ink2; c.globalAlpha = 0.55;
    c.beginPath(); c.moveTo(dx, ty + 30); c.lineTo(dx, ty + TH - 30); c.stroke();
    c.restore();

    /* ---------- main section ---------- */
    c.textBaseline = 'alphabetic';

    // row 1: BOARDING PASS + flight · pill
    c.font = '600 ' + Math.round(20 * kf) + 'px ' + FONT.mono; c.fillStyle = th.accent;
    const bpW = tracked(c, 'BOARDING PASS', mainX, v(68), 4, 'left');
    // class pill
    c.font = '700 ' + Math.round(14 * kf) + 'px ' + FONT.sans;
    const pillTxt = L.tClass;
    const ptw = c.measureText(pillTxt).width;
    const pillW = ptw + 28 * kf, pillH = 30 * kf;
    const pillX = mainR - pillW, pillY = v(68) - 22 * kf;
    // flight tag: full tag if it fits, otherwise just the flight number
    c.font = '500 ' + Math.round(17 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
    const fMax = pillX - (mainX + bpW + 14) - 16;
    let ftxt = '· ' + L.tFlight;
    const fFull = ftxt + ' · SOLO STUDIO AIR';
    if (measureSpaced(c, fFull, 3) <= fMax) ftxt = fFull;
    tracked(c, ftxt, mainX + bpW + 14, v(68), 3, 'left');
    c.save(); pathRound(c, pillX, pillY, pillW, pillH, pillH / 2); c.fillStyle = th.pill; c.fill(); c.restore();
    c.fillStyle = th.pillFg; c.textAlign = 'center';
    c.fillText(pillTxt, pillX + pillW / 2, pillY + pillH / 2 + 5 * kf);
    c.textAlign = 'left';

    // route row
    c.font = '500 ' + Math.round(16 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
    tracked(c, L.tFrom, mainX, v(150), 3, 'left');
    tracked(c, L.tTo, mainR, v(150), 3, 'right');

    const numY = v(252);
    c.font = '400 ' + Math.round(118 * kf) + 'px ' + FONT.display;
    c.fillStyle = th.ink; c.textAlign = 'left';
    c.fillText(fromTxt, mainX, numY);
    const wFrom = c.measureText(fromTxt).width;
    c.fillStyle = th.accent; c.textAlign = 'right';
    c.fillText(toTxt, mainR, numY);
    const wTo = c.measureText(toTxt).width;
    c.textAlign = 'left';

    const rx1 = mainX + wFrom + 26, rx2 = mainR - wTo - 26;
    if (rx2 - rx1 > 70) {
      const ry = numY - 28;
      const midX = (rx1 + rx2) / 2;
      c.save();
      c.setLineDash([2, 9]); c.lineCap = 'round'; c.lineWidth = 3; c.strokeStyle = th.ink2; c.globalAlpha = 0.85;
      c.beginPath(); c.moveTo(rx1, ry); c.quadraticCurveTo(midX, ry - 28, rx2, ry); c.stroke();
      c.restore();
      drawPlane(c, midX, ry - 15, Math.round(30 * kf), 0.12, th.accent);
      c.font = '500 ' + Math.round(13 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
      tracked(c, '1 YEAR', midX, ry + 34, 3, 'center');
    }

    // passenger
    c.font = '500 ' + Math.round(15 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
    tracked(c, L.tPassenger, mainX, v(318), 3, 'left');
    let ps = Math.round(38 * kf);
    const pMax = mainW - 8;
    c.font = '700 ' + ps + 'px ' + FONT.sans;
    while (ps > 18 && c.measureText(passenger).width > pMax) { ps -= 1; c.font = '700 ' + ps + 'px ' + FONT.sans; }
    c.fillStyle = th.ink;
    let pDraw = passenger;
    if (c.measureText(pDraw).width > pMax) { while (pDraw.length > 1 && c.measureText(pDraw + '…').width > pMax) pDraw = pDraw.slice(0, -1); pDraw += '…'; }
    c.fillText(pDraw, mainX, v(360));
    c.save(); c.strokeStyle = th.line; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(mainX, v(378)); c.lineTo(mainR, v(378)); c.stroke(); c.restore();

    // fields: DATE / BOARDING / SEAT / GATE
    const cols = [
      { label: L.tDate, val: L.tDateVal, frac: 0.285 },
      { label: L.tBoarding, val: fmtTime(tf.time), frac: 0.235 },
      { label: L.tSeat, val: String(tf.seat || '1A').toUpperCase().slice(0, 4), frac: 0.19 },
      { label: L.tGate, val: String(tf.gate || 'G1').toUpperCase().slice(0, 4), frac: 0.29 }
    ];
    let accX = mainX;
    cols.forEach(function (col, i) {
      const cwCol = mainW * col.frac;
      if (i > 0) {
        c.save(); c.globalAlpha = 0.45; c.strokeStyle = th.line; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(accX - 12, v(396)); c.lineTo(accX - 12, v(452)); c.stroke(); c.restore();
      }
      c.font = '500 ' + Math.round(13 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
      tracked(c, col.label, accX, v(412), 2.5, 'left');
      c.font = '600 ' + Math.round(28 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink;
      let vs = Math.round(28 * kf);
      while (vs > 14 && c.measureText(col.val).width > cwCol - 18) { vs -= 1; c.font = '600 ' + vs + 'px ' + FONT.mono; }
      c.fillText(col.val, accX, v(448));
      accX += cwCol;
    });

    // motto (up to 2 lines)
    if (goal) {
      const gFont = L.isKo ? ('600 ' + Math.round(30 * kf) + 'px ' + FONT.serifKR) : ('italic 400 ' + Math.round(36 * kf) + 'px ' + FONT.display);
      c.font = gFont;
      const gLines = wrapLines(c, goal, mainW - 34).slice(0, 2);
      const gLineH = Math.round(36 * kf);
      const gBase = v(516) - (gLines.length - 1) * gLineH / 2;
      sparkle(c, mainX + 8, gBase - 10, 8 * kf, th.accent);
      c.fillStyle = th.ink; c.textAlign = 'left';
      gLines.forEach(function (ln, i) { c.fillText(ln, mainX + 28, gBase + i * gLineH); });
      c.textAlign = 'left';
    }

    // keyword chips
    if (kw.length) {
      let chipX = mainX;
      const chipY = v(566), chipH = Math.round(34 * kf);
      c.font = L.isKo ? ('700 ' + Math.round(17 * kf) + 'px ' + FONT.sans) : ('600 ' + Math.round(15 * kf) + 'px ' + FONT.mono);
      kw.forEach(function (word) {
        let wTxt = '#' + word.toUpperCase();
        const maxW = mainW * 0.3;
        while (c.measureText(wTxt).width > maxW - 30 && wTxt.length > 2) wTxt = wTxt.slice(0, -1);
        const tw = c.measureText(wTxt).width;
        const wPill = tw + 28 * kf;
        if (chipX + wPill > mainR) return;
        c.save();
        pathRound(c, chipX, chipY, wPill, chipH, chipH / 2);
        c.strokeStyle = hexA(th.accent, 0.75); c.lineWidth = 1.6; c.stroke();
        c.restore();
        c.fillStyle = th.accent; c.textAlign = 'center';
        c.fillText(wTxt, chipX + wPill / 2, chipY + chipH / 2 + 5.5 * kf);
        c.textAlign = 'left';
        chipX += wPill + 9;
      });
    }

    /* ---------- stub ---------- */
    c.textAlign = 'center';
    c.font = '500 ' + Math.round(14 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
    tracked(c, L.tSeatL, stubCx, v(78), 3, 'center');

    const seatTxt = String(tf.seat || '1A').toUpperCase().slice(0, 4) || '1A';
    let ss = Math.round(84 * kf);
    c.font = '400 ' + ss + 'px ' + FONT.display; c.fillStyle = th.accent;
    while (ss > 34 && c.measureText(seatTxt).width > stubW - 10) { ss -= 2; c.font = '400 ' + ss + 'px ' + FONT.display; }
    c.fillText(seatTxt, stubCx, v(166));

    c.save(); c.strokeStyle = th.line; c.globalAlpha = 0.6; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(stubX + 6, v(192)); c.lineTo(stubR - 6, v(192)); c.stroke(); c.restore();

    c.font = '500 ' + Math.round(13 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
    tracked(c, L.tGateL, stubCx, v(226), 3, 'center');
    c.font = '600 ' + Math.round(30 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink;
    c.fillText(String(tf.gate || 'G1').toUpperCase().slice(0, 4), stubCx, v(260));

    c.font = '500 ' + Math.round(13 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
    tracked(c, L.tBoardL, stubCx, v(310), 3, 'center');
    c.font = '600 ' + Math.round(30 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink;
    c.fillText(fmtTime(tf.time), stubCx, v(344));

    // stub barcode
    const sbW = Math.min(stubW, 170), sbH = 54;
    barcode(c, stubCx - sbW / 2, v(392), sbW, sbH, 'SS2027' + seatTxt + fmtTime(tf.time), th.ink);
    c.font = '500 ' + Math.round(12 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
    tracked(c, 'SS 2027 · ' + seatTxt, stubCx, v(470), 2.5, 'center');
    c.font = '500 ' + Math.round(12 * kf) + 'px ' + FONT.mono; c.fillStyle = th.ink2;
    let stubName = passenger.toUpperCase();
    while (stubName.length > 3 && c.measureText(stubName).width > stubW - 6) stubName = stubName.slice(0, -1);
    tracked(c, stubName, stubCx, v(560), 2.5, 'center');
    c.textAlign = 'left';

    /* ---------- decorations on backdrop ---------- */
    if (story) {
      c.fillStyle = th.bgInk; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      c.font = L.isKo ? ('600 40px ' + FONT.serifKR) : ('italic 400 46px ' + FONT.display);
      c.fillText(L.tCaption, W / 2, 1180);
      c.textAlign = 'left';
    }
    // giant outlined year at the bottom
    c.save();
    c.font = '400 ' + (story ? 500 : 400) + 'px ' + FONT.display;
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.strokeStyle = hexA(th.bgInk, 0.16); c.lineWidth = 2.5;
    c.strokeText('2027', W / 2, H - (story ? 96 : 84));
    c.restore();

    // stamp just below the card's bottom-left corner (never covers the copy)
    const sr = story ? 88 : 80;
    drawStampCircle(c, tx + 66, ty + TH + (story ? 60 : 54), sr, L.tStamp, th.stamp, -11);
  }

  /* ============================================================
     RENDER + UI
     ============================================================ */
  function sizeFor(ratio) { return ratio === 'feed' ? { w: 1080, h: 1350 } : { w: 1080, h: 1920 }; }

  function draw() {
    const sz = sizeFor(state.ratio);
    if (canvas.width !== sz.w || canvas.height !== sz.h) { canvas.width = sz.w; canvas.height = sz.h; }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, sz.w, sz.h);
    const th = THEMES[state.theme] || THEMES.warm;
    const L = buildLabels(state);
    if (state.mode === 'receipt') drawReceipt(ctx, sz.w, sz.h, th, state, L);
    else drawTicket(ctx, sz.w, sz.h, th, state, L);

    // aria label
    const tpl = state.lang === 'ko' ? (state.mode === 'receipt' ? I18N.ko.ariaReceipt : I18N.ko.ariaTicket) : (state.mode === 'receipt' ? I18N.en.ariaReceipt : I18N.en.ariaTicket);
    canvas.setAttribute('aria-label', tpl.replace('{theme}', th[state.lang] || th.en));
  }

  let rafPending = false;
  function queueDraw() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () {
      rafPending = false;
      draw();
      updateHash();
    });
  }

  let hashTimer = null;
  function updateHash() {
    if (hashTimer) clearTimeout(hashTimer);
    hashTimer = setTimeout(function () {
      try { history.replaceState(null, '', '#c=' + encodeState(state)); } catch (e) {}
    }, 180);
  }

  function toast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function touch() {
    state.dirty = true;
    queueDraw();
  }

  /* ---------------- URL state ---------------- */
  function encodeState(st) {
    const payload = {
      v: 1, m: st.mode, t: st.theme, r: st.ratio, l: st.lang, p: st.preset,
      rc: st.receipt, tk: st.ticket
    };
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeState(str) {
    try {
      const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, function (ch) { return ch.charCodeAt(0); });
      const obj = JSON.parse(new TextDecoder().decode(bytes));
      if (obj && obj.v === 1) return obj;
    } catch (e) {}
    return null;
  }
  function hydrate(obj) {
    const base = blankState();
    base.mode = (obj.m === 'ticket') ? 'ticket' : 'receipt';
    base.theme = THEMES[obj.t] ? obj.t : 'warm';
    base.ratio = (obj.r === 'feed') ? 'feed' : 'story';
    base.lang = (obj.l === 'en') ? 'en' : 'ko';
    base.preset = PRESETS[base.lang].receipt[obj.p] ? obj.p : 'student';
    const rc = obj.rc || {};
    base.receipt.name = String(rc.name || '').slice(0, 14);
    base.receipt.date = /^\d{4}-\d{2}-\d{2}$/.test(rc.date || '') ? rc.date : '2026-12-19';
    base.receipt.motto = String(rc.motto || '').slice(0, 46);
    base.receipt.items = Array.isArray(rc.items) ? rc.items.slice(0, 6).map(function (it) {
      return { label: String((it && it.label) || '').slice(0, 16), qty: String((it && it.qty) || '').slice(0, 7), score: clampScore(it && it.score) };
    }) : [];
    if (base.receipt.items.length < 2) {
      base.receipt.items = PRESETS[base.lang].receipt[base.preset].items.map(function (x) { return { label: x.label, qty: x.qty, score: x.score }; });
    }
    const tk = obj.tk || {};
    base.ticket.name = String(tk.name || '').slice(0, 16);
    base.ticket.from = '2026'; base.ticket.to = '2027';
    base.ticket.goal = String(tk.goal || '').slice(0, 34);
    base.ticket.keywords = [0, 1, 2].map(function (i) { return String((tk.keywords && tk.keywords[i]) || '').slice(0, 8); });
    base.ticket.date = /^\d{4}-\d{2}-\d{2}$/.test(tk.date || '') ? tk.date : '2027-01-01';
    base.ticket.time = /^\d{2}:\d{2}/.test(tk.time || '') ? String(tk.time).slice(0, 5) : '00:00';
    base.ticket.seat = String(tk.seat || '1A').slice(0, 4);
    base.ticket.gate = String(tk.gate || 'G1').slice(0, 4);
    base.dirty = true;
    return base;
  }

  /* ---------------- presets ---------------- */
  function applyPreset(id, isDefaultLoad) {
    const P = PRESETS[state.lang];
    const preset = P.receipt[id] || P.receipt.student;
    state.preset = id;
    state.receipt.items = preset.items.map(function (x) { return { label: x.label, qty: x.qty, score: x.score }; });
    state.receipt.motto = preset.motto;
    if (isDefaultLoad) {
      state.ticket.goal = P.ticket.goal;
      state.ticket.keywords = P.ticket.keywords.slice();
      state.dirty = false;
    } else {
      state.dirty = true;
    }
  }

  /* ---------------- theme buttons ---------------- */
  function buildThemeButtons() {
    const wrap = $('#themes');
    wrap.innerHTML = '';
    THEME_ORDER.forEach(function (id) {
      const th = THEMES[id];
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'theme'; b.dataset.theme = id;
      b.setAttribute('aria-pressed', 'false');
      const sw = document.createElement('span');
      sw.className = 'sw'; sw.setAttribute('aria-hidden', 'true');
      sw.style.background = 'linear-gradient(90deg,' + th.ink + ' 0 34%,' + th.paper + ' 34% 67%,' + th.bg1 + ' 67% 100%)';
      const tn = document.createElement('span'); tn.className = 'tn'; tn.textContent = th.en;
      b.appendChild(sw); b.appendChild(tn);
      b.addEventListener('click', function () {
        state.theme = id;
        syncControls(); queueDraw();
      });
      wrap.appendChild(b);
    });
  }

  /* ---------------- i18n apply ---------------- */
  function applyI18n() {
    const T = I18N[state.lang];
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach(function (el) {
      const k = el.dataset.i18n;
      if (T[k] != null) el.textContent = T[k];
    });
    $$('[data-i18n-ph]').forEach(function (el) {
      const k = el.dataset.i18nPh;
      if (T[k] != null) el.setAttribute('placeholder', T[k]);
    });
    updateDownloadLabel();
  }

  function updateDownloadLabel() {
    const T = I18N[state.lang];
    const sz = sizeFor(state.ratio);
    const lbl = T.downloadFmt.replace('{w}', sz.w).replace('{h}', sz.h);
    const el = $('#downloadLabel');
    if (el) el.textContent = lbl;
  }

  /* ---------------- receipt items ---------------- */
  function buildItems() {
    const wrap = $('#items');
    wrap.innerHTML = '';
    const T = I18N[state.lang];
    state.receipt.items.forEach(function (it, i) {
      const row = document.createElement('div');
      row.className = 'item-row';
      row.dataset.i = String(i);

      const idx = document.createElement('span'); idx.className = 'idx'; idx.textContent = pad(i + 1, 2);

      const lab = document.createElement('input');
      lab.type = 'text'; lab.className = 'it-label'; lab.maxLength = 16;
      lab.value = it.label || '';
      lab.placeholder = T.thItem + ' ' + (i + 1);
      lab.setAttribute('aria-label', (state.lang === 'ko' ? '항목 ' : 'Item ') + (i + 1) + (state.lang === 'ko' ? ' 이름' : ' name'));

      const qty = document.createElement('input');
      qty.type = 'text'; qty.className = 'it-qty'; qty.maxLength = 7;
      qty.value = it.qty || '';
      qty.placeholder = state.lang === 'ko' ? '12회' : '×12';
      qty.setAttribute('aria-label', (state.lang === 'ko' ? '항목 ' : 'Item ') + (i + 1) + (state.lang === 'ko' ? ' 횟수' : ' quantity'));

      const score = document.createElement('input');
      score.type = 'text'; score.className = 'score'; score.inputMode = 'numeric'; score.maxLength = 3;
      score.value = it.score == null ? '' : String(it.score);
      score.placeholder = '0';
      score.setAttribute('aria-label', (state.lang === 'ko' ? '항목 ' : 'Item ') + (i + 1) + (state.lang === 'ko' ? ' 점수' : ' score'));

      const rm = document.createElement('button');
      rm.type = 'button'; rm.className = 'rm'; rm.innerHTML = '&times;';
      rm.disabled = state.receipt.items.length <= 2;
      const rmLabel = state.lang === 'ko' ? '항목 ' + (i + 1) + ' 삭제' : 'Remove item ' + (i + 1);
      rm.setAttribute('aria-label', rmLabel);
      rm.title = state.lang === 'ko' ? '삭제' : 'Remove';
      rm.addEventListener('click', function () {
        if (state.receipt.items.length <= 2) return;
        state.receipt.items.splice(i, 1);
        state.dirty = true;
        buildItems(); queueDraw();
      });

      lab.addEventListener('input', function () { it.label = lab.value; touch(); });
      qty.addEventListener('input', function () { it.qty = qty.value; touch(); });
      score.addEventListener('input', function () {
        const v = score.value.replace(/\D/g, '').slice(0, 3);
        if (v !== score.value) score.value = v;
        it.score = v; touch();
      });

      row.appendChild(idx); row.appendChild(lab); row.appendChild(qty); row.appendChild(score); row.appendChild(rm);
      wrap.appendChild(row);
    });
    const cnt = $('#itemCount');
    if (cnt) cnt.textContent = state.receipt.items.length + ' / 6';
    const add = $('#addItem');
    if (add) add.disabled = state.receipt.items.length >= 6;
  }

  /* ---------------- form sync ---------------- */
  function applyForm() {
    $('#r-name').value = state.receipt.name || '';
    $('#r-date').value = state.receipt.date || '2026-12-19';
    $('#r-motto').value = state.receipt.motto || '';
    $('#t-name').value = state.ticket.name || '';
    $('#t-goal').value = state.ticket.goal || '';
    $('#t-k1').value = state.ticket.keywords[0] || '';
    $('#t-k2').value = state.ticket.keywords[1] || '';
    $('#t-k3').value = state.ticket.keywords[2] || '';
    $('#t-date').value = state.ticket.date || '2027-01-01';
    $('#t-time').value = state.ticket.time || '00:00';
    $('#t-seat').value = state.ticket.seat || '';
    $('#t-gate').value = state.ticket.gate || '';

    $$('.seg [data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)); });
    $$('[data-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode)); });
    $$('[data-ratio]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.ratio === state.ratio)); });
    $$('#themes [data-theme]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.theme === state.theme)); });
    $$('[data-pane]').forEach(function (el) { el.hidden = el.dataset.pane !== state.mode; });
    $$('#presets [data-preset]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.preset === state.preset)); b.style.borderColor = (b.dataset.preset === state.preset) ? 'var(--ink)' : ''; b.style.color = (b.dataset.preset === state.preset) ? 'var(--ink)' : ''; b.style.background = (b.dataset.preset === state.preset) ? '#FFFDF8' : ''; });
  }

  function syncControls() {
    const T = I18N[state.lang];
    const th = THEMES[state.theme] || THEMES.warm;
    const sz = sizeFor(state.ratio);
    document.documentElement.style.setProperty('--ar', String(sz.w / sz.h));
    const stage = $('#stage');
    stage.style.background = 'linear-gradient(160deg,' + th.bg1 + ',' + th.bg2 + ')';
    updateDownloadLabel();
    applyForm();
  }

  /* ---------------- actions ---------------- */
  function downloadPng() {
    const T = I18N[state.lang];
    draw();
    canvas.toBlob(function (blob) {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dims = state.ratio === 'story' ? '1080x1920' : '1080x1350';
      a.href = url;
      a.download = 'year-end-' + (state.mode === 'receipt' ? 'receipt-2026' : 'boarding-pass-2027') + '-' + dims + '-' + state.theme + '.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast(T.toastSaved);
    }, 'image/png');
  }

  function currentUrl() {
    const base = location.href.split('#')[0];
    return base + '#c=' + encodeState(state);
  }

  function shareText() {
    const ko = state.lang === 'ko';
    const url = currentUrl();
    if (state.mode === 'receipt') {
      const total = state.receipt.items.reduce(function (a, b) { return a + clampScore(b.score); }, 0);
      const name = String(state.receipt.name || '').trim();
      const motto = String(state.receipt.motto || '').trim();
      if (ko) {
        return (name ? name + '님의 ' : '') + '2026 연말 영수증 🧾 — 총점 ' + total + '점' + (motto ? '\n“' + motto + '”' : '') + '\n나도 만들어 보기 → ' + url;
      }
      return (name ? name + "'s " : '') + '2026 Year in Receipt 🧾 — ' + total + ' pts' + (motto ? '\n“' + motto + '”' : '') + '\nMake yours → ' + url;
    }
    const seat = String(state.ticket.seat || '1A').toUpperCase();
    const goal = String(state.ticket.goal || '').trim();
    const kws = state.ticket.keywords.map(function (s) { return String(s || '').trim(); }).filter(Boolean).map(function (s) { return '#' + s.replace(/\s+/g, ''); }).join(' ');
    if (ko) {
      return '2027년행 탑승권 🎫 2026 → 2027 · 좌석 ' + seat + (goal ? ' · ' + goal : '') + (kws ? '\n' + kws : '') + '\n나도 만들어 보기 → ' + url;
    }
    return 'Boarding pass to 2027 🎫 2026 → 2027 · Seat ' + seat + (goal ? ' · ' + goal : '') + (kws ? '\n' + kws : '') + '\nMake yours → ' + url;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (e) { reject(e); }
    });
  }

  /* ---------------- events ---------------- */
  function bindEvents() {
    const form = $('#form');
    form.addEventListener('submit', function (e) { e.preventDefault(); });

    $$('[data-mode]').forEach(function (b) {
      b.addEventListener('click', function () { state.mode = b.dataset.mode; syncControls(); queueDraw(); });
    });
    $$('[data-ratio]').forEach(function (b) {
      b.addEventListener('click', function () { state.ratio = b.dataset.ratio; syncControls(); queueDraw(); });
    });
    $$('.seg [data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        const lang = b.dataset.lang;
        if (lang === state.lang) return;
        state.lang = lang;
        if (!state.dirty) applyPreset(state.preset, true);
        applyI18n(); syncControls(); buildItems(); queueDraw();
      });
    });

    $$('#presets [data-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        applyPreset(b.dataset.preset, false);
        applyForm(); buildItems(); queueDraw();
      });
    });

    $('#addItem').addEventListener('click', function () {
      if (state.receipt.items.length >= 6) return;
      state.receipt.items.push({ label: '', qty: '', score: '' });
      state.dirty = true;
      buildItems(); queueDraw();
      const rows = $$('#items .item-row');
      const last = rows[rows.length - 1];
      if (last) { const inp = last.querySelector('.it-label'); if (inp) inp.focus(); }
    });

    // text fields
    $('#r-name').addEventListener('input', function (e) { state.receipt.name = e.target.value; touch(); });
    $('#r-date').addEventListener('input', function (e) { state.receipt.date = e.target.value || '2026-12-19'; touch(); });
    $('#r-motto').addEventListener('input', function (e) { state.receipt.motto = e.target.value; touch(); });
    $('#t-name').addEventListener('input', function (e) { state.ticket.name = e.target.value; touch(); });
    $('#t-goal').addEventListener('input', function (e) { state.ticket.goal = e.target.value; touch(); });
    ['#t-k1', '#t-k2', '#t-k3'].forEach(function (sel, i) {
      $(sel).addEventListener('input', function (e) { state.ticket.keywords[i] = e.target.value; touch(); });
    });
    $('#t-date').addEventListener('input', function (e) { state.ticket.date = e.target.value || '2027-01-01'; touch(); });
    $('#t-time').addEventListener('input', function (e) { state.ticket.time = e.target.value || '00:00'; touch(); });
    $('#t-seat').addEventListener('input', function (e) { state.ticket.seat = e.target.value.toUpperCase(); e.target.value = state.ticket.seat; touch(); });
    $('#t-gate').addEventListener('input', function (e) { state.ticket.gate = e.target.value.toUpperCase(); e.target.value = state.ticket.gate; touch(); });

    $('#download').addEventListener('click', downloadPng);
    $('#copyText').addEventListener('click', function () {
      copyText(shareText()).then(function () { toast(I18N[state.lang].toastText); }).catch(function () { toast(I18N[state.lang].toastFail); });
    });
    $('#copyLink').addEventListener('click', function () {
      copyText(currentUrl()).then(function () { toast(I18N[state.lang].toastLink); }).catch(function () { toast(I18N[state.lang].toastFail); });
    });
  }

  /* ---------------- fonts ---------------- */
  async function ensureFonts() {
    if (!document.fonts || !document.fonts.load) return;
    const sampleKo = '2026 연말 결산 영수증 탑승권 새해 좋았던 순간 꾸준히 내 속도로 시작 휴식 결산필 손님 합계 점 항목 총평 0123456789';
    const sampleEn = '2026 2027 YEAR-END RECEIPT BOARDING PASS SOLO STUDIO abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789';
    const specs = [
      ['400 40px "Instrument Serif"', sampleEn],
      ['italic 400 40px "Instrument Serif"', sampleEn],
      ['600 40px "Noto Serif KR"', sampleKo],
      ['700 40px "Noto Serif KR"', sampleKo],
      ['500 20px "IBM Plex Mono"', sampleEn],
      ['600 20px "IBM Plex Mono"', sampleEn],
      ['500 20px "Pretendard Variable"', sampleKo],
      ['600 20px "Pretendard Variable"', sampleKo],
      ['700 20px "Pretendard Variable"', sampleKo]
    ];
    try {
      await Promise.all(specs.map(function (s) { return document.fonts.load(s[0], s[1]).catch(function () {}); }));
      await document.fonts.ready;
    } catch (e) {}
  }

  /* ---------------- init ---------------- */
  function readHash() {
    const m = /[#&?]c=([A-Za-z0-9_\-]+)/.exec(location.hash || '');
    return m ? decodeState(m[1]) : null;
  }

  async function init() {
    buildThemeButtons();
    const fromUrl = readHash();
    if (fromUrl) {
      state = hydrate(fromUrl);
    } else {
      state = blankState();
      applyPreset('student', true);
    }
    applyI18n();
    syncControls();
    buildItems();
    bindEvents();
    draw();
    // redraw once fonts are ready
    ensureFonts().then(function () { draw(); });
    window.addEventListener('hashchange', function () {
      const st = readHash();
      if (st) { state = hydrate(st); applyI18n(); syncControls(); buildItems(); draw(); }
    });
  }

  // debug / test hook
  window.__yet = {
    getState: function () { return JSON.parse(JSON.stringify(state)); },
    setState: function (patch) { Object.assign(state, patch); applyForm(); syncControls(); queueDraw(); },
    draw: draw,
    encode: function () { return encodeState(state); },
    decode: decodeState,
    shareText: shareText
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
