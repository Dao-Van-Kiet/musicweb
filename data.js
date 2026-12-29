/**
 * data.js
 * Nhạc sử dụng từ SoundHelix (Miễn phí bản quyền để test).
 * Ảnh sử dụng từ Picsum.
 */

// 1. Danh sách Bài hát
const songsData = [
    {
        id: 's1',
        title: 'Những Ngày Nắng Đẹp',
        artist: 'Mây Lang Thang',
        cover: 'https://picsum.photos/seed/song1/300/300',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        duration: '6:12',
        license: 'CC0',
        source: 'SoundHelix'
    },
    {
        id: 's2',
        title: 'Gió Về Miền Xuôi',
        artist: 'Mây Lang Thang',
        cover: 'https://picsum.photos/seed/song2/300/300',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        duration: '7:05',
        license: 'CC0',
        source: 'SoundHelix'
    },
    {
        id: 's3',
        title: 'Đêm Thành Phố',
        artist: 'Vũ Trụ Cấp 2',
        cover: 'https://picsum.photos/seed/song3/300/300',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        duration: '5:45',
        license: 'CC0',
        source: 'SoundHelix'
    },
    {
        id: 's4',
        title: 'Mưa Rơi Trên Phố',
        artist: 'Vũ Trụ Cấp 2',
        cover: 'https://picsum.photos/seed/song4/300/300',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        duration: '6:30',
        license: 'CC0',
        source: 'SoundHelix'
    },
    {
        id: 's5',
        title: 'Ký Ức Mùa Hạ',
        artist: 'The Chill',
        cover: 'https://picsum.photos/seed/song5/300/300',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
        duration: '8:15',
        license: 'CC0',
        source: 'SoundHelix'
    },
    {
        id: 's6',
        title: 'Bình Yên Nơi Đâu',
        artist: 'The Chill',
        cover: 'https://picsum.photos/seed/song6/300/300',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
        duration: '7:20',
        license: 'CC0',
        source: 'SoundHelix'
    },
    {
        id: 's7',
        title: 'Chạy Trốn Thực Tại',
        artist: 'Lofi Chill',
        cover: 'https://picsum.photos/seed/song7/300/300',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
        duration: '6:50',
        license: 'CC0',
        source: 'SoundHelix'
    },
    {
        id: 's8',
        title: 'Hòa Mình Vào Đêm',
        artist: 'Lofi Chill',
        cover: 'https://picsum.photos/seed/song8/300/300',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
        duration: '5:55',
        license: 'CC0',
        source: 'SoundHelix'
    },
    {
        id: 's9',
        title: 'Tĩnh Lặng',
        artist: 'Mây Lang Thang',
        cover: 'https://picsum.photos/seed/song9/300/300',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
        duration: '6:05',
        license: 'CC0',
        source: 'SoundHelix'
    },
    {
        id: 's10',
        title: 'Vệt Nắng Cuối Ngày',
        artist: 'The Chill',
        cover: 'https://picsum.photos/seed/song10/300/300',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
        duration: '7:10',
        license: 'CC0',
        source: 'SoundHelix'
    },
    {
        id: 's11',
        title: 'Invisible',
        artist: 'Zeus X Crona, Julius Dreisig',
        cover: 'media/images/invisible.webp',
        src: 'media/audio/Julius Dreisig & Zeus X Crona - Invisible [NCS Release].mp3',
        duration: '3:21',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's12',
        title: 'Invincible',
        artist: 'DEAF KEV',
        cover: 'media/images/invincible.webp',
        src: 'media/audio/DEAF KEV - Invincible [NCS Release].mp3',
        duration: '4:33',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's15',
        title: 'Where We Started (feat. Jex)',
        artist: 'Lost Sky, Jex',
        cover: 'media/images/wherewestarted.webp',
        src: 'media/audio/Lost Sky - Where We Started (feat. Jex) [NCS Release].mp3',
        duration: '3:42',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's16',
        title: 'Why Do I? (feat. Bri Tolani)',
        artist: 'Unknown Brain, Bri Tolani',
        cover: 'media/images/whydoi.webp',
        src: 'media/audio/Unknown Brain - Why Do I (feat. Bri Tolani) [NCS Release].mp3',
        duration: '3:44',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's17',
        title: 'Light It Up (feat. Jex)',
        artist: 'Robin Hustin, Tobimorrow, Jex',
        cover: 'media/images/lightitup.webp',
        src: 'media/audio/Robin Hustin x TobiMorrow - Light It Up (feat. Jex) [NCS Release].mp3',
        duration: '3:05',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's18',
        title: 'Shine',
        artist: 'Spektrem',
        cover: 'media/images/shine.webp',
        src: 'media/audio/Spektrem - Shine [NCS Release].mp3',
        duration: '4:19',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's19',
        title: 'Superhero (feat. Chris Linton)',
        artist: 'Unknown Brain, Chris Linton',
        cover: 'media/images/superhero.webp',
        src: 'media/audio/Unknown Brain - Superhero (feat. Chris Linton) [NCS Release].mp3',
        duration: '2:59',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's20',
        title: 'Ark',
        artist: 'Star Party, Zookeepers',
        cover: 'media/images/ark.webp',
        src: 'media/audio/Star Party & Zookeepers - Ark [NCS Release].mp3',
        duration: '2:59',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's21',
        title: 'Retake (Remix)',
        artist: 'gabriawll',
        cover: 'media/images/retakeremix.webp',
        src: 'media/audio/gabriawll - Retake (Remix).mp3',
        duration: '2:27',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's22',
        title: 'Feel Good',
        artist: 'Syn Cole',
        cover: 'media/images/feelgood.webp',
        src: 'media/audio/Syn Cole - Feel Good [NCS Release].mp3',
        duration: '3:02',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's23',
        title: 'My Heart',
        artist: 'Different Heaven, EH!DE',
        cover: 'media/images/myheart.webp',
        src: 'media/audio/Different Heaven & EH!DE - My Heart [NCS Release].mp3',
        duration: '4:27',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's24',
        title: "Let's Go!",
        artist: 'Lensko',
        cover: 'media/images/letsgo.webp',
        src: 'media/audio/Lensko - Lets Go! [NCS Release].mp3',
        duration: '3:26',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's25',
        title: 'We Are',
        artist: 'Jo Cohen, Whales',
        cover: 'media/images/weare.webp',
        src: 'media/audio/Jo Cohen & Whales - We Are [NCS Release].mp3',
        duration: '3:57',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's26',
        title: 'Linked',
        artist: 'Anna Yvette, Jim Yosef',
        cover: 'media/images/linked.webp',
        src: 'media/audio/Jim Yosef & Anna Yvette - Linked [NCS Release].mp3',
        duration: '3:43',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's27',
        title: 'Redemption (ft. Riell)',
        artist: 'Besomorph, Coopex, RIELL',
        cover: 'media/images/redemption.webp',
        src: 'media/audio/Besomorph & Coopex - Redemption (ft. Riell) [NCS Release].mp3',
        duration: '2:38',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's28',
        title: 'Make Me Move (feat. KARRA)',
        artist: 'Culture Code, KARRA',
        cover: 'media/images/makememove.webp',
        src: 'media/audio/Culture Code - Make Me Move (feat. Karra) [NCS Release].mp3',
        duration: '3:17',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's29',
        title: 'Savannah (feat. Philly K)',
        artist: 'Diviners, Philly K',
        cover: 'media/images/savannah.webp',
        src: 'media/audio/Diviners - Savannah (feat. Philly K) [NCS Release].mp3',
        duration: '3:29',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's30',
        title: 'Say Goodbye (feat. Marvin Divine)',
        artist: 'Unknown Brain, Marvin Divine',
        cover: 'media/images/saygoodbye.webp',
        src: 'media/audio/Unknown Brain - Say Goodbye (ft. Marvin Divine) [NCS Release].mp3',
        duration: '3:50',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's31',
        title: 'Everything',
        artist: 'Diamond Eyes',
        cover: 'media/images/everything.webp',
        src: 'media/audio/Diamond Eyes - Everything [NCS Release].mp3',
        duration: '4:27',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's32',
        title: 'Control (feat. Jex)',
        artist: 'Unknown Brain, Jex, Rival',
        cover: 'media/images/control.webp',
        src: 'media/audio/Unknown Brain x Rival - Control (feat. Jex) [NCS Release].mp3',
        duration: '2:47',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's33',
        title: 'Phoenix',
        artist: 'Netrum, Halvorsen',
        cover: 'media/images/phoenix.webp',
        src: 'media/audio/Netrum & Halvorsen - Phoenix [NCS Release].mp3',
        duration: '3:58',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's34',
        title: 'The Sky High',
        artist: 'Elektronomia',
        cover: 'media/images/theskyhigh.webp',
        src: 'media/audio/Elektronomia - Sky High [NCS Release].mp3',
        duration: '3:15',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's35',
        title: 'Nekozilla',
        artist: 'Different Heaven',
        cover: 'media/images/nekozilla.webp',
        src: 'media/audio/Different Heaven - Nekozilla [NCS Release].mp3',
        duration: '2:46',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's36',
        title: 'Energy',
        artist: 'Elektronomia',
        cover: 'media/images/energy.webp',
        src: 'media/audio/Elektronomia - Energy [NCS Release].mp3',
        duration: '2:52',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's37',
        title: 'Bad Habit (feat. Zaug)',
        artist: 'Zaug, Jéja',
        cover: 'media/images/badhabit.webp',
        src: 'media/audio/Jéja - Bad Habit (feat. Zaug) [NCS Release].mp3',
        duration: '2:28',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's38',
        title: 'Link',
        artist: 'Jim Yosef',
        cover: 'media/images/link.webp',
        src: 'media/audio/Jim Yosef - Link [NCS Release].mp3',
        duration: '3:44',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's39',
        title: 'No Rival',
        artist: 'Egzod, Maestro Chives, Alaina Cross',
        cover: 'media/images/norival.webp',
        src: 'media/audio/Egzod & Maestro Chives & Alaina Cross - No Rival [NCS Release].mp3',
        duration: '3:18',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's40',
        title: 'Dreams',
        artist: 'Lost Sky',
        cover: 'media/images/dreams.webp',
        src: 'media/audio/Lost Sky - Dreams [NCS Release].mp3',
        duration: '3:35',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's41',
        title: 'Vision pt. II (feat. She Is Jules)',
        artist: 'Lost Sky, She Is Jules',
        cover: 'media/images/visionptii.webp',
        src: 'media/audio/Lost Sky - Vision pt. II (feat. She Is Jules) [NCS10 Release].mp3',
        duration: '3:28',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's42',
        title: 'Numb The Pain (feat. Shiah Maisel)',
        artist: 'Clarx, Catas, Le Malls, CHENDA, Anikdote',
        cover: 'media/images/numbthepain.webp',
        src: 'media/audio/Clarx, Catas, Le Malls, CHENDA, Anikdote - Numb The Pain (feat. Shiah Maisel) [NCS10 Release].mp3',
        duration: '2:33',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's43',
        title: 'Army',
        artist: 'Besomorph, Arcando, Neoni',
        cover: 'media/images/army.webp',
        src: 'media/audio/Besomorph & Arcando & Neoni - Army [NCS Release].mp3',
        duration: '3:24',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's44',
        title: 'Devil',
        artist: 'Barren Gates',
        cover: 'media/images/devil.webp',
        src: 'media/audio/Barren Gates - Devil [NCS Release].mp3',
        duration: '2:56',
        license: 'NCS',
        source: 'NCS'
    },
    {
        id: 's45',
        title: 'IDK',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/IDK.m4a',
        duration: '2:59',
        lyrics: 'lyrics/hvl/IDK.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's46',
        title: "Wtf Bby I'm Lit",
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: "media/audio/hvl/Wtf Bby I'm Lit.m4a",
        duration: '',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's47',
        title: 'Anh Không Muốn Nó Dễ Dàng',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Anh Không Muốn Nó Dễ Dàng.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/anhkhongmuonnodedang.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's48',
        title: 'Baby (feat. marzuz)',
        artist: 'MCK & marzuz',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Baby (feat. marzuz).m4a',
        duration: '',
        lyrics: 'lyrics/hvl/baby.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's49',
        title: 'Yêu Anh Giết Anh',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Yêu Anh Giết Anh.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/yeuanhgietanh.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's50',
        title: 'Mắt Môi Tay Chân (feat. Tage)',
        artist: 'MCK & Tage',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Mắt Môi Tay Chân (feat. Tage).m4a',
        duration: '',
        lyrics: 'lyrics/hvl/matmoitaychan.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's51',
        title: 'Đao Của Anh Vừa',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Đao Của Anh Vừa.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/daocuaanhvua.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's52',
        title: 'Là Gì Của Nhau',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Là Gì Của Nhau.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/lagicuanhau.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's53',
        title: 'Night In Prague',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Night In Prague.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/nightinprague.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's54',
        title: 'Một Cái Ôm',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Một Cái Ôm.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/motcaiom.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's55',
        title: 'Liệm',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Liệm.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/liem.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's56',
        title: 'Nếu Như Ta Chẳng Còn (feat. A$AP Ướt Mi)',
        artist: 'MCK & A$AP Ướt Mi',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Nếu Như Ta Chẳng Còn (feat. A$AP Ướt Mi).m4a',
        duration: '',
        lyrics: 'lyrics/hvl/neunhutachangcon.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's57',
        title: 'Ai Mới Là Kẻ Xấu Xa',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Ai Mới Là Kẻ Xấu Xa.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/aimoilakexauxa.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's58',
        title: 'Slippery (feat. Tùng Dương)',
        artist: 'MCK & Tùng Dương',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Slippery (feat. Tùng Dương).m4a',
        duration: '',
        lyrics: 'lyrics/hvl/slippery.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's59',
        title: 'Intenpol',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Intenpol.m4a',
        duration: '',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's60',
        title: 'Tây Thi',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Tây Thi.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/taythi.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's61',
        title: 'Hút và Hút',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Hút và Hút.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/hutvahut.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's62',
        title: 'Dưa Chua',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Dưa Chua.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/duachua.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's63',
        title: 'Xa Xôi (feat. Obito)',
        artist: 'MCK & Obito',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Xa Xôi (feat. Obito).m4a',
        duration: '',
        lyrics: 'lyrics/hvl/xaxoi.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's64',
        title: 'Che Phủ',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Che Phủ.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/chephu.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's65',
        title: 'Oanh M = Thuoc',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Oanh M = Thuoc.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/oanhmthuoc.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's66',
        title: 'Ghet Xog Lai Thik',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Ghet Xog Lai Thik.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/ghetxoglaithik.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's67',
        title: 'Nhìn Kẻ Thù Của Tao',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Nhìn Kẻ Thù Của Tao.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/nhinkethucuatao.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's68',
        title: 'Envy (feat. Thành Draw)',
        artist: 'MCK & Thành Draw',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Envy (feat. Thành Draw).m4a',
        duration: '',
        lyrics: 'lyrics/hvl/envy.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's69',
        title: 'Không Cần Lo Cho Tao',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Không Cần Lo Cho Tao.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/khongcanlochotao.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's70',
        title: 'Huh (feat. RPT Orijinn & Thành Draw)',
        artist: 'MCK, RPT Orijinn & Thành Draw',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Huh (feat. RPT Orijinn & Thành Draw).m4a',
        duration: '',
        lyrics: 'lyrics/hvl/huh.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's71',
        title: 'Nguyễn Văn Mười',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Nguyễn Văn Mười.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/nguyenvanmuoi.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's72',
        title: 'Thịt Lợn',
        artist: 'MCK',
        cover: 'media/images/hvl.webp',
        src: 'media/audio/hvl/Thịt Lợn.m4a',
        duration: '',
        lyrics: 'lyrics/hvl/thitlon.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's73',
        title: 'hoá ra...',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/hoá ra… (128kbit_AAC).m4a',
        duration: '3:24',
        lyrics: 'lyrics/anhsangmandem/hoara.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's74',
        title: 'yêu em như...',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/yêu em như… (128kbit_AAC).m4a',
        duration: '2:40',
        lyrics: 'lyrics/anhsangmandem/yeuemnhu.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's75',
        title: 'mộng tình',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/mộng tình (128kbit_AAC).m4a',
        duration: '3:19',
        lyrics: 'lyrics/anhsangmandem/mongtinh.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's76',
        title: 'đôi mắt kẻ tình si',
        artist: 'Grey D, MIN',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/đôi mắt kẻ tình si (128kbit_AAC).m4a',
        duration: '3:18',
        lyrics: 'lyrics/anhsangmandem/doimatketinhsi.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's77',
        title: 'mới hôm qua',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/mới hôm qua (128kbit_AAC).m4a',
        duration: '3:16',
        lyrics: 'lyrics/anhsangmandem/moihomqua.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's78',
        title: 'tựa đầu',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/tựa đầu (128kbit_AAC).m4a',
        duration: '3:31',
        lyrics: 'lyrics/anhsangmandem/tuadau.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's79',
        title: 'hơi thở của gió',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/hơi thở của gió (128kbit_AAC).m4a',
        duration: '2:32',
        lyrics: 'lyrics/anhsangmandem/hoithocuagio.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's80',
        title: 'hoạ nhạc dưới ánh trăng',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/họa nhạc dưới ánh trăng (152kbit_Opus).opus',
        duration: '5:00',
        lyrics: 'lyrics/anhsangmandem/hoanhacduoianhtrang.txt',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's81',
        title: 'tối nay 2h',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/tối nay 2h (128kbit_AAC).m4a',
        duration: '3:22',
        lyrics: 'lyrics/anhsangmandem/toinay2h.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's82',
        title: 'ánh sáng • màn đêm',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/ánh sáng • màn đêm (128kbit_AAC).m4a',
        duration: '3:34',
        lyrics: 'lyrics/anhsangmandem/anhsangmandem.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's83',
        title: 'toidaidot',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/toidaidot (128kbit_AAC).m4a',
        duration: '3:16',
        lyrics: 'lyrics/anhsangmandem/toidaidot.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's84',
        title: '1001 câu trả lời',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/1001 câu trả lời (128kbit_AAC).m4a',
        duration: '3:01',
        lyrics: 'lyrics/anhsangmandem/1001cautraloi.txt',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
    {
        id: 's85',
        title: 'đường về',
        artist: 'Grey D',
        cover: 'media/images/anhsangmandem.webp',
        src: 'media/audio/anhsangmandem/đường về (128kbit_AAC).m4a',
        duration: '3:12',
        lyrics: 'lyrics/anhsangmandem/duongve.lrc',
        license: 'SoundCloud',
        source: 'SoundCloud'
    },
// PODCAST
    {
        id: 'pod1',
        type: 'podcast',
        title: 'Podcast số 1',
        artist: 'Vô danh',
        cover: 'https://picsum.photos/seed/podcast1/300/300',
        src: 'media/podcast/chualanh.mp3',
        duration: '',
        license: 'Cá nhân',
        source: 'Vô danh'
    },
];

// 2. Danh sách Album
const albumsData = [
    {
        id: 'al1',
        title: 'Góc Trời Bình Yên',
        artist: 'Mây Lang Thang',
        cover: 'https://picsum.photos/seed/album1/300/300',
        songIds: ['s1', 's2', 's9']
    },
    {
        id: 'al2',
        title: 'Ánh Đèn Thành Thị',
        artist: 'Vũ Trụ Cấp 2',
        cover: 'https://picsum.photos/seed/album2/300/300',
        songIds: ['s3', 's4']
    },
    {
        id: 'al3',
        title: 'Chill Cùng Tôi',
        artist: 'The Chill',
        cover: 'https://picsum.photos/seed/album3/300/300',
        songIds: ['s5', 's6', 's10']
    },
    {
        id: 'al4',
        title: 'HVL',
        artist: 'MCK',
        cover: 'media/playlistthumb/hvl.webp',
        songIds: ['s45', 's46', 's47', 's48', 's49', 's50', 's51', 's52', 's53', 's54', 's55', 's56', 's57', 's58', 's59', 's60', 's61', 's62', 's63', 's64', 's65', 's66', 's67', 's68', 's69', 's70', 's71', 's72']
    },
    {
        id: 'al5',
        title: 'Ánh sáng - Màn đêm',
        artist: 'Grey D',
        cover: 'media/playlistthumb/anhsangmandem.webp',
        songIds: ['s73', 's74', 's75', 's76', 's77', 's78', 's79', 's80', 's81', 's82', 's83', 's84', 's85']
    }
];

// 3. Danh sách Playlist
const playlistsData = [
    {
        id: 'pl1',
        title: 'Dreamy Vibes',
        description: 'Nhạc thư giãn cho những ngày mưa.',
        cover: 'https://picsum.photos/seed/pl1/300/300',
        songIds: ['s1', 's3', 's5', 's7', 's9']
    },
    {
        id: 'pl2',
        title: 'Lofi Để Học Bài',
        description: 'Tập trung cao độ với Lofi Chill.',
        cover: 'https://picsum.photos/seed/pl2/300/300',
        songIds: ['s2', 's4', 's6', 's8', 's10']
    },
    {
        id: 'pl3',
        title: 'NCS',
        description: 'Nhạc NCS nổ đôm đốp',
        cover: 'media/playlistthumb/ncsthumb.png',
        songIds: ['s11', 's12', 's15', 's16', 's17', 's18', 's19', 's20', 's21', 's22', 's23', 's24', 's25', 's26', 's27', 's28', 's29', 's30', 's31', 's32', 's33', 's34', 's35', 's36', 's37', 's38', 's39', 's40', 's41', 's42', 's43', 's44']
    },
    {
        id: 'pl4',
        title: 'HVL',
        description: 'Nhạc anh chìm loi',
        cover: 'media/playlistthumb/hvl.webp',
        songIds: ['s45', 's46', 's47', 's48', 's49', 's50', 's51', 's52', 's53', 's54', 's55', 's56', 's57', 's58', 's59', 's60', 's61', 's62', 's63', 's64', 's65', 's66', 's67', 's68', 's69', 's70', 's71', 's72']
    },
    {
        id: 'pl5',
        title: 'Ánh sáng - Màn đêm',
        description: 'Lặn 2 năm mới thấy',
        cover: 'media/playlistthumb/anhsangmandem.webp',
        songIds: ['s73', 's74', 's75', 's76', 's77', 's78', 's79', 's80', 's81', 's82', 's83', 's84', 's85']
    }
];
const artistsData = [
    {
        id: 'ar-mck',
        name: 'MCK',
        cover: 'media/artistcover/hvl.webp',
        songIds: songsData
            .filter(s => s.artist.toLowerCase().includes('mck'))
            .map(s => s.id)
    },
    {
        id: 'ar-ncs',
        name: 'NCS',
        cover: 'media/artistcover/ncsthumb.png',
        songIds: songsData
            .filter(s => s.source === 'NCS' || s.license === 'NCS')
            .map(s => s.id)
    },
    {
        id: 'ar-greyd',
        name: 'Grey D',
        cover: 'media/artistcover/greyd.webp',
        songIds: songsData
            .filter(s => s.artist.toLowerCase().includes('grey d'))
            .map(s => s.id)
    }
];