/* Offline Thai/English UI translation for StudyFlow.
   Every UI string has one Thai form and one English form; dynamic quiz feedback
   and status lines are translated with patterns so labels never mix languages. */
(function () {
  'use strict';

  const lookup = new Map();

  function add(th, en, aliases) {
    const entry = { th, en };
    [th, en, ...(aliases || [])].forEach(s => {
      if (s) lookup.set(s.trim(), entry);
    });
  }

  /* Navigation, top bar, dashboard */
  add('แดชบอร์ด', 'Dashboard');
  add('ฮิรางานะ', 'Hiragana');
  add('คาตาคานะ', 'Katakana');
  add('แผนการเรียน', 'Study Planner');
  add('โน้ต', 'Notes');
  add('ตั้งค่า', 'Settings');
  add('การนำทางหลัก', 'Main Navigation', ['Main Navigation']);
  add('เปลี่ยนรูปโปรไฟล์', 'Change profile picture');
  add('กรุณาเลือกไฟล์รูปภาพเท่านั้น', 'Please choose an image file');
  add('ไฟล์รูปใหญ่เกินไป (สูงสุด 8 MB)', 'Image is too large (max 8 MB)');
  add('ไม่สามารถอ่านไฟล์รูปได้', 'Could not read the image file');
  add('อัปเดตรูปโปรไฟล์แล้ว ✓', 'Profile picture updated ✓');
  add('รูปโปรไฟล์', 'Profile picture');
  add('โปรไฟล์ผู้เรียน', 'Learner profile');
  add('เปิดเมนู', 'Toggle Menu', ['Toggle Menu']);
  add('ค้นหาตัวอักษร, romaji, หรือแถว เช่น me, shi, か, カ...',
      'Search kana, romaji, or row, e.g. me, shi, か, カ...');
  add('สลับโหมดสว่าง/โหมดมืด', 'Toggle light/dark mode');
  add('สลับโหมดมืด', 'Toggle dark mode');
  add('โหมดมืด', 'Dark mode', ['โหมดมืด (Dark Mode)']);
  add('โหมดสว่าง', 'Light mode');
  add('ปรับความหนาแน่นกลีบซากุระ', 'Adjust sakura petal density');
  add('ซากุระ: ปกติ', 'Sakura: Normal');
  add('ซากุระ: ปิด', 'Sakura: Off');
  add('ซากุระ: เบา', 'Sakura: Light');
  add('ซากุระ: เยอะ', 'Sakura: Heavy');
  add('จำนวนข้อที่ตอบถูกวันนี้', 'Number of correct answers today');
  add('ยินดีต้อนรับกลับมา Kana Learner! 👋', 'Welcome back, Kana Learner! 👋');
  add('พร้อมลุยจำตัวอักษรญี่ปุ่นวันนี้หรือยัง? ติ๊กเลือกแถวที่ยังไม่แม่นแล้วเริ่มฝึกได้เลย',
      'Ready to practice Japanese kana today? Select the rows you want to study and start practicing.');
  add('+ เริ่มรอบฝึกใหม่', '+ New Study Session');
  add('ฝึกต่อ', 'Continue Learning', ['Resume Study']);
  add('ฝึกจำฮิรางานะและคาตาคานะ', 'Hiragana & Katakana Mastery');
  add('เสร็จแล้ว 0%', '0% Complete');
  add('ติ๊กแถวถัดไปที่ยังไม่จำ', 'Select next rows');
  add('เก่งมาก! คุณจำครบทุกแถวแล้ว ทบทวนรวมได้เลย',
      'Great job! You have mastered every row. Review them all anytime.');
  add('ตัวจับเวลาโฟกัส', 'Focus Timer', ['Focus Timer']);
  add('เริ่ม', 'Start');
  add('หยุดชั่วคราว', 'Pause');
  add('เริ่มใหม่', 'Reset');
  add('โพโมโดโร', 'Pomodoro');
  add('พักสั้น', 'Short Break');
  add('พักยาว', 'Long Break');
  add('หมดเวลาตัวจับเวลาโฟกัสแล้ว พักสายตาสักครู่ 🌸',
      'Focus Timer is up. Rest your eyes for a moment 🌸',
      ['หมดเวลา Focus Timer แล้ว พักสายตาสักครู่ 🌸']);

  /* DJT Kana quiz chips, pills, controls */
  add('⚡ ตรวจอัตโนมัติ', '⚡ Auto-check');
  add('⌨️ กด Enter เพื่อตรวจ', '⌨️ Press Enter to check');
  add('🔥 ต่อเนื่อง: 0 วัน', '🔥 Streak: 0', ['🔥 Streak: 0']);
  add('✅ ความแม่นยำ: —', '✅ Accuracy: —', ['✅ Accuracy: —']);
  add('📌 กำลังฝึก: 0 ตัว', '📌 Practicing: 0 kana');
  add('ตามที่ติ๊ก', 'Selected rows');
  add('ทบทวนตัวที่พลาด', 'Review missed');
  add('เฉพาะแถวที่ยังไม่จำ', 'Unmastered rows only');
  add('เอาเมาส์ชี้หรือแตะเพื่อดูคำอ่าน (Romaji)',
      'Hover or tap to reveal the reading (romaji)');
  add('โหมดทบทวนตัวที่พลาด', 'Review missed mode');
  add('โหมดแถวที่ยังไม่จำ', 'Unmastered rows mode');
  add('ยังไม่ได้ติ๊กแถวฝึก', 'No rows selected');
  add('ไม่มีตัวที่พลาดค้างแล้ว', 'No missed kana left');
  add('จำครบทุกแถวแล้ว', 'All rows mastered');
  add('เลือกแถวด้านล่าง', 'Select rows below');
  add('พิมพ์ romaji ที่นี่...', 'Type romaji here...', ['Type your answer here...']);
  add('พิมพ์คำอ่านโรมาจิ', 'Type romanization', ['Type romanization']);
  add('ข้าม →', 'Skip →');
  add('ข้ามตัวนี้', 'Skip this kana');
  add('ชี้ที่ตัวอักษรเพื่อดูคำอ่าน แล้วพิมพ์คำตอบด้านล่าง',
      'Hover over the kana to reveal its romanization, then type your answer.',
      [
        'Hover over the kana to show its romanization and type the answer. (ชี้ที่ตัวอักษรเพื่อดูคำอ่าน)',
        'Hover over the kana to reveal its romanization, then type your answer.'
      ]);
  add('เคลียร์ตัวที่พลาดครบแล้ว! กดปุ่ม "ตามที่ติ๊ก" เพื่อฝึกต่อได้เลย',
      'You cleared all missed kana! Click "Selected rows" to keep practicing.');
  add('คุณมาร์กจำได้ครบทั้ง 56 แถวแล้ว! กด "ตามที่ติ๊ก" หรือรีเซ็ตบางแถวเพื่อทบทวน',
      'You have mastered all 56 rows! Click "Selected rows" or reset a row to review.');
  add('ติ๊กอย่างน้อย 1 แถวในตาราง ตัวเลือก ด้านล่างเพื่อเริ่มฝึก',
      'Select at least 1 row in the Options table below to start practicing.',
      ['ติ๊กอย่างน้อย 1 แถวในตาราง Options ด้านล่างเพื่อเริ่มฝึก']);
  add('กำลังพิมพ์...', 'Typing...');
  add('🔊 ฟังเสียง', '🔊 Play sound');
  add('✍️ ลำดับการเขียน', '✍️ Stroke order');
  add('🎙️ ตรวจเสียงพูด', '🎙️ Speak check');
  add('⏹️ หยุดฟัง', '⏹️ Stop listening');
  add('มาร์กแถวนี้ว่าจำได้แล้ว และเลื่อนไปติ๊กแถวถัดไป',
      'Mark this row as mastered and select the next rows');
  add('✓ จำแถว', '✓ Mastered row');
  add('ได้แล้ว → ติ๊กแถวถัดไป', '→ Select next rows');
  add('เบราว์เซอร์นี้ยังไม่รองรับไมค์ถอดเสียง (SpeechRecognition) แนะนำใช้ Chrome หรือ Edge',
      'This browser does not support speech recognition. Chrome or Edge is recommended.',
      ['เบราว์เซอร์นี้ยังไม่รองรับไมค์ถอดเสียง แนะนำใช้ Chrome หรือ Edge']);
  add('เบราว์เซอร์นี้ยังไม่รองรับไมค์ถอดเสียง (แนะนำ Chrome หรือ Edge)',
      'This browser does not support speech recognition (Chrome or Edge recommended)',
      ['เบราว์เซอร์นี้ยังไม่รองรับ SpeechRecognition (แนะนำ Chrome หรือ Edge)']);
  add('หยุดการฟังเสียงแล้ว', 'Microphone stopped');
  add('ยังไม่มีตัวอักษรให้ฝึกออกเสียง', 'No kana available to practice speaking');
  add('ส่งเสียงอ่านแล้ว (หากไม่ชัด ลองติดตั้งชุดเสียง ja-JP ในระบบ)',
      'Audio played (if unclear, try installing the ja-JP voice on your system)');
  add('เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียงอัตโนมัติ',
      'This browser does not support text-to-speech');
  add('ไม่สามารถเล่นเสียงได้ในขณะนี้', 'Unable to play audio right now');
  add('ฟังเสียงไม่ทัน ลองพูดใหม่อีกครั้งนะ', 'Could not hear you clearly. Please try speaking again.');
  add('ยังไม่ได้อนุญาตการใช้ไมโครโฟน กรุณาเปิดสิทธิ์ไมค์ในเบราว์เซอร์แล้วลองใหม่',
      'Microphone permission denied. Enable microphone access in your browser and try again.');
  add('ไม่พบไมโครโฟนที่ใช้งานได้ กรุณาตรวจสอบอุปกรณ์เสียง',
      'No working microphone found. Please check your audio device.');
  add('ยังไม่ได้ยินเสียงพูด ลองกด ตรวจเสียงพูด แล้วพูดใหม่อีกครั้ง',
      'No speech detected. Click Speak check and try again.',
      ['ยังไม่ได้ยินเสียงพูด ลองกด Speak check แล้วพูดใหม่อีกครั้ง']);
  add('เริ่มฟังเสียงไม่สำเร็จ', 'Could not start listening');

  /* Options and kana boards */
  add('ตัวเลือก', 'Options');
  add('ติ๊กเลือกทีละหมวด (เช่น a i u e o) · คลิกป้าย ✓ เมื่อจำได้แล้ว',
      'Select rows by group (such as a i u e o) · Click ✓ when mastered');
  add('ซ่อน', 'hide');
  add('แสดง', 'show');
  add('เลือกทั้งหมด', 'check all');
  add('ยกเลิกทั้งหมด', 'uncheck all');
  add('ติ๊กแถวที่ยังไม่จำ', 'Select unmastered');
  add('พยัญชนะพื้นฐาน + เสียงขุ่น/กึ่งขุ่น', 'Basic kana + voiced/semi-voiced sounds');
  add('เสียงผสม (Yōon)', 'Combination sounds (Yōon)');
  add('คาตาคานะพื้นฐาน + เสียงขุ่น/กึ่งขุ่น', 'Basic katakana + voiced/semi-voiced sounds');
  add('เสียงผสมคาตาคานะ (Yōon)', 'Katakana combinations (Yōon)');
  add('ติ๊กเพื่อนำแถว', 'Select row');
  add('เข้าแบบฝึก', 'for practice');
  add('มาร์กว่าจำแถวนี้ได้แล้ว', 'Mark this row as mastered');
  add('ยกเลิกสถานะจำได้แล้ว', 'Unmark this row');
  add('คลิกเพื่อดูคำช่วยจำ & ฝึกเขียน', 'Click to view mnemonic and practice writing');
  add('คลิกหัวคอลัมน์เพื่อติ๊กฝึก หรือคลิกที่ตัวอักษรเพื่อเปิดดูคำช่วยจำและฝึกเขียน',
      'Select a column to practice, or click a kana to see its mnemonic and practice writing.');
  add('เริ่มฝึก ฮิรางานะ', 'Practice Hiragana', ['เริ่มฝึก Hiragana']);
  add('เริ่มฝึก คาตาคานะ', 'Practice Katakana', ['เริ่มฝึก Katakana']);

  /* Dashboard bottom cards */
  add('สรุปการฝึกรายสัปดาห์', 'Weekly Study');
  add('จ.', 'Mon');
  add('อ.', 'Tue');
  add('พ.', 'Wed');
  add('พฤ.', 'Thu');
  add('ศ.', 'Fri');
  add('ส.', 'Sat');
  add('อา.', 'Sun');
  add('ข้อที่ฝึก', 'Practiced');
  add('ตอบถูก', 'Correct');
  add('รายการที่กำลังจะทำ', 'Upcoming Tasks');
  add('+ เพิ่ม', '+ Add');
  add('เพิ่ม', 'Add');
  add('เช่น จำแถว や–ん ให้ครบ...', 'e.g. Master rows や–ん...');
  add('ยังไม่มีเป้าหมาย กด + เพิ่ม เพื่อสร้างรายการ', 'No tasks yet. Click + Add to create one.');
  add('ลบรายการ', 'Remove task');
  add('แถวถัดไป', 'Next Row');
  add('เป้าหมาย', 'Goal');
  add('ฝึกจำแถว あ–ま ให้คล่อง', 'Practice the あ–ま rows until fluent');
  add('ติ๊กเพิ่มแถว や, ら, わ, ん', 'Select the や, ら, わ, ん rows next');
  add('ลองแยกคู่ シ vs ツ และ ソ vs ン', 'Practice distinguishing シ vs ツ and ソ vs ン');
  add('ชุดฝึกด่วน', 'Quick Decks');
  add('ฮิรางานะพื้นฐาน', 'Basic Hiragana', ['Hiragana พื้นฐาน']);
  add('ฮิรางานะเสียงผสม', 'Hiragana combinations', ['Hiragana ผสม']);
  add('คาตาคานะพื้นฐาน', 'Basic Katakana', ['Katakana พื้นฐาน']);
  add('คาตาคานะเสียงผสม', 'Katakana combinations', ['Katakana ผสม']);
  add('StudyFlow × DJT Kana — ฝึกจำ ฮิรางานะ & คาตาคานะ',
      'StudyFlow × DJT Kana — Practice Hiragana & Katakana',
      ['StudyFlow × DJT Kana — ฝึกจำ Hiragana & Katakana']);
  add('+ สุ่มแถวที่ยังจำไม่ได้', '+ Mix Unmastered Rows');
  add('ไม่พบตัวอักษรที่ค้นหา', 'No matching kana found');

  add('แผนการเรียน — แผนจำทีละแถว (แบบ DTJ)',
      'Study Planner — Row-by-row study plan (DTJ style)',
      ['Study Planner — แผนจำทีละแถว (แบบ DTJ)']);
  add('จำส่วนไหนได้แล้วให้กด', 'When you have mastered a row, click');
  add('เพื่อเก็บเข้าคลัง แล้วติ๊กแถวถัดไปที่อยากฝึกเพิ่ม',
      'to save it, then select the next rows to practice.');
  add('ติ๊กแถวถัดไป 2 แถว', 'Select next 2 rows');
  add('จำได้แล้ว', 'Mastered', ['mastered']);
  add('กำลังฝึก', 'Practicing');
  add('ยังไม่เริ่ม', 'Not started');
  add('เอาออก', 'Remove');
  add('ติ๊กฝึก', 'Practice');
  add('ทบทวนใหม่', 'Review');

  /* Notes view */
  add('โน้ต — ตัวอักษรที่มักสับสน & โน้ตส่วนตัว',
      'Notes — Commonly confused kana & personal notes',
      ['Notes — ตัวอักษรที่มักสับสน & โน้ตส่วนตัว']);
  add('แผนภูมิแท่งการฝึกประจำสัปดาห์', 'Weekly study bar chart', ['Weekly study bar chart']);
  add('เปรียบเทียบคู่ตัวอักษรยอดฮิตที่จำสลับกันบ่อย พร้อมสมุดโน้ตส่วนตัวที่บันทึกไว้ในเครื่อง',
      'Compare commonly confused kana and keep personal notes saved on this device.');
  add('คู่ตัวอักษรที่มักสับสน', 'Commonly confused kana');
  add('โน้ตส่วนตัวของฉัน', 'My personal notes');
  add('บันทึกอัตโนมัติในเบราว์เซอร์ของคุณ', 'Notes are saved automatically in your browser.');
  add('เขียนเทคนิคจำของคุณเอง เช่น แถวที่ต้องเน้น, คำศัพท์ที่เจอ...',
      'Write your own memory tips, such as rows to focus on or words you find...');
  add('ยังไม่ได้แก้ไข', 'No changes yet');
  add('กำลังบันทึก...', 'Saving...');
  add('บันทึกแล้ว ✓', 'Saved ✓');
  /* Confused-kana descriptions: <strong> splits each line into separate text nodes. */
  add('ขีดแนวนอนกว่า ปลายชี้ขึ้นทางขวาเหมือนหน้ายิ้ม ·',
      'has a more horizontal stroke with an upward flick on the right, like a smile ·');
  add('ขีดตั้งชันลงมาจากด้านบน', 'has a steeper downward stroke from the top');
  add('ลากลงมาจากด้านบน ·', 'strokes down from the top ·');
  add('ตวัดขึ้นจากด้านล่างซ้าย', 'flicks upward from the lower left');
  add('หางโล่งไม่มีห่วง ·', 'has an open tail with no loop ·');
  add('มีห่วงม้วนเหมือนเส้นบะหมี่ (noodle)', 'has a loop like a noodle');
  add('โค้งเรียบเข้า ·', 'curves smoothly inward ·');
  add('ตวัดออกขวา ·', 'flicks out to the right ·');
  add('ม้วนห่วงกลม', 'curls into a round loop');
  add('ขีดบน 1 เส้น ·', 'has 1 top stroke ·');
  add('มี 2 เส้นใต้หลังคา ·', 'has 2 strokes under the roof ·');
  add('มีเส้นตั้งทะลุ 2 ขีด', 'has a vertical stroke crossing 2 horizontals');
  add('มีห่วงกลมตรงหาง ·', 'has a round loop at the tail ·');
  add('ไม่มีห่วงเหมือนเลข 3', 'has no loop and looks like the number 3');

  /* Settings view */
  add('ตั้งค่า — ตั้งค่าการฝึก', 'Settings — Study settings', ['Settings — ตั้งค่าการฝึก']);
  add('ปรับแต่งหน้าตา กลีบซากุระ เสียงอ่าน และพฤติกรรมของแบบฝึกหัด',
      'Customize the appearance, sakura petals, audio, and practice behavior.');
  add('โปรไฟล์ & เป้าหมาย', 'Profile & Goals');
  add('ชื่อผู้เรียน', 'Learner name');
  add('เป้าหมายต่อวัน (จำนวนข้อ)', 'Daily goal (questions)');
  add('ธีม & กลีบดอกซากุระ', 'Theme & Sakura Petals');
  add('ความหนาแน่นของกลีบดอกไม้', 'Petal density');
  add('ปิด', 'Off', ['ปิด (Off)']);
  add('เบา', 'Light', ['เบา (Light)']);
  add('ปกติ', 'Normal', ['ปกติ (Normal)']);
  add('เยอะ', 'Heavy', ['เยอะ (Sakura Storm)']);
  add('หมายเหตุ: หน้าเว็บจะลดการเคลื่อนไหวตามการตั้งค่าของอุปกรณ์โดยอัตโนมัติเมื่อเปิดไว้',
      'Note: the page follows your device reduced motion setting when enabled.',
      ['หมายเหตุ: ระบบจะเคารพค่า Reduced Motion ของอุปกรณ์โดยอัตโนมัติหากเปิดใช้งานไว้']);
  add('แบบฝึกหัด & เสียงอ่าน', 'Exercises & Audio');
  add('ตรวจคำตอบอัตโนมัติทันทีที่พิมพ์', 'Check answers as you type (auto-check)',
      ['ตรวจคำตอบอัตโนมัติทันทีที่พิมพ์ (Auto-check)']);
  add('เล่นเสียงอ่านญี่ปุ่นอัตโนมัติเมื่อขึ้นข้อใหม่',
      'Play Japanese audio automatically for each new question');
  add('รับคำอ่านทางเลือก (เช่น si, ti, tu, hu, wo)',
      'Accept alternate romanization (such as si, ti, tu, hu, wo)');
  add('ความเร็วเสียงอ่าน (', 'Speech rate (');
  add('จัดการข้อมูล', 'Data Management');
  add('ข้อมูลทั้งหมดถูกเก็บไว้ในเบราว์เซอร์ของคุณ สามารถรีเซ็ตเพื่อเริ่มใหม่ได้',
      'All data is stored in your browser. Reset it to start over.',
      ['ข้อมูลทั้งหมดถูกเก็บไว้ในเบราว์เซอร์ของคุณ (LocalStorage) สามารถรีเซ็ตเพื่อเริ่มใหม่ได้']);
  add('รีเซ็ตความคืบหน้าทั้งหมด', 'Reset all progress');
  add('ต้องการรีเซ็ตความคืบหน้า สถิติ และโน้ตทั้งหมดหรือไม่?',
      'Reset all progress, statistics, and notes?');
  add('รีเซ็ตข้อมูลเรียบร้อยแล้ว', 'All data has been reset.');

  /* Stroke order modal */
  add('ลำดับขีดและฝึกเขียน', 'Stroke Order & Writing Practice');
  add('ลำดับขีดและฝึกเขียนตามรอย', 'Stroke & Writing');
  add('ฝึกเขียนตามรอยและดูคำช่วยจำ', 'Trace and practice writing, and see the mnemonic');
  add('ล้างกระดาน', 'Clear pad');
  add('ซ่อน/แสดงเส้นไกด์', 'Show/hide guide');
  add('💡 เทคนิคช่วยจำ', '💡 Mnemonic');
  add('⌨️ คำอ่านที่ระบบรับ', '⌨️ Accepted readings');
  add('🔊 ฟังเสียงอ่าน', '🔊 Play audio');
  add('ฝึกเขียนตามลำดับจากบนลงล่าง ซ้ายไปขวา',
      'Practice writing from top to bottom, left to right.');

  /* Dynamic status lines and toasts (Thai source rendered by app.js) */
  add('ตัว', 'kana');
  add('แถว', 'row');
  add('ข้อ', 'questions');
  add('ขีด', 'strokes');
  add('วัน', 'days');

  /* Pattern rules for interpolated strings. $1, $2 ... are dynamic values. */
  const patterns = [
    {
      re: /^(?:ถูกต้อง!|Correct!)\s*(\S+)\s*=\s*(.+?)\s*(🎉)?$/,
      th: 'ถูกต้อง! $1 = $2 $3',
      en: 'Correct! $1 = $2 $3'
    },
    {
      re: /^(?:เกือบถูก!|Almost!)\s*"([^"]*)"\s*(?:ไม่ตรง|is not right|does not match)\s*·\s*(?:คำตอบคือ|Answer:)\s*(.+)$/,
      th: 'เกือบถูก! "$1" ไม่ตรง · คำตอบคือ $2',
      en: 'Almost! "$1" does not match · Answer: $2'
    },
    {
      re: /^(?:ยังไม่ตรง|Not quite)\s*·\s*"([^"]*)"\s*·\s*(?:คำตอบคือ|Answer:)\s*(.+)$/,
      th: 'ยังไม่ตรง · "$1" · คำตอบคือ $2',
      en: 'Not quite · "$1" · Answer: $2'
    },
    {
      re: /^(Hiragana|ฮิรางานะ|Katakana|คาตาคานะ)(?:\s*\((เสียงผสม|combinations)\))?\s*[·-]\s*(?:แถว|Row)\s*(.+)$/,
      th: (_, script, combo, row) => `${script}${combo ? ' (เสียงผสม)' : ''} · แถว ${row}`,
      en: (_, script, combo, row) => `${script}${combo ? ' (combinations)' : ''} · Row ${row}`
    },
    {
      re: /^(ลำดับขีดและฝึกเขียน|Stroke & Writing|Stroke Order & Writing Practice)\s*[—-]\s*(.+)$/,
      th: 'ลำดับขีดและฝึกเขียน — $2',
      en: 'Stroke & Writing — $2'
    },
    {
      re: /^✓\s*(?:จำแถว|Mastered row)\s*(.+?)\s*ได้แล้ว\s*→\s*(?:ติ๊กแถวถัดไป|Select next rows)$/,
      th: '✓ จำแถว $1 ได้แล้ว → ติ๊กแถวถัดไป',
      en: '✓ Mastered row $1 → Select next rows'
    },
    {
      re: /^(?:ต่อไป:|Next up:)\s*แถว\s*(\S+)\s*\((Hiragana|ฮิรางานะ|Katakana|คาตาคานะ)(\s*(?:ผสม|combinations))?\)$/,
      th: (_, row, script, combo) => `ต่อไป: แถว ${row} (${script}${combo ? ' เสียงผสม' : ''})`,
      en: (_, row, script, combo) => `Next up: Row ${row} (${script}${combo ? ' combinations' : ''})`
    },
    {
      re: /^(?:ต่อไป:|Next up:)\s*แถว\s*(.+)$/,
      th: 'ต่อไป: แถว $1',
      en: 'Next up: Row $1'
    },
    {
      re: /^(?:ต่อไป:|Next up:)\s*(.+)$/,
      th: 'ต่อไป: $1',
      en: 'Next up: $1'
    },
    {
      re: /^จำได้แล้ว\s*(\d+)\s*\/\s*(\d+)\s*แถว\s*\((\d+)\s*\/\s*(\d+)\s*ตัว\)$/,
      th: 'จำได้แล้ว $1 / $2 แถว ($3 / $4 ตัว)',
      en: '$1 / $2 rows mastered ($3 / $4 kana)'
    },
    {
      re: /^🔥\s*(?:ต่อเนื่อง|Streak):\s*(\d+)(?:\s*(?:วัน|days))?$/,
      th: '🔥 ต่อเนื่อง: $1 วัน',
      en: '🔥 Streak: $1'
    },
    {
      re: /^✅\s*(?:ความแม่นยำ|Accuracy):\s*(.+)$/,
      th: '✅ ความแม่นยำ: $1',
      en: '✅ Accuracy: $1'
    },
    {
      re: /^📌\s*(?:กำลังฝึก|Practicing):\s*(\d+)\s*(?:ตัว|kana)?$/,
      th: '📌 กำลังฝึก: $1 ตัว',
      en: '📌 Practicing: $1 kana'
    },
    {
      re: /^(\d+)\s*\/\s*(\d+)\s*ข้อ$/,
      th: '$1 / $2 ข้อ',
      en: '$1 / $2 questions'
    },
    {
      re: /^(?:เสร็จแล้ว\s*(\d+)%|(\d+)%\s*(?:Complete|เสร็จแล้ว))$/,
      th: (_, a, b) => `เสร็จแล้ว ${a || b}%`,
      en: (_, a, b) => `${a || b}% Complete`
    },
    {
      re: /^(?:ต่อเนื่อง|Streak:|Streak)\s*(\d+)\s*(?:วัน|days)?$/,
      th: 'ต่อเนื่อง $1 วัน',
      en: 'Streak: $1'
    },
    {
      re: /^(\d+)\s*ข้อสัปดาห์นี้$/,
      th: '$1 ข้อสัปดาห์นี้',
      en: '$1 questions this week'
    },
    {
      re: /^(\d+)\s*ขีด$/,
      th: '$1 ขีด',
      en: '$1 strokes'
    },
    {
      re: /^จำได้แล้ว\s*(\d+)\s*\/\s*(\d+)$/,
      th: 'จำได้แล้ว $1/$2',
      en: '$1/$2 mastered'
    },
    {
      re: /^(\d+)\s*\/\s*(\d+)\s*mastered$/,
      th: 'จำได้แล้ว $1/$2',
      en: '$1/$2 mastered'
    },
    {
      re: /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun|จ\.|อ\.|พ\.|พฤ\.|ศ\.|ส\.|อา\.):\s*ฝึก\s*(\d+)\s*ข้อ,\s*ถูก\s*(\d+)\s*ข้อ$/,
      th: (_, day, att, cor) => `${(lookup.get(day) || { th: day }).th}: ฝึก ${att} ข้อ, ถูก ${cor} ข้อ`,
      en: (_, day, att, cor) => `${(lookup.get(day) || { en: day }).en}: ${att} practiced, ${cor} correct`
    },
    {
      re: /^([^:]+):\s*ฝึก\s*(\d+)\s*ข้อ,\s*ถูก\s*(\d+)\s*ข้อ$/,
      th: '$1: ฝึก $2 ข้อ, ถูก $3 ข้อ',
      en: '$1: $2 practiced, $3 correct'
    },
    {
      re: /^กำลังเริ่มไมค์\.\.\.\s*ลองออกเสียง\s*"([^"]*)"$/,
      th: 'กำลังเริ่มไมค์... ลองออกเสียง "$1"',
      en: 'Starting microphone... Try saying "$1"'
    },
    {
      re: /^🎙️\s*กำลังฟัง\.\.\.\s*พูด\s*"([^"]*)"\s*\(([^)]*)\)$/,
      th: '🎙️ กำลังฟัง... พูด "$1" ($2)',
      en: '🎙️ Listening... Say "$1" ($2)'
    },
    {
      re: /^✅\s*เยี่ยมมาก!\s*ระบบได้ยิน\s*"([^"]*)"$/,
      th: '✅ เยี่ยมมาก! ระบบได้ยิน "$1"',
      en: '✅ Great! Heard "$1"'
    },
    {
      re: /^ได้ยิน\s*"([^"]*)"\s*ลองออกเสียงอีกครั้งหรือพิมพ์ตอบได้เลย$/,
      th: 'ได้ยิน "$1" ลองออกเสียงอีกครั้งหรือพิมพ์ตอบได้เลย',
      en: 'Heard "$1" — try again or type your answer'
    },
    {
      re: /^จำแถว\s*(\S+)\s*ได้แล้ว\s*✓\s*ติ๊กเพิ่มแถว\s*(.+)$/,
      th: 'จำแถว $1 ได้แล้ว ✓ ติ๊กเพิ่มแถว $2',
      en: 'Mastered row $1 ✓ Selected rows $2'
    },
    {
      re: /^ติ๊กเพิ่มแถว\s*(.+?)\s*ให้เรียบร้อยแล้ว$/,
      th: 'ติ๊กเพิ่มแถว $1 ให้เรียบร้อยแล้ว',
      en: 'Selected rows $1'
    },
    {
      re: /^สุดยอด!\s*คุณมาร์กครบทุกแถวแล้ว\s*🎉$/,
      th: 'สุดยอด! คุณมาร์กครบทุกแถวแล้ว 🎉',
      en: 'Awesome! You have marked every row as mastered 🎉'
    },
    {
      re: /^ทุกแถวที่ยังไม่จำถูกติ๊กครบแล้ว$/,
      th: 'ทุกแถวที่ยังไม่จำถูกติ๊กครบแล้ว',
      en: 'All unmastered rows are already selected'
    },
    {
      re: /^ยกเลิกสถานะจำได้แล้วของแถว\s*(.+)$/,
      th: 'ยกเลิกสถานะจำได้แล้วของแถว $1',
      en: 'Unmarked row $1 as mastered'
    },
    {
      re: /^มาร์กแถว\s*(\S+)\s*ว่าจำได้แล้ว\s*✓$/,
      th: 'มาร์กแถว $1 ว่าจำได้แล้ว ✓',
      en: 'Marked row $1 as mastered ✓'
    },
    {
      re: /^ติ๊กเฉพาะแถวที่ยังไม่จำใน\s*(.+?)\s*\((\d+)\s*แถว\)$/,
      th: 'ติ๊กเฉพาะแถวที่ยังไม่จำใน $1 ($2 แถว)',
      en: 'Selected unmastered rows in $1 ($2 rows)'
    },
    {
      re: /^คุณจำครบทุกแถวแล้ว!\s*ลองรีเซ็ตบางแถวเพื่อทบทวน$/,
      th: 'คุณจำครบทุกแถวแล้ว! ลองรีเซ็ตบางแถวเพื่อทบทวน',
      en: 'You have mastered every row! Try resetting a row to review.'
    },
    {
      re: /^จัดชุดฝึกผสม\s*(\d+)\s*แถวที่ยังไม่จำเรียบร้อย$/,
      th: 'จัดชุดฝึกผสม $1 แถวที่ยังไม่จำเรียบร้อย',
      en: 'Created a mixed deck of $1 unmastered rows'
    },
    {
      re: /^(\S+)\s*\((\S+)\)\s*—\s*คลิกเพื่อดูคำช่วยจำ\s*&\s*ฝึกเขียน$/,
      th: '$1 ($2) — คลิกเพื่อดูคำช่วยจำ & ฝึกเขียน',
      en: '$1 ($2) — Click to view mnemonic and practice writing'
    },
    {
      re: /^ฝึกแถว\s*(.+)$/,
      th: 'ฝึกแถว $1',
      en: 'Practice row $1'
    },
    {
      re: /^ติ๊กเพื่อนำแถว\s*(.+?)\s*เข้าแบบฝึก$/,
      th: 'ติ๊กเพื่อนำแถว $1 เข้าแบบฝึก',
      en: 'Select row $1 for practice'
    },
    {
      re: /^แถว\s*(\S+)\s*·\s*(\d+)\s*ขีด$/,
      th: 'แถว $1 · $2 ขีด',
      en: 'Row $1 · $2 strokes'
    },
    {
      re: /^(?:ยินดีต้อนรับกลับมา|Welcome back,)\s*(.+?)(!|,\s*)\s*(👋)?$/,
      th: 'ยินดีต้อนรับกลับมา $1! $3',
      en: 'Welcome back, $1! $3'
    }
  ];

  /* Short phrase swaps for any remaining mixed/interpolated text. */
  const phrases = [
    ['Hiragana combinations', 'ฮิรางานะเสียงผสม'],
    ['Katakana combinations', 'คาตาคานะเสียงผสม'],
    ['Hiragana', 'ฮิรางานะ'],
    ['Katakana', 'คาตาคานะ'],
    ['Selected rows', 'ตามที่ติ๊ก'],
    ['Unmastered rows', 'แถวที่ยังไม่จำ'],
    ['Review missed', 'ทบทวนตัวที่พลาด'],
    ['Next Row', 'แถวถัดไป'],
    ['Options', 'ตัวเลือก'],
    ['Goal', 'เป้าหมาย']
  ].map(([en, th]) => ({ en, th }));

  function fill(tpl, m) {
    if (typeof tpl === 'function') return tpl(...m).trim();
    return tpl.replace(/\$(\d+)/g, (_, i) => (m[Number(i)] || '').trim()).trim();
  }

  function normalizeScripts(text, lang) {
    return text
      .replace(lang === 'th' ? /Hiragana/g : /ฮิรางานะ/g, lang === 'th' ? 'ฮิรางานะ' : 'Hiragana')
      .replace(lang === 'th' ? /Katakana/g : /คาตาคานะ/g, lang === 'th' ? 'คาตาคานะ' : 'Katakana');
  }

  function swapPhrases(text, lang) {
    let out = normalizeScripts(text, lang);
    phrases.forEach(({ en, th }) => {
      const from = lang === 'en' ? th : en;
      const to = lang === 'en' ? en : th;
      const re = new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      out = out.replace(re, to);
    });
    return out;
  }

  function convert(text) {
    const trimmed = text.trim();
    if (!trimmed) return text;
    const known = lookup.get(trimmed);
    if (known) return text.replace(trimmed, known[language]);

    for (const p of patterns) {
      const m = trimmed.match(p.re);
      if (m) return normalizeScripts(fill(p[language], m), language);
    }

    return text.replace(trimmed, swapPhrases(trimmed, language));
  }

  const originals = new WeakMap();
  const rendered = new WeakMap();
  const attrOriginals = new WeakMap();
  const attrRendered = new WeakMap();
  const attrs = ['title', 'aria-label', 'placeholder'];
  const skipTags = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA']);
  let language = 'th';
  let applying = false;
  let originalTitle = null;
  let shownTitle = null;

  function isSkipped(node) {
    const el = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    return Boolean(el && (el.id === 'language-toggle' || el.closest('#language-toggle') || skipTags.has(el.tagName)));
  }

  function renderText(node) {
    if (applying || !node.nodeValue || !node.nodeValue.trim() || isSkipped(node)) return;
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const source = originals.get(node);
    let next = convert(source);
    const opt = node.parentElement;
    if (opt && opt.tagName === 'OPTION' && opt.parentElement?.id === 'setting-sakura') {
      const labels = { off: ['ปิด', 'Off'], light: ['เบา', 'Light'], normal: ['ปกติ', 'Normal'], heavy: ['เยอะ', 'Heavy'] };
      next = (labels[opt.value] || labels.normal)[language === 'th' ? 0 : 1];
    } else if (node.parentElement && node.parentElement.id === 'modal-mnemonic' && /[฀-๿]/.test(source)) {
      const romaji = document.getElementById('modal-romaji')?.textContent.trim() || '';
      if (language === 'en') {
        next = `Practice writing ${romaji} from top to bottom, left to right.`;
      } else {
        next = source;
      }
    }
    rendered.set(node, next);
    if (node.nodeValue !== next) {
      applying = true;
      node.nodeValue = next;
      applying = false;
    }
  }

  function captureText(node) {
    if (applying || !node.nodeValue || !node.nodeValue.trim() || isSkipped(node)) return;
    if (rendered.get(node) === node.nodeValue) return;
    originals.set(node, node.nodeValue);
    renderText(node);
  }

  function renderAttr(el, attr) {
    if (applying || el.id === 'language-toggle' || el.closest?.('#language-toggle')) return;
    const saved = attrOriginals.get(el) || {};
    const shown = attrRendered.get(el) || {};
    const current = el.getAttribute(attr);
    if (current == null) return;
    if (!(attr in saved)) saved[attr] = current;
    const source = saved[attr];
    attrOriginals.set(el, saved);
    let next = convert(source);
    if (el.id === 'close-stroke-modal' && attr === 'aria-label') {
      next = language === 'th' ? 'ปิด' : 'Close';
    }
    shown[attr] = next;
    attrRendered.set(el, shown);
    if (current !== next) {
      applying = true;
      el.setAttribute(attr, next);
      applying = false;
    }
  }

  function captureAttr(el, attr) {
    if (applying || el.id === 'language-toggle' || el.closest?.('#language-toggle')) return;
    const shown = attrRendered.get(el) || {};
    if (shown[attr] === el.getAttribute(attr)) return;
    const saved = attrOriginals.get(el) || {};
    saved[attr] = el.getAttribute(attr);
    attrOriginals.set(el, saved);
    renderAttr(el, attr);
  }

  function translateTree(root) {
    if (root.nodeType === Node.TEXT_NODE) { renderText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE && root !== document) return;
    if (isSkipped(root)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) renderText(walker.currentNode);
    if (root.querySelectorAll) {
      const els = root.matches?.('*') ? [root, ...root.querySelectorAll('*')] : [...root.querySelectorAll('*')];
      els.forEach(el => attrs.forEach(attr => renderAttr(el, attr)));
    }
  }

  function apply() {
    document.documentElement.lang = language;
    if (originalTitle === null) originalTitle = document.title;
    document.title = convert(originalTitle);
    shownTitle = document.title;
    translateTree(document);
    const btn = document.getElementById('language-toggle');
    if (btn) {
      btn.textContent = language === 'th' ? 'EN' : 'TH';
      btn.setAttribute('aria-label', language === 'th' ? 'Switch language to English' : 'เปลี่ยนภาษาเป็นภาษาไทย');
      btn.title = language === 'th' ? 'Switch language' : 'เปลี่ยนภาษา';
    }
    try { localStorage.setItem('studyflow_language', language); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    try { language = localStorage.getItem('studyflow_language') === 'en' ? 'en' : 'th'; } catch (e) { language = 'th'; }
    apply();
    document.getElementById('language-toggle')?.addEventListener('click', () => {
      language = language === 'th' ? 'en' : 'th';
      apply();
    });
    const observer = new MutationObserver(records => {
      if (applying) return;
      records.forEach(record => {
        if (record.type === 'characterData') captureText(record.target);
        else if (record.type === 'attributes' && attrs.includes(record.attributeName)) captureAttr(record.target, record.attributeName);
        else if (record.type === 'childList') record.addedNodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) captureText(node);
          else translateTree(node);
        });
      });
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attrs });
  });
})();
