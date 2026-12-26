/* Complete DJT Kana dataset: Hiragana & Katakana (basic + dakuten/handakuten + combinations) */
(function (global) {
  'use strict';

  function item(char, romaji, accept, row, script, group, strokes, mnemonic) {
    return {
      id: script + ':' + char,
      char,
      romaji,
      accept: accept || [romaji],
      row,
      script,
      group,
      strokes,
      mnemonic
    };
  }

  const hBasicCols = [
    {
      id: 'h-a', label: 'あ', group: 'basic', script: 'hiragana',
      items: [
        item('あ', 'a', ['a'], 0, 'hiragana', 'basic', 3, 'คล้ายคนกำลังยืนกางแขนร้อง “อา”'),
        item('い', 'i', ['i'], 1, 'hiragana', 'basic', 2, 'ขีดคู่ขนานเหมือนตัว i สองเส้น “อิ”'),
        item('う', 'u', ['u'], 2, 'hiragana', 'basic', 2, 'โค้งเหมือนหูเอียง “อุ”'),
        item('え', 'e', ['e'], 3, 'hiragana', 'basic', 2, 'คล้ายตัว Z โค้งๆ “เอะ”'),
        item('お', 'o', ['o'], 4, 'hiragana', 'basic', 3, 'คล้ายあ มีจุดลอยด้านขวา “โอะ”')
      ]
    },
    {
      id: 'h-ka', label: 'か', group: 'basic', script: 'hiragana',
      items: [
        item('か', 'ka', ['ka'], 0, 'hiragana', 'basic', 3, 'เหมือนคันเบ็ดหรือคัทเตอร์ “คะ”'),
        item('き', 'ki', ['ki'], 1, 'hiragana', 'basic', 4, 'คล้ายลูกกุญแจ (key) “คิ”'),
        item('く', 'ku', ['ku'], 2, 'hiragana', 'basic', 1, 'ปากนกคุคู (cuckoo) “คุ”'),
        item('け', 'ke', ['ke'], 3, 'hiragana', 'basic', 3, 'คล้ายถังเบียร์หรือประตู “เคะ”'),
        item('こ', 'ko', ['ko'], 4, 'hiragana', 'basic', 2, 'สองขีดนอนคล้ายเหรียญ/ขด “โคะ”')
      ]
    },
    {
      id: 'h-sa', label: 'さ', group: 'basic', script: 'hiragana',
      items: [
        item('さ', 'sa', ['sa'], 0, 'hiragana', 'basic', 3, 'คล้ายき แต่มีขีดขวางเส้นเดียว “ซะ”'),
        item('し', 'shi', ['shi', 'si'], 1, 'hiragana', 'basic', 1, 'เหมือนตะขอตกปลาโค้ง “ชิ”'),
        item('す', 'su', ['su'], 2, 'hiragana', 'basic', 2, 'คล้ายห่วงวนม้วน “สุ”'),
        item('せ', 'se', ['se'], 3, 'hiragana', 'basic', 3, 'คล้ายใบหน้ายิ้ม/พูด (say) “เซะ”'),
        item('そ', 'so', ['so'], 4, 'hiragana', 'basic', 1, 'ขีดซิกแซกต่อเนื่องเหมือนเย็บผ้า (sew) “โซะ”')
      ]
    },
    {
      id: 'h-ta', label: 'た', group: 'basic', script: 'hiragana',
      items: [
        item('た', 'ta', ['ta'], 0, 'hiragana', 'basic', 4, 'ดูเหมือนคำว่า ta เอียงๆ “ทะ”'),
        item('ち', 'chi', ['chi', 'ti'], 1, 'hiragana', 'basic', 2, 'คล้ายเลข 5 (จิ/ชิ) “จิ”'),
        item('つ', 'tsu', ['tsu', 'tu'], 2, 'hiragana', 'basic', 1, 'คลื่นสึนามิโค้งเดียว “ทสึ”'),
        item('て', 'te', ['te'], 3, 'hiragana', 'basic', 1, 'คล้ายตัว T โค้ง “เทะ”'),
        item('と', 'to', ['to'], 4, 'hiragana', 'basic', 2, 'คล้ายนิ้วเท้า (toe) มีหนามปัก “โทะ”')
      ]
    },
    {
      id: 'h-na', label: 'な', group: 'basic', script: 'hiragana',
      items: [
        item('な', 'na', ['na'], 0, 'hiragana', 'basic', 4, 'คล้ายปมผูกเชือก (knot) “นะ”'),
        item('に', 'ni', ['ni'], 1, 'hiragana', 'basic', 3, 'คล้ายหัวเข่า (knee) “นิ”'),
        item('ぬ', 'nu', ['nu'], 2, 'hiragana', 'basic', 2, 'เหมือนตะเกียบคีบเส้นบะหมี่ (noodle) มีห่วง “นุ”'),
        item('ね', 'ne', ['ne'], 3, 'hiragana', 'basic', 2, 'คล้ายแมว (neko) ขดหาง “เนะ”'),
        item('の', 'no', ['no'], 4, 'hiragana', 'basic', 1, 'วนกลมเหมือนป้ายห้าม (No) “โนะ”')
      ]
    },
    {
      id: 'h-ha', label: 'は', group: 'basic', script: 'hiragana',
      items: [
        item('は', 'ha', ['ha'], 0, 'hiragana', 'basic', 3, 'คล้ายตัว H ม้วนหาง “ฮะ”'),
        item('ひ', 'hi', ['hi'], 1, 'hiragana', 'basic', 1, 'รอยยิ้ม “ฮิ”'),
        item('ふ', 'fu', ['fu', 'hu'], 2, 'hiragana', 'basic', 4, 'คล้ายภูเขาฟูจิมีเมฆข้างๆ “ฟุ”'),
        item('へ', 'he', ['he'], 3, 'hiragana', 'basic', 1, 'ยอดเขาแหลม “เฮะ” (เหมือนคาตาคานะ)'),
        item('ほ', 'ho', ['ho'], 4, 'hiragana', 'basic', 4, 'คล้ายは แต่มีขีดบนเพิ่ม “โฮะ”')
      ]
    },
    {
      id: 'h-ma', label: 'ま', group: 'basic', script: 'hiragana',
      items: [
        item('ま', 'ma', ['ma'], 0, 'hiragana', 'basic', 3, 'คล้ายเสาใบเรือ (mast) มีขีดสองเส้น “มะ”'),
        item('み', 'mi', ['mi'], 1, 'hiragana', 'basic', 2, 'คล้ายเลข 21 “มิ”'),
        item('む', 'mu', ['mu'], 2, 'hiragana', 'basic', 3, 'คล้ายวัวร้องมอๆ (moo) “มุ”'),
        item('め', 'me', ['me'], 3, 'hiragana', 'basic', 2, 'คล้ายぬ แต่ไม่มีห่วงจบ “เมะ”'),
        item('も', 'mo', ['mo'], 4, 'hiragana', 'basic', 3, 'คล้ายตะขอเบ็ดตกปลาสองขีด “โมะ”')
      ]
    },
    {
      id: 'h-ya', label: 'や', group: 'basic', script: 'hiragana',
      items: [
        item('や', 'ya', ['ya'], 0, 'hiragana', 'basic', 3, 'คล้ายหน้าจามรี (yak) “ยะ”'),
        item('ゆ', 'yu', ['yu'], 2, 'hiragana', 'basic', 2, 'คล้ายตัวปลาว่ายน้ำ “ยุ”'),
        item('よ', 'yo', ['yo'], 4, 'hiragana', 'basic', 2, 'คล้ายลูกดิ่งโยโย่ (yoyo) “โยะ”')
      ]
    },
    {
      id: 'h-ra', label: 'ら', group: 'basic', script: 'hiragana',
      items: [
        item('ら', 'ra', ['ra'], 0, 'hiragana', 'basic', 2, 'คล้ายเลข 5 ที่มีหมวกเอียง “ระ”'),
        item('り', 'ri', ['ri'], 1, 'hiragana', 'basic', 2, 'คล้ายกิ่งอ้อ (reed) สองเส้น “ริ”'),
        item('る', 'ru', ['ru'], 2, 'hiragana', 'basic', 1, 'คล้ายเลข 3 มีห่วงม้วนข้างล่าง “รุ”'),
        item('れ', 're', ['re'], 3, 'hiragana', 'basic', 2, 'คล้ายหางเรนเดียร์ยกขึ้น “เระ”'),
        item('ろ', 'ro', ['ro'], 4, 'hiragana', 'basic', 1, 'คล้ายเลข 3 ไม่มีห่วงจบ “โระ”')
      ]
    },
    {
      id: 'h-wa', label: 'わ', group: 'basic', script: 'hiragana',
      items: [
        item('わ', 'wa', ['wa'], 0, 'hiragana', 'basic', 2, 'คล้ายตัวต่อ/ผึ้ง (wasp) “วะ”'),
        item('を', 'o', ['o', 'wo'], 4, 'hiragana', 'basic', 3, 'ใช้เป็นคำช่วย “โอะ/โวะ”')
      ]
    },
    {
      id: 'h-n', label: 'ん', group: 'basic', script: 'hiragana',
      items: [
        item('ん', 'n', ['n', 'nn'], 4, 'hiragana', 'basic', 1, 'คล้ายตัว n พิมพ์เล็ก “อึน/น”')
      ]
    },
    {
      id: 'h-ga', label: 'が', group: 'basic', script: 'hiragana',
      items: [
        item('が', 'ga', ['ga'], 0, 'hiragana', 'basic', 5, 'か เติมเต็นเต็น (“) เป็นเสียง g'),
        item('ぎ', 'gi', ['gi'], 1, 'hiragana', 'basic', 6, 'き เติมเต็นเต็น'),
        item('ぐ', 'gu', ['gu'], 2, 'hiragana', 'basic', 3, 'く เติมเต็นเต็น'),
        item('げ', 'ge', ['ge'], 3, 'hiragana', 'basic', 5, 'け เติมเต็นเต็น'),
        item('ご', 'go', ['go'], 4, 'hiragana', 'basic', 4, 'こ เติมเต็นเต็น')
      ]
    },
    {
      id: 'h-za', label: 'ざ', group: 'basic', script: 'hiragana',
      items: [
        item('ざ', 'za', ['za'], 0, 'hiragana', 'basic', 5, 'さ เติมเต็นเต็น เป็นเสียง z'),
        item('じ', 'ji', ['ji', 'zi'], 1, 'hiragana', 'basic', 3, 'し เติมเต็นเต็น อ่านว่า “จิ”'),
        item('ず', 'zu', ['zu'], 2, 'hiragana', 'basic', 4, 'す เติมเต็นเต็น'),
        item('ぜ', 'ze', ['ze'], 3, 'hiragana', 'basic', 5, 'せ เติมเต็นเต็น'),
        item('ぞ', 'zo', ['zo'], 4, 'hiragana', 'basic', 3, 'そ เติมเต็นเต็น')
      ]
    },
    {
      id: 'h-da', label: 'だ', group: 'basic', script: 'hiragana',
      items: [
        item('だ', 'da', ['da'], 0, 'hiragana', 'basic', 6, 'た เติมเต็นเต็น เป็นเสียง d'),
        item('ぢ', 'ji', ['ji', 'di', 'dji'], 1, 'hiragana', 'basic', 4, 'ち เติมเต็นเต็น (พิมพ์ ji หรือ di ได้)'),
        item('づ', 'zu', ['zu', 'du', 'dzu'], 2, 'hiragana', 'basic', 3, 'つ เติมเต็นเต็น (พิมพ์ zu หรือ du ได้)'),
        item('で', 'de', ['de'], 3, 'hiragana', 'basic', 3, 'て เติมเต็นเต็น'),
        item('ど', 'do', ['do'], 4, 'hiragana', 'basic', 4, 'と เติมเต็นเต็น')
      ]
    },
    {
      id: 'h-ba', label: 'ば', group: 'basic', script: 'hiragana',
      items: [
        item('ば', 'ba', ['ba'], 0, 'hiragana', 'basic', 5, 'は เติมเต็นเต็น เป็นเสียง b'),
        item('び', 'bi', ['bi'], 1, 'hiragana', 'basic', 3, 'ひ เติมเต็นเต็น'),
        item('ぶ', 'bu', ['bu'], 2, 'hiragana', 'basic', 6, 'ふ เติมเต็นเต็น'),
        item('べ', 'be', ['be'], 3, 'hiragana', 'basic', 3, 'へ เติมเต็นเต็น'),
        item('ぼ', 'bo', ['bo'], 4, 'hiragana', 'basic', 6, 'ほ เติมเต็นเต็น')
      ]
    },
    {
      id: 'h-pa', label: 'ぱ', group: 'basic', script: 'hiragana',
      items: [
        item('ぱ', 'pa', ['pa'], 0, 'hiragana', 'basic', 4, 'は เติมมารุ (°) เป็นเสียง p'),
        item('ぴ', 'pi', ['pi'], 1, 'hiragana', 'basic', 2, 'ひ เติมมารุ'),
        item('ぷ', 'pu', ['pu'], 2, 'hiragana', 'basic', 5, 'ふ เติมมารุ'),
        item('ぺ', 'pe', ['pe'], 3, 'hiragana', 'basic', 2, 'へ เติมมารุ'),
        item('ぽ', 'po', ['po'], 4, 'hiragana', 'basic', 5, 'ほ เติมมารุ')
      ]
    }
  ];

  const hComboCols = [
    { id: 'h-kya', label: 'きゃ', group: 'combo', script: 'hiragana', items: [
      item('きゃ', 'kya', ['kya'], 0, 'hiragana', 'combo', 7, 'き + ゃ ตัวเล็ก'),
      item('きゅ', 'kyu', ['kyu'], 1, 'hiragana', 'combo', 6, 'き + ゅ ตัวเล็ก'),
      item('きょ', 'kyo', ['kyo'], 2, 'hiragana', 'combo', 6, 'き + ょ ตัวเล็ก')
    ]},
    { id: 'h-sha', label: 'しゃ', group: 'combo', script: 'hiragana', items: [
      item('しゃ', 'sha', ['sha', 'sya'], 0, 'hiragana', 'combo', 4, 'し + ゃ ตัวเล็ก'),
      item('しゅ', 'shu', ['shu', 'syu'], 1, 'hiragana', 'combo', 3, 'し + ゅ ตัวเล็ก'),
      item('しょ', 'sho', ['sho', 'syo'], 2, 'hiragana', 'combo', 3, 'し + ょ ตัวเล็ก')
    ]},
    { id: 'h-cha', label: 'ちゃ', group: 'combo', script: 'hiragana', items: [
      item('ちゃ', 'cha', ['cha', 'tya', 'cya'], 0, 'hiragana', 'combo', 5, 'ち + ゃ ตัวเล็ก'),
      item('ちゅ', 'chu', ['chu', 'tyu', 'cyu'], 1, 'hiragana', 'combo', 4, 'ち + ゅ ตัวเล็ก'),
      item('ちょ', 'cho', ['cho', 'tyo', 'cyo'], 2, 'hiragana', 'combo', 4, 'ち + ょ ตัวเล็ก')
    ]},
    { id: 'h-nya', label: 'にゃ', group: 'combo', script: 'hiragana', items: [
      item('にゃ', 'nya', ['nya'], 0, 'hiragana', 'combo', 6, 'に + ゃ ตัวเล็ก'),
      item('にゅ', 'nyu', ['nyu'], 1, 'hiragana', 'combo', 5, 'に + ゅ ตัวเล็ก'),
      item('にょ', 'nyo', ['nyo'], 2, 'hiragana', 'combo', 5, 'に + ょ ตัวเล็ก')
    ]},
    { id: 'h-hya', label: 'ひゃ', group: 'combo', script: 'hiragana', items: [
      item('ひゃ', 'hya', ['hya'], 0, 'hiragana', 'combo', 4, 'ひ + ゃ ตัวเล็ก'),
      item('ひゅ', 'hyu', ['hyu'], 1, 'hiragana', 'combo', 3, 'ひ + ゅ ตัวเล็ก'),
      item('ひょ', 'hyo', ['hyo'], 2, 'hiragana', 'combo', 3, 'ひ + ょ ตัวเล็ก')
    ]},
    { id: 'h-mya', label: 'みゃ', group: 'combo', script: 'hiragana', items: [
      item('みゃ', 'mya', ['mya'], 0, 'hiragana', 'combo', 5, 'み + ゃ ตัวเล็ก'),
      item('みゅ', 'myu', ['myu'], 1, 'hiragana', 'combo', 4, 'み + ゅ ตัวเล็ก'),
      item('みょ', 'myo', ['myo'], 2, 'hiragana', 'combo', 4, 'み + ょ ตัวเล็ก')
    ]},
    { id: 'h-rya', label: 'りゃ', group: 'combo', script: 'hiragana', items: [
      item('りゃ', 'rya', ['rya'], 0, 'hiragana', 'combo', 5, 'り + ゃ ตัวเล็ก'),
      item('りゅ', 'ryu', ['ryu'], 1, 'hiragana', 'combo', 4, 'り + ゅ ตัวเล็ก'),
      item('りょ', 'ryo', ['ryo'], 2, 'hiragana', 'combo', 4, 'り + ょ ตัวเล็ก')
    ]},
    { id: 'h-gya', label: 'ぎゃ', group: 'combo', script: 'hiragana', items: [
      item('ぎゃ', 'gya', ['gya'], 0, 'hiragana', 'combo', 9, 'ぎ + ゃ ตัวเล็ก'),
      item('ぎゅ', 'gyu', ['gyu'], 1, 'hiragana', 'combo', 8, 'ぎ + ゅ ตัวเล็ก'),
      item('ぎょ', 'gyo', ['gyo'], 2, 'hiragana', 'combo', 8, 'ぎ + ょ ตัวเล็ก')
    ]},
    { id: 'h-ja', label: 'じゃ', group: 'combo', script: 'hiragana', items: [
      item('じゃ', 'ja', ['ja', 'zya', 'jya'], 0, 'hiragana', 'combo', 6, 'じ + ゃ ตัวเล็ก'),
      item('じゅ', 'ju', ['ju', 'zyu', 'jyu'], 1, 'hiragana', 'combo', 5, 'じ + ゅ ตัวเล็ก'),
      item('じょ', 'jo', ['jo', 'zyo', 'jyo'], 2, 'hiragana', 'combo', 5, 'じ + ょ ตัวเล็ก')
    ]},
    { id: 'h-dya', label: 'ぢゃ', group: 'combo', script: 'hiragana', items: [
      item('ぢゃ', 'ja', ['ja', 'dya'], 0, 'hiragana', 'combo', 7, 'ぢ + ゃ ตัวเล็ก (พิมพ์ ja หรือ dya ได้)'),
      item('ぢゅ', 'ju', ['ju', 'dyu'], 1, 'hiragana', 'combo', 6, 'ぢ + ゅ ตัวเล็ก (พิมพ์ ju หรือ dyu ได้)'),
      item('ぢょ', 'jo', ['jo', 'dyo'], 2, 'hiragana', 'combo', 6, 'ぢ + ょ ตัวเล็ก (พิมพ์ jo หรือ dyo ได้)')
    ]},
    { id: 'h-bya', label: 'びゃ', group: 'combo', script: 'hiragana', items: [
      item('びゃ', 'bya', ['bya'], 0, 'hiragana', 'combo', 6, 'び + ゃ ตัวเล็ก'),
      item('びゅ', 'byu', ['byu'], 1, 'hiragana', 'combo', 5, 'び + ゅ ตัวเล็ก'),
      item('びょ', 'byo', ['byo'], 2, 'hiragana', 'combo', 5, 'び + ょ ตัวเล็ก')
    ]},
    { id: 'h-pya', label: 'ぴゃ', group: 'combo', script: 'hiragana', items: [
      item('ぴゃ', 'pya', ['pya'], 0, 'hiragana', 'combo', 5, 'ぴ + ゃ ตัวเล็ก'),
      item('ぴゅ', 'pyu', ['pyu'], 1, 'hiragana', 'combo', 4, 'ぴ + ゅ ตัวเล็ก'),
      item('ぴょ', 'pyo', ['pyo'], 2, 'hiragana', 'combo', 4, 'ぴ + ょ ตัวเล็ก')
    ]}
  ];

  const kBasicCols = [
    {
      id: 'k-a', label: 'ア', group: 'basic', script: 'katakana',
      items: [
        item('ア', 'a', ['a'], 0, 'katakana', 'basic', 2, 'คล้ายตัว A เอียงๆ “อะ”'),
        item('イ', 'i', ['i'], 1, 'katakana', 'basic', 2, 'คล้ายขาตั้งภาพ (easel) “อิ”'),
        item('ウ', 'u', ['u'], 2, 'katakana', 'basic', 3, 'คล้ายう เวอร์ชันเหลี่ยม “อุ”'),
        item('エ', 'e', ['e'], 3, 'katakana', 'basic', 3, 'เหมือนตัว I ใหญ่ในลิฟต์ (elevator) “เอะ”'),
        item('オ', 'o', ['o'], 4, 'katakana', 'basic', 3, 'คล้ายคนกางแขนร้องโอ้ “โอะ”')
      ]
    },
    {
      id: 'k-ka', label: 'カ', group: 'basic', script: 'katakana',
      items: [
        item('カ', 'ka', ['ka'], 0, 'katakana', 'basic', 2, 'คล้ายか แต่ไม่มีจุด “คะ”'),
        item('キ', 'ki', ['ki'], 1, 'katakana', 'basic', 3, 'คล้ายき เวอร์ชันเส้นตรง “คิ”'),
        item('ク', 'ku', ['ku'], 2, 'katakana', 'basic', 2, 'คล้ายปีกนกหรือจงอย “คุ”'),
        item('ケ', 'ke', ['ke'], 3, 'katakana', 'basic', 3, 'คล้ายตัว K เอียง “เคะ”'),
        item('コ', 'ko', ['ko'], 4, 'katakana', 'basic', 2, 'คล้ายมุมกล่อง (corner) “โคะ”')
      ]
    },
    {
      id: 'k-sa', label: 'サ', group: 'basic', script: 'katakana',
      items: [
        item('サ', 'sa', ['sa'], 0, 'katakana', 'basic', 3, 'คล้ายอานม้า (saddle) “ซะ”'),
        item('シ', 'shi', ['shi', 'si'], 1, 'katakana', 'basic', 3, 'หน้ายิ้มมองขึ้น (ขีดแนวนอนกว่าツ) “ชิ”'),
        item('ス', 'su', ['su'], 2, 'katakana', 'basic', 2, 'คล้ายคนเล่นสกี/ซุป “สุ”'),
        item('セ', 'se', ['se'], 3, 'katakana', 'basic', 2, 'คล้ายせ เวอร์ชันเหลี่ยม “เซะ”'),
        item('ソ', 'so', ['so'], 4, 'katakana', 'basic', 2, 'ขีดเฉียงลงจากบนซ้าย (เทียบกับン) “โซะ”')
      ]
    },
    {
      id: 'k-ta', label: 'タ', group: 'basic', script: 'katakana',
      items: [
        item('タ', 'ta', ['ta'], 0, 'katakana', 'basic', 3, 'คล้ายก้อนขนมทาโก้ “ทะ”'),
        item('チ', 'chi', ['chi', 'ti'], 1, 'katakana', 'basic', 3, 'คล้ายเชียร์ลีดเดอร์กางแขน “จิ”'),
        item('ツ', 'tsu', ['tsu', 'tu'], 2, 'katakana', 'basic', 3, 'ขีดตั้งชันลงมา (เทียบกับシ) “ทสึ”'),
        item('テ', 'te', ['te'], 3, 'katakana', 'basic', 3, 'คล้ายเสาโทรศัพท์ (telephone) “เทะ”'),
        item('ト', 'to', ['to'], 4, 'katakana', 'basic', 2, 'คล้ายเสาโทเท็ม “โทะ”')
      ]
    },
    {
      id: 'k-na', label: 'ナ', group: 'basic', script: 'katakana',
      items: [
        item('ナ', 'na', ['na'], 0, 'katakana', 'basic', 2, 'คล้ายมีด/กางเขนเอียง “นะ”'),
        item('ニ', 'ni', ['ni'], 1, 'katakana', 'basic', 2, 'เลข 2 สองขีด “นิ”'),
        item('ヌ', 'nu', ['nu'], 2, 'katakana', 'basic', 2, 'คล้ายス แต่มีขีดตัด “นุ”'),
        item('ネ', 'ne', ['ne'], 3, 'katakana', 'basic', 4, 'คล้ายรังนก (nest) บนกิ่ง “เนะ”'),
        item('ノ', 'no', ['no'], 4, 'katakana', 'basic', 1, 'ขีดเฉียงขีดเดียวเหมือนจมูก “โนะ”')
      ]
    },
    {
      id: 'k-ha', label: 'ハ', group: 'basic', script: 'katakana',
      items: [
        item('ハ', 'ha', ['ha'], 0, 'katakana', 'basic', 2, 'คล้ายหมวก (hat) หรือเลขแปด “ฮะ”'),
        item('ヒ', 'hi', ['hi'], 1, 'katakana', 'basic', 2, 'คล้ายรอยยิ้ม “ฮิ”'),
        item('フ', 'fu', ['fu', 'hu'], 2, 'katakana', 'basic', 1, 'มุมขวาบนของธง/หน้าผา “ฟุ”'),
        item('ヘ', 'he', ['he'], 3, 'katakana', 'basic', 1, 'เหมือนฮิรางานะ へ เลย “เฮะ”'),
        item('ホ', 'ho', ['ho'], 4, 'katakana', 'basic', 4, 'คล้ายกางเขนศักดิ์สิทธิ์ (holy) “โฮะ”')
      ]
    },
    {
      id: 'k-ma', label: 'マ', group: 'basic', script: 'katakana',
      items: [
        item('マ', 'ma', ['ma'], 0, 'katakana', 'basic', 2, 'คล้ายรูปสามเหลี่ยมเปิดมุม “มะ”'),
        item('ミ', 'mi', ['mi'], 1, 'katakana', 'basic', 3, 'ขีดเฉียง 3 เส้น (missile) “มิ”'),
        item('ム', 'mu', ['mu'], 2, 'katakana', 'basic', 2, 'คล้ายแขนงอเบ่งกล้าม “มุ”'),
        item('メ', 'me', ['me'], 3, 'katakana', 'basic', 2, 'คล้ายรอยกากบาทบนตา (me) “เมะ”'),
        item('モ', 'mo', ['mo'], 4, 'katakana', 'basic', 3, 'คล้ายも เวอร์ชันเหลี่ยม “โมะ”')
      ]
    },
    {
      id: 'k-ya', label: 'ヤ', group: 'basic', script: 'katakana',
      items: [
        item('ヤ', 'ya', ['ya'], 0, 'katakana', 'basic', 2, 'คล้ายや แต่เส้นตรงกว่า “ยะ”'),
        item('ユ', 'yu', ['yu'], 2, 'katakana', 'basic', 2, 'คล้ายเลข 1 กับฐานรอง “ยุ”'),
        item('ヨ', 'yo', ['yo'], 4, 'katakana', 'basic', 3, 'คล้ายตัว E กลับด้าน “โยะ”')
      ]
    },
    {
      id: 'k-ra', label: 'ラ', group: 'basic', script: 'katakana',
      items: [
        item('ラ', 'ra', ['ra'], 0, 'katakana', 'basic', 2, 'คล้ายเก้าอี้โยก (rocking chair) “ระ”'),
        item('リ', 'ri', ['ri'], 1, 'katakana', 'basic', 2, 'คล้ายり เวอร์ชันตรง “ริ”'),
        item('ル', 'ru', ['ru'], 2, 'katakana', 'basic', 2, 'คล้ายรากไม้ (root) สองข้าง “รุ”'),
        item('レ', 're', ['re'], 3, 'katakana', 'basic', 1, 'ขีดเดียวตวัดขึ้นคล้ายมีดโกน (razor) “เระ”'),
        item('ロ', 'ro', ['ro'], 4, 'katakana', 'basic', 3, 'สี่เหลี่ยมเหมือนปากหรือถนน (road) “โระ”')
      ]
    },
    {
      id: 'k-wa', label: 'ワ', group: 'basic', script: 'katakana',
      items: [
        item('ワ', 'wa', ['wa'], 0, 'katakana', 'basic', 2, 'คล้ายแก้วไวน์หรือフที่มีขา “วะ”'),
        item('ヲ', 'o', ['o', 'wo'], 4, 'katakana', 'basic', 3, 'ใช้เป็นคำช่วยในคาตาคานะ “โอะ/โวะ”')
      ]
    },
    {
      id: 'k-n', label: 'ン', group: 'basic', script: 'katakana',
      items: [
        item('ン', 'n', ['n', 'nn'], 4, 'katakana', 'basic', 2, 'ตวัดขึ้นจากล่างซ้าย (เทียบกับソ) “อึน/น”')
      ]
    },
    {
      id: 'k-ga', label: 'ガ', group: 'basic', script: 'katakana',
      items: [
        item('ガ', 'ga', ['ga'], 0, 'katakana', 'basic', 4, 'カ เติมเต็นเต็น (“) เป็นเสียง g'),
        item('ギ', 'gi', ['gi'], 1, 'katakana', 'basic', 5, 'キ เติมเต็นเต็น'),
        item('グ', 'gu', ['gu'], 2, 'katakana', 'basic', 4, 'ク เติมเต็นเต็น'),
        item('ゲ', 'ge', ['ge'], 3, 'katakana', 'basic', 5, 'ケ เติมเต็นเต็น'),
        item('ゴ', 'go', ['go'], 4, 'katakana', 'basic', 4, 'コ เติมเต็นเต็น')
      ]
    },
    {
      id: 'k-za', label: 'ザ', group: 'basic', script: 'katakana',
      items: [
        item('ザ', 'za', ['za'], 0, 'katakana', 'basic', 5, 'サ เติมเต็นเต็น เป็นเสียง z'),
        item('ジ', 'ji', ['ji', 'zi'], 1, 'katakana', 'basic', 5, 'シ เติมเต็นเต็น อ่านว่า “จิ”'),
        item('ズ', 'zu', ['zu'], 2, 'katakana', 'basic', 4, 'ス เติมเต็นเต็น'),
        item('ゼ', 'ze', ['ze'], 3, 'katakana', 'basic', 4, 'セ เติมเต็นเต็น'),
        item('ゾ', 'zo', ['zo'], 4, 'katakana', 'basic', 4, 'ソ เติมเต็นเต็น')
      ]
    },
    {
      id: 'k-da', label: 'ダ', group: 'basic', script: 'katakana',
      items: [
        item('ダ', 'da', ['da'], 0, 'katakana', 'basic', 5, 'タ เติมเต็นเต็น เป็นเสียง d'),
        item('ヂ', 'ji', ['ji', 'di', 'dji'], 1, 'katakana', 'basic', 5, 'チ เติมเต็นเต็น (พิมพ์ ji หรือ di ได้)'),
        item('ヅ', 'zu', ['zu', 'du', 'dzu'], 2, 'katakana', 'basic', 5, 'ツ เติมเต็นเต็น (พิมพ์ zu หรือ du ได้)'),
        item('デ', 'de', ['de'], 3, 'katakana', 'basic', 5, 'テ เติมเต็นเต็น'),
        item('ド', 'do', ['do'], 4, 'katakana', 'basic', 4, 'ト เติมเต็นเต็น')
      ]
    },
    {
      id: 'k-ba', label: 'バ', group: 'basic', script: 'katakana',
      items: [
        item('バ', 'ba', ['ba'], 0, 'katakana', 'basic', 4, 'ハ เติมเต็นเต็น เป็นเสียง b'),
        item('ビ', 'bi', ['bi'], 1, 'katakana', 'basic', 4, 'ヒ เติมเต็นเต็น'),
        item('ブ', 'bu', ['bu'], 2, 'katakana', 'basic', 3, 'フ เติมเต็นเต็น'),
        item('ベ', 'be', ['be'], 3, 'katakana', 'basic', 3, 'ヘ เติมเต็นเต็น'),
        item('ボ', 'bo', ['bo'], 4, 'katakana', 'basic', 6, 'ホ เติมเต็นเต็น')
      ]
    },
    {
      id: 'k-pa', label: 'パ', group: 'basic', script: 'katakana',
      items: [
        item('パ', 'pa', ['pa'], 0, 'katakana', 'basic', 3, 'ハ เติมมารุ (°) เป็นเสียง p'),
        item('ピ', 'pi', ['pi'], 1, 'katakana', 'basic', 3, 'ヒ เติมมารุ'),
        item('プ', 'pu', ['pu'], 2, 'katakana', 'basic', 2, 'フ เติมมารุ'),
        item('ペ', 'pe', ['pe'], 3, 'katakana', 'basic', 2, 'ヘ เติมมารุ'),
        item('ポ', 'po', ['po'], 4, 'katakana', 'basic', 5, 'ホ เติมมารุ')
      ]
    }
  ];

  const kComboCols = [
    { id: 'k-kya', label: 'キャ', group: 'combo', script: 'katakana', items: [
      item('キャ', 'kya', ['kya'], 0, 'katakana', 'combo', 5, 'キ + ャ ตัวเล็ก'),
      item('キュ', 'kyu', ['kyu'], 1, 'katakana', 'combo', 5, 'キ + ュ ตัวเล็ก'),
      item('キョ', 'kyo', ['kyo'], 2, 'katakana', 'combo', 6, 'キ + ョ ตัวเล็ก')
    ]},
    { id: 'k-sha', label: 'シャ', group: 'combo', script: 'katakana', items: [
      item('シャ', 'sha', ['sha', 'sya'], 0, 'katakana', 'combo', 5, 'シ + ャ ตัวเล็ก'),
      item('シュ', 'shu', ['shu', 'syu'], 1, 'katakana', 'combo', 5, 'シ + ュ ตัวเล็ก'),
      item('ショ', 'sho', ['sho', 'syo'], 2, 'katakana', 'combo', 6, 'シ + ョ ตัวเล็ก')
    ]},
    { id: 'k-cha', label: 'チャ', group: 'combo', script: 'katakana', items: [
      item('チャ', 'cha', ['cha', 'tya', 'cya'], 0, 'katakana', 'combo', 5, 'チ + ャ ตัวเล็ก'),
      item('チュ', 'chu', ['chu', 'tyu', 'cyu'], 1, 'katakana', 'combo', 5, 'チ + ュ ตัวเล็ก'),
      item('チョ', 'cho', ['cho', 'tyo', 'cyo'], 2, 'katakana', 'combo', 6, 'チ + ョ ตัวเล็ก')
    ]},
    { id: 'k-nya', label: 'ニャ', group: 'combo', script: 'katakana', items: [
      item('ニャ', 'nya', ['nya'], 0, 'katakana', 'combo', 4, 'ニ + ャ ตัวเล็ก'),
      item('ニュ', 'nyu', ['nyu'], 1, 'katakana', 'combo', 4, 'ニ + ュ ตัวเล็ก'),
      item('ニョ', 'nyo', ['nyo'], 2, 'katakana', 'combo', 5, 'ニ + ョ ตัวเล็ก')
    ]},
    { id: 'k-hya', label: 'ヒャ', group: 'combo', script: 'katakana', items: [
      item('ヒャ', 'hya', ['hya'], 0, 'katakana', 'combo', 4, 'ヒ + ャ ตัวเล็ก'),
      item('ヒュ', 'hyu', ['hyu'], 1, 'katakana', 'combo', 4, 'ヒ + ュ ตัวเล็ก'),
      item('ヒョ', 'hyo', ['hyo'], 2, 'katakana', 'combo', 5, 'ヒ + ョ ตัวเล็ก')
    ]},
    { id: 'k-mya', label: 'ミャ', group: 'combo', script: 'katakana', items: [
      item('ミャ', 'mya', ['mya'], 0, 'katakana', 'combo', 5, 'ミ + ャ ตัวเล็ก'),
      item('ミュ', 'myu', ['myu'], 1, 'katakana', 'combo', 5, 'ミ + ュ ตัวเล็ก'),
      item('ミョ', 'myo', ['myo'], 2, 'katakana', 'combo', 6, 'ミ + ョ ตัวเล็ก')
    ]},
    { id: 'k-rya', label: 'リャ', group: 'combo', script: 'katakana', items: [
      item('リャ', 'rya', ['rya'], 0, 'katakana', 'combo', 4, 'リ + ャ ตัวเล็ก'),
      item('リュ', 'ryu', ['ryu'], 1, 'katakana', 'combo', 4, 'リ + ュ ตัวเล็ก'),
      item('リョ', 'ryo', ['ryo'], 2, 'katakana', 'combo', 5, 'リ + ョ ตัวเล็ก')
    ]},
    { id: 'k-gya', label: 'ギャ', group: 'combo', script: 'katakana', items: [
      item('ギャ', 'gya', ['gya'], 0, 'katakana', 'combo', 7, 'ギ + ャ ตัวเล็ก'),
      item('ギュ', 'gyu', ['gyu'], 1, 'katakana', 'combo', 7, 'ギ + ュ ตัวเล็ก'),
      item('ギョ', 'gyo', ['gyo'], 2, 'katakana', 'combo', 8, 'ギ + ョ ตัวเล็ก')
    ]},
    { id: 'k-ja', label: 'ジャ', group: 'combo', script: 'katakana', items: [
      item('ジャ', 'ja', ['ja', 'zya', 'jya'], 0, 'katakana', 'combo', 7, 'ジ + ャ ตัวเล็ก'),
      item('ジュ', 'ju', ['ju', 'zyu', 'jyu'], 1, 'katakana', 'combo', 7, 'ジ + ュ ตัวเล็ก'),
      item('ジョ', 'jo', ['jo', 'zyo', 'jyo'], 2, 'katakana', 'combo', 8, 'ジ + ョ ตัวเล็ก')
    ]},
    { id: 'k-dya', label: 'ヂャ', group: 'combo', script: 'katakana', items: [
      item('ヂャ', 'ja', ['ja', 'dya'], 0, 'katakana', 'combo', 7, 'ヂ + ャ ตัวเล็ก (พิมพ์ ja หรือ dya ได้)'),
      item('ヂュ', 'ju', ['ju', 'dyu'], 1, 'katakana', 'combo', 7, 'ヂ + ュ ตัวเล็ก (พิมพ์ ju หรือ dyu ได้)'),
      item('ヂョ', 'jo', ['jo', 'dyo'], 2, 'katakana', 'combo', 8, 'ヂ + ョ ตัวเล็ก (พิมพ์ jo หรือ dyo ได้)')
    ]},
    { id: 'k-bya', label: 'ビャ', group: 'combo', script: 'katakana', items: [
      item('ビャ', 'bya', ['bya'], 0, 'katakana', 'combo', 6, 'ビ + ャ ตัวเล็ก'),
      item('ビュ', 'byu', ['byu'], 1, 'katakana', 'combo', 6, 'ビ + ュ ตัวเล็ก'),
      item('ビョ', 'byo', ['byo'], 2, 'katakana', 'combo', 7, 'ビ + ョ ตัวเล็ก')
    ]},
    { id: 'k-pya', label: 'ピャ', group: 'combo', script: 'katakana', items: [
      item('ピャ', 'pya', ['pya'], 0, 'katakana', 'combo', 5, 'ピ + ャ ตัวเล็ก'),
      item('ピュ', 'pyu', ['pyu'], 1, 'katakana', 'combo', 5, 'ピ + ュ ตัวเล็ก'),
      item('ピョ', 'pyo', ['pyo'], 2, 'katakana', 'combo', 6, 'ピ + ョ ตัวเล็ก')
    ]}
  ];

  const sections = [
    { id: 'h-basic', title: 'Hiragana', subtitle: 'พยัญชนะพื้นฐาน + เสียงขุ่น/กึ่งขุ่น', script: 'hiragana', group: 'basic', rows: 5, columns: hBasicCols },
    { id: 'h-combo', title: 'Hiragana combinations', subtitle: 'เสียงผสม (Yōon)', script: 'hiragana', group: 'combo', rows: 3, columns: hComboCols },
    { id: 'k-basic', title: 'Katakana', subtitle: 'คาตาคานะพื้นฐาน + เสียงขุ่น/กึ่งขุ่น', script: 'katakana', group: 'basic', rows: 5, columns: kBasicCols },
    { id: 'k-combo', title: 'Katakana combinations', subtitle: 'เสียงผสมคาตาคานะ (Yōon)', script: 'katakana', group: 'combo', rows: 3, columns: kComboCols }
  ];

  const allColumns = sections.flatMap(s => s.columns);
  const allItems = allColumns.flatMap(c => c.items.map(it => ({ ...it, colId: c.id, colLabel: c.label })));
  const columnMap = Object.fromEntries(allColumns.map(c => [c.id, c]));
  const itemMap = Object.fromEntries(allItems.map(it => [it.id, it]));

  // Default checked columns mirror the DJT Kana reference screenshot (あ–ま checked!)
  const defaultChecked = ['h-a', 'h-ka', 'h-sa', 'h-ta', 'h-na', 'h-ha', 'h-ma'];

  global.KANA_DATA = {
    sections,
    allColumns,
    allItems,
    columnMap,
    itemMap,
    defaultChecked
  };
})(window);
