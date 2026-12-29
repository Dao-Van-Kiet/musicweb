// ==========================================
// 1. BIẾN TOÀN CỤC & TRẠNG THÁI
// ==========================================
const appContent = document.getElementById('app-content');
const tabBtns = document.querySelectorAll('.tab-btn');
const searchInput = document.getElementById('search-input');

// Các phần tử của Player
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');
const playerCover = document.getElementById('player-cover');
const btnPlayPause = document.getElementById('btn-play-pause');
const progressFill = document.getElementById('progress-fill');
const timeCurrent = document.getElementById('time-current');
const timeTotal = document.getElementById('time-total');

// Trình phát nhạc THẬT: một đối tượng Audio duy nhất cho cả trang
const audio = new Audio();
audio.preload = 'metadata';
audio.volume = 0.7;

// Danh sách bài của trang đang xem (mỗi trang render sẽ gán lại biến này)
let currentViewQueue = [];

// Biến quản lý dữ liệu bài hát đã thích (Lưu trong localStorage)
let likedSongs = JSON.parse(localStorage.getItem('likedSongs')) || [];

// Danh sách playlist do người dùng tự tạo (Lưu trong localStorage)
let customPlaylists = JSON.parse(localStorage.getItem('customPlaylists')) || [];

function saveCustomPlaylists() {
    localStorage.setItem('customPlaylists', JSON.stringify(customPlaylists));
}

// Đổi ký tự đặc biệt để chữ người dùng nhập không bị hiểu là HTML
function escapeHtml(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Bỏ dấu tiếng Việt để tìm kiếm "dem" vẫn ra "Đêm"
function normalizeText(text) {
    return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
}

// Chỉ giữ các id bài hát còn tồn tại
function existingIds(ids) {
    return ids.filter(id => songsData.some(s => s.id === id));
}

function getAllPlaylists() {
    return [...customPlaylists, ...playlistsData];
}

// ==========================================
// 2. ĐIỀU HƯỚNG (HASH ROUTER)
// ==========================================
function handleRouting() {
    let hash = window.location.hash || '#/playlists';
    let parts = hash.replace('#/', '').split('/');
    let route = parts[0];
    let id = parts[1];

    tabBtns.forEach(btn => {
        if (btn.getAttribute('data-tab') === route) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    appContent.innerHTML = '';
    toggleLyricsOverlay(false); // chuyển trang thì đóng khung lời

    if (route === 'playlists') {
        renderPlaylistsGrid();
    } else if (route === 'playlist' && id) {
        renderDetailPage('playlist', id);
    } else if (route === 'album' && id) {
        renderDetailPage('album', id);
    } else if (route === 'artist' && id) {
        renderDetailPage('artist', id);
    } else if (route === 'artists') {
        renderArtistsGrid();
    } else if (route === 'albums') {
        renderAlbumsGrid();
    } else if (route === 'liked') {
        renderLikedSongsPage();
    } else if (route === 'search') {
        renderSearchPage();
    } else if (route === 'podcasts') {
        renderPodcastsPage();
    } else if (route === 'credits') {
        renderCreditsPage();
    } else if (route === 'settings') {
        renderSettingsPage();
    } else if (route === 'library') {
        renderLibraryPage();
    } else {
        window.location.hash = '#/playlists';
    }
    markPlayingRow();
}

window.addEventListener('hashchange', handleRouting);
window.addEventListener('DOMContentLoaded', handleRouting);

// ==========================================
// 3. RENDER CÁC TRANG
// ==========================================

// Render lưới Playlists (Trang chủ)
function renderPlaylistsGrid() {
    let html = `<h2 style="margin-bottom: 20px;">Playlists</h2><div class="grid-cards">`;
    getAllPlaylists().forEach(playlist => {
        html += `
            <div class="card" onclick="window.location.hash = '#/playlist/${playlist.id}'">
                <div class="card-img" style="background-image: url('${playlist.cover}'); background-size: cover; background-position: center;"></div>
                <div class="card-title">${escapeHtml(playlist.title)}</div>
                <div class="card-desc">${escapeHtml(playlist.description || 'Không có mô tả')}</div>
            </div>
        `;
    });
    html += `</div>`;
    appContent.innerHTML = html;
}

// Render lưới Albums
function renderAlbumsGrid() {
    let html = `<h2 style="margin-bottom: 20px;">Albums</h2><div class="grid-cards">`;
    albumsData.forEach(album => {
        html += `
            <div class="card" onclick="window.location.hash = '#/album/${album.id}'">
                <div class="card-img" style="background-image: url('${album.cover}'); background-size: cover; background-position: center;"></div>
                <div class="card-title">${escapeHtml(album.title)}</div>
                <div class="card-desc">${escapeHtml(album.artist)} • ${album.songIds.length} bài hát</div>
            </div>
        `;
    });
    html += `</div>`;
    appContent.innerHTML = html;
}

// Render lưới Artists
function renderArtistsGrid() {
    let html = `<h2 style="margin-bottom: 20px;">Artists</h2><div class="grid-cards">`;
    artistsData.forEach(artist => {
        html += `
            <div class="card artist-card" onclick="window.location.hash = '#/artist/${artist.id}'">
                <div class="artist-avatar" style="background-image: url('${artist.cover}');"></div>
                <div class="card-title">${escapeHtml(artist.name)}</div>
                <div class="card-desc">Nghệ sĩ • ${artist.songIds.length} bài hát</div>
            </div>
        `;
    });
    html += `</div>`;
    appContent.innerHTML = html;
}

// Render trang Chi tiết (Playlist, Album hoặc Artist)
function renderDetailPage(type, id) {
    let data, title, desc, cover, songIds, label;

    if (type === 'playlist') {
        data = getAllPlaylists().find(p => p.id === id);
        if (!data) return;
        title = data.title; desc = data.description || 'Không có mô tả'; cover = data.cover; songIds = data.songIds;
        label = 'PLAYLIST';
    } else if (type === 'album') {
        data = albumsData.find(a => a.id === id);
        if (!data) return;
        title = data.title; desc = data.artist; cover = data.cover; songIds = data.songIds;
        label = 'ALBUM';
    } else if (type === 'artist') {
        data = artistsData.find(a => a.id === id);
        if (!data) return;
        title = data.name; desc = 'Nghệ sĩ'; cover = data.cover; songIds = data.songIds;
        label = 'ARTIST';
    } else {
        return;
    }

    songIds = existingIds(songIds);
    currentViewQueue = songIds;
    const ownId = type === 'playlist' && customPlaylists.some(p => p.id === id) ? id : null;

    let html = `
        <div class="detail-header">
            <div class="detail-cover ${type === 'artist' ? 'round' : ''}" style="background-image: url('${cover}');"></div>
            <div class="detail-info">
                <div class="detail-type">${label}</div>
                <h1 class="detail-title">${escapeHtml(title)}</h1>
                <div class="detail-meta">${escapeHtml(desc)} • ${songIds.length} bài hát</div>
            </div>
        </div>
        
        <div class="detail-actions">
            ${songIds.length > 0 ? `<button class="play-big-btn" onclick="playSong(currentViewQueue[0])">▶</button>` : ''}
            <select class="sort-select" id="sort-tracklist">
                <option value="default">Sắp xếp: Mặc định</option>
                <option value="name-asc">Tên (A-Z)</option>
                <option value="artist-asc">Nghệ sĩ (A-Z)</option>
            </select>
            ${ownId ? `
                <button class="text-btn" onclick="renamePlaylist('${ownId}')">Đổi tên</button>
                <button class="text-btn danger" onclick="deletePlaylist('${ownId}')">Xóa playlist</button>` : ''}
        </div>

        <table class="tracklist">
            <thead>
                <tr>
                    <th width="50">#</th>
                    <th>TIÊU ĐỀ</th>
                    <th width="50"></th>
                </tr>
            </thead>
            <tbody id="tracklist-body">
    `;

    if (songIds.length === 0) {
        html += `<tr><td colspan="3" style="color: var(--text-muted); padding: 20px;">Playlist này chưa có bài hát nào. Nhấn nút <strong>+</strong> trên bài hát để thêm vào đây.</td></tr>`;
    } else {
        html += renderTrackRows(songIds, ownId);
    }

    html += `</tbody></table>`;
    appContent.innerHTML = html;

    document.getElementById('sort-tracklist').addEventListener('change', (e) => {
        if (songIds.length === 0) return;
        let sortedIds = [...songIds];
        if (e.target.value === 'name-asc') {
            sortedIds.sort((a, b) => songsData.find(s=>s.id===a).title.localeCompare(songsData.find(s=>s.id===b).title));
        } else if (e.target.value === 'artist-asc') {
            sortedIds.sort((a, b) => songsData.find(s=>s.id===a).artist.localeCompare(songsData.find(s=>s.id===b).artist));
        }
        currentViewQueue = sortedIds;
        document.getElementById('tracklist-body').innerHTML = renderTrackRows(sortedIds, ownId);
        markPlayingRow();
    });
}

// Hàm phụ: Tạo các dòng HTML cho bài hát (đã bỏ nút trái tim, thay bằng nút +)
function renderTrackRows(songIds, ownPlaylistId = null) {
    let html = '';
    songIds.forEach((songId, index) => {
        const song = songsData.find(s => s.id === songId);
        if (!song) return;

        html += `
            <tr class="track-row" data-song-id="${song.id}" onclick="playSong('${song.id}')">
                <td>${index + 1}</td>
                <td>
                    <div class="track-title-col">
                        <div class="track-mini-cover" style="background-image: url('${song.cover}'); background-size: cover;"></div>
                        <div>
                            <div class="track-name">${escapeHtml(song.title)}</div>
                            <div class="track-artist">${escapeHtml(song.artist)}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <button class="add-pl-btn" title="Thêm vào playlist" onclick="openPlaylistPicker(event, '${song.id}')">+</button>
                    ${ownPlaylistId ? `<button class="delete-upload-btn" title="Gỡ khỏi playlist" onclick="removeFromPlaylist(event, '${ownPlaylistId}', '${song.id}')"><i class="fa-solid fa-xmark"></i></button>` : ''}
                </td>
            </tr>
        `;
    });
    return html;
}

// Render trang Yêu thích (gồm Tạo playlist, Playlist đã tạo và Nhạc yêu thích)
function renderLikedSongsPage() {
    const liked = existingIds(likedSongs);
    currentViewQueue = liked;

    let html = `
        <div class="detail-header">
            <div class="detail-cover" style="background: linear-gradient(135deg, #450af5, #c4efd9); display: flex; align-items: center; justify-content: center; font-size: 80px;">❤️</div>
            <div class="detail-info">
                <div class="detail-type">BỘ SƯU TẬP</div>
                <h1 class="detail-title">Yêu thích & Playlist</h1>
                <div class="detail-meta">${liked.length} bài hát yêu thích • ${customPlaylists.length} playlist đã tạo</div>
            </div>
        </div>

        <h3 class="library-section-title">Playlist đã tạo (${customPlaylists.length})</h3>
    `;

    if (customPlaylists.length === 0) {
        html += `<p style="color: var(--text-muted); margin-bottom: 20px;">Bạn chưa tạo playlist nào. Vào <strong>Thư viện</strong> để tạo playlist mới.</p>`;
    } else {
        html += `<div class="grid-cards">`;
        customPlaylists.forEach(pl => {
            html += `
                <div class="card" onclick="window.location.hash = '#/playlist/${pl.id}'">
                    <div class="card-img" style="background-image: url('${pl.cover}'); background-size: cover; background-position: center;"></div>
                    <div class="card-title">${escapeHtml(pl.title)}</div>
                    <div class="card-desc">${escapeHtml(pl.description || 'Không có mô tả')} • ${existingIds(pl.songIds).length} bài hát</div>
                </div>
            `;
        });
        html += `</div>`;
    }

    html += `<h3 class="library-section-title">Nhạc yêu thích (${liked.length})</h3>`;

    if (liked.length === 0) {
        html += `<p style="color: var(--text-muted);">Chưa có bài hát yêu thích nào. Nhấn nút <strong>+</strong> trên bài hát để thêm vào Yêu thích.</p>`;
    } else {
        html += `
            <div class="detail-actions">
                <button class="play-big-btn" onclick="playSong('${liked[0]}')">▶</button>
            </div>
            <table class="tracklist">
                <thead><tr><th width="50">#</th><th>TIÊU ĐỀ</th><th width="50"></th></tr></thead>
                <tbody>${renderTrackRows(liked)}</tbody>
            </table>
        `;
    }

    appContent.innerHTML = html;
}

// Render trang Tìm Kiếm
function renderSearchPage() {
    const rawQuery = searchInput.value.trim();
    const query = normalizeText(rawQuery);
    const has = text => normalizeText(text).includes(query);
    if (!query) {
        appContent.innerHTML = `<h2>Tìm kiếm</h2><p style="color:gray; margin-top:20px;">Nhập từ khóa để tìm kiếm...</p>`;
        return;
    }

    const filteredSongs = songsData.filter(s => has(s.title) || has(s.artist));
    const filteredPlaylists = getAllPlaylists().filter(p => has(p.title));
    const filteredAlbums = albumsData.filter(a => has(a.title) || has(a.artist));
    const filteredArtists = artistsData.filter(a => has(a.name));
    currentViewQueue = filteredSongs.map(s => s.id);

    let html = `<h2>Kết quả tìm kiếm cho: "${escapeHtml(rawQuery)}"</h2>`;

    if (filteredPlaylists.length > 0) {
        html += `<h3 style="margin-top: 30px; margin-bottom: 15px;">Playlists</h3><div class="grid-cards">`;
        filteredPlaylists.forEach(p => {
            html += `
                <div class="card" onclick="window.location.hash = '#/playlist/${p.id}'">
                    <div class="card-img" style="background-image: url('${p.cover}'); background-size: cover;"></div>
                    <div class="card-title">${escapeHtml(p.title)}</div>
                </div>
            `;
        });
        html += `</div>`;
    }

    const cardGroup = (heading, type, items, name) => items.length === 0 ? '' :
        `<h3 style="margin-top: 30px; margin-bottom: 15px;">${heading}</h3><div class="grid-cards">` +
        items.map(x => `
            <div class="card" onclick="window.location.hash = '#/${type}/${x.id}'">
                <div class="card-img" style="background-image: url('${x.cover}'); background-size: cover;"></div>
                <div class="card-title">${escapeHtml(x[name])}</div>
            </div>`).join('') + `</div>`;
    html += cardGroup('Albums', 'album', filteredAlbums, 'title');
    html += cardGroup('Nghệ sĩ', 'artist', filteredArtists, 'name');

    if (filteredSongs.length > 0) {
        html += `<h3 style="margin-top: 30px; margin-bottom: 15px;">Bài hát</h3>
        <table class="tracklist">
            <tbody>${renderTrackRows(filteredSongs.map(s => s.id))}</tbody>
        </table>`;
    }

    if (!filteredPlaylists.length && !filteredSongs.length && !filteredAlbums.length && !filteredArtists.length) {
        html += `<p style="color:gray; margin-top:20px;">Không tìm thấy kết quả nào phù hợp.</p>`;
    }

    appContent.innerHTML = html;
    markPlayingRow();
}

searchInput.addEventListener('input', () => {
    if (!window.location.hash.includes('#/search')) {
        window.location.hash = '#/search';
    } else {
        renderSearchPage();
    }
});

// ==========================================
// 4. CHỨC NĂNG THÊM VÀO PLAYLIST / YÊU THÍCH
// ==========================================
function openPlaylistPicker(event, songId) {
    event.stopPropagation();

    const oldModal = document.getElementById('pl-picker-overlay');
    if (oldModal) oldModal.remove();

    const isLiked = likedSongs.includes(songId);
    const overlay = document.createElement('div');
    overlay.id = 'pl-picker-overlay';
    overlay.className = 'pl-picker-overlay';

    let listHtml = `
        <button class="pl-picker-item ${isLiked ? 'added' : ''}" data-target="liked">
            <span>❤️ Nhạc yêu thích</span>
            <span>${isLiked ? 'Đã thêm ✓' : '+ Thêm'}</span>
        </button>
    `;

    customPlaylists.forEach(pl => {
        const hasSong = pl.songIds.includes(songId);
        listHtml += `
            <button class="pl-picker-item ${hasSong ? 'added' : ''}" data-target="${pl.id}">
                <span>🎵 ${escapeHtml(pl.title)}</span>
                <span>${hasSong ? 'Đã thêm ✓' : '+ Thêm'}</span>
            </button>
        `;
    });

    overlay.innerHTML = `
        <div class="pl-picker-box">
            <div class="pl-picker-title">Thêm vào playlist</div>
            <div class="pl-picker-list">${listHtml}</div>
            <button class="pl-picker-close" id="pl-picker-close">Đóng</button>
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.remove();
    });
    overlay.querySelector('#pl-picker-close').addEventListener('click', () => overlay.remove());

    overlay.querySelectorAll('.pl-picker-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.target;
            if (target === 'liked') {
                if (likedSongs.includes(songId)) {
                    likedSongs = likedSongs.filter(id => id !== songId);
                } else {
                    likedSongs.push(songId);
                }
                localStorage.setItem('likedSongs', JSON.stringify(likedSongs));
            } else {
                const pl = customPlaylists.find(p => p.id === target);
                if (pl) {
                    if (pl.songIds.includes(songId)) {
                        pl.songIds = pl.songIds.filter(id => id !== songId);
                    } else {
                        pl.songIds.push(songId);
                    }
                    saveCustomPlaylists();
                }
            }
            overlay.remove();
            handleRouting();
        });
    });
}

function renamePlaylist(id) {
    const pl = customPlaylists.find(p => p.id === id);
    if (!pl) return;
    const name = (prompt('Tên mới cho playlist:', pl.title) || '').trim();
    if (!name) return;
    pl.title = name;
    saveCustomPlaylists();
    handleRouting();
}

function deletePlaylist(id) {
    const pl = customPlaylists.find(p => p.id === id);
    if (!pl || !confirm(`Xóa playlist "${pl.title}"?`)) return;
    customPlaylists = customPlaylists.filter(p => p.id !== id);
    saveCustomPlaylists();
    window.location.hash = '#/library';
}

function removeFromPlaylist(event, playlistId, songId) {
    event.stopPropagation();
    const pl = customPlaylists.find(p => p.id === playlistId);
    if (!pl) return;
    pl.songIds = pl.songIds.filter(id => id !== songId);
    saveCustomPlaylists();
    handleRouting();
}

function renderPodcastsPage() {
    const ids = songsData.filter(s => s.type === 'podcast').map(s => s.id);
    currentViewQueue = ids;
    appContent.innerHTML = `
        <h2 style="margin-bottom: 20px;">Podcasts</h2>
        <table class="tracklist">
            <thead><tr><th width="50">#</th><th>TIÊU ĐỀ</th><th width="50"></th></tr></thead>
            <tbody>${renderTrackRows(ids)}</tbody>
        </table>`;
}

// ==========================================
// 5. LOGIC PLAYER (AUDIO THẬT)
// ==========================================
// Đổi icon Font Awesome bên trong nút (không ghi đè chữ)
function setIcon(button, name) {
    button.querySelector('i').className = 'fa-solid ' + name;
}

const [btnShuffle, btnPrev, , btnNext, btnRepeat] = document.querySelectorAll('.player-controls .control-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.querySelector('.volume-bar');
const volumeFill = document.querySelector('.volume-fill');
const btnMute = document.getElementById('btn-mute');

let currentSongId = null;
let queue = [];
let queueIndex = -1;
let isShuffle = false;
let repeatMode = 'off';

function playSong(songId) {
    const song = songsData.find(s => s.id === songId);
    if (!song) return;

    if (currentViewQueue.includes(songId)) {
        queue = [...currentViewQueue];
    } else {
        queue = songsData.map(s => s.id);
    }
    queueIndex = queue.indexOf(songId);

    loadAndPlay(song);
}

function loadAndPlay(song) {
    currentSongId = song.id;

    playerTitle.innerText = song.title;
    playerArtist.innerText = song.artist;
    playerCover.style.backgroundImage = `url('${song.cover}')`;
    playerCover.style.backgroundSize = 'cover';
    playerCover.style.backgroundPosition = 'center';

    timeCurrent.innerText = '0:00';
    timeTotal.innerText = song.duration || '0:00';
    progressFill.style.width = '0%';

    audio.src = song.src;
    markPlayingRow();
    savePlayerState();
    audio.play().catch(err => {
        if (err.name !== 'AbortError') console.error('Không phát được:', err);
    });
}

function togglePlayPause() {
    if (!currentSongId) {
        playSong(songsData[0].id);
        return;
    }
    if (audio.paused) {
        audio.play().catch(err => {
            if (err.name !== 'AbortError') console.error('Không phát được:', err);
        });
    } else {
        audio.pause();
    }
}
btnPlayPause.addEventListener('click', togglePlayPause);

function playNext(isAuto = false) {
    if (queue.length === 0) return;

    let next;
    if (isShuffle && queue.length > 1) {
        do {
            next = Math.floor(Math.random() * queue.length);
        } while (next === queueIndex);
    } else {
        next = queueIndex + 1;
        if (next >= queue.length) {
            if (repeatMode === 'all' || !isAuto) {
                next = 0;
            } else {
                return;
            }
        }
    }
    queueIndex = next;
    loadAndPlay(songsData.find(s => s.id === queue[queueIndex]));
}

function playPrev() {
    if (queue.length === 0) return;

    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    queueIndex = queueIndex - 1 < 0 ? queue.length - 1 : queueIndex - 1;
    loadAndPlay(songsData.find(s => s.id === queue[queueIndex]));
}

btnNext.addEventListener('click', () => playNext(false));
btnPrev.addEventListener('click', playPrev);

btnShuffle.addEventListener('click', () => {
    isShuffle = !isShuffle;
    btnShuffle.style.color = isShuffle ? 'var(--accent-color)' : '';
});

btnRepeat.addEventListener('click', () => {
    if (repeatMode === 'off') repeatMode = 'all';
    else if (repeatMode === 'all') repeatMode = 'one';
    else repeatMode = 'off';

    btnRepeat.classList.toggle('repeat-one', repeatMode === 'one');
    btnRepeat.style.color = repeatMode === 'off' ? '' : 'var(--accent-color)';
});

audio.addEventListener('loadedmetadata', () => {
    if (isFinite(audio.duration)) timeTotal.innerText = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
    timeCurrent.innerText = formatTime(audio.currentTime);
    if (isFinite(audio.duration) && audio.duration > 0) {
        progressFill.style.width = (audio.currentTime / audio.duration) * 100 + '%';
    }
});

audio.addEventListener('play', () => { setIcon(btnPlayPause, 'fa-pause'); });
audio.addEventListener('pause', () => { setIcon(btnPlayPause, 'fa-play'); });

audio.addEventListener('ended', () => {
    if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
    } else {
        playNext(true);
    }
});

audio.addEventListener('error', () => {
    if (!audio.src) return;
    const code = audio.error ? audio.error.code : '?';
    console.error('Lỗi tải nhạc (mã ' + code + '):', audio.src);
    playerArtist.innerText = '⚠ Không tải được file nhạc';
    setIcon(btnPlayPause, 'fa-play');
});

// Bấm hoặc giữ rồi kéo trên một thanh, trả về tỉ lệ 0..1
function makeDraggable(bar, onRatio) {
    const update = e => {
        const rect = bar.getBoundingClientRect();
        onRatio(Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1));
    };
    bar.addEventListener('pointerdown', e => {
        bar.setPointerCapture(e.pointerId);
        update(e);
        e.preventDefault();
    });
    bar.addEventListener('pointermove', e => {
        if (bar.hasPointerCapture(e.pointerId)) update(e);
    });
}

makeDraggable(progressBar, ratio => {
    if (isFinite(audio.duration)) audio.currentTime = ratio * audio.duration;
});

function updateVolumeUI() {
    const level = audio.muted ? 0 : audio.volume;
    volumeFill.style.width = level * 100 + '%';
    setIcon(btnMute, level === 0 ? 'fa-volume-xmark' : 'fa-volume-high');
}
audio.addEventListener('volumechange', updateVolumeUI);
updateVolumeUI();

makeDraggable(volumeBar, ratio => {
    audio.muted = false;
    audio.volume = ratio;
});

if (btnMute) {
    btnMute.addEventListener('click', () => {
        audio.muted = !audio.muted;
    });
}

function formatTime(seconds) {
    seconds = Math.floor(seconds);
    let m = Math.floor(seconds / 60);
    let s = seconds % 60;
    if (s < 10) s = '0' + s;
    return `${m}:${s}`;
}

// Đánh dấu dòng của bài đang phát
function markPlayingRow() {
    document.querySelectorAll('.track-row').forEach(row => {
        row.classList.toggle('playing', row.dataset.songId === currentSongId);
    });
}

// Phím cách: phát / dừng (bỏ qua khi đang gõ chữ hoặc đang chọn một nút)
document.addEventListener('keydown', e => {
    if (e.code !== 'Space' || e.repeat) return;
    if (e.target.closest('input, textarea, select, button, a, [contenteditable]')) return;
    e.preventDefault();
    togglePlayPause();
});

// Ghi nhớ trạng thái player
const PLAYER_KEY = 'playerState';

function savePlayerState() {
    if (!currentSongId) return;
    localStorage.setItem(PLAYER_KEY, JSON.stringify({
        songId: currentSongId, queue, time: audio.currentTime, volume: audio.volume
    }));
}

// Âm lượng khôi phục ngay, bài đang nghe khôi phục sau khi nạp xong nhạc tải lên
const savedPlayer = JSON.parse(localStorage.getItem(PLAYER_KEY)) || {};
const savedVolume = Number(localStorage.getItem('volume') ?? savedPlayer.volume ?? 0.7);
if (savedVolume >= 0 && savedVolume <= 1) audio.volume = savedVolume;
updateVolumeUI();
audio.addEventListener('volumechange', () => localStorage.setItem('volume', audio.volume));
audio.addEventListener('pause', savePlayerState);
window.addEventListener('pagehide', savePlayerState);

function restoreLastSong() {
    const song = songsData.find(s => s.id === savedPlayer.songId);
    if (!song || currentSongId) return;
    currentSongId = song.id;
    queue = existingIds(savedPlayer.queue || []);
    queueIndex = queue.indexOf(song.id);
    playerTitle.innerText = song.title;
    playerArtist.innerText = song.artist;
    playerCover.style.backgroundImage = `url('${song.cover}')`;
    playerCover.style.backgroundSize = 'cover';
    playerCover.style.backgroundPosition = 'center';
    timeTotal.innerText = song.duration || '0:00';
    audio.src = song.src;
    audio.addEventListener('loadedmetadata', () => {
        if (currentSongId === song.id) audio.currentTime = savedPlayer.time || 0;
    }, { once: true });
    markPlayingRow();
}

// ==========================================
// 6. HIỆU ỨNG Ô TÌM KIẾM TRƯỢT TỪ TRÁI SANG
// ==========================================
const sidebarSearchIcon = document.querySelector('.search-icon');
const searchInputElement = document.getElementById('search-input');

sidebarSearchIcon.addEventListener('click', () => {
    searchInputElement.classList.toggle('active');
    if (searchInputElement.classList.contains('active')) {
        searchInputElement.focus();
    } else {
        searchInputElement.value = '';
        window.location.hash = '#/playlists';
    }
});

// ==========================================
// 7. THEME & CREDITS
// ==========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

let currentTheme = localStorage.getItem('appTheme') || 'default';
htmlElement.setAttribute('data-theme', currentTheme);

themeToggleBtn.addEventListener('click', () => {
    if (currentTheme === 'default') {
        currentTheme = 'red';
    } else if (currentTheme === 'red') {
        currentTheme = 'purple';
    } else {
        currentTheme = 'default';
    }
    htmlElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('appTheme', currentTheme);
});

const SOURCE_LINKS = {
    SoundHelix: 'https://www.soundhelix.com/',
    NCS: 'https://ncs.io/',
    SoundCloud: 'https://soundcloud.com/'
};

function renderCreditsPage() {
    let html = `
        <h2 style="margin-bottom: 10px;">Credits & Bản quyền</h2>
        <p style="color: var(--text-muted); margin-bottom: 20px;">
            Nội dung trên trang web này chỉ mang tính chất cá nhân và giải trí, không phục vụ mục đích thương mại.
        </p>
        <table class="credits-table">
            <thead>
                <tr>
                    <th>Bài hát</th>
                    <th>Nghệ sĩ</th>
                    <th>Giấy phép</th>
                    <th>Nguồn</th>
                </tr>
            </thead>
            <tbody>
    `;

    songsData.forEach(song => {
        html += `
            <tr>
                <td style="font-weight: 600;">${escapeHtml(song.title)}</td>
                <td>${escapeHtml(song.artist)}</td>
                <td>${song.license}</td>
                <td>${SOURCE_LINKS[song.source]
                    ? `<a href="${SOURCE_LINKS[song.source]}" target="_blank" rel="noopener" class="credits-link">${song.source}</a>`
                    : escapeHtml(song.source)}</td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
        <p style="margin-top: 30px; color: var(--text-muted); font-size: 12px;">
            * Lưu ý: Giao diện lấy cảm hứng từ phong cách thiết kế hiện đại, không sao chép logo hay mã nguồn của bất kỳ nền tảng nào.
        </p>
    `;

    appContent.innerHTML = html;
}

// ==========================================
// 8. TRANG THƯ VIỆN & TẢI NHẠC LÊN
// ==========================================
let uploadedSongIds = [];

// File nhạc tải lên được cất trong IndexedDB để còn nguyên sau khi tải lại trang
const dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open('musicWeb', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('uploads', { keyPath: 'id' });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
});

async function uploadStore(mode, action) {
    const db = await dbPromise;
    return new Promise((resolve, reject) => {
        const tx = db.transaction('uploads', mode);
        const req = action(tx.objectStore('uploads'));
        tx.oncomplete = () => resolve(req.result);
        tx.onabort = () => reject(tx.error);
    });
}

function addUploadedSong(id, title, file) {
    songsData.unshift({
        id,
        title,
        artist: 'Tải lên từ máy',
        cover: 'https://picsum.photos/seed/' + id + '/300/300',
        src: URL.createObjectURL(file),
        duration: '--:--',
        license: 'Local File',
        source: 'Thiết bị của bạn',
        isUploaded: true
    });
    uploadedSongIds.unshift(id);
}

window.addEventListener('DOMContentLoaded', async () => {
    try {
        const saved = await uploadStore('readonly', store => store.getAll());
        saved.forEach(item => addUploadedSong(item.id, item.title, item.file));
        if (saved.length) handleRouting();
    } catch (err) {
        console.warn('Không đọc được nhạc đã tải lên:', err);
    }
    restoreLastSong();
});

function handleUploadMusic(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    files.forEach(file => {
        const songId = 'up_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
        const title = file.name.replace(/\.[^/.]+$/, '');
        addUploadedSong(songId, title, file);
        uploadStore('readwrite', store => store.put({ id: songId, title, file }))
            .catch(() => alert(`Không lưu được "${title}", bài này sẽ mất khi tải lại trang.`));
    });

    event.target.value = '';
    renderLibraryPage();
}

function removeUploadedSong(event, songId) {
    event.stopPropagation();
    const song = songsData.find(s => s.id === songId);
    if (song && song.src && song.src.startsWith('blob:')) {
        URL.revokeObjectURL(song.src);
    }

    uploadedSongIds = uploadedSongIds.filter(id => id !== songId);
    uploadStore('readwrite', store => store.delete(songId)).catch(err => console.warn(err));
    const idx = songsData.findIndex(s => s.id === songId);
    if (idx !== -1) songsData.splice(idx, 1);

    likedSongs = likedSongs.filter(id => id !== songId);
    localStorage.setItem('likedSongs', JSON.stringify(likedSongs));

    customPlaylists.forEach(pl => {
        pl.songIds = pl.songIds.filter(id => id !== songId);
    });
    saveCustomPlaylists();

    renderLibraryPage();
}

function renderLibraryPage() {
    currentViewQueue = [...uploadedSongIds];

    let html = `
        <div class="library-header">
            <h2>Thư viện của bạn</h2>
            <label for="upload-music-input" class="upload-music-btn">
                <i class="fa-solid fa-upload"></i> Tải nhạc lên
            </label>
            <input type="file" id="upload-music-input" accept="audio/*" multiple hidden>
        </div>

        <section class="create-playlist-card">
            <h3>Tạo playlist mới</h3>
            <form id="create-playlist-form" class="create-playlist-form">
                <input type="text" id="new-pl-name" placeholder="Tên playlist" required>
                <textarea id="new-pl-desc" placeholder="Mô tả playlist (không bắt buộc)"></textarea>
                <div class="create-playlist-actions">
                    <button type="submit" class="upload-music-btn">Tạo playlist</button>
                </div>
            </form>
        </section>

        <h3 class="library-section-title">Nhạc đã tải lên (${uploadedSongIds.length})</h3>
    `;

    if (uploadedSongIds.length === 0) {
        html += `<div class="upload-empty">Chưa có bài hát nào. Nhấn <strong>"Tải nhạc lên"</strong> để thêm file nhạc (.mp3, .m4a, .wav, .ogg...) từ máy của bạn.</div>`;
    } else {
        html += `
            <table class="tracklist">
                <thead>
                    <tr>
                        <th width="50">#</th>
                        <th>TIÊU ĐỀ</th>
                        <th width="50"></th>
                        <th width="50"></th>
                    </tr>
                </thead>
                <tbody>
        `;
        uploadedSongIds.forEach((songId, index) => {
            const song = songsData.find(s => s.id === songId);
            if (!song) return;

            html += `
                <tr class="track-row" data-song-id="${song.id}" onclick="playSong('${song.id}')">
                    <td>${index + 1}</td>
                    <td>
                        <div class="track-title-col">
                            <div class="track-mini-cover" style="background-image: url('${song.cover}'); background-size: cover; background-position: center;"></div>
                            <div>
                                <div class="track-name">${escapeHtml(song.title)}</div>
                                <div class="track-artist">${escapeHtml(song.artist)}</div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <button class="add-pl-btn" title="Thêm vào playlist" onclick="openPlaylistPicker(event, '${song.id}')">+</button>
                    </td>
                    <td>
                        <button class="delete-upload-btn" title="Xóa bài này" onclick="removeUploadedSong(event, '${song.id}')">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        });
        html += `</tbody></table>`;
    }

    // 1. Phần Yêu thích & Playlist đã tạo
    html += `<h3 class="library-section-title">Đã thích & Playlist</h3><div class="grid-cards">`;
    html += `
        <div class="card" onclick="window.location.hash = '#/liked'">
            <div class="card-img" style="background: linear-gradient(135deg, #450af5, #c4efd9); display: flex; align-items: center; justify-content: center; font-size: 50px;">❤️</div>
            <div class="card-title">Yêu thích & Playlist</div>
            <div class="card-desc">${existingIds(likedSongs).length} bài thích • ${customPlaylists.length} playlist</div>
        </div>
    `;
    html += `</div>`;

    // 2. Phần Playlists
    html += `<h3 class="library-section-title">Playlists</h3><div class="grid-cards">`;
    getAllPlaylists().forEach(playlist => {
        html += `
            <div class="card" onclick="window.location.hash = '#/playlist/${playlist.id}'">
                <div class="card-img" style="background-image: url('${playlist.cover}'); background-size: cover; background-position: center;"></div>
                <div class="card-title">${escapeHtml(playlist.title)}</div>
                <div class="card-desc">${escapeHtml(playlist.description || 'Không có mô tả')}</div>
            </div>
        `;
    });
    html += `</div>`;

    // 3. Phần Albums
    html += `<h3 class="library-section-title">Albums</h3><div class="grid-cards">`;
    albumsData.forEach(album => {
        html += `
            <div class="card" onclick="window.location.hash = '#/album/${album.id}'">
                <div class="card-img" style="background-image: url('${album.cover}'); background-size: cover; background-position: center;"></div>
                <div class="card-title">${escapeHtml(album.title)}</div>
                <div class="card-desc">${escapeHtml(album.artist)}</div>
            </div>
        `;
    });
    html += `</div>`;

    appContent.innerHTML = html;
    markPlayingRow();

    // Gắn sự kiện tải nhạc lên
    const uploadInput = document.getElementById('upload-music-input');
    if (uploadInput) {
        uploadInput.addEventListener('change', handleUploadMusic);
    }

    // Gắn sự kiện tạo playlist mới
    const form = document.getElementById('create-playlist-form');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const title = document.getElementById('new-pl-name').value.trim();
            const description = document.getElementById('new-pl-desc').value.trim();
            if (!title) return;

            const id = 'cpl_' + Date.now();
            customPlaylists.unshift({
                id,
                title,
                description,
                cover: 'https://picsum.photos/seed/' + id + '/300/300',
                songIds: []
            });
            saveCustomPlaylists();
            renderLibraryPage();
        });
    }
}

// ==========================================
// 9. CHỨC NĂNG LYRICS & KARAOKE
// ==========================================
const btnLyrics = document.getElementById('btn-lyrics');
const lyricsOverlay = document.getElementById('lyrics-overlay');
const lyricsCloseBtn = document.getElementById('lyrics-close-btn');
const lyricsSongTitle = document.getElementById('lyrics-song-title');
const lyricsSongArtist = document.getElementById('lyrics-song-artist');
const lyricsBody = document.getElementById('lyrics-body');

const lyricsPasteBtn = document.getElementById('lyrics-paste-btn');
const lyricsPastePanel = document.getElementById('lyrics-paste-panel');
const lyricsPasteTextarea = document.getElementById('lyrics-paste-textarea');
const lyricsPasteStatus = document.getElementById('lyrics-paste-status');
const lyricsPasteCancel = document.getElementById('lyrics-paste-cancel');
const lyricsPasteSubmit = document.getElementById('lyrics-paste-submit');
const lyricsFileInput = document.getElementById('lyrics-file-input');

const savedLyricsMap = JSON.parse(localStorage.getItem('savedLyricsMap')) || {};
let currentLyrics = [];
let activeLyricIndex = -1;

function toggleLyricsOverlay(forceState) {
    const isOpen = typeof forceState === 'boolean'
        ? forceState
        : !lyricsOverlay.classList.contains('active');

    lyricsOverlay.classList.toggle('active', isOpen);
    btnLyrics.classList.toggle('active', isOpen);

    if (isOpen) {
        syncLyricsHeaderAndContent();
    }
}

btnLyrics.addEventListener('click', () => toggleLyricsOverlay());
lyricsCloseBtn.addEventListener('click', () => toggleLyricsOverlay(false));

async function syncLyricsHeaderAndContent() {
    if (!currentSongId) {
        lyricsSongTitle.innerText = 'Chưa phát bài nào';
        lyricsSongArtist.innerText = 'Nghệ sĩ';
        currentLyrics = [];
        renderLyrics();
        return;
    }

    const song = songsData.find(s => s.id === currentSongId);
    if (!song) return;

    lyricsSongTitle.innerText = song.title;
    lyricsSongArtist.innerText = song.artist;
    activeLyricIndex = -1;

    if (savedLyricsMap[currentSongId] && savedLyricsMap[currentSongId].length > 0) {
        currentLyrics = savedLyricsMap[currentSongId];
        renderLyrics();
        return;
    }

    if (song.lyrics) {
        lyricsBody.innerHTML = `<p class="lyrics-placeholder">Đang tải lời bài hát...</p>`;
        try {
            const res = await fetch(encodeURI(song.lyrics));
            if (!res.ok) throw new Error('Không tìm thấy file lyric');
            const rawText = await res.text();
            if (currentSongId !== song.id) return; // đã chuyển bài
            currentLyrics = parseLyrics(rawText);
            renderLyrics();
        } catch (err) {
            console.warn('Không tải được file lyric:', song.lyrics, err);
            currentLyrics = [];
            renderLyrics();
        }
    } else {
        currentLyrics = [];
        renderLyrics();
    }
}

// Nhận cả .lrc và .srt / .vtt
function parseLyrics(rawText) {
    return rawText.includes('-->') ? parseSubtitleText(rawText) : parseLrcText(rawText);
}

// Mỗi khối cách nhau bằng dòng trống: dòng có "-->" chứa mốc bắt đầu, các dòng sau là lời
function parseSubtitleText(rawText) {
    const parsed = [];
    rawText.replace(/\r/g, '').split(/\n\s*\n/).forEach(block => {
        const lines = block.split('\n');
        const i = lines.findIndex(l => l.includes('-->'));
        if (i === -1) return;
        const m = lines[i].match(/^\s*(?:(\d+):)?(\d{1,2}):(\d{2})[.,](\d{1,3})/);
        const text = lines.slice(i + 1).join(' ').replace(/<[^>]*>/g, '').trim();
        if (!m || !text) return;
        parsed.push({ time: (+m[1] || 0) * 3600 + +m[2] * 60 + +m[3] + +m[4].padEnd(3, '0') / 1000, text });
    });
    return parsed.sort((a, b) => a.time - b.time);
}

function parseLrcText(rawText) {
    const lines = rawText.split(/\r?\n/);
    const parsed = [];
    const timeRegex = /\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]/g;

    lines.forEach(line => {
        const matches = [...line.matchAll(timeRegex)];
        const text = line.replace(timeRegex, '').trim();
        if (matches.length === 0 || !text) return;

        matches.forEach(m => {
            const min = parseInt(m[1], 10);
            const sec = parseInt(m[2], 10);
            let ms = 0;
            if (m[3]) {
                ms = m[3].length === 1 ? parseInt(m[3], 10) * 100
                   : m[3].length === 2 ? parseInt(m[3], 10) * 10
                   : parseInt(m[3], 10);
            }
            parsed.push({ time: min * 60 + sec + ms / 1000, text });
        });
    });

    parsed.sort((a, b) => a.time - b.time);
    return parsed;
}

function renderLyrics() {
    if (!currentLyrics.length) {
        lyricsBody.innerHTML = `<p class="lyrics-placeholder">Chưa có lời bài hát. Nhấn "Paste lyric" để dán lời hoặc "Tệp" để tải file (.lrc, .srt, .vtt, .txt).</p>`;
        return;
    }

    lyricsBody.innerHTML = currentLyrics.map((item, idx) =>
        `<div class="lyric-line" data-index="${idx}" data-time="${item.time}">${escapeHtml(item.text)}</div>`
    ).join('');

    lyricsBody.querySelectorAll('.lyric-line').forEach(el => {
        el.addEventListener('click', () => {
            const t = parseFloat(el.dataset.time);
            if (!isNaN(t) && isFinite(audio.duration)) {
                audio.currentTime = t;
            }
        });
    });
}

lyricsPasteBtn.addEventListener('click', () => {
    const isHidden = lyricsPastePanel.hidden;
    lyricsPastePanel.hidden = !isHidden;
    lyricsPasteBtn.classList.toggle('active', isHidden);
    lyricsPasteStatus.innerText = '';
    if (isHidden) lyricsPasteTextarea.focus();
});

lyricsPasteCancel.addEventListener('click', () => {
    lyricsPastePanel.hidden = true;
    lyricsPasteBtn.classList.remove('active');
    lyricsPasteStatus.innerText = '';
});

lyricsPasteSubmit.addEventListener('click', () => {
    const raw = lyricsPasteTextarea.value.trim();
    const parsed = parseLyrics(raw);

    if (!parsed.length) {
        lyricsPasteStatus.innerText = 'Không tìm thấy mốc thời gian hợp lệ [mm:ss.xx].';
        return;
    }

    currentLyrics = parsed;
    activeLyricIndex = -1;
    if (currentSongId) {
        savedLyricsMap[currentSongId] = parsed;
        localStorage.setItem('savedLyricsMap', JSON.stringify(savedLyricsMap));
    }

    renderLyrics();
    lyricsPastePanel.hidden = true;
    lyricsPasteBtn.classList.remove('active');
    lyricsPasteStatus.innerText = '';
});

lyricsFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        const parsed = parseLyrics(String(reader.result || ''));
        if (parsed.length) {
            currentLyrics = parsed;
            activeLyricIndex = -1;
            if (currentSongId) {
                savedLyricsMap[currentSongId] = parsed;
                localStorage.setItem('savedLyricsMap', JSON.stringify(savedLyricsMap));
            }
            renderLyrics();
        } else {
            alert('Không đọc được mốc thời gian trong file này.');
        }
    };
    reader.readAsText(file);
    e.target.value = '';
});

audio.addEventListener('loadedmetadata', () => {
    if (lyricsOverlay.classList.contains('active')) {
        syncLyricsHeaderAndContent();
    }
});

audio.addEventListener('timeupdate', () => {
    if (!currentLyrics.length || !lyricsOverlay.classList.contains('active')) return;

    const now = audio.currentTime;
    let newIndex = -1;
    for (let i = 0; i < currentLyrics.length; i++) {
        if (now >= currentLyrics[i].time) newIndex = i;
        else break;
    }

    if (newIndex !== activeLyricIndex) {
        const prevEl = lyricsBody.querySelector('.lyric-line.active');
        if (prevEl) prevEl.classList.remove('active');

        activeLyricIndex = newIndex;
        if (activeLyricIndex !== -1) {
            const curEl = lyricsBody.querySelector(`.lyric-line[data-index="${activeLyricIndex}"]`);
            if (curEl) {
                curEl.classList.add('active');
                curEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }
});