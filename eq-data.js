/**
 * eq-data.js
 * Dữ liệu cho bộ cân bằng âm thanh (Equalizer).
 * Nạp file này SAU data.js và TRƯỚC settings.js trong file HTML.
 */

// 1. Chín dải tần (đơn vị Hz), theo thứ tự từ thấp đến cao.
//    Muốn đổi số dải thì sửa mảng này, nhớ sửa mảng gains của mọi preset cho cùng độ dài.
const eqBands = [115, 250, 450, 630, 1250, 2700, 5300, 7500, 13000];

// 2. Giới hạn mức tăng giảm của mỗi dải (đơn vị dB)
const EQ_MIN_DB = -12;
const EQ_MAX_DB = 12;

// 3. DANH SÁCH PRESET
//    - name:  tên hiện trong danh sách
//    - gains: 9 số (dB, từ -12 đến 12), ứng với 9 dải ở eqBands
//
//    Thêm preset mới: chép nguyên một khối { ... }, đổi tên và số, nhớ có dấu phẩy giữa các khối.
const eqPresets = [
    {
        name: 'Flat',
        gains: [0, 0, 0, 0, 0, 0, 0, 0, 0]
    },
    {
        // Preset MẪU để thử giao diện, hãy thay bằng preset của bạn
        name: 'Mẫu thử',
        gains: [5, 4, 2, 0, -1, 1, 3, 4, 3]
    },
    {
        name: 'Bass Boost',
        gains: [7, 5, 2, 0, -1, 0, 1, 2, 2]
    },
    {
        name: 'Mid Boost',
        gains: [-2, -1, 2, 4, 6, 4, 1, -1, -2]
    },
    {
        name: 'Treble Boost',
        gains: [0, 0, 0, 0, 1, 3, 5, 7, 8]
    }
];
