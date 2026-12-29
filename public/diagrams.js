// 全科 18 張直觀教學 SVG 圖解庫（涵蓋必修 A・必修 B・必修 C・選修 B，支援淺色／深色主題）
window.CHAPTER_DIAGRAMS = {
  'A1.1': {
    title: '🔁 直觀圖解：IPOS 資訊處理循環（數據如何變成有意義的資訊？）',
    svg: `<svg viewBox="0 0 740 165" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="12" y="20" width="160" height="86" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.8"/>
      <text x="92" y="46" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2563eb">① 輸入（Input）</text>
      <text x="92" y="68" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">原始數據（Data）</text>
      <text x="92" y="88" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">例：85, 92, 78</text>
      <text x="190" y="68" text-anchor="middle" font-size="20" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="208" y="20" width="168" height="86" rx="10" fill="var(--background,#f8f7f4)" stroke="#d97706" stroke-width="1.8"/>
      <text x="292" y="46" text-anchor="middle" font-size="13.5" font-weight="700" fill="#d97706">② 處理（Process）</text>
      <text x="292" y="68" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">計算・排序・篩選</text>
      <text x="292" y="88" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">CPU 運算平均分</text>
      <text x="394" y="68" text-anchor="middle" font-size="20" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="412" y="20" width="168" height="86" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.8"/>
      <text x="496" y="46" text-anchor="middle" font-size="13.5" font-weight="700" fill="#16803c">③ 輸出（Output）</text>
      <text x="496" y="68" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">資訊（Information）</text>
      <text x="496" y="88" text-anchor="middle" font-size="11.5" fill="#16803c">「平均 85 分，達標」</text>

      <rect x="598" y="20" width="130" height="86" rx="10" fill="var(--background,#f8f7f4)" stroke="#7c3aed" stroke-width="1.6"/>
      <text x="663" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">④ 儲存</text>
      <text x="663" y="68" text-anchor="middle" font-size="11.5" fill="var(--foreground,#111)">SSD / 雲端</text>
      <text x="663" y="88" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">備日後檢索</text>

      <rect x="12" y="122" width="716" height="32" rx="8" fill="rgba(201,55,44,0.08)" stroke="#c9372c" stroke-width="1.2"/>
      <text x="370" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#c9372c">⚠️ GIGO 原則（垃圾進，垃圾出）：輸入數據出錯 → 即使程式完美，輸出資訊必然錯誤！</text>
    </svg>`
  },
  'A2.3b': {
    title: '🔢 直觀圖解：校驗數位（Check Digit）加權求餘 4 步流程',
    svg: `<svg viewBox="0 0 740 140" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="10" y="18" width="160" height="102" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="90" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">① 各位乘以權重</text>
      <text x="90" y="68" text-anchor="middle" font-size="12" font-family="monospace" fill="var(--foreground,#111)">編號：2  4  1  5</text>
      <text x="90" y="88" text-anchor="middle" font-size="12" font-family="monospace" fill="#d97706">權重：5  4  3  2</text>
      <text x="90" y="108" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">乘積：10, 16, 3, 10</text>
      <text x="184" y="72" text-anchor="middle" font-size="18" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="198" y="18" width="150" height="102" rx="10" fill="var(--background,#f8f7f4)" stroke="#d97706" stroke-width="1.6"/>
      <text x="273" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">② 全部相加</text>
      <text x="273" y="74" text-anchor="middle" font-size="12.5" font-family="monospace" fill="var(--foreground,#111)">10+16+3+10</text>
      <text x="273" y="98" text-anchor="middle" font-size="14" font-weight="700" fill="#d97706">= 39</text>
      <text x="362" y="72" text-anchor="middle" font-size="18" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="376" y="18" width="160" height="102" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.6"/>
      <text x="456" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#16803c">③ 除模數取餘</text>
      <text x="456" y="72" text-anchor="middle" font-size="12.5" font-family="monospace" fill="var(--foreground,#111)">39 ÷ 11 = 3 餘 6</text>
      <text x="456" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">11 - 6 = 5（校驗碼）</text>
      <text x="550" y="72" text-anchor="middle" font-size="18" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="564" y="18" width="166" height="102" rx="10" fill="var(--background,#f8f7f4)" stroke="#c9372c" stroke-width="1.6"/>
      <text x="647" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#c9372c">④ 專捉兩大錯！</text>
      <text x="647" y="68" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">• 單字打錯（轉錄）</text>
      <text x="647" y="90" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">• 相鄰對調（換位）</text>
      <text x="647" y="109" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">例：香港身份證・ISBN</text>
    </svg>`
  },
  'A3.5': {
    title: '🖼️ 直觀圖解：點陣圖（Bitmap 像素方格）vs 向量圖（Vector 數學公式）放大對比',
    svg: `<svg viewBox="0 0 740 165" style="width:100%;min-width:520px;height:auto;display:block;">
      <rect x="12" y="12" width="348" height="142" rx="10" fill="var(--background,#f8f7f4)" stroke="#c9372c" stroke-width="1.6"/>
      <text x="186" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#c9372c">點陣圖（JPEG / PNG / BMP）</text>
      <!-- Pixelated stair-step circle -->
      <rect x="52" y="50" width="14" height="14" fill="#2563eb"/><rect x="66" y="50" width="14" height="14" fill="#2563eb"/>
      <rect x="38" y="64" width="14" height="14" fill="#2563eb"/><rect x="80" y="64" width="14" height="14" fill="#2563eb"/>
      <rect x="38" y="78" width="14" height="14" fill="#2563eb"/><rect x="80" y="78" width="14" height="14" fill="#2563eb"/>
      <rect x="52" y="92" width="14" height="14" fill="#2563eb"/><rect x="66" y="92" width="14" height="14" fill="#2563eb"/>
      <text x="225" y="66" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">由固定像素格組成</text>
      <text x="225" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#c9372c">放大會起鋸齒（模糊）</text>
      <text x="225" y="110" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">適合：色彩豐富的真實相片</text>
      <text x="186" y="138" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--foreground,#111)">大小 = 闊 × 高 × 色彩深度 ÷ 8</text>

      <rect x="380" y="12" width="348" height="142" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.6"/>
      <text x="554" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#16803c">向量圖（SVG / AI）</text>
      <circle cx="436" cy="78" r="28" fill="none" stroke="#16803c" stroke-width="5"/>
      <text x="595" y="66" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">用數學公式與座標記錄</text>
      <text x="595" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">無限放大絕對平滑不失真！</text>
      <text x="595" y="110" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">適合：校徽 Logo、圖表、RWD 圖示</text>
      <text x="554" y="138" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--foreground,#111)">&lt;circle cx="40" cy="40" r="28" /&gt;</text>
    </svg>`
  },
  'A3.6': {
    title: '🔊 直觀圖解：聲音數碼化三部曲（取樣 Sampling → 量化 Quantization → 編碼 Encoding）',
    svg: `<svg viewBox="0 0 740 185" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="10" y="10" width="220" height="165" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="120" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary,#0d6e6e)">① 取樣（Sampling）</text>
      <path d="M28 112 Q65 45 110 102 T195 92" fill="none" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="50" y1="145" x2="50" y2="82" stroke="#c9372c" stroke-dasharray="3 2"/><circle cx="50" cy="82" r="4" fill="#c9372c"/>
      <line x1="85" y1="145" x2="85" y2="74" stroke="#c9372c" stroke-dasharray="3 2"/><circle cx="85" cy="74" r="4" fill="#c9372c"/>
      <line x1="120" y1="145" x2="120" y2="109" stroke="#c9372c" stroke-dasharray="3 2"/><circle cx="120" cy="109" r="4" fill="#c9372c"/>
      <line x1="155" y1="145" x2="155" y2="124" stroke="#c9372c" stroke-dasharray="3 2"/><circle cx="155" cy="124" r="4" fill="#c9372c"/>
      <line x1="190" y1="145" x2="190" y2="94" stroke="#c9372c" stroke-dasharray="3 2"/><circle cx="190" cy="94" r="4" fill="#c9372c"/>
      <text x="120" y="164" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">按固定時間間隔截取振幅（Hz）</text>
      <text x="245" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="260" y="10" width="220" height="165" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="370" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary,#0d6e6e)">② 量化（Quantization）</text>
      <rect x="295" y="88" width="24" height="54" fill="#16803c" opacity="0.75"/>
      <rect x="330" y="58" width="24" height="84" fill="#16803c" opacity="0.75"/>
      <rect x="365" y="118" width="24" height="24" fill="#16803c" opacity="0.75"/>
      <rect x="400" y="118" width="24" height="24" fill="#16803c" opacity="0.75"/>
      <rect x="435" y="88" width="24" height="54" fill="#16803c" opacity="0.75"/>
      <text x="370" y="164" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">將振幅對應到最接近級數（bits）</text>
      <text x="495" y="96" text-anchor="middle" font-size="18" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="510" y="10" width="220" height="165" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="620" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary,#0d6e6e)">③ 編碼（Encoding）</text>
      <rect x="532" y="54" width="176" height="80" rx="8" fill="var(--card,#fff)" stroke="var(--primary,#0d6e6e)" stroke-width="1.4"/>
      <text x="620" y="80" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="var(--foreground,#111)">1010 1110 0100</text>
      <text x="620" y="102" text-anchor="middle" font-size="13" font-family="monospace" font-weight="700" fill="var(--foreground,#111)">0011 1001 ...</text>
      <text x="620" y="124" text-anchor="middle" font-size="11.5" fill="#16803c">儲存為二進制 WAV / MP3</text>
      <text x="620" y="164" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">將每個離散級數轉成 0 與 1</text>
    </svg>`
  },
  'A4.1': {
    title: '🔒 直觀圖解：試算表 $ 符號「鎖欄／鎖列」拖曳變化法則',
    svg: `<svg viewBox="0 0 740 155" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="10" y="12" width="170" height="132" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="95" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2563eb">相對參照 A1</text>
      <text x="95" y="60" text-anchor="middle" font-size="12" fill="var(--muted-foreground,#555)">欄列都不鎖</text>
      <text x="95" y="86" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">向右拉 → <tspan font-weight="700" fill="#2563eb">B1</tspan></text>
      <text x="95" y="110" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">向下拉 → <tspan font-weight="700" fill="#2563eb">A2</tspan></text>

      <rect x="194" y="12" width="170" height="132" rx="10" fill="var(--background,#f8f7f4)" stroke="#c9372c" stroke-width="1.6"/>
      <text x="279" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="#c9372c">絕對參照 $A$1</text>
      <text x="279" y="60" text-anchor="middle" font-size="12" fill="#c9372c">🔒 鎖死欄＋列</text>
      <text x="279" y="86" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">向右拉 → <tspan font-weight="700">$A$1</tspan></text>
      <text x="279" y="110" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">向下拉 → <tspan font-weight="700">$A$1</tspan></text>

      <rect x="378" y="12" width="170" height="132" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.6"/>
      <text x="463" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="#16803c">混合鎖欄 $A1</text>
      <text x="463" y="60" text-anchor="middle" font-size="12" fill="#16803c">🔒 只鎖 A 欄</text>
      <text x="463" y="86" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">向右拉 → <tspan font-weight="700">$A1</tspan></text>
      <text x="463" y="110" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">向下拉 → <tspan font-weight="700" fill="#16803c">$A2</tspan></text>

      <rect x="562" y="12" width="168" height="132" rx="10" fill="var(--background,#f8f7f4)" stroke="#d97706" stroke-width="1.6"/>
      <text x="646" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="#d97706">混合鎖列 A$1</text>
      <text x="646" y="60" text-anchor="middle" font-size="12" fill="#d97706">🔒 只鎖第 1 列</text>
      <text x="646" y="86" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">向右拉 → <tspan font-weight="700" fill="#d97706">B$1</tspan></text>
      <text x="646" y="110" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">向下拉 → <tspan font-weight="700">A$1</tspan></text>
    </svg>`
  },
  'A4.5': {
    title: '🗄️ 直觀圖解：關聯式數據庫主鍵（PK）↔ 外鍵（FK）一對多連線與參照完整性',
    svg: `<svg viewBox="0 0 740 175" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="20" y="16" width="275" height="142" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.8"/>
      <rect x="20" y="16" width="275" height="32" rx="10" fill="#2563eb"/>
      <text x="157" y="37" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">學生表（Student）— 主表「1」</text>
      <text x="36" y="72" font-size="12.5" font-weight="700" fill="#d97706">🔑 StudentID（主鍵 PK・唯一不為空）</text>
      <text x="36" y="96" font-size="12" fill="var(--foreground,#111)">• Name（文字型 Text）</text>
      <text x="36" y="118" font-size="12" fill="var(--foreground,#111)">• Phone（⚠️ 文字型保留前導 0）</text>
      <text x="36" y="140" font-size="12" fill="var(--muted-foreground,#555)">• Class（如 6A）</text>

      <line x1="295" y1="68" x2="440" y2="96" stroke="#16803c" stroke-width="2.6"/>
      <text x="368" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">1 對 多（1 : M）</text>
      <text x="368" y="114" text-anchor="middle" font-size="11.5" fill="#c9372c">參照完整性防孤兒紀錄</text>

      <rect x="440" y="16" width="280" height="142" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.8"/>
      <rect x="440" y="16" width="280" height="32" rx="10" fill="#16803c"/>
      <text x="580" y="37" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">借書紀錄表（Borrow）— 從表「多」</text>
      <text x="456" y="72" font-size="12.5" font-weight="700" fill="#d97706">🔑 BorrowID（主鍵 PK）</text>
      <text x="456" y="96" font-size="12.5" font-weight="700" fill="#16803c">🔗 StudentID（外鍵 FK → 指向主表）</text>
      <text x="456" y="118" font-size="12" fill="var(--foreground,#111)">• BookTitle（書名）</text>
      <text x="456" y="140" font-size="12" fill="var(--muted-foreground,#555)">• BorrowDate（日期型 Date）</text>
    </svg>`
  },
  'B1.1': {
    title: '🧠 直觀圖解：CPU 內部結構（CU / ALU / 五大暫存器）與三大系統匯流排',
    svg: `<svg viewBox="0 0 740 230" style="width:100%;min-width:560px;height:auto;display:block;">
      <rect x="16" y="14" width="380" height="202" rx="12" fill="var(--background,#f8f7f4)" stroke="var(--primary,#0d6e6e)" stroke-width="2"/>
      <text x="206" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="var(--primary,#0d6e6e)">中央處理器（CPU）</text>
      <rect x="32" y="50" width="160" height="62" rx="8" fill="var(--card,#fff)" stroke="#2563eb" stroke-width="1.5"/>
      <text x="112" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">控制單元（CU）</text>
      <text x="112" y="96" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">提取・解碼・發控制訊號</text>
      <rect x="32" y="128" width="160" height="72" rx="8" fill="var(--card,#fff)" stroke="#16803c" stroke-width="1.5"/>
      <text x="112" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="#16803c">算術邏輯單元（ALU）</text>
      <text x="112" y="172" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">加減乘除・邏輯比較</text>
      <text x="112" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#16803c">→ 結果存入 ACC</text>
      <rect x="208" y="50" width="172" height="150" rx="8" fill="var(--card,#fff)" stroke="#d97706" stroke-width="1.5"/>
      <text x="294" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">五大高速暫存器</text>
      <text x="220" y="92" font-size="11.5" fill="var(--foreground,#111)">• <tspan font-weight="700">PC</tspan>：下條指令位址</text>
      <text x="220" y="114" font-size="11.5" fill="var(--foreground,#111)">• <tspan font-weight="700">MAR</tspan>：讀寫記憶體位址</text>
      <text x="220" y="136" font-size="11.5" fill="var(--foreground,#111)">• <tspan font-weight="700">MDR</tspan>：讀寫數據／指令</text>
      <text x="220" y="158" font-size="11.5" fill="var(--foreground,#111)">• <tspan font-weight="700">IR</tspan>：當前解碼指令</text>
      <text x="220" y="180" font-size="11.5" fill="var(--foreground,#111)">• <tspan font-weight="700">ACC</tspan>：ALU 運算結果</text>

      <line x1="396" y1="68" x2="544" y2="68" stroke="#c9372c" stroke-width="3"/><polygon points="544,68 534,63 534,73" fill="#c9372c"/>
      <text x="470" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c9372c">位址匯流排（單向 →）</text>
      <line x1="396" y1="118" x2="544" y2="118" stroke="#2563eb" stroke-width="3"/><polygon points="544,118 534,113 534,123" fill="#2563eb"/><polygon points="396,118 406,113 406,123" fill="#2563eb"/>
      <text x="470" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">數據匯流排（雙向 ↔）</text>
      <line x1="396" y1="168" x2="544" y2="168" stroke="#16803c" stroke-width="3"/><polygon points="544,168 534,163 534,173" fill="#16803c"/><polygon points="396,168 406,163 406,173" fill="#16803c"/>
      <text x="470" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#16803c">控制匯流排（雙向 ↔）</text>

      <rect x="550" y="24" width="174" height="90" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)" stroke-width="1.6"/>
      <text x="637" y="52" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--foreground,#111)">主記憶體</text>
      <text x="637" y="74" text-anchor="middle" font-size="12" fill="var(--muted-foreground,#555)">RAM（揮發・執行中）</text>
      <text x="637" y="96" text-anchor="middle" font-size="12" fill="var(--muted-foreground,#555)">ROM（非揮發・BIOS）</text>
      <rect x="550" y="130" width="174" height="76" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)" stroke-width="1.6"/>
      <text x="637" y="160" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--foreground,#111)">輸入／輸出裝置</text>
      <text x="637" y="182" text-anchor="middle" font-size="12" fill="var(--muted-foreground,#555)">鍵盤・螢幕・SSD・印表機</text>
    </svg>`
  },
  'B1.2': {
    title: '🔄 直觀圖解：機器周期（Fetch → Decode → Execute）三部曲',
    svg: `<svg viewBox="0 0 740 155" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="14" y="18" width="215" height="118" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.8"/>
      <text x="121" y="42" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2563eb">① 提取（Fetch）</text>
      <text x="121" y="66" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">PC 位址 → MAR → 讀 RAM</text>
      <text x="121" y="88" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">指令 → MDR → 存入 IR</text>
      <text x="121" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#c9372c">★ PC 自動 +1 指下條指令</text>
      <text x="245" y="82" text-anchor="middle" font-size="20" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>
      <rect x="262" y="18" width="215" height="118" rx="10" fill="var(--background,#f8f7f4)" stroke="#d97706" stroke-width="1.8"/>
      <text x="369" y="42" text-anchor="middle" font-size="13.5" font-weight="700" fill="#d97706">② 解碼（Decode）</text>
      <text x="369" y="70" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">CU 分析 IR 中的指令</text>
      <text x="369" y="94" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">辨識操作碼與運算元</text>
      <text x="493" y="82" text-anchor="middle" font-size="20" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>
      <rect x="510" y="18" width="215" height="118" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.8"/>
      <text x="617" y="42" text-anchor="middle" font-size="13.5" font-weight="700" fill="#16803c">③ 執行（Execute）</text>
      <text x="617" y="70" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">CU 發控制訊號給 ALU</text>
      <text x="617" y="94" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">ALU 執行算術／邏輯運算</text>
      <text x="617" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">結果存入 ACC 或寫回 RAM</text>
    </svg>`
  },
  'B1.3': {
    title: '⛰️ 直觀圖解：記憶體階層金字塔（速度・成本・容量）與虛擬記憶體換頁',
    svg: `<svg viewBox="0 0 740 190" style="width:100%;min-width:540px;height:auto;display:block;">
      <polygon points="220,16 320,16 355,54 185,54" fill="#c9372c" opacity="0.82"/>
      <text x="270" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">CPU 暫存器（最快・最小）</text>
      <polygon points="180,58 360,58 395,96 145,96" fill="#d97706" opacity="0.82"/>
      <text x="270" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">快取記憶體 Cache（SRAM・數 MB）</text>
      <polygon points="140,100 400,100 435,138 105,138" fill="#2563eb" opacity="0.82"/>
      <text x="270" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">主記憶體 RAM（DRAM・8–32 GB・揮發性）</text>
      <polygon points="100,142 440,142 475,180 65,180" fill="#16803c" opacity="0.82"/>
      <text x="270" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">輔助儲存 SSD / HDD / 磁帶（非揮發・TB 級・最便宜）</text>

      <rect x="500" y="24" width="225" height="148" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="612" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary,#0d6e6e)">↕️ 虛擬記憶體換頁</text>
      <text x="612" y="74" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">RAM 不足時借用 SSD/HDD</text>
      <text x="612" y="98" text-anchor="middle" font-size="12" fill="#2563eb">不活躍數據 ⇄ 換出/換入</text>
      <text x="612" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c9372c">⚠️ 頻繁換頁 → 系統顛簸卡頓</text>
      <text x="612" y="150" text-anchor="middle" font-size="11.5" fill="#16803c">治本方法：增加實體 RAM</text>
    </svg>`
  },
  'B3.4': {
    title: '☁️ 直觀圖解：虛擬化架構（Hypervisor 劃分多台 VM）',
    svg: `<svg viewBox="0 0 740 165" style="width:100%;min-width:520px;height:auto;display:block;">
      <rect x="30" y="120" width="680" height="34" rx="8" fill="#1c1d21"/>
      <text x="370" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">實體伺服器硬體（CPU + RAM + SSD + 網絡卡）</text>
      <rect x="30" y="82" width="680" height="32" rx="8" fill="#0d6e6e"/>
      <text x="370" y="103" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">虛擬機器監視器（Hypervisor）— 分配資源與安全隔離</text>
      <rect x="36" y="16" width="208" height="58" rx="8" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.8"/>
      <text x="140" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">VM 1（Windows）</text>
      <text x="140" y="60" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">校務系統・獨立運行</text>
      <rect x="266" y="16" width="208" height="58" rx="8" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.8"/>
      <text x="370" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#16803c">VM 2（Linux）</text>
      <text x="370" y="60" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">學校網頁伺服器</text>
      <rect x="496" y="16" width="208" height="58" rx="8" fill="var(--background,#f8f7f4)" stroke="#d97706" stroke-width="1.8"/>
      <text x="600" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">VM 3（Ubuntu）</text>
      <text x="600" y="60" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">數據庫與測試環境</text>
    </svg>`
  },
  'C1.1': {
    title: '🕸️ 直觀圖解：四大網絡拓撲（星形 / 匯流排 / 環形 / 網狀）結構與單點故障',
    svg: `<svg viewBox="0 0 740 185" style="width:100%;min-width:560px;height:auto;display:block;">
      <rect x="8" y="10" width="174" height="165" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="95" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary,#0d6e6e)">星形（Star）</text>
      <line x1="95" y1="88" x2="55" y2="56" stroke="#2563eb" stroke-width="2"/><line x1="95" y1="88" x2="135" y2="56" stroke="#2563eb" stroke-width="2"/>
      <line x1="95" y1="88" x2="55" y2="120" stroke="#2563eb" stroke-width="2"/><line x1="95" y1="88" x2="135" y2="120" stroke="#2563eb" stroke-width="2"/>
      <rect x="75" y="76" width="40" height="24" rx="4" fill="#2563eb"/><text x="95" y="92" text-anchor="middle" font-size="10" fill="#fff" font-weight="700">Switch</text>
      <circle cx="55" cy="56" r="8" fill="#16803c"/><circle cx="135" cy="56" r="8" fill="#16803c"/><circle cx="55" cy="120" r="8" fill="#16803c"/><circle cx="135" cy="120" r="8" fill="#16803c"/>
      <text x="95" y="148" text-anchor="middle" font-size="11" fill="#c9372c">⚠️ 中央 Switch 壞即全癱</text>
      <text x="95" y="164" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">現代 LAN 最常用</text>

      <rect x="192" y="10" width="174" height="165" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="279" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary,#0d6e6e)">匯流排（Bus）</text>
      <line x1="210" y1="90" x2="348" y2="90" stroke="#d97706" stroke-width="4"/>
      <rect x="205" y="83" width="8" height="14" fill="#c9372c"/><rect x="345" y="83" width="8" height="14" fill="#c9372c"/>
      <line x1="235" y1="90" x2="235" y2="62" stroke="#2563eb" stroke-width="2"/><circle cx="235" cy="58" r="8" fill="#16803c"/>
      <line x1="279" y1="90" x2="279" y2="118" stroke="#2563eb" stroke-width="2"/><circle cx="279" cy="122" r="8" fill="#16803c"/>
      <line x1="322" y1="90" x2="322" y2="62" stroke="#2563eb" stroke-width="2"/><circle cx="322" cy="58" r="8" fill="#16803c"/>
      <text x="279" y="148" text-anchor="middle" font-size="11" fill="#c9372c">⚠️ 主幹斷裂即全癱</text>
      <text x="279" y="164" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">兩端須裝終端器</text>

      <rect x="376" y="10" width="174" height="165" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="463" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary,#0d6e6e)">環形（Ring）</text>
      <circle cx="463" cy="88" r="34" fill="none" stroke="#2563eb" stroke-width="2.5"/>
      <circle cx="463" cy="54" r="8" fill="#16803c"/><circle cx="497" cy="88" r="8" fill="#16803c"/><circle cx="463" cy="122" r="8" fill="#16803c"/><circle cx="429" cy="88" r="8" fill="#16803c"/>
      <text x="463" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">單向↻</text>
      <text x="463" y="148" text-anchor="middle" font-size="11" fill="#c9372c">⚠️ 任一斷點可致停頓</text>
      <text x="463" y="164" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">無碰撞・難增減節點</text>

      <rect x="560" y="10" width="172" height="165" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="646" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary,#0d6e6e)">網狀（Mesh）</text>
      <line x1="612" y1="58" x2="680" y2="58" stroke="#16803c" stroke-width="2"/><line x1="612" y1="118" x2="680" y2="118" stroke="#16803c" stroke-width="2"/>
      <line x1="612" y1="58" x2="612" y2="118" stroke="#16803c" stroke-width="2"/><line x1="680" y1="58" x2="680" y2="118" stroke="#16803c" stroke-width="2"/>
      <line x1="612" y1="58" x2="680" y2="118" stroke="#16803c" stroke-width="2"/><line x1="680" y1="58" x2="612" y2="118" stroke="#16803c" stroke-width="2"/>
      <circle cx="612" cy="58" r="8" fill="#2563eb"/><circle cx="680" cy="58" r="8" fill="#2563eb"/><circle cx="612" cy="118" r="8" fill="#2563eb"/><circle cx="680" cy="118" r="8" fill="#2563eb"/>
      <text x="646" y="148" text-anchor="middle" font-size="11" fill="#16803c">✅ 容錯極高・自動繞道</text>
      <text x="646" y="164" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">互聯網骨幹・成本最高</text>
    </svg>`
  },
  'C1.4': {
    title: '📦 直觀圖解：分組交換（Packet Switching）四部曲',
    svg: `<svg viewBox="0 0 740 155" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="10" y="16" width="160" height="122" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="90" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">① 切割＋加標頭</text>
      <rect x="26" y="50" width="128" height="22" rx="4" fill="#2563eb" opacity="0.16"/><text x="90" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">包 #1（IP+序號+校驗）</text>
      <rect x="26" y="78" width="128" height="22" rx="4" fill="#16803c" opacity="0.16"/><text x="90" y="93" text-anchor="middle" font-size="11.5" font-weight="700" fill="#16803c">包 #2（IP+序號+校驗）</text>
      <rect x="26" y="106" width="128" height="22" rx="4" fill="#d97706" opacity="0.16"/><text x="90" y="121" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">包 #3（IP+序號+校驗）</text>

      <path d="M172 60 Q280 22 400 58" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <path d="M172 88 Q280 92 400 112" fill="none" stroke="#16803c" stroke-width="2.2"/>
      <path d="M172 118 Q280 148 400 84" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3"/>
      <rect x="235" y="64" width="110" height="32" rx="6" fill="var(--card,#fff)" stroke="var(--primary,#0d6e6e)"/>
      <text x="290" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary,#0d6e6e)">② 路由器各自尋路</text>

      <rect x="405" y="16" width="145" height="122" rx="10" fill="var(--background,#f8f7f4)" stroke="#d97706" stroke-width="1.6"/>
      <text x="477" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">③ 可能亂序到達</text>
      <text x="477" y="68" text-anchor="middle" font-size="12" fill="#2563eb">先到：包 #1</text>
      <text x="477" y="92" text-anchor="middle" font-size="12" fill="#d97706">次到：包 #3</text>
      <text x="477" y="116" text-anchor="middle" font-size="12" fill="#16803c">最後：包 #2</text>

      <text x="564" y="80" text-anchor="middle" font-size="18" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="578" y="16" width="152" height="122" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.6"/>
      <text x="654" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="#16803c">④ 按序重組＋重傳</text>
      <text x="654" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="var(--foreground,#111)">依序號排回 #1 #2 #3</text>
      <text x="654" y="96" text-anchor="middle" font-size="11.5" fill="#c9372c">若校驗錯／漏包</text>
      <text x="654" y="116" text-anchor="middle" font-size="11.5" fill="#16803c">只重傳該遺失封包！</text>
    </svg>`
  },
  'C1.5': {
    title: '📖 直觀圖解：DNS 網域名稱解析 4 步流程（為什麼 DNS 壞了輸 IP 仍能上網？）',
    svg: `<svg viewBox="0 0 740 135" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="12" y="20" width="155" height="92" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="89" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">① 用戶瀏覽器</text>
      <text x="89" y="72" text-anchor="middle" font-size="11.5" fill="var(--foreground,#111)">輸入 www.gov.hk</text>
      <text x="89" y="94" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">先查本地快取</text>

      <line x1="167" y1="52" x2="282" y2="52" stroke="#d97706" stroke-width="2.4"/><polygon points="282,52 272,47 272,57" fill="#d97706"/>
      <text x="224" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">② 查詢域名</text>
      <line x1="282" y1="84" x2="167" y2="84" stroke="#16803c" stroke-width="2.4"/><polygon points="167,84 177,79 177,89" fill="#16803c"/>
      <text x="224" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#16803c">③ 回傳 IP 位址</text>

      <rect x="284" y="20" width="160" height="92" rx="10" fill="var(--background,#f8f7f4)" stroke="#d97706" stroke-width="1.8"/>
      <text x="364" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">DNS 伺服器</text>
      <text x="364" y="72" text-anchor="middle" font-size="11.5" fill="var(--foreground,#111)">「互聯網電話簿」</text>
      <text x="364" y="94" text-anchor="middle" font-size="11" font-family="monospace" fill="#16803c">gov.hk → 203.198.x.x</text>

      <line x1="444" y1="66" x2="554" y2="66" stroke="#2563eb" stroke-width="2.5"/><polygon points="554,66 544,61 544,71" fill="#2563eb"/>
      <text x="499" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">④ 用 IP 請求網頁</text>

      <rect x="556" y="20" width="170" height="92" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.6"/>
      <text x="641" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#16803c">目標網頁伺服器</text>
      <text x="641" y="72" text-anchor="middle" font-size="11.5" font-family="monospace" fill="var(--foreground,#111)">203.198.x.x</text>
      <text x="641" y="94" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">回傳 HTML 網頁</text>
    </svg>`
  },
  'C3.2': {
    title: '📦 直觀圖解：CSS 盒模型（Box Model：由外至內 Margin → Border → Padding → Content）',
    svg: `<svg viewBox="0 0 740 175" style="width:100%;min-width:480px;height:auto;display:block;">
      <rect x="130" y="10" width="480" height="155" rx="10" fill="#f59e0b" opacity="0.22" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 3"/>
      <text x="148" y="29" font-size="12" font-weight="700" fill="#b45309">Margin（外距：盒子與外部元素的距離）</text>
      <rect x="180" y="38" width="380" height="110" rx="8" fill="#2563eb" opacity="0.2" stroke="#2563eb" stroke-width="2.5"/>
      <text x="196" y="56" font-size="12" font-weight="700" fill="#1d4ed8">Border（邊框）</text>
      <rect x="225" y="64" width="290" height="70" rx="6" fill="#16803c" opacity="0.2" stroke="#16803c" stroke-width="1.5"/>
      <text x="240" y="81" font-size="12" font-weight="700" fill="#15803d">Padding（內距：邊框與內容的留白）</text>
      <rect x="275" y="90" width="190" height="32" rx="5" fill="var(--card,#fff)" stroke="var(--primary,#0d6e6e)" stroke-width="1.8"/>
      <text x="370" y="111" text-anchor="middle" font-size="13" font-weight="700" fill="var(--foreground,#111)">Content（文字／圖片內容）</text>
    </svg>`
  },
  'C4.2': {
    title: '🔐 直觀圖解：非對稱加密「保密傳送」vs「數碼簽署」用哪把密鑰？',
    svg: `<svg viewBox="0 0 740 160" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="12" y="10" width="350" height="140" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.8"/>
      <text x="187" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#2563eb">🔒 目的 1：機密性（防偷看）</text>
      <text x="187" y="64" text-anchor="middle" font-size="12.5" fill="var(--foreground,#111)">發送方（Alice）→ 用 <tspan font-weight="700" fill="#2563eb">Bob 的公開密鑰</tspan> 加密</text>
      <text x="187" y="92" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--muted-foreground,#666)">↓ 經互聯網傳送密文 ↓</text>
      <text x="187" y="122" text-anchor="middle" font-size="12.5" fill="var(--foreground,#111)">接收方（Bob）→ 用 <tspan font-weight="700" fill="#c9372c">Bob 的私人密鑰</tspan> 解密</text>

      <rect x="378" y="10" width="350" height="140" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.8"/>
      <text x="553" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#16803c">✍️ 目的 2：數碼簽署（驗身份＋防篡改）</text>
      <text x="553" y="64" text-anchor="middle" font-size="12.5" fill="var(--foreground,#111)">發送方（Alice）→ 用 <tspan font-weight="700" fill="#c9372c">Alice 的私人密鑰</tspan> 簽署</text>
      <text x="553" y="92" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--muted-foreground,#666)">↓ 確保身份驗證・完整性・不可否認 ↓</text>
      <text x="553" y="122" text-anchor="middle" font-size="12.5" fill="var(--foreground,#111)">接收方（Bob）→ 用 <tspan font-weight="700" fill="#16803c">Alice 的公開密鑰</tspan> 驗證</text>
    </svg>`
  },
  'EB3.1': {
    title: '🏛️ 直觀圖解：OSI 七層 vs TCP/IP 四層對應（連 PDU 單位與硬體分層）',
    svg: `<svg viewBox="0 0 740 235" style="width:100%;min-width:560px;height:auto;display:block;">
      <text x="130" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary,#0d6e6e)">OSI 七層模型</text>
      <text x="355" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">TCP/IP 四層模型</text>
      <text x="595" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#16803c">PDU 單位・協定・硬體</text>

      <rect x="20" y="30" width="220" height="24" rx="4" fill="#2563eb" opacity="0.16"/><text x="130" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="var(--foreground,#111)">L7 應用層 Application</text>
      <rect x="20" y="58" width="220" height="24" rx="4" fill="#2563eb" opacity="0.16"/><text x="130" y="74" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">L6 表示層 Presentation</text>
      <rect x="20" y="86" width="220" height="24" rx="4" fill="#2563eb" opacity="0.16"/><text x="130" y="102" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">L5 會話層 Session</text>
      <rect x="260" y="30" width="190" height="80" rx="6" fill="#2563eb" opacity="0.22" stroke="#2563eb"/><text x="355" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">應用層</text>
      <text x="595" y="74" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">Data｜HTTP / HTTPS / DNS / SMTP</text>

      <rect x="20" y="116" width="220" height="26" rx="4" fill="#d97706" opacity="0.2"/><text x="130" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="var(--foreground,#111)">L4 傳輸層 Transport</text>
      <rect x="260" y="116" width="190" height="26" rx="6" fill="#d97706" opacity="0.22" stroke="#d97706"/><text x="355" y="133" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">傳輸層</text>
      <text x="595" y="133" text-anchor="middle" font-size="12" fill="var(--foreground,#111)"><strong>Segment 區段</strong>｜TCP / UDP（埠號）</text>

      <rect x="20" y="148" width="220" height="26" rx="4" fill="#16803c" opacity="0.2"/><text x="130" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="var(--foreground,#111)">L3 網絡層 Network</text>
      <rect x="260" y="148" width="190" height="26" rx="6" fill="#16803c" opacity="0.22" stroke="#16803c"/><text x="355" y="165" text-anchor="middle" font-size="12.5" font-weight="700" fill="#16803c">互聯網層</text>
      <text x="595" y="165" text-anchor="middle" font-size="12" fill="var(--foreground,#111)"><strong>Packet 數據包</strong>｜IP・<strong>Router 路由器</strong></text>

      <rect x="20" y="180" width="220" height="22" rx="4" fill="#c9372c" opacity="0.16"/><text x="130" y="195" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--foreground,#111)">L2 數據連結層 Data Link</text>
      <rect x="20" y="206" width="220" height="22" rx="4" fill="#c9372c" opacity="0.16"/><text x="130" y="221" text-anchor="middle" font-size="11.5" fill="var(--foreground,#111)">L1 實體層 Physical</text>
      <rect x="260" y="180" width="190" height="48" rx="6" fill="#c9372c" opacity="0.2" stroke="#c9372c"/><text x="355" y="209" text-anchor="middle" font-size="12.5" font-weight="700" fill="#c9372c">網絡存取層</text>
      <text x="595" y="196" text-anchor="middle" font-size="11.5" fill="var(--foreground,#111)"><strong>Frame 訊框</strong>｜MAC・<strong>Switch / NIC / AP</strong></text>
      <text x="595" y="220" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)"><strong>Bits 位元</strong>｜光纖・雙絞線・<strong>Hub</strong></text>
    </svg>`
  },
  'EB3.2': {
    title: '📦 直觀圖解：CSS 盒模型（Box Model）與 border-box',
    svg: `<svg viewBox="0 0 740 175" style="width:100%;min-width:480px;height:auto;display:block;">
      <rect x="130" y="10" width="480" height="155" rx="10" fill="#f59e0b" opacity="0.22" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 3"/>
      <text x="148" y="29" font-size="12" font-weight="700" fill="#b45309">Margin（外距）</text>
      <rect x="180" y="38" width="380" height="110" rx="8" fill="#2563eb" opacity="0.2" stroke="#2563eb" stroke-width="2.5"/>
      <text x="196" y="56" font-size="12" font-weight="700" fill="#1d4ed8">Border（邊框）</text>
      <rect x="225" y="64" width="290" height="70" rx="6" fill="#16803c" opacity="0.2" stroke="#16803c" stroke-width="1.5"/>
      <text x="240" y="81" font-size="12" font-weight="700" fill="#15803d">Padding（內距）</text>
      <rect x="275" y="90" width="190" height="32" rx="5" fill="var(--card,#fff)" stroke="var(--primary,#0d6e6e)" stroke-width="1.8"/>
      <text x="370" y="111" text-anchor="middle" font-size="13" font-weight="700" fill="var(--foreground,#111)">Content（內容）</text>
    </svg>`
  },
  'EB3.4': {
    title: '🚀 直觀圖解：現代高併發三層架構（3-Tier）＋ CDN ＋ 負載平衡器全景',
    svg: `<svg viewBox="0 0 740 165" style="width:100%;min-width:560px;height:auto;display:block;">
      <rect x="10" y="42" width="115" height="80" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="67" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb">表示層</text>
      <text x="67" y="94" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">瀏覽器 / App</text>
      <text x="67" y="112" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">HTML/CSS/JS</text>

      <line x1="125" y1="62" x2="178" y2="38" stroke="#16803c" stroke-width="2"/><rect x="180" y="14" width="136" height="44" rx="8" fill="#16803c" opacity="0.14" stroke="#16803c"/>
      <text x="248" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">CDN 邊緣快取</text>
      <text x="248" y="50" text-anchor="middle" font-size="10.5" fill="var(--foreground,#111)">就近傳圖片/影片</text>

      <line x1="125" y1="98" x2="178" y2="112" stroke="#d97706" stroke-width="2.4"/>
      <rect x="180" y="84" width="136" height="58" rx="8" fill="#d97706" opacity="0.16" stroke="#d97706"/>
      <text x="248" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">反向代理＋負載平衡</text>
      <text x="248" y="128" text-anchor="middle" font-size="10.5" fill="var(--foreground,#111)">隱藏 IP・平均分流</text>

      <line x1="316" y1="100" x2="372" y2="56" stroke="#2563eb" stroke-width="2"/><line x1="316" y1="122" x2="372" y2="122" stroke="#2563eb" stroke-width="2"/>
      <rect x="374" y="24" width="150" height="50" rx="8" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="449" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">應用層 Server #1</text>
      <text x="449" y="64" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">PHP / Node.js 邏輯</text>
      <rect x="374" y="92" width="150" height="50" rx="8" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="449" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">應用層 Server #2</text>
      <text x="449" y="132" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">防單點故障</text>

      <line x1="524" y1="52" x2="584" y2="82" stroke="#c9372c" stroke-width="2"/><line x1="524" y1="116" x2="584" y2="88" stroke="#c9372c" stroke-width="2"/>
      <rect x="586" y="40" width="142" height="84" rx="10" fill="var(--background,#f8f7f4)" stroke="#c9372c" stroke-width="1.8"/>
      <text x="657" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#c9372c">🛡️ 數據層（內網）</text>
      <text x="657" y="90" text-anchor="middle" font-size="11.5" fill="var(--foreground,#111)">MySQL 數據庫</text>
      <text x="657" y="110" text-anchor="middle" font-size="10.5" fill="#c9372c">絕不直接暴露公網</text>
    </svg>`
  }
};

// === 新增 10 張「難點一秒看懂」直觀 SVG 圖解（對齊 2025+ EDB 考綱全部核心痛點） ===
Object.assign(window.CHAPTER_DIAGRAMS, {
  'A3.0': {
    title: '〰️ 直觀圖解：模擬訊號 vs 數碼訊號、ADC/DAC 轉換與 n 位元 = 2ⁿ 組合',
    svg: `<svg viewBox="0 0 740 175" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="10" y="12" width="230" height="150" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="125" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">模擬訊號（連續變化）</text>
      <path d="M28 95 C58 35, 92 150, 125 90 C158 35, 192 150, 222 85" fill="none" stroke="#2563eb" stroke-width="3"/>
      <text x="125" y="148" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">自然聲波・溫度・易受雜訊失真</text>

      <rect x="255" y="28" width="106" height="48" rx="8" fill="#16803c" opacity="0.16" stroke="#16803c"/>
      <text x="308" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">ADC 轉換 →</text>
      <text x="308" y="66" text-anchor="middle" font-size="10.5" fill="var(--foreground,#111)">麥克風錄音</text>

      <rect x="255" y="96" width="106" height="48" rx="8" fill="#d97706" opacity="0.16" stroke="#d97706"/>
      <text x="308" y="117" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">← DAC 轉換</text>
      <text x="308" y="134" text-anchor="middle" font-size="10.5" fill="var(--foreground,#111)">喇叭耳機播歌</text>

      <rect x="376" y="12" width="352" height="150" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.6"/>
      <text x="552" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#16803c">數碼訊號（離散 0 與 1・抗干擾零失真）</text>
      <polyline points="396,105 426,105 426,56 462,56 462,105 496,105 496,56 528,56 528,105 562,105" fill="none" stroke="#16803c" stroke-width="3"/>
      <text x="411" y="122" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="#16803c">0</text>
      <text x="444" y="50" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="#16803c">1</text>
      <text x="479" y="122" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="#16803c">0</text>
      <text x="512" y="50" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="#16803c">1</text>
      <rect x="578" y="48" width="138" height="96" rx="8" fill="var(--card,#fff)" stroke="var(--primary,#0d6e6e)"/>
      <text x="647" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="var(--primary,#0d6e6e)">位元組合公式</text>
      <text x="647" y="90" text-anchor="middle" font-size="12" font-family="monospace" fill="var(--foreground,#111)">3 bits = 2³ = 8種</text>
      <text x="647" y="110" text-anchor="middle" font-size="12" font-family="monospace" fill="var(--foreground,#111)">6 bits = 2⁶ = 64種</text>
      <text x="647" y="132" text-anchor="middle" font-size="11" fill="#c9372c">找最小 2ⁿ ≥ 項目數</text>
    </svg>`
  },
  'A3.3b': {
    title: '⏱️ 直觀圖解：8-bit 二補碼「鐘面圓環」— 一秒看懂為何 +127 + 1 會溢位變成 -128！',
    svg: `<svg viewBox="0 0 740 190" style="width:100%;min-width:540px;height:auto;display:block;">
      <!-- Number wheel on left -->
      <circle cx="170" cy="96" r="70" fill="var(--background,#f8f7f4)" stroke="var(--primary,#0d6e6e)" stroke-width="2"/>
      <line x1="170" y1="22" x2="170" y2="170" stroke="var(--border,#ccc)" stroke-dasharray="4 3"/>
      <text x="170" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="var(--foreground,#111)">0 (0000 0000)</text>
      <text x="275" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">正數區 (+1..+127)</text>
      <text x="62" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#c9372c">負數區 (-128..-1)</text>
      <text x="220" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">+127 (0111 1111)</text>
      <text x="115" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="#c9372c">-128 (1000 0000)</text>
      <!-- Overflow barrier red line at bottom -->
      <line x1="170" y1="152" x2="170" y2="184" stroke="#c9372c" stroke-width="4"/>
      <text x="170" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c9372c">💥 溢位紅線</text>

      <!-- Explanation cards on right -->
      <rect x="360" y="16" width="365" height="72" rx="10" fill="rgba(201,55,44,0.08)" stroke="#c9372c" stroke-width="1.5"/>
      <text x="376" y="38" font-size="13" font-weight="700" fill="#c9372c">❌ 什麼時候會「跨過底部紅線」發生溢位？</text>
      <text x="376" y="60" font-size="12" fill="var(--foreground,#111)">• <strong>正 + 正 = 負</strong>（例：+100 + +50 衝過 +127 掉進負數區！）</text>
      <text x="376" y="79" font-size="12" fill="var(--foreground,#111)">• <strong>負 + 負 = 正</strong>（例：-100 + -50 衝過 -128 掉進正數區！）</text>

      <rect x="360" y="102" width="365" height="72" rx="10" fill="rgba(22,128,60,0.08)" stroke="#16803c" stroke-width="1.5"/>
      <text x="376" y="124" font-size="13" font-weight="700" fill="#16803c">✅ 什麼時候「絕對不會」發生溢位？</text>
      <text x="376" y="146" font-size="12" fill="var(--foreground,#111)">• <strong>一正一負相加</strong>（永遠往 0 靠近，絕不碰底部紅線！）</text>
      <text x="376" y="165" font-size="12" fill="var(--foreground,#111)">• 提醒：跨過頂部 0 產生的進位 Carry 直接丟棄，不是溢位！</text>
    </svg>`
  },
  'A4.4b': {
    title: '📊 直觀圖解：樞紐分析表（Pivot Table）四個區域如何秒變二維統計報表',
    svg: `<svg viewBox="0 0 740 165" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="10" y="14" width="210" height="138" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="115" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--foreground,#111)">原始雜亂流水帳（5,000 列）</text>
      <text x="24" y="62" font-size="11.5" font-family="monospace" fill="var(--muted-foreground,#555)">旺角 | 咖啡 | $40</text>
      <text x="24" y="84" font-size="11.5" font-family="monospace" fill="var(--muted-foreground,#555)">中環 | 蛋糕 | $60</text>
      <text x="24" y="106" font-size="11.5" font-family="monospace" fill="var(--muted-foreground,#555)">旺角 | 咖啡 | $40</text>
      <text x="24" y="128" font-size="11.5" font-family="monospace" fill="var(--muted-foreground,#555)">沙田 | 蛋糕 | $55 ...</text>

      <text x="238" y="88" text-anchor="middle" font-size="20" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="256" y="14" width="215" height="138" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--primary,#0d6e6e)" stroke-width="1.6"/>
      <text x="363" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--primary,#0d6e6e)">拖放欄位進 4 大區域</text>
      <rect x="268" y="48" width="90" height="40" rx="6" fill="#2563eb" opacity="0.16"/><text x="313" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">列 (Rows)</text><text x="313" y="81" text-anchor="middle" font-size="11" fill="var(--foreground,#111)">分店</text>
      <rect x="368" y="48" width="90" height="40" rx="6" fill="#d97706" opacity="0.16"/><text x="413" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">欄 (Cols)</text><text x="413" y="81" text-anchor="middle" font-size="11" fill="var(--foreground,#111)">貨品</text>
      <rect x="268" y="98" width="90" height="40" rx="6" fill="#16803c" opacity="0.16"/><text x="313" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#16803c">值 (Values)</text><text x="313" y="131" text-anchor="middle" font-size="11" fill="var(--foreground,#111)">SUM(金額)</text>
      <rect x="368" y="98" width="90" height="40" rx="6" fill="#7c3aed" opacity="0.16"/><text x="413" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">篩選 Filter</text><text x="413" y="131" text-anchor="middle" font-size="11" fill="var(--foreground,#111)">年份</text>

      <text x="488" y="88" text-anchor="middle" font-size="20" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="506" y="14" width="224" height="138" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.6"/>
      <text x="618" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="#16803c">自動匯總＋連動樞紐圖！</text>
      <text x="520" y="64" font-size="11.5" font-family="monospace" font-weight="700" fill="var(--foreground,#111)">分店  | 咖啡  | 蛋糕</text>
      <line x1="518" y1="72" x2="718" y2="72" stroke="var(--border,#ccc)"/>
      <text x="520" y="92" font-size="11.5" font-family="monospace" fill="var(--foreground,#111)">旺角  | $80   | $0</text>
      <text x="520" y="114" font-size="11.5" font-family="monospace" fill="var(--foreground,#111)">中環  | $0    | $60</text>
      <text x="520" y="136" font-size="11.5" font-family="monospace" fill="#16803c">沙田  | $0    | $55</text>
    </svg>`
  },
  'B1.2b': {
    title: '🏢 直觀圖解：為什麼「最大記憶體 = 2^(位址線) × 字長」＋ 時間單位階梯',
    svg: `<svg viewBox="0 0 740 175" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="10" y="12" width="355" height="150" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="187" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">🏢 大樓比喻：位址匯流排決定最大 RAM</text>
      <rect x="26" y="48" width="145" height="72" rx="8" fill="#2563eb" opacity="0.14"/>
      <text x="98" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">門牌總數 = 2ⁿ</text>
      <text x="98" y="92" text-anchor="middle" font-size="11" fill="var(--foreground,#111)">位址匯流排寬 n bits</text>
      <text x="98" y="110" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">32-bit → 42.9 億門牌</text>
      <text x="188" y="88" text-anchor="middle" font-size="18" font-weight="700" fill="var(--foreground,#111)">×</text>
      <rect x="205" y="48" width="145" height="72" rx="8" fill="#16803c" opacity="0.14"/>
      <text x="277" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">每間房大小</text>
      <text x="277" y="92" text-anchor="middle" font-size="11" fill="var(--foreground,#111)">常為 1 Byte / Word</text>
      <text x="277" y="110" text-anchor="middle" font-size="11" fill="var(--muted-foreground,#555)">(字長 Word Length)</text>
      <text x="187" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#c9372c">例：2³² × 1 Byte = 4 GiB（32-bit 系統上限）</text>

      <rect x="380" y="12" width="350" height="150" rx="10" fill="var(--background,#f8f7f4)" stroke="#d97706" stroke-width="1.6"/>
      <text x="555" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">⏱️ 極短時間單位（每級差 1,000 倍）</text>
      <text x="555" y="64" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="var(--foreground,#111)">1s → 10³ ms（毫秒）→ 10⁶ µs（微秒）</text>
      <text x="555" y="90" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="#d97706">→ 10⁹ ns（納秒）→ 10¹² ps（皮秒）</text>
      <line x1="400" y1="106" x2="710" y2="106" stroke="var(--border,#ccc)"/>
      <text x="555" y="128" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">💾 硬碟標 1 TB（10¹² B）÷ 1024³</text>
      <text x="555" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">= 931.3 GiB（SI 1000 vs 電腦 1024 差異！）</text>
    </svg>`
  },
  'B1.4': {
    title: '💽 直觀圖解：SSD（快閃晶片・無機械部件）vs HDD（旋轉磁碟＋讀寫磁頭）',
    svg: `<svg viewBox="0 0 740 160" style="width:100%;min-width:520px;height:auto;display:block;">
      <rect x="12" y="12" width="348" height="136" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.8"/>
      <text x="186" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#16803c">⚡ 固態硬碟 SSD（Flash Memory）</text>
      <rect x="34" y="50" width="52" height="36" rx="4" fill="#16803c" opacity="0.22" stroke="#16803c"/><text x="60" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16803c">NAND</text>
      <rect x="94" y="50" width="52" height="36" rx="4" fill="#16803c" opacity="0.22" stroke="#16803c"/><text x="120" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16803c">NAND</text>
      <text x="255" y="64" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">全電子晶片・無活動零件</text>
      <text x="255" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">極快・防震・靜音・省電</text>
      <text x="186" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c9372c">⚠️ 切勿對 SSD 做磁碟重組（損耗壽命）</text>

      <rect x="380" y="12" width="348" height="136" rx="10" fill="var(--background,#f8f7f4)" stroke="#d97706" stroke-width="1.8"/>
      <text x="554" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#d97706">💿 傳統機械硬碟 HDD</text>
      <circle cx="445" cy="82" r="32" fill="var(--card,#fff)" stroke="#d97706" stroke-width="2"/><circle cx="445" cy="82" r="8" fill="#d97706"/>
      <line x1="488" y1="108" x2="454" y2="84" stroke="#c9372c" stroke-width="3"/>
      <text x="605" y="64" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">高速旋轉磁碟＋機械磁頭</text>
      <text x="605" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">每 GB 最便宜・容量極大</text>
      <text x="554" y="126" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">怕震動撞擊・速度較慢・可做磁碟重組</text>
    </svg>`
  },
  'B2.0': {
    title: '🧅 直觀圖解：電腦系統四層互動架構（用戶 ↔ 應用軟件 ↔ 作業系統 ↔ 硬體）',
    svg: `<svg viewBox="0 0 740 165" style="width:100%;min-width:520px;height:auto;display:block;">
      <rect x="30" y="10" width="680" height="146" rx="14" fill="#2563eb" opacity="0.12" stroke="#2563eb" stroke-width="1.6"/>
      <text x="370" y="31" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">① 用戶（User）— 透過 GUI / CLI 發出操作需求</text>
      <rect x="80" y="40" width="580" height="106" rx="12" fill="#16803c" opacity="0.14" stroke="#16803c" stroke-width="1.6"/>
      <text x="370" y="61" text-anchor="middle" font-size="13" font-weight="700" fill="#16803c">② 應用軟件（Application Software）— 瀏覽器・試算表・剪片・遊戲</text>
      <rect x="135" y="70" width="470" height="66" rx="10" fill="#d97706" opacity="0.18" stroke="#d97706" stroke-width="1.6"/>
      <text x="370" y="91" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">③ 系統軟件（作業系統 OS・驅動程式・公用程式）— 橋樑與總管</text>
      <rect x="200" y="100" width="340" height="28" rx="7" fill="#1c1d21"/>
      <text x="370" y="119" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff">④ 電腦硬體（CPU・RAM・SSD・I/O）</text>
    </svg>`
  },
  'C1.3b': {
    title: '📡 直觀圖解：2.4 GHz vs 5 GHz 穿牆比較 ＋ 學校走廊多 AP「無縫漫遊（Roaming）」',
    svg: `<svg viewBox="0 0 740 175" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="10" y="12" width="350" height="150" rx="10" fill="var(--background,#f8f7f4)" stroke="var(--border,#ccc)"/>
      <text x="185" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary,#0d6e6e)">🧱 2.4 GHz vs 5 GHz 穿牆實戰</text>
      <rect x="26" y="64" width="48" height="44" rx="6" fill="#2563eb"/><text x="50" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">AP</text>
      <rect x="175" y="46" width="14" height="100" fill="#888"/><text x="182" y="156" text-anchor="middle" font-size="10.5" fill="var(--muted-foreground,#555)">厚牆</text>
      <line x1="76" y1="72" x2="335" y2="72" stroke="#16803c" stroke-width="3" stroke-dasharray="6 3"/>
      <text x="265" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#16803c">2.4 GHz：成功穿牆（遠）</text>
      <line x1="76" y1="106" x2="173" y2="106" stroke="#2563eb" stroke-width="3.5"/>
      <text x="125" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">5 GHz 極快</text>
      <text x="265" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c9372c">✖ 遇厚牆大幅衰減</text>

      <rect x="380" y="12" width="350" height="150" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.6"/>
      <text x="555" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#16803c">🚶 多 AP 無縫漫遊（Roaming）</text>
      <circle cx="465" cy="94" r="46" fill="#2563eb" opacity="0.14" stroke="#2563eb" stroke-dasharray="4 3"/>
      <circle cx="645" cy="94" r="46" fill="#16803c" opacity="0.14" stroke="#16803c" stroke-dasharray="4 3"/>
      <text x="465" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">AP-1 (頻道 1)</text>
      <text x="645" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#16803c">AP-2 (頻道 6)</text>
      <text x="555" y="100" text-anchor="middle" font-size="13" font-weight="700" fill="var(--foreground,#111)">📱 走動自動切換 →</text>
      <text x="555" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary,#0d6e6e)">秘訣：相同 SSID + 密碼・相鄰錯開頻道 1/6/11</text>
    </svg>`
  },
  'C4.3': {
    title: '💾 直觀圖解：完整備份 vs 增量備份 vs 差異備份（週四壞碟時需要還原哪些檔案？）',
    svg: `<svg viewBox="0 0 740 165" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="10" y="12" width="230" height="140" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="125" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">完整備份（Full）</text>
      <rect x="26" y="48" width="198" height="24" rx="4" fill="#2563eb" opacity="0.22"/><text x="125" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">週三：100% 全部檔案</text>
      <text x="125" y="102" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">備份最慢・佔空間最大</text>
      <text x="125" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">✅ 還原最快（只需 1 份）</text>

      <rect x="255" y="12" width="230" height="140" rx="10" fill="var(--background,#f8f7f4)" stroke="#c9372c" stroke-width="1.6"/>
      <text x="370" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#c9372c">增量備份（Incremental）</text>
      <text x="370" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c9372c">[週日全] + [週一] + [週二] + [週三]</text>
      <text x="370" y="98" text-anchor="middle" font-size="12" fill="#16803c">✅ 備份最快・最省空間</text>
      <text x="370" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#c9372c">⚠️ 還原最慢（須連環 4 份）</text>

      <rect x="500" y="12" width="230" height="140" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.6"/>
      <text x="615" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#16803c">差異備份（Differential）</text>
      <text x="615" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#16803c">[週日完整] + [週三差異（含一二三）]</text>
      <text x="615" y="98" text-anchor="middle" font-size="12" fill="var(--foreground,#111)">備份速度與空間居中</text>
      <text x="615" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#16803c">✅ 還原快（永遠只需 2 份）</text>
    </svg>`
  },
  'C4.4': {
    title: '🪪 直觀圖解：身份驗證（Authentication）vs 授權（Authorisation）＋ 密鑰長度指數防護',
    svg: `<svg viewBox="0 0 740 160" style="width:100%;min-width:540px;height:auto;display:block;">
      <rect x="12" y="14" width="225" height="132" rx="10" fill="var(--background,#f8f7f4)" stroke="#2563eb" stroke-width="1.8"/>
      <text x="124" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#2563eb">① 身份驗證 Authentication</text>
      <text x="124" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--foreground,#111)">「證明你是誰！」</text>
      <text x="124" y="92" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">大廈門口刷卡・密碼・2FA 指紋</text>
      <text x="124" y="122" text-anchor="middle" font-size="11.5" fill="#2563eb">通過後才進入系統</text>

      <text x="255" y="84" text-anchor="middle" font-size="20" font-weight="700" fill="var(--primary,#0d6e6e)">→</text>

      <rect x="272" y="14" width="225" height="132" rx="10" fill="var(--background,#f8f7f4)" stroke="#16803c" stroke-width="1.8"/>
      <text x="384" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="#16803c">② 授權 Authorisation</text>
      <text x="384" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--foreground,#111)">「決定你能做什麼！」</text>
      <text x="384" y="92" text-anchor="middle" font-size="11.5" fill="var(--muted-foreground,#555)">學生：只讀自己成績</text>
      <text x="384" y="114" text-anchor="middle" font-size="11.5" fill="#16803c">老師：可讀寫全班成績</text>

      <rect x="515" y="14" width="215" height="132" rx="10" fill="var(--background,#f8f7f4)" stroke="#d97706" stroke-width="1.6"/>
      <text x="622" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">🔑 密鑰長度與保安</text>
      <text x="622" y="66" text-anchor="middle" font-size="11.5" fill="var(--foreground,#111)">每多 1 bit → 組合 × 2</text>
      <text x="622" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#16803c">256-bit ≫ 128-bit 安全</text>
      <text x="622" y="118" text-anchor="middle" font-size="11" fill="#c9372c">代價：加解密運算開銷略增</text>
    </svg>`
  }
});
