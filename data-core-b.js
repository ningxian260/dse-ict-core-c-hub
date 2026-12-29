// HKDSE ICT 必修 B（電腦系統基礎）完整 5** 課程資料（全繁體中文・標準普通話口訣）
window.CORE_B_CHAPTERS = [
  {
    id: 'B1.1',
    part: 'B',
    unit: 'B1 電腦系統硬體',
    title: '電腦硬體架構、中央處理器（CPU）五大暫存器與系統匯流排',
    goal: '(1) 掌握馮・諾伊曼架構與 CPU 內部三大核心部件（ALU / CU / Registers）；(2) 熟背 5 個必考暫存器的分工；(3) 區分數據、位址與控制匯流排。',
    points: [
      '<strong>CPU 三大組成</strong>：① <strong>控制單元（CU, Control Unit）</strong>：指揮官，負責提取、解碼指令並發出控制訊號協調各部件；② <strong>算術及邏輯單元（ALU）</strong>：計算機，執行加減乘除算術運算及大小比較（AND/OR/NOT）邏輯運算；③ <strong>暫存器（Registers）</strong>：CPU 內部極高速微型儲存空間。',
      '<strong>三大系統匯流排（System Bus）</strong>：① <strong>數據匯流排（Data Bus，雙向）</strong>：傳送數據與指令（寬度如 64-bit 決定每次傳輸量）；② <strong>位址匯流排（Address Bus，單向，由 CPU 到記憶體）</strong>：傳送記憶體位址（寬度 n-bit 決定最大可定址空間 <code>2^n</code>）；③ <strong>控制匯流排（Control Bus，雙向）</strong>：傳送讀/寫控制訊號與時脈訊號。'
    ],
    tables: [
      {
        title: 'CPU 五大必背暫存器（Registers）',
        headers: ['暫存器', '英文全稱', '核心功能（Marking Scheme 關鍵詞）'],
        rows: [
          ['<strong>PC</strong>', 'Program Counter（程式計數器）', '儲存<strong>下一條</strong>待執行指令的記憶體位址'],
          ['<strong>MAR</strong>', 'Memory Address Register', '儲存 CPU 當前要讀取或寫入的<strong>記憶體位址</strong>'],
          ['<strong>MDR</strong>', 'Memory Data Register', '暫存剛從記憶體讀出、或準備寫入記憶體的<strong>數據／指令</strong>'],
          ['<strong>IR</strong>', 'Instruction Register（指令暫存器）', '儲存<strong>目前正在解碼及執行</strong>的指令'],
          ['<strong>ACC</strong>', 'Accumulator（累加器）', '暫存 <strong>ALU</strong> 運算的中間及最終結果']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：搞反 PC 與 IR</strong> — <strong>PC</strong> 記的是「<strong>下一條</strong>指令的位址」；<strong>IR</strong> 存的是「<strong>當前正在執行</strong>的指令內容」！',
      '<strong>陷阱 2：忘記位址匯流排是單向的</strong> — 位址永遠只由 CPU 發往記憶體／I/O（單向）；數據匯流排則是雙向！'
    ],
    chant: 'CU 指揮 ALU 算，五大暫存各司職：PC 指下條、MAR 存地址、MDR 存數據、IR 放當前、ACC 存結果；位址匯流排單向走，數據控制雙向流！',
    examples: [
      {
        q: '【例題 — 暫存器與匯流排（2 分）】CPU 從主記憶體讀取指令時，(a) 哪個暫存器負責保存該指令的記憶體位址？(b) 該位址經哪一條系統匯流排傳送至主記憶體？',
        ms: '(a) <strong>記憶體位址暫存器（MAR）</strong>（1 分）；(b) <strong>位址匯流排（Address Bus）</strong>（1 分）。'
      }
    ]
  },
  {
    id: 'B1.2',
    part: 'B',
    unit: 'B1 電腦系統硬體',
    title: '機器周期（Fetch-Decode-Execute）與影響 CPU 效能的因素',
    goal: '(1) 熟背機器周期 3 大步驟（連暫存器互動）；(2) 掌握影響 CPU 效能的 4 大關鍵因素（時脈頻率、多核心、快取、字長）。',
    points: [
      '<strong>機器周期（Machine Cycle）三部曲（5** 必考大題！）</strong>：① <strong>提取（Fetch）</strong>：CU 將 PC 的位址複製到 MAR，經位址匯流排從 RAM 讀取指令至 MDR 再送入 IR，同時 <strong>PC 自動遞增</strong>指向下一條指令；② <strong>解碼（Decode）</strong>：CU 分析 IR 內的指令，識別操作碼與運算元；③ <strong>執行（Execute）</strong>：CU 發出控制訊號，由 ALU 執行運算並將結果存入 ACC 或寫回 RAM。',
      '<strong>影響 CPU 效能四大因素</strong>：① <strong>時脈頻率（Clock Rate, GHz）</strong>：每秒執行的周期數，越高越快；② <strong>多核心（Multi-core）</strong>：多個獨立核心可同時平行處理多項工作（多工效能大增）；③ <strong>快取記憶體（Cache）</strong>：容量越大，減少存取慢速 RAM 的次數；④ <strong>字長（Word Size，如 64-bit）</strong>：CPU 單次可處理的位元數越多，效能越高。'
    ],
    tables: [
      {
        title: '影響 CPU 效能四大因素速查',
        headers: ['因素', '對效能的影響', '注意事項'],
        rows: [
          ['時脈頻率（如 3.6 GHz）', '每秒執行更多機器周期，單執行緒速度更快', '耗電與發熱亦隨之增加'],
          ['核心數目（雙核/八核）', '支援<strong>平行處理（Parallel Processing）</strong>，大幅提升多工與剪片效能', '若軟件未支援多執行緒，提升幅度有限'],
          ['快取（L1/L2/L3 Cache）', '預存常用指令與數據，大幅縮短等待 RAM 的時間', 'SRAM 造價高，容量通常為數 MB'],
          ['字長（Word Size）', '64-bit CPU 每次可處理 64 位元數據並支援超過 4 GB RAM', '32-bit 系統最多僅支援約 4 GB RAM']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：答機器周期漏寫「PC 自動遞增」</strong> — 在 Fetch 步驟中，一旦把指令位址送往 MAR，PC 就會自動加 1 指向下一條指令，寫出來最穩拿滿分！'
    ],
    chant: '機器周期三步走：提取（Fetch）PC 增，解碼（Decode）CU 譯，執行（Execute）ALU 算；要看 CPU 快不快：頻率、核心、快取、字長四兄弟！',
    examples: [
      {
        q: '【例題 — 多核心 CPU 優勢（2 分）】剪片師把舊電腦由雙核心升級至八核心 CPU，但時脈頻率相同。解釋為何剪片匯出速度仍大幅提升。',
        ms: '八核心 CPU 具備更多獨立運算核心，可同時進行<strong>平行處理（Parallel Processing）</strong>（1 分），將影片渲染任務拆分成多個執行緒同時運算，大幅縮短總處理時間（1 分）。'
      }
    ]
  },
  {
    id: 'B1.3',
    part: 'B',
    unit: 'B1 電腦系統硬體',
    title: '主記憶體（RAM / ROM）、快取（Cache）與虛擬記憶體（Virtual Memory）',
    goal: '(1) 精準比較 RAM 與 ROM；(2) 理解記憶體階層（暫存器 > Cache > RAM > SSD/HDD）；(3) 徹底掌握虛擬記憶體運作與「系統顛簸（Thrashing）」問題。',
    points: [
      '<strong>記憶體階層（由最快/最貴/最小 → 最慢/最便宜/最大）</strong>：<code>CPU 暫存器 → 快取（Cache / SRAM）→ 主記憶體（RAM / DRAM）→ 輔助儲存（SSD / HDD）</code>。',
      '<strong>快取記憶體（Cache）作用</strong>：位於 CPU 與較慢的主記憶體（RAM）之間的高速 SRAM，暫存 CPU <strong>最常存取的指令與數據</strong>，減少 CPU 閒置等待時間。',
      '<strong>虛擬記憶體（Virtual Memory）</strong>：當 RAM 容量不足以同時容納所有開啟中的程式時，作業系統借用部分<strong>硬碟／SSD 空間</strong>充當臨時 RAM，把暫時不用的數據「換出（Page Out）」，需要時再「換入（Page In）」。',
      '<strong>虛擬記憶體缺點</strong>：由於硬碟讀寫速度遠慢於 RAM，若 RAM 嚴重不足導致頻繁換頁，會令系統極度卡頓（稱為<strong>系統顛簸 Thrashing</strong>），根本解決方法是<strong>加裝實體 RAM</strong>！'
    ],
    tables: [
      {
        title: 'RAM vs ROM 5** 必背對照',
        headers: ['比較項目', 'RAM（隨機存取記憶體）', 'ROM（唯讀記憶體）'],
        rows: [
          ['揮發性（Volatility）', '<strong>揮發性（Volatile）</strong>：斷電後資料立即消失', '<strong>非揮發性（Non-volatile）</strong>：斷電後資料永久保留'],
          ['讀寫權限', '可高速讀取及寫入', '通常只供讀取（韌體更新除外）'],
          ['主要用途', '存放<strong>正在執行的作業系統、應用程式及開啟中檔案</strong>', '存放開機啟動程式 <strong>BIOS / UEFI</strong> 及系統韌體']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：以為「增加虛擬記憶體」可以讓電腦變快！</strong> — 錯！虛擬記憶體只解決「RAM 不夠開程式」的問題，反而因為硬碟比 RAM 慢得多而拖慢速度；要真正提速應<strong>增加實體 RAM</strong>！'
    ],
    chant: 'RAM 斷電清空跑程式，ROM 斷電保留存開機；快取夾在 CPU 與 RAM 間提速；虛擬記憶體借硬碟救急，頻繁換頁反卡頓！',
    examples: [
      {
        q: '【例題 — 虛擬記憶體（2 分）】某電腦只有 4 GB RAM，同時開啟大量網頁分頁及剪片軟件時未有閃退，但操作極度緩慢且硬碟燈長亮。解釋原因並提出一個硬體升級建議。',
        ms: '因實體 RAM 不足，作業系統啟用了<strong>虛擬記憶體</strong>，頻繁將數據在 RAM 與速度較慢的硬碟之間換入換出，導致效能大跌（1 分）。建議<strong>增加實體 RAM 容量</strong>（如升至 16 GB）（1 分）。'
      }
    ]
  },
  {
    id: 'B1.4',
    part: 'B',
    unit: 'B1 電腦系統硬體',
    title: '輔助儲存裝置（HDD vs SSD 必考比較、光碟、磁帶與雲端）',
    goal: '(1) 徹底掌握 SSD（固態硬碟）與 HDD（傳統機械硬碟）的 6 大比較；(2) 了解磁帶、光碟與雲端儲存的適用場景。',
    points: [
      '<strong>為何需要輔助儲存（Secondary Storage）？</strong>：因為 RAM 屬揮發性（斷電資料消失）且每 GB 成本昂貴，必須靠非揮發性的輔助儲存長期保存作業系統、軟件及用戶檔案。',
      '<strong>磁帶（Magnetic Tape）</strong>：容量大、每 GB 成本極低、適合大型企業長期<strong>異地歸檔與備份</strong>，但只支援<strong>順序存取</strong>，隨機讀取極慢。'
    ],
    tables: [
      {
        title: 'SSD（固態硬碟）vs HDD（傳統機械硬碟）5** 年年必考！',
        headers: ['比較項目', '固態硬碟（SSD）', '傳統機械硬碟（HDD）'],
        rows: [
          ['運作原理', '快閃記憶體晶片（Flash Memory），<strong>無任何機械移動部件</strong>', '高速旋轉磁碟片＋機械讀寫磁頭'],
          ['讀寫速度', '<strong>極快</strong>（開機與載入程式只需數秒）', '較慢（受磁頭尋道與轉速限制）'],
          ['防震與耐用', '<strong>防震極強</strong>、靜音、省電、輕巧（適合手提電腦）', '怕震動撞擊（易損壞磁頭刮花碟片）、有噪音'],
          ['每 GB 成本與容量', '每 GB 價格較高', '<strong>每 GB 價格較便宜</strong>，適合低成本海量冷資料儲存']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：對 SSD 執行「磁碟重組（Defragmentation）」！</strong> — <strong>千萬不要！</strong>磁碟重組只對有機械磁頭的 <strong>HDD</strong> 有效；對 SSD 做磁碟重組不僅不會加速，還會白白消耗快閃記憶體寫入壽命！'
    ],
    chant: 'SSD 無機械部件：極快、防震、省電又靜音，就是每 GB 貴一點；HDD 便宜容量大，怕摔較慢要重組！',
    examples: [
      {
        q: '【例題 — 手提電腦選 SSD（2 分）】解釋為何現代手提電腦普遍採用 SSD 而非 HDD 作為系統碟。（舉出兩個原因）',
        ms: '(1) SSD 沒有機械移動部件，<strong>防震能力極強</strong>且耗電量低，適合經常攜帶外出的手提電腦（1 分）；(2) SSD 讀寫速度遠高於 HDD，可大幅縮短開機及啟動應用程式時間（1 分）。'
      }
    ]
  },
  {
    id: 'B1.5',
    part: 'B',
    unit: 'B1 電腦系統硬體',
    title: '輸入輸出裝置（I/O）與自動化數據收集（OCR / OMR / 條碼 / RFID）',
    goal: '(1) 精準區分 OCR、OMR、條碼、QR Code 與 RFID/NFC 的原理與應用場景；(2) 比較噴墨印表機、雷射印表機與 3D 印表機。',
    points: [
      '<strong>自動化數據收集（Automatic Data Capture）好處</strong>：比人手打字<strong>速度極快</strong>且大幅<strong>減少人為輸入錯誤</strong>！',
      '<strong>印表機比較</strong>：<strong>噴墨（Inkjet）</strong>機身便宜、適合印少量彩色相片，但墨盒貴、速度慢；<strong>雷射（Laser）</strong>印速極快、每頁碳粉成本低、文字銳利，適合辦公室大量列印。'
    ],
    tables: [
      {
        title: '五大自動化數據收集技術 5** 必背對照',
        headers: ['技術', '原理與特點', '典型應用場景'],
        rows: [
          ['<strong>OMR（光學標記閱讀）</strong>', '偵測紙上特定格子的塗黑鉛筆印記（<strong>極快、極準</strong>）', 'DSE 多項選擇題（MC）答題紙、六合彩彩票'],
          ['<strong>OCR（光學字元辨識）</strong>', '掃描印刷或手寫文字並轉成可編輯文字檔', '掃描護照／身份證、車牌自動識別、文件數碼化'],
          ['<strong>條碼（Barcode）</strong>', '黑白直條紋（一維），須<strong>對準視線（Line-of-sight）</strong>逐件掃描', '超市結帳（配合 POS 系統即時更新庫存）、圖書館'],
          ['<strong>QR Code（二維碼）</strong>', '二維黑白方陣，<strong>容量遠大於傳統條碼</strong>，支援容錯', '電子支付（PayMe/Alipay）、餐廳點餐、網址連結'],
          ['<strong>RFID / NFC</strong>', '透過<strong>無線電波</strong>讀取晶片，<strong>無須對準視線、可同時批次讀取多件</strong>', '八達通、物流倉庫整箱盤點、圖書館防盜門、無接觸付款']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：混淆 OMR 與 OCR</strong> — 批改 MC 塗黑格仔用 <strong>OMR</strong>（只認有沒有塗黑）；把掃描圖片轉成 Word 可編輯文字用 <strong>OCR</strong>！',
      '<strong>陷阱 2：RFID 相比條碼兩大核心優勢</strong> — ① <strong>無須對準視線（隔著紙箱也能讀）</strong>；② 可<strong>同時高速讀取多件物品</strong>，且標籤可重複改寫！'
    ],
    chant: 'OMR 改 MC 塗黑格，OCR 掃字變文件；條碼一維要對準，QR 二維容量大；RFID 無線隔箱讀，一次掃完一整批！',
    examples: [
      {
        q: '【例題 — 倉庫由條碼升級 RFID（2 分）】物流公司將貨品追蹤由傳統條碼改為 RFID。舉出兩個好處。',
        ms: '(1) RFID 透過無線電波讀取，<strong>無須對準視線</strong>，貨品放於紙箱內亦可感應（1 分）；(2) 可<strong>同時批次讀取大量貨品標籤</strong>，大幅加快盤點與出入庫速度（1 分）。'
      }
    ]
  },
  {
    id: 'B2.1',
    part: 'B',
    unit: 'B2 系統軟件與作業系統',
    title: '軟件分類、作業系統（OS）核心功能與電腦處理模式',
    goal: '(1) 區分系統軟件與應用軟件；(2) 熟背作業系統 5 大核心功能；(3) 精準配對批次、即時、互動與分散式處理模式。',
    points: [
      '<strong>軟件兩大分類</strong>：① <strong>系統軟件（System Software）</strong>：管理電腦硬體並為應用軟件提供運行平台（作業系統 OS、公用程式 Utility、驅動程式 Driver）；② <strong>應用軟件（Application Software）</strong>：協助用戶完成特定工作（試算表、瀏覽器、剪片軟件）。',
      '<strong>作業系統（OS）五大核心功能（5** 必背！）</strong>：① <strong>記憶體管理</strong>（分配 RAM 及管理虛擬記憶體）；② <strong>處理器排程（Process Scheduling）</strong>（分配 CPU 時間片實現多工）；③ <strong>檔案管理</strong>（資料夾結構與讀寫權限）；④ <strong>裝置管理</strong>（透過驅動程式控制 I/O）；⑤ <strong>提供用戶介面（UI）</strong>（圖形介面 GUI vs 指令列介面 CLI）。',
      '<strong>GUI vs CLI</strong>：GUI（圖像視窗滑鼠）直觀易學適合新手，但佔用較多 RAM/CPU；CLI（輸入指令）省資源、適合系統管理員寫腳本批次自動化，但須背指令學習門檻高。'
    ],
    tables: [
      {
        title: '四大電腦處理模式（Processing Modes）',
        headers: ['處理模式', '運作特徵', '典型例子'],
        rows: [
          ['<strong>批次處理（Batch Processing）</strong>', '收集一段時間的交易，在離峰時段（如深夜）<strong>一次性無人干預自動處理</strong>', '月底銀行結單、公司出糧、電費單'],
          ['<strong>即時處理（Real-time Processing）</strong>', '輸入後<strong>毫秒／極短時間內立即處理並回應</strong>，不容延遲', '飛機自動駕駛、核電廠監控、網上訂機票防超賣'],
          ['<strong>互動處理（Interactive）</strong>', '用戶與系統即時雙向對話互動', 'ATM 提款、網上購物、文書處理'],
          ['<strong>分散式處理（Distributed）</strong>', '將龐大計算拆給網絡上多部電腦共同運算', '大型搜尋引擎、氣象模擬、雲端運算']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：網上訂演唱會門票／機票屬批次還是即時？</strong> — 一定是<strong>即時處理（Real-time）</strong>！若等到深夜才批次處理，同一個座位就會被賣給一百個人（超賣）！'
    ],
    chant: 'OS 五大職責：管記憶體、排 CPU、管檔案、控硬體、給介面；出糧帳單用批次，防超賣與飛控必用即時！',
    examples: [
      {
        q: '【例題 — 處理模式配對（2 分）】為以下場景選擇最合適的處理模式：(a) 電力公司每月月底統一計算全港 200 萬戶電費單；(b) 航空公司網站處理乘客即時選座訂票。',
        ms: '(a) <strong>批次處理（Batch Processing）</strong>（1 分）；(b) <strong>即時處理（Real-time Processing）</strong>，確保座位庫存即時更新避免雙重預訂（1 分）。'
      }
    ]
  },
  {
    id: 'B2.2',
    part: 'B',
    unit: 'B2 系統軟件與作業系統',
    title: '公用程式（Utility）、驅動程式（Driver）與開機啟動流程',
    goal: '(1) 熟背 4 大公用程式與驅動程式作用；(2) 徹底掌握電腦按下電源鍵後的開機啟動（Booting）4 步驟。',
    points: [
      '<strong>裝置驅動程式（Device Driver）</strong>：作業系統與特定硬體（如印表機、顯示卡）之間的<strong>翻譯程式</strong>，讓 OS 懂得控制該硬體。',
      '<strong>四大常見公用程式（Utility Programs）</strong>：① <strong>防毒軟件</strong>（掃描及清除惡意軟件）；② <strong>檔案壓縮工具</strong>（縮小體積省空間、加快傳輸）；③ <strong>磁碟重組程式</strong>（將 HDD 分散的檔案碎片重新連續排列，加快讀取 — 切記不可用於 SSD！）；④ <strong>備份工具</strong>（定期自動備份重要檔案防遺失）。',
      '<strong>開機啟動流程（Booting Process）4 步驟（5** 補遺必背！）</strong>：① 按電源鍵，CPU 從 <strong>ROM</strong> 讀取 <strong>BIOS / UEFI</strong> → ② 執行 <strong>POST（加電自檢）</strong>檢查 RAM、鍵盤、顯示卡等硬體是否正常 → ③ 啟動載入程式（Bootloader）從 SSD/HDD 尋找作業系統 → ④ 將<strong>作業系統核心載入 RAM</strong>，完成開機並接管電腦！'
    ],
    tables: [
      {
        title: '公用程式速查表',
        headers: ['公用程式', '核心作用'],
        rows: [
          ['磁碟重組（Defragmenter）', '重排 HDD 檔案碎片成連續區塊，減少磁頭移動加快讀取（不適用 SSD）'],
          ['磁碟清理（Disk Cleanup）', '刪除暫存檔、快取與資源回收筒，釋放儲存空間'],
          ['檔案壓縮（ZIP / 7z）', '減小檔案體積，節省儲存空間及縮短傳送時間'],
          ['備份工具（Backup Utility）', '建立資料副本（完整／增量備份），災難或勒索軟件後可還原']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：開機時 BIOS 存在哪裡？OS 載入到哪裡？</strong> — BIOS 永久存在 <strong>ROM</strong>（非揮發性）；開機後把原本存在硬碟的 OS 載入到 <strong>RAM</strong> 執行！'
    ],
    chant: '驅動程式是翻譯，公用程式做維護（防毒、壓縮、備份加清理）；開機四步要記牢：ROM 讀 BIOS → POST 自檢 → 找系統 → 載入 RAM！',
    examples: [
      {
        q: '【例題 — 開機流程與驅動程式（2 分）】(a) 簡述開機時 POST（加電自檢）的作用；(b) 新買的印表機插上電腦後無法正常運作，安裝其驅動程式有什麼作用？',
        ms: '(a) 檢查關鍵硬體（如 RAM、顯示卡、鍵盤）是否連接正常並可運作（1 分）；(b) 驅動程式作為作業系統與印表機之間的翻譯介面，讓 OS 能正確發出列印指令控制印表機（1 分）。'
      }
    ]
  },
  {
    id: 'B3.1',
    part: 'B',
    unit: 'B3 電腦系統種類、規格與軟件授權',
    title: '電腦系統種類、硬體採購升級情境壓軸、中斷與軟件授權',
    goal: '(1) 區分超級電腦、大型主機、伺服器、個人電腦與嵌入式系統；(2) 掌握 5** 規格解讀與針對性升級策略；(3) 區分專有、開源、免費與共享軟件授權。',
    points: [
      '<strong>五大電腦系統</strong>：① <strong>超級電腦（Supercomputer）</strong>：極致科學運算（天氣預報、核融合、AI 訓練）；② <strong>大型主機（Mainframe）</strong>：超高可靠性與海量交易吞吐（銀行核心系統、航空訂票）；③ <strong>伺服器（Server）</strong>：24/7 為網絡客戶端提供服務；④ <strong>個人電腦／流動裝置</strong>；⑤ <strong>嵌入式系統（Embedded System）</strong>：內置於專用家電／汽車中執行單一固定功能（洗衣機、微波爐、智慧門鎖）。',
      '<strong>中斷（Interrupt）與假脫機／緩衝（Spooling）</strong>：<strong>中斷</strong>是硬體或軟件向 CPU 發出的緊急訊號（如按鍵、印表機缺紙），令 CPU 暫停當前工作優先處理；<strong>Spooling（列印緩衝）</strong>先把列印資料暫存到硬碟佇列，讓 CPU 立即解放去處理其他工作，不必傻等慢速印表機印完！',
      '<strong>硬體升級黃金配對</strong>：開大量程式卡頓 → <strong>加 RAM</strong>；開機與載入慢 → <strong>HDD 換 SSD</strong>；剪片／3D 遊戲畫面掉幀 → <strong>升級獨立顯示卡（GPU）及多核心 CPU</strong>。'
    ],
    tables: [
      {
        title: '四大軟件授權（Software Licensing）必背對照',
        headers: ['授權類型', '費用', '開放原始碼？', '特點與例子'],
        rows: [
          ['<strong>專有／商業軟件（Proprietary）</strong>', '須付費購買授權', '❌ 閉源', '嚴禁複製及修改，有官方支援（Microsoft Office, Photoshop）'],
          ['<strong>開源軟件（Open Source）</strong>', '通常免費', '✅ <strong>公開原始碼</strong>', '允許檢視、修改及再分發原始碼（Linux, LibreOffice, Python）'],
          ['<strong>免費軟件（Freeware）</strong>', '免費使用', '❌ 閉源', '免費但受版權保護，<strong>不可修改原始碼</strong>（Adobe Reader, Chrome）'],
          ['<strong>共享軟件（Shareware）</strong>', '免費試用期後付費', '❌ 閉源', '提供限時或限功能試用版（WinRAR, 試用版軟件）']
        ]
      }
    ],
    traps: [
      '<strong>陷阱 1：把免費軟件（Freeware）等同開源軟件（Open Source）！</strong> — 錯！<strong>Freeware 只免錢但不公開原始碼</strong>；<strong>Open Source 才公開原始碼並允許修改</strong>！'
    ],
    chant: '超算做科研、主機跑銀行、嵌入式藏家電；多開卡加 RAM、開機慢換 SSD、3D 剪片升 GPU；免費閉源不給改，開源才看原始碼！',
    examples: [
      {
        q: '【例題 — 開源 vs 免費軟件（2 分）】指出開源軟件（Open Source Software）與免費軟件（Freeware）的一個相同點及一個主要分別。',
        ms: '相同點：兩者通常均可讓用戶免費下載及使用（1 分）。主要分別：開源軟件公開原始碼並容許用戶檢視、修改及再發佈；免費軟件則不公開原始碼，用戶無權修改（1 分）。'
      }
    ]
  }
];

window.CORE_B_FLASHCARDS = [
  { unit: 'B1.1', part: 'B', q: '【B1.1】CPU 內部的 PC（程式計數器）與 IR（指令暫存器）有什麼分別？', a: '<strong>PC</strong> 儲存「<strong>下一條</strong>待執行指令的記憶體位址」；<strong>IR</strong> 儲存「<strong>目前正在解碼及執行</strong>的指令」。' },
  { unit: 'B1.1', part: 'B', q: '【B1.1】三條系統匯流排中，哪一條是單向的？它的寬度決定了什麼？', a: '<strong>位址匯流排（Address Bus）</strong>是單向的（由 CPU 到記憶體）。寬度為 n-bit 決定 CPU 最大可定址記憶體空間為 <code>2^n</code>。' },
  { unit: 'B1.2', part: 'B', q: '【B1.2】機器周期（Machine Cycle）的三個步驟順序是？', a: '① <strong>提取（Fetch）</strong>（並令 PC 自動遞增）→ ② <strong>解碼（Decode）</strong>（CU 分析）→ ③ <strong>執行（Execute）</strong>（ALU 運算）。' },
  { unit: 'B1.3', part: 'B', q: '【B1.3】RAM 與 ROM 在揮發性及用途上的核心分別？', a: '<strong>RAM</strong> 屬揮發性（斷電清空），存放執行中的 OS 與程式；<strong>ROM</strong> 屬非揮發性（斷電保留），存放開機 BIOS/UEFI。' },
  { unit: 'B1.3', part: 'B', q: '【B1.3】什麼是虛擬記憶體（Virtual Memory）？過度依賴它會有什麼後果？', a: 'RAM 不足時借用部分硬碟空間作臨時 RAM；因硬碟比 RAM 慢得多，頻繁換頁會令系統極度卡頓（系統顛簸 Thrashing）。' },
  { unit: 'B1.4', part: 'B', q: '【B1.4】SSD 相比 HDD 的三大優勢？為什麼不應對 SSD 做磁碟重組？', a: '優勢：① 讀寫極快；② 無機械部件、防震耐用；③ 省電靜音輕巧。<br>SSD 無機械磁頭，重組不會加速反而白白損耗寫入壽命。' },
  { unit: 'B1.5', part: 'B', q: '【B1.5】RFID 相比傳統條碼（Barcode）的兩大核心優勢？', a: '① 透過無線電波讀取，<strong>無須對準視線</strong>（隔箱可讀）；② 可<strong>同時批次讀取大量標籤</strong>，速度極快。' },
  { unit: 'B2.1', part: 'B', q: '【B2.1】舉出作業系統（OS）的五大核心功能。', a: '① 記憶體管理；② 處理器排程（多工）；③ 檔案管理；④ 裝置管理；⑤ 提供用戶介面（GUI / CLI）。' },
  { unit: 'B2.2', part: 'B', q: '【B2.2】開機時 POST（加電自檢）的作用是什麼？', a: '由 ROM 中的 BIOS/UEFI 執行，檢查關鍵硬體（RAM、顯示卡、鍵盤等）是否連接正常且可運作，通過後才載入作業系統。' },
  { unit: 'B3.1', part: 'B', q: '【B3.1】免費軟件（Freeware）與開源軟件（Open Source）的最大分別？', a: '免費軟件只免費使用但<strong>閉源（不可修改原始碼）</strong>；開源軟件<strong>公開原始碼</strong>並允許用戶修改與再分發。' }
];

window.CORE_B_QUIZ = [
  {
    id: 'QB1', part: 'B', tag: 'B1.1 CPU 暫存器',
    q: '在 CPU 執行程式期間，哪一個暫存器專門用來儲存「下一條將要提取的指令之記憶體位址」？',
    opts: ['A. 累加器（ACC）', 'B. 指令暫存器（IR）', 'C. 程式計數器（PC）', 'D. 記憶體數據暫存器（MDR）'],
    ans: 2,
    exp: '<strong>程式計數器（PC, Program Counter）</strong>保存下一條待提取指令的位址；IR 保存當前正在執行的指令。'
  },
  {
    id: 'QB2', part: 'B', tag: 'B1.2 機器周期',
    q: '在機器周期（Machine Cycle）中，哪一個部件負責對剛提取的指令進行「解碼（Decode）」並發出控制訊號？',
    opts: ['A. 算術及邏輯單元（ALU）', 'B. 控制單元（CU）', 'C. 唯讀記憶體（ROM）', 'D. 快取記憶體（Cache）'],
    ans: 1,
    exp: '<strong>控制單元（CU）</strong>是指揮官，負責提取與解碼指令，並協調 ALU 及各部件執行。'
  },
  {
    id: 'QB3', part: 'B', tag: 'B1.3 記憶體',
    q: '當電腦同時開啟過多大型程式導致實體 RAM 耗盡時，作業系統借用硬碟空間暫存不活躍數據，這項技術稱為？',
    opts: ['A. 快取記憶體（Cache Memory）', 'B. 唯讀記憶體（ROM）', 'C. 虛擬記憶體（Virtual Memory）', 'D. 磁碟重組（Defragmentation）'],
    ans: 2,
    exp: '借用輔助儲存（硬碟/SSD）充當臨時 RAM 的技術稱為<strong>虛擬記憶體（Virtual Memory）</strong>。'
  },
  {
    id: 'QB4', part: 'B', tag: 'B1.4 儲存裝置',
    q: '以下哪項關於固態硬碟（SSD）與傳統硬碟（HDD）的陳述是正確的？',
    opts: ['A. SSD 內含高速旋轉的磁碟片，因此怕震動', 'B. 定期對 SSD 進行磁碟重組可大幅延長其壽命', 'C. SSD 沒有機械移動部件，防震能力及讀寫速度均優於 HDD', 'D. HDD 的每 GB 價格通常比 SSD 昂貴得多'],
    ans: 2,
    exp: 'SSD 採用快閃記憶體晶片、無機械移動部件，因此讀寫極快且防震耐用；切勿對 SSD 做磁碟重組。'
  },
  {
    id: 'QB5', part: 'B', tag: 'B1.5 自動化收集',
    q: 'DSE 考試局批改數萬份多項選擇題（MC）塗黑答題紙時，最適合使用哪種輸入技術？',
    opts: ['A. OCR（光學字元辨識）', 'B. OMR（光學標記閱讀）', 'C. RFID', 'D. 條碼掃描器'],
    ans: 1,
    exp: '<strong>OMR（Optical Mark Recognition）</strong>專門高速、高準確度讀取塗黑格仔標記（如 MC 答題紙）。'
  },
  {
    id: 'QB6', part: 'B', tag: 'B2.1 處理模式',
    q: '航空公司網上訂票系統必須在乘客付款瞬間鎖定座位以防超賣，這屬於哪種處理模式？',
    opts: ['A. 批次處理（Batch Processing）', 'B. 即時處理（Real-time Processing）', 'C. 順序存取（Sequential Access）', 'D. 離線處理（Offline Processing）'],
    ans: 1,
    exp: '必須即時更新庫存與回應以防超賣的系統屬於<strong>即時處理（Real-time Processing）</strong>。'
  },
  {
    id: 'QB7', part: 'B', tag: 'B2.2 開機與工具',
    q: '電腦按下電源鍵後，CPU 首先從哪裡讀取 BIOS／UEFI 程式來執行 POST（加電自檢）？',
    opts: ['A. RAM', 'B. ROM', 'C. 雲端硬碟', 'D. 資源回收筒'],
    ans: 1,
    exp: 'BIOS／UEFI 儲存在非揮發性的 <strong>ROM</strong> 中，斷電不會消失，開機時最先執行。'
  },
  {
    id: 'QB8', part: 'B', tag: 'B3.1 軟件授權',
    q: '以下哪一種軟件授權「免費提供使用，但不公開原始碼，用戶無權修改程式碼」？',
    opts: ['A. 開源軟件（Open Source）', 'B. 免費軟件（Freeware）', 'C. 專有商業軟件（Proprietary）', 'D. 公共領域軟件'],
    ans: 1,
    exp: '<strong>免費軟件（Freeware）</strong>免付費但閉源，不可修改原始碼；公開原始碼的是開源軟件（Open Source）。'
  }
];
