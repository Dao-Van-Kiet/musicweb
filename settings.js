/**
 * settings.js
 * Trang Cài đặt (#/settings): gồm Equalizer (9 dải tần) và thẻ Liên hệ
 * gửi trực tiếp về Gmail qua FormSubmit.
 *
 * Cần nạp sau: data.js, eq-data.js, app.js
 */

// ==========================================
// 1. TRẠNG THÁI & LƯU TRỮ
// ==========================================
const EQ_STORAGE_KEY = 'eqState';

// Kích thước hệ tọa độ của đồ thị SVG (viewBox), SVG tự co giãn theo khung
const EQ_GRAPH_W = 360;
const EQ_GRAPH_H = 170;
const EQ_GRAPH_PAD = 16; // chừa mép trên và dưới để điểm không bị cắt
const EQ_STEP = 0.5;     // khi kéo, mức dB được làm tròn theo bước này

// Trạng thái hiện tại: preset đang chọn và mức dB của 9 dải
let eqState = loadEqState();

function createDefaultEqState() {
    return {
        preset: eqPresets.length ? eqPresets[0].name : 'custom',
        gains: eqBands.map(() => 0)
    };
}

function clampNumber(value, min, max) {
    const n = Number(value);
    if (isNaN(n)) return 0;
    return Math.min(max, Math.max(min, n));
}

function loadEqState() {
    const state = createDefaultEqState();
    try {
        const saved = JSON.parse(localStorage.getItem(EQ_STORAGE_KEY));
        if (saved && Array.isArray(saved.gains) && saved.gains.length === eqBands.length) {
            state.gains = saved.gains.map(g => clampNumber(g, EQ_MIN_DB, EQ_MAX_DB));
            state.preset = saved.preset || 'custom';
        }
    } catch (err) {
        // Dữ liệu lưu bị hỏng thì dùng giá trị mặc định
    }
    return state;
}

function saveEqState() {
    try {
        localStorage.setItem(EQ_STORAGE_KEY, JSON.stringify({
            preset: eqState.preset,
            gains: eqState.gains
        }));
    } catch (err) {
        // Trình duyệt chặn localStorage thì bỏ qua, EQ vẫn dùng được trong phiên này
    }
}

// ==========================================
// 2. HÀM PHỤ
// ==========================================
function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatFreqLong(hz) {
    return hz >= 1000 ? (hz / 1000) + ' kHz' : hz + ' Hz';
}

// 115 -> { num: '115', unit: 'Hz' },  1250 -> { num: '1.25', unit: 'kHz' }
function formatFreqParts(hz) {
    return hz >= 1000
        ? { num: String(hz / 1000), unit: 'kHz' }
        : { num: String(hz), unit: 'Hz' };
}

function formatDb(gain) {
    return (gain > 0 ? '+' : '') + gain + ' dB';
}

// Mức dB -> tọa độ y trong SVG (0 dB nằm giữa, +12 dB ở trên cùng)
function gainToY(gain) {
    const mid = EQ_GRAPH_H / 2;
    return mid - (gain / EQ_MAX_DB) * (mid - EQ_GRAPH_PAD);
}

// Tọa độ y trong SVG -> mức dB (giới hạn trong khoảng cho phép, làm tròn theo EQ_STEP)
function yToGain(y) {
    const mid = EQ_GRAPH_H / 2;
    const gain = ((mid - y) / (mid - EQ_GRAPH_PAD)) * EQ_MAX_DB;
    const rounded = Math.round(gain / EQ_STEP) * EQ_STEP;
    return clampNumber(rounded, EQ_MIN_DB, EQ_MAX_DB);
}

// Lấy 9 mức dB của một preset (thiếu dải nào thì coi là 0)
function presetToGains(preset) {
    return eqBands.map((_, i) => clampNumber(preset.gains && preset.gains[i], EQ_MIN_DB, EQ_MAX_DB));
}

// Tìm preset khớp đúng với 9 mức dB hiện tại, không có thì trả về 'custom'
function findMatchingPresetName() {
    const match = eqPresets.find(p => presetToGains(p).every((g, i) => g === eqState.gains[i]));
    return match ? match.name : 'custom';
}

// ==========================================
// 3. DỰNG GIAO DIỆN
// ==========================================
function buildPresetOptions() {
    const selectedIndex = eqPresets.findIndex(p => p.name === eqState.preset);
    const options = eqPresets.map((p, i) =>
        `<option value="${i}" ${i === selectedIndex ? 'selected' : ''}>${escapeHtml(p.name)}</option>`
    );
    options.push(`<option value="custom" ${selectedIndex === -1 ? 'selected' : ''}>Tùy chỉnh</option>`);
    return options.join('');
}

// Đồ thị: đường cong, vùng tô mờ, 9 đường gạch đứt và 9 điểm kéo được.
// Ở đây chỉ dựng cấu trúc; vị trí dọc của các điểm do updateGraph() đặt.
function buildGraphSvg() {
    const colW = EQ_GRAPH_W / eqBands.length;

    const guides = eqBands.map((_, i) => {
        const x = colW * (i + 0.5);
        return `<line class="eq-guide" x1="${x}" y1="6" x2="${x}" y2="${EQ_GRAPH_H}"/>`;
    }).join('');

    const points = eqBands.map((hz, i) => {
        const x = colW * (i + 0.5);
        return `
            <g class="eq-point" data-index="${i}" tabindex="0" role="slider"
               aria-label="${formatFreqLong(hz)}"
               aria-valuemin="${EQ_MIN_DB}" aria-valuemax="${EQ_MAX_DB}" aria-valuenow="0">
                <title></title>
                <circle class="eq-point-hit" cx="${x}" cy="0" r="14"/>
                <circle class="eq-point-ring" cx="${x}" cy="0" r="6"/>
                <circle class="eq-point-dot" cx="${x}" cy="0" r="2.5"/>
            </g>`;
    }).join('');

    return `
        <svg class="eq-graph" id="eq-graph" viewBox="0 0 ${EQ_GRAPH_W} ${EQ_GRAPH_H}">
            <defs>
                <linearGradient id="eq-fade" x1="0" y1="0" x2="0" y2="1">
                    <stop class="eq-fade-top" offset="0"/>
                    <stop class="eq-fade-bottom" offset="1"/>
                </linearGradient>
            </defs>
            <line class="eq-zero" x1="0" y1="${EQ_GRAPH_H / 2}" x2="${EQ_GRAPH_W}" y2="${EQ_GRAPH_H / 2}"/>
            ${guides}
            <polygon class="eq-area" id="eq-area" points=""/>
            <polyline class="eq-line" id="eq-line" points=""/>
            ${points}
        </svg>
    `;
}

// Hàng số dB ở trên mỗi dải (dùng chung lưới 9 cột nên thẳng hàng với 9 điểm)
function buildValuesHtml() {
    return eqState.gains.map((gain, i) => `
        <div class="eq-value" data-index="${i}">${formatDb(gain)}</div>
    `).join('');
}

// Hàng chú thích: mỗi dải một cột, 9 cột bằng nhau nên thẳng hàng với 9 điểm trên đồ thị
function buildBandsHtml() {
    return eqBands.map(hz => {
        const f = formatFreqParts(hz);
        return `
            <div class="eq-band">
                <span class="eq-band-num">${f.num}</span>
                <span class="eq-band-unit">${f.unit}</span>
            </div>`;
    }).join('');
}

function renderSettingsPage() {
    appContent.innerHTML = `
        <div class="settings-page">
            <section class="eq-card">
                <div class="eq-header">
                    <h3 class="eq-title">Equalizer</h3>
                    <select id="eq-preset" class="eq-preset-select" aria-label="Chọn preset">
                        ${buildPresetOptions()}
                    </select>
                </div>
                <div class="eq-values" id="eq-values">${buildValuesHtml()}</div>
                ${buildGraphSvg()}
                <div class="eq-bands">${buildBandsHtml()}</div>
            </section>

            <section class="contact-card">
                <h3 class="contact-title">Liên hệ</h3>
                <p class="contact-subtitle">Gửi góp ý hoặc phản hồi trực tiếp về <strong>kietdao149@gmail.com</strong></p>

                <form id="contact-form" class="contact-form">
                    <div class="contact-group">
                        <label for="contact-name">Họ và tên</label>
                        <input type="text" id="contact-name" placeholder="Nhập tên của bạn" required>
                    </div>

                    <div class="contact-group">
                        <label for="contact-subject">Tiêu đề</label>
                        <input type="text" id="contact-subject" placeholder="Chủ đề liên hệ" required>
                    </div>

                    <div class="contact-group">
                        <label for="contact-message">Nội dung</label>
                        <textarea id="contact-message" placeholder="Nhập nội dung cần trao đổi..." required></textarea>
                    </div>

                    <div class="contact-actions">
                        <button type="submit" class="contact-submit-btn">Gửi liên hệ</button>
                        <span class="contact-direct">
                            Hoặc bấm: <a href="mailto:kietdao149@gmail.com">kietdao149@gmail.com</a>
                        </span>
                    </div>
                </form>
            </section>
        </div>
    `;

    updateGraph();
    bindSettingsEvents();
}

// ==========================================
// 4. CẬP NHẬT ĐỒ THỊ (không dựng lại SVG, chỉ đổi thuộc tính)
// ==========================================
function updateGraph() {
    const colW = EQ_GRAPH_W / eqBands.length;
    const coords = eqState.gains.map((g, i) => ({ x: colW * (i + 0.5), y: gainToY(g) }));

    const line = coords.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const first = coords[0];
    const last = coords[coords.length - 1];
    const area = `${line} ${last.x.toFixed(1)},${EQ_GRAPH_H} ${first.x.toFixed(1)},${EQ_GRAPH_H}`;

    document.getElementById('eq-line').setAttribute('points', line);
    document.getElementById('eq-area').setAttribute('points', area);

    document.querySelectorAll('.eq-point').forEach(group => {
        const i = Number(group.dataset.index);
        group.querySelectorAll('circle').forEach(c => c.setAttribute('cy', coords[i].y.toFixed(1)));
        group.setAttribute('aria-valuenow', eqState.gains[i]);
        // Gợi ý hiện khi rê chuột lên điểm
        group.querySelector('title').textContent = formatFreqLong(eqBands[i]) + ': ' + formatDb(eqState.gains[i]);
    });

    // Cập nhật số dB phía trên mỗi dải
    document.querySelectorAll('#eq-values .eq-value').forEach(el => {
        const i = Number(el.dataset.index);
        el.textContent = formatDb(eqState.gains[i]);
    });

    // Mỗi lần mức dB đổi (kéo, chọn preset, phím) thì đẩy sang bộ lọc âm thanh
    applyEqToAudio();
}

function syncPresetSelect() {
    const index = eqPresets.findIndex(p => p.name === eqState.preset);
    document.getElementById('eq-preset').value = index === -1 ? 'custom' : String(index);
}

// Sau khi người dùng tự kéo: nếu trùng một preset thì chọn preset đó, không thì "Tùy chỉnh"
function markCustom() {
    eqState.preset = findMatchingPresetName();
    syncPresetSelect();
    saveEqState();
}

function applyPreset(preset) {
    eqState.gains = presetToGains(preset);
    eqState.preset = preset.name;
    updateGraph();
    saveEqState();
}

// ==========================================
// 5. SỰ KIỆN
// ==========================================
function bindSettingsEvents() {
    const presetSelect = document.getElementById('eq-preset');
    const svg = document.getElementById('eq-graph');

    presetSelect.addEventListener('change', () => {
        if (presetSelect.value === 'custom') {
            eqState.preset = 'custom';
            saveEqState();
        } else {
            applyPreset(eqPresets[Number(presetSelect.value)]);
        }
    });

    svg.querySelectorAll('.eq-point').forEach(group => {
        const i = Number(group.dataset.index);
        let dragging = false;
        let moved = false;

        group.addEventListener('pointerdown', e => {
            dragging = true;
            moved = false;
            group.classList.add('dragging');
            // Giữ chuột/ngón tay "dính" vào điểm dù kéo ra khỏi vòng tròn
            try {
                group.setPointerCapture(e.pointerId);
            } catch (err) {
                // Một số trình duyệt cũ không hỗ trợ, bỏ qua: vẫn kéo được trong vòng tròn
            }
            e.preventDefault();
        });

        group.addEventListener('pointermove', e => {
            if (!dragging) return;
            // Đổi vị trí chuột (pixel màn hình) sang tọa độ trong SVG
            const rect = svg.getBoundingClientRect();
            const y = (e.clientY - rect.top) * (EQ_GRAPH_H / rect.height);
            const gain = yToGain(y);
            if (gain !== eqState.gains[i]) {
                eqState.gains[i] = gain;
                moved = true;
                updateGraph();
            }
        });

        const endDrag = () => {
            if (!dragging) return;
            dragging = false;
            group.classList.remove('dragging');
            if (moved) markCustom();
        };
        group.addEventListener('pointerup', endDrag);
        group.addEventListener('pointercancel', endDrag);

        // Bàn phím: bấm vào điểm rồi dùng mũi tên lên/xuống (mỗi lần 1 dB)
        group.addEventListener('keydown', e => {
            if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
            e.preventDefault();
            const step = e.key === 'ArrowUp' ? 1 : -1;
            eqState.gains[i] = clampNumber(eqState.gains[i] + step, EQ_MIN_DB, EQ_MAX_DB);
            updateGraph();
            markCustom();
        });
    });

    // Đổi cách gửi: gửi thẳng về Gmail qua FormSubmit (không mở Outlook/Mail)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async e => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.contact-submit-btn');
            const name = document.getElementById('contact-name').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            submitBtn.disabled = true;
            submitBtn.textContent = 'Đang gửi...';

            try {
                const res = await fetch('https://formsubmit.co/ajax/kietdao149@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name: name,
                        _subject: `[Liên hệ Music Web] ${subject}`,
                        message: message,
                        _captcha: 'false'
                    })
                });

                if (res.ok) {
                    alert('Gửi liên hệ thành công! Cảm ơn bạn.');
                    contactForm.reset();
                } else {
                    alert('Gửi thất bại. Bạn vui lòng thử lại sau nhé.');
                }
            } catch (err) {
                alert('Lỗi kết nối mạng. Không thể gửi liên hệ lúc này.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Gửi liên hệ';
            }
        });
    }
}

// ==========================================
// 6. NÚT CÀI ĐẶT TRÊN TOPBAR
// ==========================================
function updateSettingsBtnActive() {
    const btn = document.getElementById('settings-btn');
    if (btn) {
        btn.classList.toggle('active', window.location.hash.startsWith('#/settings'));
    }
}

window.addEventListener('hashchange', updateSettingsBtnActive);
window.addEventListener('DOMContentLoaded', updateSettingsBtnActive);

// ==========================================
// 7. NỐI EQ VÀO ÂM THANH THẬT (Web Audio API)
// ==========================================
// Đường đi của âm thanh:
//   audio -> preGain -> bộ lọc 115 Hz -> ... -> bộ lọc 13 kHz -> loa
// Mỗi điểm trên đồ thị điều khiển mức tăng giảm (dB) của một bộ lọc dạng "peaking".
// `audio` là đối tượng phát nhạc tạo trong app.js.
const EQ_Q = 1.0; // độ "nhọn" của mỗi dải: số lớn thì dải hẹp hơn

let eqAudio = null; // { ctx, preGain, filters } khi đã nối, null khi chưa

function isEqFlat() {
    return eqState.gains.every(g => g === 0);
}

// Trình duyệt chỉ cho xử lý âm thanh của file CÙNG NGUỒN với trang web.
// File ở địa chỉ khác (ví dụ link SoundHelix) sẽ bị câm nếu đi qua bộ lọc.
function isAudioSourceSameOrigin() {
    const src = audio.src || audio.currentSrc;
    if (!src) return false;
    try {
        const url = new URL(src, window.location.href);
        if (url.protocol === 'data:' || url.protocol === 'blob:') return true;
        if (window.location.protocol === 'file:') return false; // mở thẳng file thì không dùng được
        return url.origin === window.location.origin;
    } catch (err) {
        return false;
    }
}

// Chỉ nối khi THẬT SỰ cần: EQ đã lệch khỏi Flat và bài hiện tại là file cùng nguồn.
// (Đã nối rồi thì không thể gỡ ra, nên mình tránh nối sớm khi chưa cần.)
function ensureEqAudio() {
    if (eqAudio) return true;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx || isEqFlat()) return false;
    if (!isAudioSourceSameOrigin()) {
        console.warn('EQ: bài hiện tại không cùng nguồn với trang web nên chưa áp dụng EQ.');
        return false;
    }

    try {
        const ctx = new AudioCtx();
        const source = ctx.createMediaElementSource(audio);
        const preGain = ctx.createGain();
        const filters = eqBands.map(hz => {
            const f = ctx.createBiquadFilter();
            f.type = 'peaking';
            f.frequency.value = hz;
            f.Q.value = EQ_Q;
            f.gain.value = 0;
            return f;
        });

        // Nối thành một chuỗi: source -> preGain -> filters[0] -> ... -> loa
        let node = source;
        node.connect(preGain);
        node = preGain;
        filters.forEach(f => {
            node.connect(f);
            node = f;
        });
        node.connect(ctx.destination);

        eqAudio = { ctx, preGain, filters };
        return true;
    } catch (err) {
        console.warn('EQ: không nối được vào âm thanh:', err);
        return false;
    }
}

// Đẩy 9 mức dB hiện tại vào 9 bộ lọc
function applyEqToAudio() {
    if (!ensureEqAudio()) return;
    const { ctx, preGain, filters } = eqAudio;

    // Trình duyệt có thể tạm dừng hệ thống âm thanh cho tới khi người dùng bấm gì đó
    if (ctx.state === 'suspended') ctx.resume();

    // setTargetAtTime làm giá trị đổi từ từ trong vài chục mili giây, tránh tiếng "rắc" khi kéo
    const now = ctx.currentTime;
    filters.forEach((f, i) => f.gain.setTargetAtTime(eqState.gains[i], now, 0.02));

    // Hạ âm lượng chung đúng bằng mức tăng lớn nhất để nhạc không bị méo (vỡ tiếng)
    const maxBoost = Math.max(0, ...eqState.gains);
    preGain.gain.setTargetAtTime(Math.pow(10, -maxBoost / 20), now, 0.02);
}

// Mỗi lần bắt đầu phát: nối/áp dụng EQ đã lưu (đúng lúc người dùng vừa bấm play)
audio.addEventListener('play', () => {
    if (eqAudio && !isAudioSourceSameOrigin()) {
        console.warn('EQ: bài này lấy từ nguồn ngoài nên sẽ im lặng khi EQ đang bật. Tải lại trang để nghe bài này.');
    }
    applyEqToAudio();
});