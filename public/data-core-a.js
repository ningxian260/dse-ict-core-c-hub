// HKDSE ICT 必修 A（資訊處理）完整 5** 課程資料（全繁體中文・標準普通話口訣）
window.CORE_A_CHAPTERS = [
  {
    id: 'A1.1',
    part: 'A',
    unit: 'A1 資訊處理簡介',
    title: '資訊處理循環（IPO）、數據 vs 資訊與資訊時代',
    goal: '(1) 掌握輸入—處理—輸出—儲存（IPOS）循環；(2) 精準區分數據（Data）與資訊（Information）並掌握「垃圾進，垃圾出（GIGO）」；(3) 理解資訊素養與數碼鴻溝（Digital Divide）。',
    points: [
      '<strong>資訊處理循環（IPO / IPOS Cycle）</strong>：<strong>輸入（Input）</strong>原始數據 → <strong>處理（Process）</strong>計算、排序、篩選或分類 → <strong>輸出（Output）</strong>有意義的資訊 → <strong>儲存（Storage）</strong>以備日後檢索。',
      '<strong>數據（Data）vs 資訊（Information）</strong>：數據是<strong>未經整理、單獨看沒有意義的原始事實</strong>（例如：<code>85, 92, 78</code>）；資訊是<strong>經過處理、整理並具脈絡意義，能協助決策的結果</strong>（例如：「本班 ICT 平均分為 85 分，高於全級平均」）。',
      '<strong>GIGO（Garbage In, Garbage Out，垃圾進，垃圾出）</strong>：即使電腦程式完全正確，若輸入錯誤或不準確的原始數據，輸出的結果也必然錯誤。',
      '<strong>數碼鴻溝（Digital Divide）</strong>：不同群體（城鄉、貧富、長幼）在獲取及運用資訊科技與互聯網資源上的差距。解決方法包括提供免費公共 Wi-Fi、資助低收入學生購置平板、開設長者數碼培訓班。'
    ],
    tables: [
      {
        title: '數據（Data）vs 資訊（Information）必背對照',
        headers: ['比較項目', '數據（Data）', '資訊（Information）'],
        rows: [
          ['定義', '未經處理的原始事實、數字或符號', '經處理、有組織、具意義的結果'],
          ['對決策的幫助', '單獨看無法直接協助決策', '具參考價值，可直接支援管理與決策'],
          ['例子', '<code>38.5</code>、<code>20261227</code>', '「病人今日體溫 38.5°C，屬於發燒，需立即就醫」']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：把「電腦處理後」誤當成一定正確</strong> — 必須記住 <strong>GIGO</strong>！若輸入源頭出錯，輸出結果同樣無效，因此輸入前必須做數據驗證（Validation）與核對（Verification）。'
    ],
    chant: '數據原始無意義，處理過後變資訊；輸入處理再輸出，垃圾進去垃圾出（GIGO）！',
    examples: [
      {
        q: '【例題 — 數據與資訊及 GIGO（2 分）】超市收銀員掃描商品條碼時誤把 1 罐汽水輸入成 100 罐，導致當日銷售報表異常。試以「數據」、「資訊」及「GIGO」解釋此現象。',
        ms: '收銀員輸入的數量「100」屬原始<strong>數據</strong>，經系統計算生成的銷售報表屬<strong>資訊</strong>（1 分）；由於源頭輸入數據錯誤，即使系統程式正確，輸出的報表資訊亦必然錯誤，體現了<strong>垃圾進，垃圾出（GIGO）</strong>原則（1 分）。'
      }
    ]
  },
  {
    id: 'A2.1',
    part: 'A',
    unit: 'A2 數據組織與控制',
    title: '數據驗證（Validation）vs 核對（Verification）、校驗數位與檔案存取',
    goal: '(1) 徹底區分數據驗證（檢查合理性）與數據核對（檢查輸入一致性）；(2) 熟背 7 大驗證法與校驗數位（Check Digit）計算；(3) 區分順序存取與直接存取。',
    points: [
      '<strong>數據驗證（Data Validation）</strong>：由電腦程式<strong>自動執行</strong>，檢查輸入數據是否符合預設規則與<strong>合理性（Reasonableness）</strong>（注意：不能保證數據 100% 真實正確，例如把「18 歲」錯打成「19 歲」仍會通過範圍檢查！）。',
      '<strong>數據核對（Data Verification）</strong>：確保輸入電腦的數據與原始來源文件<strong>完全一致</strong>。常見方法：① <strong>雙重輸入（Double Entry）</strong>（兩次輸入密碼／資料由電腦比對）；② <strong>校對（Proofreading）</strong>（人工對照原稿檢查）。',
      '<strong>校驗數位（Check Digit）</strong>：附加在編號（如香港身份證括號內字元、ISBN 書號、條碼）末尾的額外一位數，透過加權公式求餘數算出，專門偵測<strong>打錯單一數字（轉錄錯誤）</strong>或<strong>相鄰兩位數字對調（換位錯誤）</strong>。',
      '<strong>檔案存取方式</strong>：<strong>順序存取（Sequential Access）</strong>必須從頭逐筆讀取（如磁帶，適合月底批次處理出糧）；<strong>直接存取（Direct / Random Access）</strong>可直接跳到目標位置（如 SSD/HDD，適合 ATM 查詢、即時訂票）。'
    ],
    tables: [
      {
        title: 'DSE 必背 7 大數據驗證方法（Data Validation）',
        headers: ['驗證方法', '檢查內容', '生活／考題例子'],
        rows: [
          ['<strong>存在檢查（Presence Check）</strong>', '必填欄位不可留空', '註冊表格的「電郵地址」不可空白'],
          ['<strong>範圍檢查（Range Check）</strong>', '數值必須在指定上下限之間', '考試分數必須介乎 <code>0</code> 至 <code>100</code>'],
          ['<strong>類型檢查（Type Check）</strong>', '資料類型必須正確', '「年齡」欄只接受數字，不可輸入英文字母'],
          ['<strong>長度檢查（Length Check）</strong>', '字元數目必須符合規定', '香港電話號碼必須剛好為 <code>8</code> 位數字'],
          ['<strong>格式檢查（Format Check）</strong>', '必須符合特定樣式（Pattern）', '日期必須為 <code>DD/MM/YYYY</code>；車牌格式'],
          ['<strong>固定值檢查（Fixed Value / Lookup）</strong>', '必須屬於預設清單內的選項', '性別只能選 <code>M</code> 或 <code>F</code>；下拉選單班別'],
          ['<strong>校驗數位（Check Digit）</strong>', '依末尾校驗碼公式檢錯', '香港身份證、ISBN-13、超市條碼']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：把「雙重輸入（輸入兩次密碼）」答成數據驗證！</strong> — 錯！雙重輸入屬於<strong>數據核對（Verification）</strong>，不是驗證（Validation）！',
      '<strong>陷阱 2：以為通過 Validation 就代表資料一定正確</strong> — 錯！Validation 只檢查「是否合理」，無法發現「合理但與事實不符」的輸入錯誤。'
    ],
    chant: '驗證電腦查合理（存在、範圍、類型、長度、格式、清單、校驗碼）；核對確保沒抄錯（雙重輸入加校對）；順序從頭慢慢找，直接存取一步到！',
    examples: [
      {
        q: '【例題 — Validation vs Verification（3 分）】網上報名表要求考生輸入香港 8 位電話號碼及輸入兩次電郵地址。(a) 檢查電話號碼剛好 8 位且全為數字，分別屬哪兩種數據驗證？(b) 要求輸入兩次電郵地址屬驗證還是核對？',
        ms: '(a) 檢查剛好 8 位為<strong>長度檢查（Length Check）</strong>（1 分）；檢查全為數字為<strong>類型檢查（Type Check）</strong>（1 分）。(b) 屬於<strong>數據核對（Data Verification — 雙重輸入）</strong>，確保兩次輸入一致無手誤（1 分）。'
      }
    ]
  },
  {
    id: 'A3.1',
    part: 'A',
    unit: 'A3 數據表示',
    title: '進制互轉（二／十／十六進制）、二補碼（Two\'s Complement）與溢位',
    goal: '(1) 熟練互轉二進制、十進制與十六進制；(2) 徹底掌握 8-bit 二補碼表示負數及加減法；(3) 精準判斷溢位（Overflow）的黃金法則。',
    interactive: 'a31-lab',
    points: [
      '<strong>二進制 ↔ 十六進制極速法（4 位一組）</strong>：1 位十六進制（<code>0–9, A=10, B=11, C=12, D=13, E=14, F=15</code>）正好對應 <strong>4 位二進制（8-4-2-1 權重）</strong>！例如 <code>1011 0101₂ = B5₁₆</code>。',
      '<strong>為何電腦常用十六進制？</strong>：比二進制更簡短易讀、不易抄錯，且與二進制轉換極快（常用於 MAC 位址、IPv6、網頁顏色碼 <code>#FF00AA</code>）。',
      '<strong>n-bit 二補碼（Two\'s Complement）表示範圍</strong>：<code>-2^(n-1)</code> 至 <code>+2^(n-1) - 1</code>。<strong>8-bit 必背範圍：<code>-128</code> 至 <code>+127</code></strong>！最高位（MSB）為 <code>0</code> 代表正數／零，為 <code>1</code> 代表負數。',
      '<strong>求負數二補碼口訣（三步）</strong>：① 先寫出正數的 n-bit 二進制 → ② <strong>逐位取反</strong>（0 變 1、1 變 0，得一補碼）→ ③ <strong>加 1</strong>！',
      '<strong>溢位（Overflow）黃金判斷法</strong>：在二補碼加法中，<strong>「正數 + 正數 = 負數（MSB 變 1）」</strong>或<strong>「負數 + 負數 = 正數（MSB 變 0）」</strong>即發生溢位！<strong>一正一負相加絕對不會溢位</strong>！（注意：最高位多出來的進位 Carry 要直接丟棄，不代表溢位！）'
    ],
    tables: [
      {
        title: '8-bit 無符號 vs 二補碼範圍速查',
        headers: ['表示法（8-bit）', '最小值', '最大值', '備註'],
        rows: [
          ['無符號整數（Unsigned）', '<code>0</code>（0000 0000）', '<code>255</code>（1111 1111）', '不能表示負數'],
          ['二補碼（Two\'s Complement）', '<code>-128</code>（1000 0000）', '<code>+127</code>（0111 1111）', '只有一個 0，加減法可共用同一加法器']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：以為最高位有進位（Carry out）就一定溢位！</strong> — 錯！例如 <code>(-1) + (+1)</code> 在 8-bit 會有進位 1，但結果為 <code>0000 0000</code>（正確的 0），<strong>沒有溢位</strong>！判斷溢位只看「<strong>同號相加卻得出異號</strong>」！'
    ],
    chant: '十六進制四位一組 8-4-2-1；二補碼負數「取反加一」；八位範圍負 128 到正 127；同號相加變異號，就是發生溢位了！',
    examples: [
      {
        q: '【例題 — 8-bit 二補碼與溢位（3 分）】用 8-bit 二補碼表示 -25，並計算 100 + 50 會否在 8-bit 二補碼中發生溢位。',
        ms: '25₁₀ = <code>0001 1001₂</code> → 取反 <code>1110 0110</code> → 加 1 得 <strong><code>1110 0111₂</code></strong>（2 分）。<code>100 + 50 = 150</code> 超出 8-bit 二補碼上限 <code>+127</code>（兩正數相加 MSB 變 1），故<strong>會發生溢位</strong>（1 分）。'
      }
    ]
  },
  {
    id: 'A3.2',
    part: 'A',
    unit: 'A3 數據表示',
    title: '字元編碼（ASCII / Big5 / GB / Unicode）與多媒體檔案大小計算',
    goal: '(1) 精準比較 ASCII、Big5、GB 與 Unicode（UTF-8）的位元長度與相容性；(2) 熟練計算點陣圖、無壓縮音訊及視像的檔案大小；(3) 區分點陣圖 vs 向量圖、數碼音訊 vs MIDI。',
    points: [
      '<strong>字元編碼核心</strong>：<strong>ASCII</strong>（7-bit，128 個英文數字及符號）；<strong>Big5</strong>（2 Bytes，繁體中文）；<strong>GB2312 / GBK / GB18030</strong>（簡體中文）；<strong>Unicode（UTF-8）</strong>（1–4 Bytes 可變長度，<strong>統一涵蓋全球所有語言與 Emoji，徹底解決簡繁亂碼</strong>，且向下相容 ASCII！）。',
      '<strong>圖像檔案大小公式（無壓縮點陣圖）</strong>：<code>檔案大小（Bytes）= 闊度（像素）× 高度（像素）× 色彩深度（bits）÷ 8</code>。（記住：24-bit 真彩色 = 3 Bytes/像素；256 色 = 8-bit = 1 Byte/像素）。',
      '<strong>音訊檔案大小公式（無壓縮 PCM/WAV）</strong>：<code>檔案大小（Bytes）= 取樣頻率（Hz）× 取樣大小（bits）× 聲道數 × 時長（秒）÷ 8</code>。（立體聲 Stereo = 2 聲道；單聲道 Mono = 1 聲道）。',
      '<strong>視像檔案大小公式（無壓縮）</strong>：<code>單格圖像大小 × 幀率（fps）× 時長（秒）</code>（如有音軌再加音訊大小）。',
      '<strong>MIDI vs 數碼音訊（WAV/MP3）</strong>：MIDI 只記錄<strong>樂器指令（音高、時值、力度）</strong>，檔案極小、易改樂器，但<strong>不能錄製人聲</strong>；數碼音訊記錄真實聲波取樣，可錄人聲但檔案較大。'
    ],
    tables: [
      {
        title: '四大字元編碼 5** 必背對照',
        headers: ['編碼標準', '每字元空間', '支援語言', '特點與限制'],
        rows: [
          ['<strong>ASCII</strong>', '7-bit（常佔 1 Byte）', '英文、數字、符號', '僅 128 個字元，不支援中文'],
          ['<strong>Big5（大五碼）</strong>', '2 Bytes（16-bit）', '繁體中文', '無法同時與簡體中文共存，易變亂碼'],
          ['<strong>GB（國標碼）</strong>', '2–4 Bytes', '簡體中文', '與 Big5 互不相容'],
          ['<strong>Unicode（UTF-8）</strong>', '1–4 Bytes（可變）', '<strong>全球所有語言＋Emoji</strong>', '英文僅佔 1 Byte 相容 ASCII；網頁與現代系統首選']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：檔案大小單位換算（1 KB = 1024 B 還是 1000 B？）</strong> — 留意題目指示！檔案儲存常按二進制（<code>÷ 1024</code> 得 KiB/MiB），網絡傳輸常按十進制（<code>÷ 1000</code>）。寫清步驟最重要！',
      '<strong>陷阱 2：點陣圖放大變模糊（鋸齒），向量圖（SVG）放大永不失真</strong> — 因為向量圖用數學公式記錄形狀與座標，檔案小但只適合標誌／圖表，不適合複雜真實相片！'
    ],
    chant: 'ASCII 英文七位元，Big5 繁體 GB 簡，Unicode 全球通用不亂碼；點陣圖算「長×寬×色深÷8」，音訊算「頻率×位深×聲道×秒÷8」；MIDI 存指令不錄人聲！',
    examples: [
      {
        q: '【例題 — 音訊檔案大小計算（2 分）】一段 10 秒的立體聲（2 聲道）無壓縮音訊，取樣頻率為 44,100 Hz，取樣大小為 16 bits。計算其檔案大小（以 Bytes 表示）。',
        ms: '檔案大小 = <code>44,100 × 16 × 2 × 10 ÷ 8</code>（1 分）= <code>1,764,000 Bytes</code>（約 1.68 MiB）（1 分）。'
      }
    ]
  },
  {
    id: 'A4.1',
    part: 'A',
    unit: 'A4 試算表與數據庫（核心重頭戲）',
    title: '試算表（一）：儲存格參照（相對 / 絕對 / 混合）與 7 大錯誤訊息',
    goal: '(1) 100% 掌握拖曳公式時相對、絕對與混合參照的變化規律；(2) 一眼認出 Excel 7 大錯誤訊息的成因與修復方法。',
    points: [
      '<strong>儲存格參照（Cell Reference）四種寫法（5** 必考拉公式！）</strong>：<code>$</code> 符號就像<strong>一把鎖</strong>，鎖在字母前就鎖死「欄（Column）」，鎖在數字前就鎖死「列（Row）」！',
      '<strong>向右拖曳（橫拉）</strong>：沒有 <code>$</code> 鎖住的<strong>欄字母會遞增</strong>（A → B → C），列數字不變。',
      '<strong>向下拖曳（直拉）</strong>：沒有 <code>$</code> 鎖住的<strong>列數字會遞增</strong>（1 → 2 → 3），欄字母不變。',
      '<strong>九九乘法表必考混合參照</strong>：若第 1 列（B1:J1）放橫向數字、A 欄（A2:A10）放直向數字，在 B2 輸入 <code>=$A2*B$1</code>，向右下拖滿全表即可一步算出所有乘積！'
    ],
    tables: [
      {
        title: '四種儲存格參照拖曳變化表',
        headers: ['參照類型', '寫法', '鎖定部分', '向右拖 1 格後', '向下拖 1 格後'],
        rows: [
          ['相對參照（Relative）', '<code>A1</code>', '都不鎖', '<code>B1</code>', '<code>A2</code>'],
          ['絕對參照（Absolute）', '<code>$A$1</code>', '鎖欄又鎖列', '<code>$A$1</code>', '<code>$A$1</code>'],
          ['混合參照（鎖欄）', '<code>$A1</code>', '只鎖 A 欄', '<code>$A1</code>', '<code>$A2</code>'],
          ['混合參照（鎖列）', '<code>A$1</code>', '只鎖第 1 列', '<code>B$1</code>', '<code>A$1</code>']
        ]
      },
      {
        title: '試算表 7 大常見錯誤訊息（5** 必背）',
        headers: ['錯誤訊息', '成因（Marking Scheme 關鍵詞）', '解決方法'],
        rows: [
          ['<code>#DIV/0!</code>', '公式試圖<strong>除以零</strong>或除以空白儲存格', '檢查除數或用 <code>IF(B1=0, 0, A1/B1)</code>'],
          ['<code>#NAME?</code>', '<strong>函數名稱拼錯</strong>（如 <code>=AVARAGE()</code>）或文字未加雙引號', '修正函數拼寫或為文字加上雙引號 <code>""</code>'],
          ['<code>#VALUE!</code>', '<strong>資料類型錯誤</strong>（如把文字與數字直接相加 <code>="ABC"+5</code>）', '檢查運算元是否全為數值'],
          ['<code>#REF!</code>', '參照的儲存格／欄列<strong>已被刪除</strong>，參照無效', '復原刪除或重新修正參照範圍'],
          ['<code>#N/A</code>', '<strong>查找不到資料</strong>（如 <code>VLOOKUP</code> 找不到對應值）', '核對查找值是否存在或用 <code>IFERROR()</code>'],
          ['<code>#NUM!</code>', '無效數值運算（如對負數開平方根 <code>SQRT(-1)</code>）', '修正輸入數值範圍'],
          ['<code>###</code>', '<strong>欄寬不足</strong>以顯示完整數字或日期（不是公式錯！）', '拉闊該欄寬度即可正常顯示']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：忘記鎖定「固定常數儲存格」</strong> — 例如所有貨品都要乘以儲存格 <code>B1</code> 的匯率，寫成 <code>=A2*B1</code> 向下拖會變成 <code>=A3*B2</code>（出錯！），必須寫 <code>=A2*$B$1</code>！',
      '<strong>陷阱 2：把 <code>###</code> 當成公式錯誤</strong> — <code>###</code> 只是欄寬太窄顯示不下數字，並非公式出錯！'
    ],
    chant: '美元符號就是鎖，鎖欄鎖列看位置；#DIV/0 除以零，#NAME 拼錯名，#VALUE 類型錯，#REF 刪格失效，#N/A 找不到，井號太窄拉寬就好！',
    examples: [
      {
        q: '【例題 — 儲存格參照拖曳（2 分）】在儲存格 C2 輸入公式 =B2*$A$1+C$1，然後將 C2 複製到 D4。寫出 D4 顯示的公式。',
        ms: '由 C2 到 D4：向右移 1 欄（+1 欄）、向下移 2 列（+2 列）。<code>B2</code> 變 <code>C4</code>；<code>$A$1</code> 兩邊鎖死維持 <code>$A$1</code>；<code>C$1</code> 鎖列不鎖欄變 <code>D$1</code>。答案：<strong><code>=C4*$A$1+D$1</code></strong>（2 分）。'
      }
    ]
  },
  {
    id: 'A4.2',
    part: 'A',
    unit: 'A4 試算表與數據庫（核心重頭戲）',
    title: '試算表（二）：必背數學、統計與條件函數（SUMIF / COUNTIFS / RANK）',
    goal: '(1) 精準掌握 COUNT、COUNTA 與 COUNTBLANK 的差異；(2) 熟練編寫 SUMIF/SUMIFS、COUNTIF/COUNTIFS 條件統計公式；(3) 掌握 ROUND、INT、MOD 與 RANK 排名函數。',
    points: [
      '<strong>三大計數函數必考差異</strong>：<code>COUNT(範圍)</code> <strong>只數數字</strong>（忽略文字與空白）；<code>COUNTA(範圍)</code> 數所有<strong>非空白儲存格</strong>（數字＋文字都數）；<code>COUNTBLANK(範圍)</code> 只數空白格。',
      '<strong>單條件統計（條件必須加雙引號！）</strong>：<code>=COUNTIF(A2:A50, "&gt;=60")</code>（數及格人數）；<code>=SUMIF(B2:B50, "6A", C2:C50)</code>（加總 6A 班的成績）。',
      '<strong>多條件統計（留意參數順序不同！）</strong>：<code>=COUNTIFS(範圍1, 條件1, 範圍2, 條件2)</code>；<strong><code>=SUMIFS(加總範圍, 條件範圍1, 條件1, 條件範圍2, 條件2)</code></strong>（⚠️ <code>SUMIFS</code> 的<strong>加總範圍放在最前面</strong>，與 <code>SUMIF</code> 相反！）。',
      '<strong>數值處理函數</strong>：<code>ROUND(3.456, 1)</code> → <code>3.5</code>（四捨五入至小數點後 1 位）；<code>INT(3.9)</code> → <code>3</code>、<strong><code>INT(-3.2)</code> → <code>-4</code>（無條件向下取整！）</strong>；<code>MOD(10, 3)</code> → <code>1</code>（求餘數）。',
      '<strong>排名函數 <code>RANK</code>（必鎖範圍！）</strong>：<code>=RANK(B2, $B$2:$B$40, 0)</code>（第 3 參數 <code>0</code> 或省略＝由大到小排，分數最高第 1 名；<code>1</code>＝由小到大排，例如跑步秒數最少第 1 名！）。'
    ],
    tables: [
      {
        title: 'SUMIF vs SUMIFS 語法陷阱對照',
        headers: ['函數', '語法順序', '範例（求 6A 班女生總分）'],
        rows: [
          ['<code>SUMIF</code>（單條件）', '<code>(條件範圍, 條件, [加總範圍])</code>', '<code>=SUMIF(B2:B40, "6A", D2:D40)</code>'],
          ['<code>SUMIFS</code>（多條件）', '<code>(<strong>加總範圍放最前</strong>, 條件範圍1, 條件1, ...)</code>', '<code>=SUMIFS(D2:D40, B2:B40, "6A", C2:C40, "F")</code>']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：<code>SUMIF</code> 與 <code>SUMIFS</code> 參數順序寫反！</strong> — <code>SUMIF</code> 加總範圍放最後；<code>SUMIFS</code> 加總範圍放<strong>第一個</strong>！',
      '<strong>陷阱 2：<code>RANK</code> 忘記鎖範圍或搞反 0 與 1</strong> — 排名表範圍一定要加 <code>$</code>（如 <code>$B$2:$B$40</code>）；分數高排第 1 用 <code>0</code>，百米賽跑時間短排第 1 用 <code>1</code>！'
    ],
    chant: 'COUNT 只數純數字，COUNTA 非空全部計；SUMIF 條件放前面，SUMIFS 加總擺第一；RANK 排名記得鎖範圍，分數用 0 賽跑用 1！',
    examples: [
      {
        q: '【例題 — COUNTIFS 與 RANK（3 分）】A2:A41 為學生姓名，B2:B41 為班別（如 "6A"），C2:C41 為 100 米跑秒數。(a) 寫公式計算 6A 班跑快於 13 秒的人數；(b) 在 D2 寫公式計算首位學生的全級名次（可向下拖曳）。',
        ms: '(a) <code>=COUNTIFS(B2:B41, "6A", C2:C41, "&lt;13")</code>（1.5 分）；(b) <code>=RANK(C2, $C$2:$C$41, 1)</code>（秒數越少名次越高用 1，且鎖定範圍，1.5 分）。'
      }
    ]
  },
  {
    id: 'A4.3',
    part: 'A',
    unit: 'A4 試算表與數據庫（核心重頭戲）',
    title: '試算表（三）：邏輯、文字與 VLOOKUP 查找王牌（5** 殺手題）',
    goal: '(1) 熟練編寫巢狀 IF 及 AND/OR/NOT 條件邏輯；(2) 掌握 LEFT / RIGHT / MID / LEN 文字切割；(3) 徹底攻克 VLOOKUP 精準（FALSE）與近似（TRUE）查找及 INDEX+MATCH。',
    interactive: 'a43-lab',
    points: [
      '<strong>邏輯函數</strong>：<code>=IF(條件, 真時傳回, 假時傳回)</code>。可配合 <code>AND(條件1, 條件2)</code>（全真才真）與 <code>OR(條件1, 條件2)</code>（一真即真）。多級分等用<strong>巢狀 IF</strong>（例如：<code>=IF(A2&gt;=80,"A",IF(A2&gt;=60,"B","C"))</code>）。',
      '<strong>文字函數 4 寶</strong>：假設 A1 為 <code>"HKDSE-2026"</code>：① <code>LEFT(A1, 5)</code> → <code>"HKDSE"</code>；② <code>RIGHT(A1, 4)</code> → <code>"2026"</code>；③ <code>MID(A1, 7, 4)</code>（從第 7 字起取 4 字）→ <code>"2026"</code>；④ <code>LEN(A1)</code> → <code>10</code>；字串拼接用 <code>&amp;</code>（如 <code>A1&amp;"班"</code>）。',
      '<strong>VLOOKUP 王牌語法（4 個參數一個不能漏！）</strong>：<code>=VLOOKUP(查找值, 查找表範圍, 傳回第幾欄, 匹配模式)</code>。',
      '<strong>VLOOKUP 兩大匹配模式（5** 必考！）</strong>：① <strong><code>FALSE</code>（或 <code>0</code>）＝精準匹配</strong>（查學號、產品編號，查找表無須排序，找不到出 <code>#N/A</code>）；② <strong><code>TRUE</code>（或 <code>1</code>）＝近似匹配</strong>（查分數等級表、稅率級距表，<strong>查找表第一欄必須按升序排列</strong>，找「小於或等於查找值的最大值」）。',
      '<strong>VLOOKUP 的局限與替代</strong>：VLOOKUP 的查找值<strong>必須位於查找表的最左邊第 1 欄</strong>（不能向左查）；若要任意方向查找，可用 <strong><code>INDEX(結果欄, MATCH(查找值, 查找欄, 0))</code></strong> 或現代函數 <strong><code>XLOOKUP</code></strong>。'
    ],
    tables: [
      {
        title: 'VLOOKUP FALSE（精準）vs TRUE（近似）必背對照',
        headers: ['模式', '第 4 參數', '第 1 欄須升序？', '典型考題場景'],
        rows: [
          ['<strong>精準匹配</strong>', '<code>FALSE</code> 或 <code>0</code>', '不需要', '用產品編號查單價、用學號查姓名'],
          ['<strong>近似匹配</strong>', '<code>TRUE</code> 或 <code>1</code>（或省略）', '<strong>必須升序！</strong>', '分數轉換等級（0→F, 50→C, 80→A）、運費重量級距']
        ]
      },
      {
        title: '⚖️ 跨單元必背對比：試算表（Excel）vs 數據庫（SQL）函數寫法與實例',
        headers: ['功能', '試算表（Excel，必加 = 與雙引號）', '數據庫（SQL，用欄位名與單引號）', '最易混淆提醒'],
        rows: [
          ['<strong>計數（只算數字 vs 非空）</strong>', '<code>=COUNT(A1:A3)</code> → 只數數字<br><code>=COUNTA(A1:A3)</code> → 數全部非空', '<code>COUNT(*)</code> → 數全部列<br><code>COUNT(SCORE)</code> → 數非 NULL（無 COUNTA）', 'SQL <code>COUNT(欄)</code> ≈ Excel <code>COUNTA</code>；Excel <code>COUNT</code> 只認數字'],
          ['<strong>計算字元長度</strong>', '<code>=LEN("S25001")</code> → <code>6</code>', '<code>CHAR_LENGTH(\'S25001\')</code> → <code>6</code>', 'Excel 寫 <code>LEN</code>；SQL 附表寫 <code>CHAR_LENGTH</code>'],
          ['<strong>找子字串位置</strong>', '<code>=FIND("@", A1)</code> → <code>4</code>', '<code>AT(\'@\', EMAIL)</code> → <code>4</code>', 'Excel 寫 <code>FIND</code> / <code>SEARCH</code>；SQL 附表寫 <code>AT</code>'],
          ['<strong>字元 ⇄ ASCII 碼</strong>', '<code>=CODE("A")</code> → <code>65</code><br><code>=CHAR(65)</code> → <code>"A"</code>', '<code>ASC(\'A\')</code> → <code>65</code><br><code>CHR(65)</code> → <code>\'A\'</code>', 'Excel 是 <code>CODE/CHAR</code>；SQL 是 <code>ASC/CHR</code>'],
          ['<strong>截取中間字串</strong>', '<code>=MID(A1, 2, 2)</code> → <code>"25"</code>', '<code>SUBSTRING(SID, 2, 2)</code> 或 <code>MID(SID, 2, 2)</code>', '兩邊皆從<strong>第 1 位</strong>開始數（不是 0！）'],
          ['<strong>四捨五入 / 取整</strong>', '<code>=ROUND(A1, 1)</code> / <code>=INT(85.9)</code> → <code>85</code>', '<code>ROUND(SCORE, 1)</code> / <code>INT(85.9)</code> → <code>85</code>', '同名同用法，<code>INT</code> 直接截去小數'],
          ['<strong>轉大小寫 / 去頭尾空格</strong>', '<code>=UPPER(A1)</code> / <code>=TRIM(A1)</code>', '<code>UPPER(NAME)</code> / <code>TRIM(NAME)</code>', '同名同用法'],
          ['<strong>提取年份 / 月份</strong>', '<code>=YEAR(A1)</code> / <code>=MONTH(A1)</code>', '<code>YEAR(LDATE)</code> / <code>MONTH(LDATE)</code>', '括號內：Excel 放<strong>儲存格</strong>，SQL 放<strong>欄位名</strong>']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：VLOOKUP 查找表忘記加 <code>$</code> 絕對參照！</strong> — 向下拖公式時，查找表範圍（如 <code>$F$2:$H$10</code>）一定要加 <code>$</code> 鎖死，否則表格往下移就會大量出現 <code>#N/A</code>！',
      '<strong>陷阱 2：查精準編號卻忘寫第 4 參數 <code>FALSE</code></strong> — 省略第 4 參數預設是 <code>TRUE</code>（近似查找），會傳回完全錯誤的資料！'
    ],
    chant: 'VLOOKUP 四個參數要記牢：找誰、哪張表（必加鎖）、第幾欄、精準 FALSE 近似 TRUE；近似查找第一欄，一定要按升序排！',
    examples: [
      {
        q: '【例題 — VLOOKUP 近似查找（2 分）】分數等級表位於 F2:G6（F 欄為升序下限 0, 50, 65, 80, 90；G 欄為等級 F, D, C, B, A）。在 C2 寫公式將 B2 分數轉成等級並可向下複製。',
        ms: '<code>=VLOOKUP(B2, $F$2:$G$6, 2, TRUE)</code>（鎖定範圍 1 分；第 3 參數 <code>2</code> 及近似模式 <code>TRUE</code> 1 分）。'
      }
    ]
  },
  {
    id: 'A4.4',
    part: 'A',
    unit: 'A4 試算表與數據庫（核心重頭戲）',
    title: '試算表（四）：排序、篩選、樞紐分析表（Pivot Table）、假設分析與圖表',
    goal: '(1) 區分排序（Sorting）與篩選（Filtering）；(2) 掌握樞紐分析表（Pivot Table）與假設分析（What-if / Goal Seek）的應用；(3) 為不同數據精準選擇圖表類型。',
    points: [
      '<strong>多層排序（Multi-level Sorting）</strong>：先按主要鍵（Primary Key，如「班別」升序）排序，同班內再按次要鍵（Secondary Key，如「總分」降序）排序。',
      '<strong>篩選（Filtering）</strong>：只<strong>暫時隱藏</strong>不符合條件的紀錄（資料沒有被刪除！），方便聚焦檢視特定子集。',
      '<strong>樞紐分析表（Pivot Table）</strong>：無須手寫複雜公式，即可透過拖放欄位，快速對大量原始數據進行<strong>多維度交叉匯總、分組統計（總和／平均／計數）與動態分析</strong>。',
      '<strong>假設分析（What-if Analysis）與目標搜尋（Goal Seek）</strong>：更改輸入變數（如加價 10%）立即觀察利潤變化；<strong>目標搜尋（Goal Seek）</strong>則反向推算「要達到目標利潤 $50,000，單價需定為多少？」。'
    ],
    tables: [
      {
        title: 'DSE 必背四大圖表選擇指南',
        headers: ['圖表類型', '最適合展示的數據關係', '例子'],
        rows: [
          ['<strong>棒形圖 / 柱狀圖（Bar / Column）</strong>', '<strong>比較不同類別</strong>之間的數值大小', '比較 6A、6B、6C 各班平均分'],
          ['<strong>折線圖（Line Chart）</strong>', '展示數據隨<strong>時間變化的趨勢（Trend）</strong>', '過去 12 個月氣溫或銷售額走勢'],
          ['<strong>圓形圖（Pie Chart）</strong>', '展示各部分佔<strong>整體的百分比／比例（100%）</strong>', '各項開支佔總預算的百分比'],
          ['<strong>散佈圖（Scatter Plot）</strong>', '展示<strong>兩個連續數值變數之間的相關性</strong>', '溫習時數與考試分數的關係']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：用折線圖比較「無時間順序的類別」</strong> — 比較各班平均分要用<strong>棒形圖</strong>，只有隨時間推移的趨勢才用<strong>折線圖</strong>！'
    ],
    chant: '類別比較棒形圖，時間趨勢折線圖，比例佔比圓形圖，兩數相關散佈圖；大量數據要匯總，樞紐分析最輕鬆！',
    examples: [
      {
        q: '【例題 — 樞紐分析表與圖表（2 分）】連鎖店有 10,000 筆銷售紀錄（含分店、月份、產品類別、金額）。(a) 哪項試算表工具可最快速統計「各分店在每月的銷售總額」？(b) 要呈現其中一間分店全年 12 個月的銷售趨勢，應選哪種圖表？',
        ms: '(a) <strong>樞紐分析表（Pivot Table）</strong>（1 分）；(b) <strong>折線圖（Line Chart）</strong>，因最適合展示隨時間變化的趨勢（1 分）。'
      }
    ]
  },
  {
    id: 'A4.5',
    part: 'A',
    unit: 'A4 試算表與數據庫（核心重頭戲）',
    title: '數據庫基礎：主鍵（PK）、外鍵（FK）、關聯式數據庫與資料完整性',
    goal: '(1) 掌握數據庫層級（位元→字元→欄位→紀錄→資料表→數據庫）；(2) 精準區分主鍵、候選鍵、複合鍵與外鍵；(3) 理解關聯式數據庫減少資料冗餘與維護參照完整性的優勢。',
    points: [
      '<strong>數據庫組織層級（由小到大）</strong>：欄位（Field / Attribute，直欄）→ 紀錄（Record / Tuple，橫列）→ 資料表（Table）→ 數據庫（Database）。',
      '<strong>主鍵（Primary Key, PK）兩大條件</strong>：① <strong>唯一性（Unique）</strong>（不可重複）；② <strong>不可為空值（NOT NULL）</strong>。若單一欄位無法唯一識別，可把兩個或以上欄位合組為<strong>複合主鍵（Composite Primary Key）</strong>（如 <code>學生編號 + 科目編號</code>）。',
      '<strong>外鍵（Foreign Key, FK）與參照完整性（Referential Integrity）</strong>：外鍵是某表中用來指向另一張表「主鍵」的欄位，藉此建立一對多關聯。<strong>參照完整性</strong>確保外鍵的值必須在主表的主鍵中真實存在（防止出現「孤兒紀錄」，例如刪除仍有借書紀錄的會員時系統會阻止）。',
      '<strong>關聯式數據庫優點（比對單一平面表）</strong>：大幅減少<strong>資料冗餘（Data Redundancy）</strong>、節省儲存空間、避免<strong>資料不一致（Data Inconsistency）</strong>（更新電話只需改主表一次！）。'
    ],
    tables: [
      {
        title: '常見數據庫資料類型（Data Types）',
        headers: ['資料類型', '用途與例子', '必考陷阱'],
        rows: [
          ['文字（Text / VARCHAR）', '姓名、地址、<strong>電話號碼、身份證、郵遞區號</strong>', '⚠️ <strong>電話號碼必須用文字型</strong>（因不作加減運算且須保留開頭 0）！'],
          ['整數 / 實數（INT / FLOAT）', '年齡、庫存量、價錢、分數', '只用於需要數學運算的數值'],
          ['布林（Boolean）', '真/假（True/False），如是否已繳費', '只佔極小空間'],
          ['日期（Date）', '出生日期、借書日期', '支援日期先後比較與天數計算']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：用「學生姓名」做主鍵！</strong> — 錯！學生可能同名同姓（不唯一），必須用<strong>學生編號（StudentID）</strong>做主鍵！',
      '<strong>陷阱 2：用數字型（Integer）儲存電話號碼！</strong> — 錯！電話號碼不會拿來做加減乘除，且數字型會自動刪掉開頭的 0，必須用<strong>文字型（Text / VARCHAR）</strong>！'
    ],
    chant: '主鍵唯一不為空，外鍵連表保完整；電話不用數字存，文字保留開頭零；分表關聯少冗餘，改一處就全一致！',
    examples: [
      {
        q: '【例題 — 電話號碼資料類型與外鍵（2 分）】在圖書館數據庫中，(a) 解釋為何會員「電話號碼」應設為文字型而非整數型；(b) 解釋借閱表中的 MemberID 外鍵如何維持參照完整性。',
        ms: '(a) 電話號碼無須進行算術運算，且文字型可保留前導零（如 00852）或連字號（1 分）；(b) 確保借閱表輸入的 MemberID 必先存在於會員表的主鍵中，防止為不存在的會員建立借書紀錄（1 分）。'
      }
    ]
  },
  {
    id: 'A4.6',
    part: 'A',
    unit: 'A4 試算表與數據庫（核心重頭戲）',
    title: 'SQL 完整查詢（SELECT / WHERE / GROUP BY / HAVING / JOIN）',
    goal: '(1) 熟背 SQL 基本查詢語法與萬用字元 LIKE；(2) 徹底區分 WHERE 與 HAVING；(3) 掌握 GROUP BY 聚合統計與多表 INNER JOIN 連接查詢。',
    points: [
      '<strong>SQL 關鍵字書寫順序（必背！）</strong>：<code>SELECT</code> → <code>FROM</code> → <code>WHERE</code> → <code>GROUP BY</code> → <code>HAVING</code> → <code>ORDER BY</code>。',
      '<strong>萬用字元 <code>LIKE</code></strong>：<code>%</code> 代表<strong>零個或多個任意字元</strong>（如 <code>WHERE name LIKE "Chan%"</code> 找姓陳的）；<code>_</code> 代表<strong>剛好一個任意字元</strong>。',
      '<strong>五大聚合函數</strong>：<code>COUNT(*)</code>（計數）、<code>SUM()</code>（總和）、<code>AVG()</code>（平均）、<code>MAX()</code>（最大）、<code>MIN()</code>（最小）。去重用 <code>SELECT DISTINCT class FROM student</code>。',
      '<strong>WHERE vs HAVING（5** 必考區分！）</strong>：<strong><code>WHERE</code> 在分組（GROUP BY）前</strong>過濾單筆紀錄，<strong>不能使用聚合函數</strong>；<strong><code>HAVING</code> 在分組後</strong>過濾分組結果，<strong>專門配合聚合函數</strong>（如 <code>HAVING AVG(score) &gt;= 70</code>）。'
    ],
    code: `-- 1. 基礎篩選與排序
SELECT name, score
FROM student
WHERE class = '6A' AND score BETWEEN 60 AND 100
ORDER BY score DESC, name ASC;

-- 2. 分組統計 + HAVING（找出平均分 >= 75 的班別）
SELECT class, COUNT(*) AS num_students, AVG(score) AS avg_score
FROM student
GROUP BY class
HAVING AVG(score) >= 75;

-- 3. 多表連接（INNER JOIN）
SELECT student.name, borrow.book_title
FROM student INNER JOIN borrow
  ON student.sid = borrow.sid
WHERE borrow.returned = FALSE;`,
    tables: [
      {
        title: 'WHERE vs HAVING 速查表',
        headers: ['比較項目', 'WHERE', 'HAVING'],
        rows: [
          ['執行時機', '<strong>分組前</strong>過濾個別紀錄', '<strong>分組後</strong>過濾分組統計結果'],
          ['能否用 AVG / COUNT？', '❌ <strong>不可以！</strong>', '✅ <strong>專門配合聚合函數使用</strong>']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：在 WHERE 裡面寫聚合函數（如 <code>WHERE AVG(score) > 70</code>）</strong> — 必錯！聚合函數條件一定要放在 <strong><code>HAVING</code></strong>！',
      '<strong>陷阱 2：多表查詢忘記寫連接條件（<code>ON a.id = b.id</code>）</strong> — 漏寫連接條件會產生笛卡兒積（Cartesian Product），導致紀錄數暴增為兩表相乘！'
    ],
    chant: 'SQL 順序不能亂：SELECT、FROM、WHERE、GROUP BY、HAVING 再 ORDER BY；WHERE 濾分組前，HAVING 濾聚合後；多表連接不忘 ON！',
    examples: [
      {
        q: '【例題 — SQL GROUP BY + HAVING（3 分）】資料表 exam(sid, class, score) 儲存成績。寫出一句 SQL 列出每班人數多於 30 人的「班別」及「該班最高分」，並按最高分由高至低排列。',
        ms: '<code>SELECT class, MAX(score) FROM exam GROUP BY class HAVING COUNT(*) &gt; 30 ORDER BY MAX(score) DESC;</code>（SELECT/FROM 1 分；GROUP BY + HAVING 1 分；ORDER BY DESC 1 分）。'
      }
    ]
  }
];

window.CORE_A_FLASHCARDS = [
  { unit: 'A1.1', part: 'A', q: '【A1.1】什麼是 GIGO（Garbage In, Garbage Out）？', a: '「垃圾進，垃圾出」：即使電腦程式完全正確，若輸入錯誤或不準確的原始數據，輸出的資訊結果必然錯誤。' },
  { unit: 'A2.1', part: 'A', q: '【A2.1】數據驗證（Validation）與數據核對（Verification）最核心的分別？', a: '<strong>驗證（Validation）</strong>由電腦自動檢查數據是否<strong>合理</strong>（如範圍、長度、格式、校驗碼）；<strong>核對（Verification）</strong>確保輸入與原稿<strong>一致</strong>（雙重輸入、人工校對）。' },
  { unit: 'A2.1', part: 'A', q: '【A2.1】校驗數位（Check Digit）專門偵測哪兩種人手輸入錯誤？', a: '① <strong>轉錄錯誤</strong>（打錯單一數字）；② <strong>換位錯誤</strong>（相鄰兩位數字順序對調）。' },
  { unit: 'A3.1', part: 'A', q: '【A3.1】8-bit 二補碼（Two\'s Complement）可表示的整數範圍是多少？如何判斷溢位？', a: '範圍：<strong><code>-128</code> 至 <code>+127</code></strong>。<br>溢位判斷：<strong>兩個同號數相加卻得出異號結果</strong>（正+正=負，或負+負=正）即發生溢位！' },
  { unit: 'A3.2', part: 'A', q: '【A3.2】為什麼現代網頁與系統普遍採用 Unicode（UTF-8）而非 Big5 或 GB？', a: 'Unicode 統一涵蓋全球所有語言與 Emoji，徹底解決簡繁體共存亂碼問題；且 UTF-8 採 1–4 Bytes 可變長度，英文只佔 1 Byte 向下相容 ASCII。' },
  { unit: 'A4.1', part: 'A', q: '【A4.1】Excel 錯誤訊息 #DIV/0!、#NAME?、#VALUE!、#REF!、#N/A、### 各代表什麼？', a: '<code>#DIV/0!</code> 除以零；<code>#NAME?</code> 函數拼錯；<code>#VALUE!</code> 資料類型錯；<code>#REF!</code> 參照格被刪；<code>#N/A</code> 查找不到；<code>###</code> 欄寬不足（非公式錯）。' },
  { unit: 'A4.2', part: 'A', q: '【A4.2】SUMIF 與 SUMIFS 的參數順序有什麼必考陷阱？', a: '<code>SUMIF(條件範圍, 條件, 加總範圍)</code> 加總範圍放<strong>最後</strong>；<br><code>SUMIFS(加總範圍, 條件範圍1, 條件1, ...)</code> 加總範圍放<strong>最前面</strong>！' },
  { unit: 'A4.3', part: 'A', q: '【A4.3】VLOOKUP 第 4 參數 FALSE 與 TRUE 的分別？', a: '<strong><code>FALSE</code>（0）</strong>＝精準匹配（不須排序，找不到出 #N/A）；<br><strong><code>TRUE</code>（1）</strong>＝近似匹配（<strong>查找表第 1 欄必須升序排列</strong>，適合分數分等）。' },
  { unit: 'A4.5', part: 'A', q: '【A4.5】為什麼數據庫中「電話號碼」應該用文字型（Text）而不是整數型（Integer）？', a: '① 電話號碼無須進行加減乘除算術運算；② 文字型可保留開頭的 <code>0</code>（如國際字頭）及連字號。' },
  { unit: 'A4.6', part: 'A', q: '【A4.6】SQL 中 WHERE 與 HAVING 的核心分別？', a: '<strong><code>WHERE</code></strong> 在 <code>GROUP BY</code> 分組前過濾個別紀錄（不能用聚合函數）；<strong><code>HAVING</code></strong> 在分組後過濾分組結果（專門配合 <code>COUNT/AVG/SUM</code>）。' }
];

window.CORE_A_QUIZ = [
  {
    id: 'QA1', part: 'A', tag: 'A2.1 數據控制',
    q: '某網站註冊時要求用戶輸入兩次密碼以確認沒有打錯。這項控制措施屬於哪一種？',
    opts: ['A. 存在檢查（Presence Check）', 'B. 格式檢查（Format Check）', 'C. 數據核對（Data Verification — 雙重輸入）', 'D. 校驗數位（Check Digit）'],
    ans: 2,
    exp: '輸入兩次資料由系統比對一致性屬於<strong>數據核對（Data Verification — Double Entry）</strong>，而非驗證（Validation）。'
  },
  {
    id: 'QA2', part: 'A', tag: 'A3.1 二補碼溢位',
    q: '在 8-bit 二補碼（Two\'s Complement）系統中，以下哪一項加法運算會發生溢位（Overflow）？',
    opts: ['A. (-10) + (+20)', 'B. (+70) + (+80)', 'C. (-50) + (+50)', 'D. (+100) + (-120)'],
    ans: 1,
    exp: '8-bit 二補碼範圍為 <code>-128</code> 至 <code>+127</code>。<code>(+70) + (+80) = +150</code> 超出 +127 上限（兩正數相加變負），發生溢位；一正一負相加絕不溢位。'
  },
  {
    id: 'QA3', part: 'A', tag: 'A3.2 多媒體計算',
    q: '一張 1000 × 800 像素、色彩深度為 24-bit 的無壓縮點陣圖，其檔案大小是多少 Bytes？',
    opts: ['A. 800,000 Bytes', 'B. 2,400,000 Bytes', 'C. 19,200,000 Bytes', 'D. 3,200,000 Bytes'],
    ans: 1,
    exp: '<code>1000 × 800 × 24 ÷ 8 = 1000 × 800 × 3 = 2,400,000 Bytes</code>（24-bit 即每像素佔 3 Bytes）。'
  },
  {
    id: 'QA4', part: 'A', tag: 'A4.1 試算表參照',
    q: '儲存格 B2 的公式為 =$A2*B$1，將 B2 複製到 D5 後，D5 的公式會變成什麼？',
    opts: ['A. =$A5*D$1', 'B. =$C5*D$4', 'C. =$A2*D$1', 'D. =$A5*B$1'],
    ans: 0,
    exp: '由 B2 到 D5（向右移 2 欄、向下移 3 列）：<code>$A2</code> 鎖欄不鎖列變 <code>$A5</code>；<code>B$1</code> 鎖列不鎖欄變 <code>D$1</code>。'
  },
  {
    id: 'QA5', part: 'A', tag: 'A4.1 試算表錯誤',
    q: '小美在 Excel 輸入公式後儲存格顯示 #NAME?，最可能的原因是什麼？',
    opts: ['A. 欄寬不足以顯示數字', 'B. 公式試圖除以零', 'C. 函數名稱拼寫錯誤（如把 AVERAGE 寫成 AVARAGE）', 'D. 引用的儲存格已被刪除'],
    ans: 2,
    exp: '<code>#NAME?</code> 代表 Excel 無法識別名稱，最常見原因是函數拼錯或文字未加雙引號。'
  },
  {
    id: 'QA6', part: 'A', tag: 'A4.2 試算表函數',
    q: '要計算「6A 班且分數達 80 分或以上」的學生總分（B 欄為班別，C 欄為分數），以下哪條公式語法正確？',
    opts: ['A. =SUMIFS(B2:B40, "6A", C2:C40, ">=80", C2:C40)', 'B. =SUMIFS(C2:C40, B2:B40, "6A", C2:C40, ">=80")', 'C. =SUMIF(B2:B40, "6A", C2:C40, ">=80")', 'D. =COUNTIFS(C2:C40, B2:B40, "6A")'],
    ans: 1,
    exp: '<code>SUMIFS</code> 的<strong>加總範圍（C2:C40）必須放在最前面</strong>，後面再成對列出條件範圍與條件！'
  },
  {
    id: 'QA7', part: 'A', tag: 'A4.3 VLOOKUP',
    q: '使用 =VLOOKUP(A2, $E$2:$F$10, 2, TRUE) 進行分數等級轉換時，對查找表 $E$2:$F$10 有什麼強制要求？',
    opts: ['A. F 欄必須按降序排列', 'B. E 欄（第一欄）必須按升序排列', 'C. 查找表不能包含任何數字', 'D. 必須完全精準匹配，否則出 #N/A'],
    ans: 1,
    exp: 'VLOOKUP 第 4 參數為 <code>TRUE</code>（近似查找）時，查找表的<strong>第一欄（E 欄）必須按升序排列</strong>。'
  },
  {
    id: 'QA8', part: 'A', tag: 'A4.6 SQL 查詢',
    q: '要從成績表選出「平均分高於 75 分的班別」，以下哪句 SQL 語法正確？',
    opts: ['A. SELECT class FROM exam WHERE AVG(score) > 75 GROUP BY class;', 'B. SELECT class FROM exam GROUP BY class HAVING AVG(score) > 75;', 'C. SELECT class FROM exam HAVING AVG(score) > 75;', 'D. SELECT class FROM exam ORDER BY AVG(score) > 75;'],
    ans: 1,
    exp: '聚合函數 <code>AVG(score)</code> 的篩選條件不能寫在 <code>WHERE</code>，必須放在 <code>GROUP BY</code> 之後的 <strong><code>HAVING</code></strong> 子句中！'
  }
];
