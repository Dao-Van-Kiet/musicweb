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

// ==========================================
// 2. ĐIỀU HƯỚNG (HASH ROUTER)
// ==========================================
function handleRouting() {
    // Lấy hash, VD: "#/playlist/pl1"
    let hash = window.location.hash || '#/playlists';
    let parts = hash.replace('#/', '').split('/'); // Tách thành mảng: ["playlist", "pl1"]
    let route = parts[0]; // "playlist"
    let id = parts[1];    // "pl1"

    // Cập nhật active cho Tab
    tabBtns.forEach(btn => {
        if (btn.getAttribute('data-tab') === route) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    appContent.innerHTML = ''; // Xóa nội dung cũ

    // Điều hướng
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
        appContent.innerHTML = `<h2>Podcasts</h2><p style="color:gray; margin-top:20px;">Tính năng đang được xây dựng...</p>`;
    } else if (route === 'credits') {
        renderCreditsPage();
    } else if (route === 'settings') {
        renderSettingsPage();
    } else if (route === 'library') {
        renderLibraryPage();
    } else {
        window.location.hash = '#/playlists';
    }
}

window.addEventListener('hashchange', handleRouting);
window.addEventListener('DOMContentLoaded', handleRouting);

// ==========================================
// 3. RENDER CÁC TRANG
// ==========================================

// Render lưới Playlists (Trang chủ)
function renderPlaylistsGrid() {
    let html = `<h2 style="margin-bottom: 20px;">Playlists</h2><div class="grid-cards">`;
    playlistsData.forEach(playlist => {
        html += `
            <div class="card" onclick="window.location.hash = '#/playlist/${playlist.id}'">
                <div class="card-img" style="background-image: url('${playlist.cover}'); background-size: cover;"></div>
                <div class="card-title">${playlist.title}</div>
                <div class="card-desc">${playlist.description}</div>
            </div>
        `;
    });
    html += `</div>`;
    appContent.innerHTML = html;
}

// Render lưới Albums (bố cục giống Playlists)
function renderAlbumsGrid() {
    let html = `<h2 style="margin-bottom: 20px;">Albums</h2><div class="grid-cards">`;
    albumsData.forEach(album => {
        html += `
            <div class="card" onclick="window.location.hash = '#/album/${album.id}'">
                <div class="card-img" style="background-image: url('${album.cover}'); background-size: cover; background-position: center;"></div>
                <div class="card-title">${album.title}</div>
                <div class="card-desc">${album.artist} • ${album.songIds.length} bài hát</div>
            </div>
        `;
    });
    html += `</div>`;
    appContent.innerHTML = html;
}

// Render lưới Artists (ô tròn với tên bên dưới)
function renderArtistsGrid() {
    let html = `<h2 style="margin-bottom: 20px;">Artists</h2><div class="grid-cards">`;
    artistsData.forEach(artist => {
        html += `
            <div class="card artist-card" onclick="window.location.hash = '#/artist/${artist.id}'">
                <div class="artist-avatar" style="background-image: url('${artist.cover}');"></div>
                <div class="card-title">${artist.name}</div>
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
        data = playlistsData.find(p => p.id === id);
        if (!data) return;
        title = data.title; desc = data.description; cover = data.cover; songIds = data.songIds;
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

    currentViewQueue = songIds; // Ghi nhớ danh sách bài để Next/Prev biết đường

    // Tạo Header
    let html = `
        <div class="detail-header">
            <div class="detail-cover ${type === 'artist' ? 'round' : ''}" style="background-image: url('${cover}');"></div>
            <div class="detail-info">
                <div class="detail-type">${label}</div>
                <h1 class="detail-title">${title}</h1>
                <div class="detail-meta">${desc} • ${songIds.length} bài hát</div>
            </div>
        </div>
        
        <div class="detail-actions">
            <button class="play-big-btn" onclick="playSong('${songIds[0]}')">▶</button>
            <select class="sort-select" id="sort-tracklist">
                <option value="default">Sắp xếp: Mặc định</option>
                <option value="name-asc">Tên (A-Z)</option>
                <option value="artist-asc">Nghệ sĩ (A-Z)</option>
            </select>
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

    // Render danh sách bài hát
    html += renderTrackRows(songIds);
    html += `</tbody></table>`;

    appContent.innerHTML = html;

    // Gắn sự kiện cho Dropdown Sắp xếp
    document.getElementById('sort-tracklist').addEventListener('change', (e) => {
        let sortedIds = [...songIds];
        if (e.target.value === 'name-asc') {
            sortedIds.sort((a, b) => songsData.find(s=>s.id===a).title.localeCompare(songsData.find(s=>s.id===b).title));
        } else if (e.target.value === 'artist-asc') {
            sortedIds.sort((a, b) => songsData.find(s=>s.id===a).artist.localeCompare(songsData.find(s=>s.id===b).artist));
        }
        currentViewQueue = sortedIds;
        document.getElementById('tracklist-body').innerHTML = renderTrackRows(sortedIds);
    });
}

// Hàm phụ: Tạo các dòng HTML cho bài hát
function renderTrackRows(songIds) {
    let html = '';
    songIds.forEach((songId, index) => {
        const song = songsData.find(s => s.id === songId);
        if (!song) return;
        
        const isLiked = likedSongs.includes(song.id);
        
        html += `
            <tr class="track-row" onclick="playSong('${song.id}')">
                <td>${index + 1}</td>
                <td>
                    <div class="track-title-col">
                        <div class="track-mini-cover" style="background-image: url('${song.cover}'); background-size: cover;"></div>
                        <div>
                            <div class="track-name">${song.title}</div>
                            <div class="track-artist">${song.artist}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <button class="heart-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike(event, '${song.id}')">
                        ${isLiked ? '❤️' : '🤍'}
                    </button>
                </td>
            </tr>
        `;
    });
    return html;
}

// Render trang Bài Hát Đã Thích (Liked Songs)
function renderLikedSongsPage() {
    currentViewQueue = [...likedSongs];
    if (likedSongs.length === 0) {
        appContent.innerHTML = `<h2>Bài hát đã thích</h2><p style="color:gray; margin-top:20px;">Bạn chưa thả tim bài hát nào.</p>`;
        return;
    }

    let html = `
        <div class="detail-header">
            <div class="detail-cover" style="background: linear-gradient(135deg, #450af5, #c4efd9); display: flex; align-items: center; justify-content: center; font-size: 80px;">❤️</div>
            <div class="detail-info">
                <div class="detail-type">PLAYLIST</div>
                <h1 class="detail-title">Bài hát đã thích</h1>
                <div class="detail-meta">${likedSongs.length} bài hát</div>
            </div>
        </div>
        <div class="detail-actions">
            <button class="play-big-btn" onclick="playSong('${likedSongs[0]}')">▶</button>
        </div>
        <table class="tracklist">
            <thead><tr><th width="50">#</th><th>TIÊU ĐỀ</th><th width="50"></th></tr></thead>
            <tbody>${renderTrackRows(likedSongs)}</tbody>
        </table>
    `;
    appContent.innerHTML = html;
}

// Render trang Tìm Kiếm
function renderSearchPage() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) {
        appContent.innerHTML = `<h2>Tìm kiếm</h2><p style="color:gray; margin-top:20px;">Nhập từ khóa để tìm kiếm...</p>`;
        return;
    }

    // Lọc bài hát
    const filteredSongs = songsData.filter(s => s.title.toLowerCase().includes(query) || s.artist.toLowerCase().includes(query));
    // Lọc playlist
    const filteredPlaylists = playlistsData.filter(p => p.title.toLowerCase().includes(query));
    currentViewQueue = filteredSongs.map(s => s.id);

    let html = `<h2>Kết quả tìm kiếm cho: "${query}"</h2>`;

    if (filteredPlaylists.length > 0) {
        html += `<h3 style="margin-top: 30px; margin-bottom: 15px;">Playlists</h3><div class="grid-cards">`;
        filteredPlaylists.forEach(p => {
            html += `
                <div class="card" onclick="window.location.hash = '#/playlist/${p.id}'">
                    <div class="card-img" style="background-image: url('${p.cover}'); background-size: cover;"></div>
                    <div class="card-title">${p.title}</div>
                </div>
            `;
        });
        html += `</div>`;
    }

    if (filteredSongs.length > 0) {
        html += `<h3 style="margin-top: 30px; margin-bottom: 15px;">Bài hát</h3>
        <table class="tracklist">
            <tbody>`;
        filteredSongs.forEach((song, index) => {
            const isLiked = likedSongs.includes(song.id);
            html += `
                <tr class="track-row" onclick="playSong('${song.id}')">
                    <td>${index + 1}</td>
                    <td>
                        <div class="track-title-col">
                            <div class="track-mini-cover" style="background-image: url('${song.cover}'); background-size: cover;"></div>
                            <div>
                                <div class="track-name">${song.title}</div>
                                <div class="track-artist">${song.artist}</div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <button class="heart-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike(event, '${song.id}')">
                            ${isLiked ? '❤️' : '🤍'}
                        </button>
                    </td>
                </tr>
            `;
        });
        html += `</tbody></table>`;
    }

    if (filteredPlaylists.length === 0 && filteredSongs.length === 0) {
        html += `<p style="color:gray; margin-top:20px;">Không tìm thấy kết quả nào phù hợp.</p>`;
    }

    appContent.innerHTML = html;
}

// Lắng nghe sự kiện gõ phím vào ô tìm kiếm
searchInput.addEventListener('input', () => {
    // Chỉ chuyển sang trang search nếu đang không ở trang search để tránh spam hash
    if (!window.location.hash.includes('#/search')) {
        window.location.hash = '#/search';
    } else {
        // Nếu đang ở trang search rồi thì chỉ cần render lại nội dung
        renderSearchPage();
    }
});

// ==========================================
// 4. CHỨC NĂNG THẢ TIM (LIKE)
// ==========================================
function toggleLike(event, songId) {
    event.stopPropagation(); // Ngăn việc click vào nút Tim lại kích hoạt phát nhạc

    if (likedSongs.includes(songId)) {
        // Nếu đã thích -> Bỏ thích
        likedSongs = likedSongs.filter(id => id !== songId);
    } else {
        // Nếu chưa thích -> Thêm vào mảng
        likedSongs.push(songId);
    }

    // Lưu lại vào localStorage
    localStorage.setItem('likedSongs', JSON.stringify(likedSongs));

    // Cập nhật lại giao diện hiện tại (nếu đang ở trang Liked hoặc trang Chi tiết)
    handleRouting(); 
}

// ==========================================
// 5. LOGIC PLAYER (AUDIO THẬT)
// ==========================================

// Lấy các nút theo thứ tự trong .player-controls: 🔀 ⏮ ▶ ⏭ 🔁
const [btnShuffle, btnPrev, , btnNext, btnRepeat] = document.querySelectorAll('.player-controls .control-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.querySelector('.volume-bar');
const volumeFill = document.querySelector('.volume-fill');
const btnMute = document.getElementById('btn-mute');

let currentSongId = null;   // Bài đang được nạp vào player
let queue = [];             // Hàng đợi (mảng id bài hát)
let queueIndex = -1;        // Vị trí bài hiện tại trong hàng đợi
let isShuffle = false;
let repeatMode = 'off';     // 'off' | 'all' | 'one'

// --- Phát một bài (được gọi từ các trang) ---
function playSong(songId) {
    const song = songsData.find(s => s.id === songId);
    if (!song) return;

    // Nếu bài nằm trong danh sách đang xem thì lấy danh sách đó làm hàng đợi,
    // nếu không thì dùng toàn bộ bài hát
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
    timeTotal.innerText = song.duration; // Tạm dùng, sẽ được thay bằng độ dài thật khi tải xong
    progressFill.style.width = '0%';

    audio.src = song.src;
    audio.play().catch(err => {
        if (err.name !== 'AbortError') console.error('Không phát được:', err);
    });
}

// --- Play / Pause ---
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

// --- Next / Prev ---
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
                next = 0; // Quay lại đầu danh sách
            } else {
                return;   // Hết danh sách và không lặp -> dừng
            }
        }
    }
    queueIndex = next;
    loadAndPlay(songsData.find(s => s.id === queue[queueIndex]));
}

function playPrev() {
    if (queue.length === 0) return;

    // Đã nghe quá 3 giây thì bấm Prev sẽ phát lại từ đầu bài
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    queueIndex = queueIndex - 1 < 0 ? queue.length - 1 : queueIndex - 1;
    loadAndPlay(songsData.find(s => s.id === queue[queueIndex]));
}

btnNext.addEventListener('click', () => playNext(false));
btnPrev.addEventListener('click', playPrev);

// --- Shuffle / Repeat ---
btnShuffle.addEventListener('click', () => {
    isShuffle = !isShuffle;
    btnShuffle.style.color = isShuffle ? 'var(--accent-color)' : '';
});

btnRepeat.addEventListener('click', () => {
    if (repeatMode === 'off') repeatMode = 'all';
    else if (repeatMode === 'all') repeatMode = 'one';
    else repeatMode = 'off';

    btnRepeat.innerText = repeatMode === 'one' ? '🔂' : '🔁';
    btnRepeat.style.color = repeatMode === 'off' ? '' : 'var(--accent-color)';
});

// --- Các sự kiện của audio: giao diện chạy theo trạng thái thật ---
audio.addEventListener('loadedmetadata', () => {
    if (isFinite(audio.duration)) timeTotal.innerText = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
    timeCurrent.innerText = formatTime(audio.currentTime);
    if (isFinite(audio.duration) && audio.duration > 0) {
        progressFill.style.width = (audio.currentTime / audio.duration) * 100 + '%';
    }
});

audio.addEventListener('play', () => { btnPlayPause.innerText = '⏸'; });
audio.addEventListener('pause', () => { btnPlayPause.innerText = '▶'; });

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
    btnPlayPause.innerText = '▶';
});

// --- Tua nhạc bằng cách click vào thanh tiến trình ---
progressBar.addEventListener('click', (e) => {
    if (!isFinite(audio.duration)) return;
    const rect = progressBar.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    audio.currentTime = ratio * audio.duration;
});

// --- Âm lượng ---
function updateVolumeUI() {
    const level = audio.muted ? 0 : audio.volume;
    volumeFill.style.width = level * 100 + '%';
    if (btnMute) btnMute.innerText = (audio.muted || audio.volume === 0) ? '🔇' : '🔊';
}
audio.addEventListener('volumechange', updateVolumeUI);
updateVolumeUI();

volumeBar.addEventListener('click', (e) => {
    const rect = volumeBar.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    audio.muted = false;
    audio.volume = ratio;
});

if (btnMute) {
    btnMute.addEventListener('click', () => {
        audio.muted = !audio.muted;
    });
}

// --- Định dạng thời gian (đã làm tròn xuống vì currentTime là số thập phân) ---
function formatTime(seconds) {
    seconds = Math.floor(seconds);
    let m = Math.floor(seconds / 60);
    let s = seconds % 60;
    if (s < 10) s = '0' + s;
    return `${m}:${s}`;
}

// ==========================================
// 6. HIỆU ỨNG Ô TÌM KIẾM TRƯỢT TỪ TRÁI SANG
// ==========================================
const sidebarSearchIcon = document.querySelector('.search-icon');
const searchInputElement = document.getElementById('search-input');

sidebarSearchIcon.addEventListener('click', () => {
    // Bật/tắt class 'active' mỗi khi click
    searchInputElement.classList.toggle('active');
    
    // Nếu ô tìm kiếm đang mở thì tự động focus (đặt con trỏ chuột vào) để gõ luôn
    if (searchInputElement.classList.contains('active')) {
        searchInputElement.focus();
    } else {
        // Nếu đóng ô tìm kiếm thì xoá luôn từ khoá và quay về trang chủ
        searchInputElement.value = '';
        window.location.hash = '#/playlists';
    }
});

// ==========================================
// 7. THEME & CREDITS (GIAI ĐOẠN 6)
// ==========================================

// --- Xử lý Đổi Theme ---
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Lấy theme đã lưu hoặc mặc định là 'default' (vàng chanh)
let currentTheme = localStorage.getItem('appTheme') || 'default';
htmlElement.setAttribute('data-theme', currentTheme);

themeToggleBtn.addEventListener('click', () => {
    // Vòng lặp chuyển đổi: default -> red -> purple -> default
    if (currentTheme === 'default') {
        currentTheme = 'red';
    } else if (currentTheme === 'red') {
        currentTheme = 'purple';
    } else {
        currentTheme = 'default';
    }
    
    // Cập nhật thuộc tính HTML và lưu vào localStorage
    htmlElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('appTheme', currentTheme);
});

// --- Render trang Credits ---
function renderCreditsPage() {
    let html = `
        <h2 style="margin-bottom: 10px;">Credits & Bản quyền</h2>
        <p style="color: var(--text-muted); margin-bottom: 20px;">
            Dự án này được xây dựng cho mục đích học tập. Toàn bộ âm nhạc và hình ảnh sử dụng trong dự án đều tuân thủ giấy phép Creative Commons hoặc Miễn phí bản quyền.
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

    // Lặp qua mảng songsData để lấy thông tin bản quyền
    songsData.forEach(song => {
        html += `
            <tr>
                <td style="font-weight: 600;">${song.title}</td>
                <td>${song.artist}</td>
                <td>${song.license}</td>
                <td><a href="https://www.soundhelix.com/" target="_blank" class="credits-link">${song.source}</a></td>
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

// Render trang Thư viện (Library)
function renderLibraryPage() {
    let html = `<h2 style="margin-bottom: 20px;">Thư viện của bạn</h2>`;

    // 1. Phần Bài hát đã thích (Liked Songs)
    html += `<h3 style="margin-top: 30px; margin-bottom: 15px;">Đã thích</h3><div class="grid-cards">`;
    html += `
        <div class="card" onclick="window.location.hash = '#/liked'">
            <div class="card-img" style="background: linear-gradient(135deg, #450af5, #c4efd9); display: flex; align-items: center; justify-content: center; font-size: 50px;">❤️</div>
            <div class="card-title">Bài hát đã thích</div>
            <div class="card-desc">${likedSongs.length} bài hát</div>
        </div>
    `;
    html += `</div>`;

    // 2. Phần Playlists
    html += `<h3 style="margin-top: 30px; margin-bottom: 15px;">Playlists</h3><div class="grid-cards">`;
    playlistsData.forEach(playlist => {
        html += `
            <div class="card" onclick="window.location.hash = '#/playlist/${playlist.id}'">
                <div class="card-img" style="background-image: url('${playlist.cover}'); background-size: cover;"></div>
                <div class="card-title">${playlist.title}</div>
                <div class="card-desc">${playlist.description}</div>
            </div>
        `;
    });
    html += `</div>`;

    // 3. Phần Albums
    html += `<h3 style="margin-top: 30px; margin-bottom: 15px;">Albums</h3><div class="grid-cards">`;
    albumsData.forEach(album => {
        html += `
            <div class="card" onclick="window.location.hash = '#/album/${album.id}'">
                <div class="card-img" style="background-image: url('${album.cover}'); background-size: cover;"></div>
                <div class="card-title">${album.title}</div>
                <div class="card-desc">${album.artist}</div>
            </div>
        `;
    });
    html += `</div>`;

    appContent.innerHTML = html;
}

// ==========================================
// 8. CHỨC NĂNG LYRICS & KARAOKE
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

// Lưu lời theo từng bài: { [songId]: [{ time: number, text: string }] }
const savedLyricsMap = JSON.parse(localStorage.getItem('savedLyricsMap')) || {};
let currentLyrics = [];
let activeLyricIndex = -1;

// Mở / đóng cửa sổ Lyrics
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

// Cập nhật tiêu đề & tự động tải file .lrc theo bài đang phát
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

    // 1. Ưu tiên lời đã dán / tải tay và lưu trong localStorage
    if (savedLyricsMap[currentSongId] && savedLyricsMap[currentSongId].length > 0) {
        currentLyrics = savedLyricsMap[currentSongId];
        renderLyrics();
        return;
    }

    // 2. Nếu bài có khai báo file .lrc trong data.js thì tự động tải
    if (song.lyrics) {
        lyricsBody.innerHTML = `<p class="lyrics-placeholder">Đang tải lời bài hát...</p>`;
        try {
            const res = await fetch(encodeURI(song.lyrics));
            if (!res.ok) throw new Error('Không tìm thấy file lyric');
            const rawText = await res.text();
            currentLyrics = parseLrcText(rawText);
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

// Parse định dạng .lrc (hỗ trợ [mm:ss.xx] hoặc [mm:ss:xx])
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

// Vẽ lời bài hát ra giao diện
function renderLyrics() {
    if (!currentLyrics.length) {
        lyricsBody.innerHTML = `<p class="lyrics-placeholder">Chưa có lời bài hát. Nhấn "Paste lyric" để dán lời hoặc "Tệp" để tải file (.lrc, .srt, .vtt, .txt).</p>`;
        return;
    }

    lyricsBody.innerHTML = currentLyrics.map((item, idx) =>
        `<div class="lyric-line" data-index="${idx}" data-time="${item.time}">${item.text}</div>`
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

// Mở / đóng khung Paste lyric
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

// Đồng bộ lyric sau khi dán
lyricsPasteSubmit.addEventListener('click', () => {
    const raw = lyricsPasteTextarea.value.trim();
    const parsed = parseLrcText(raw);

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

// Tải file lyric từ máy (.lrc, .srt, .vtt, .txt)
lyricsFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        const parsed = parseLrcText(String(reader.result || ''));
        if (parsed.length) {
            currentLyrics = parsed;
            activeLyricIndex = -1;
            if (currentSongId) {
                savedLyricsMap[currentSongId] = parsed;
                localStorage.setItem('savedLyricsMap', JSON.stringify(savedLyricsMap));
            }
            renderLyrics();
        }
    };
    reader.readAsText(file);
    e.target.value = '';
});

// Tự động cập nhật lyric khi đổi bài hoặc đang phát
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