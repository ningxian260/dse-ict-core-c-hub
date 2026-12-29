// HKDSE ICT 2025+ 官方教育局（EDB）考綱查漏補缺 6 大專章（必修一 A、必修二 B、必修三 C 零死角補全・全繁體中文普通話口訣）
window.EDB_GAP_CHAPTERS = [
  {
    id: 'A3.0',
    part: 'A',
    unit: 'A3 數據表示與多媒體',
    title: '考綱補全：模擬 vs 數碼數據、ADC/DAC、位元組合（2ⁿ）與常見文件格式',
    goal: '(1) 精準區分模擬（Analogue）與數碼（Digital）數據及 ADC／DAC 轉換應用；(2) 解釋為何電腦採用數碼數據及掌握 n 位元表示 2ⁿ 種組合；(3) 比較 txt、docx、odt、pdf 四大文件格式。',
    interactive: null,
    s1Html: `
      <ul class="bullet-list">
        <li><strong>模擬數據（Analogue Data）vs 數碼數據（Digital Data）</strong>：自然界中的聲音、溫度、光線強度都是<strong>連續不斷變化</strong>的模擬訊號；電腦內部則只處理<strong>離散（Discrete）、只有 0 與 1 兩種狀態</strong>的數碼訊號。</li>
        <li><strong>為何資訊科技（IT）使用數碼（二進制）數據？（5** 必背 3 點！）</strong>：① <strong>抗雜訊干擾能力極強</strong>（只要分得清高低電壓 0 或 1 即可 100% 精準還原，複製一萬次也不失真）；② <strong>電子電路設計簡單可靠</strong>（電晶體只需開／關兩種狀態）；③ <strong>易於壓縮、加密、儲存與經互聯網高速處理</strong>。</li>
        <li><strong>ADC 與 DAC 轉換器（生活實例必考！）</strong>：
          <ul class="bullet-list">
            <li><strong>ADC（模擬轉數碼轉換器，Analogue-to-Digital Converter）</strong>：麥克風錄音（聲波 → 0/1 音訊檔）、數碼相機感光元件、溫度感應器讀數。</li>
            <li><strong>DAC（數碼轉模擬轉換器，Digital-to-Analogue Converter）</strong>：喇叭／耳機播歌（MP3 的 0/1 → 推動振膜發出連續聲波）。</li>
          </ul>
        </li>
        <li><strong>位元數目（n）與可表示組合數的關係（必考計算！）</strong>：<code>n</code> 個位元最多可表示 <strong><code>2ⁿ</code></strong> 種不同組合（例：3 bits 可表示 <code>2³ = 8</code> 種顏色；8 bits 可表示 <code>2⁸ = 256</code> 種狀態）。反向計算：要表示 <code>M</code> 種項目（如 50 名學生），最少需要 <code>n</code> 位元使 <code>2ⁿ ≥ M</code> → 因為 <code>2⁵ = 32 &lt; 50 ≤ 64 = 2⁶</code>，所以最少需要 <strong>6 bits</strong>！</li>
      </ul>
      <div class="table-scroll"><table class="dse-table">
        <thead><tr><th>文件格式</th><th>全稱／性質</th><th>優點與特點（EDB 官方點名必考！）</th><th>典型應用</th></tr></thead>
        <tbody>
          <tr><td><code>.txt</code></td><td>純文字檔（Plain Text）</td><td><strong>檔案極小、跨平台通用</strong>；但<strong>不保留字體、顏色、粗體及圖片</strong></td><td>程式碼、系統日誌、簡單記事</td></tr>
          <tr><td><code>.docx</code></td><td>Microsoft Word 文件</td><td>保留豐富排版、圖片與表格，<strong>方便持續編輯</strong>；屬專有格式</td><td>日常文書編寫與修改</td></tr>
          <tr><td><code>.odt</code></td><td>OpenDocument Text</td><td><strong>開放標準格式（Open Standard）</strong>，免版權費，LibreOffice 等免費軟件通用</td><td>開源辦公、政府開放文件</td></tr>
          <tr><td><code>.pdf</code></td><td>可攜式文件格式</td><td><strong>跨平台鎖定版面完全不跑版</strong>、不易被隨意篡改、適合列印與正式發佈</td><td>考試通告、合約、電子書、履歷表</td></tr>
        </tbody>
      </table></div>`,
    trapsHtml: [
      '<p><strong>陷阱 1：問「要為 100 位同學編二進制編號，最少需多少 bits？」</strong> — 不要亂答 100！找最小的 <code>2ⁿ ≥ 100</code>：<code>2⁶ = 64</code>（不夠），<code>2⁷ = 128 ≥ 100</code>，所以答案是 <strong>7 bits</strong>！</p>',
      '<p><strong>陷阱 2：發佈正式學校通告給家長，應選 .docx 還是 .pdf？</strong> — 必選 <strong>.pdf</strong>！因 PDF 在不同手機、電腦開啟均<strong>保持排版完全一致不跑版</strong>，且較難被無意修改。</p>'
    ],
    chant: '模擬連續數碼散，0 和 1 抗干擾強；錄音用 ADC 播歌用 DAC；n 位元配 2 的 n 次方；純文 txt、編輯 docx、開源 odt、防跑版發佈必用 pdf！',
    examples: [{
      qHtml: '<p><strong>【例題 — 位元組合與檔案格式（3 分）】</strong>(a) 某電子鎖支援 20 種不同顏色燈號，儲存一種燈號最少需多少位元（bits）？(b) 學校要把校曆表上載網頁供家長下載閱讀，解釋為何選用 PDF 而非 DOCX。</p>',
      msHtml: '<p><strong>滿分拆解／Marking Scheme：</strong>(a) <code>2⁴ = 16 &lt; 20 ≤ 32 = 2⁵</code>，故最少需要 <strong>5 bits</strong>（1 分）；(b) PDF 可確保在不同作業系統與裝置上開啟時<strong>版面與字體完全一致不跑版</strong>（1 分），且能防止內容被隨意修改（1 分）。</p>'
    }],
    s4Html: '<ul class="bullet-list"><li>數碼數據抗干擾、複製零失真；ADC 負責輸入數碼化、DAC 負責輸出還原。</li><li>反推最少位元數：找最小整數 <code>n</code> 使 <code>2ⁿ ≥ 總數</code>。</li></ul>',
    searchBlob: 'A3.0 模擬 數碼 Analogue Digital ADC DAC 位元 組合 2^n txt docx odt pdf'
  },
  {
    id: 'A4.4b',
    part: 'A',
    unit: 'A4 試算表與數據庫（重頭戲）',
    title: '考綱補全：跨工作表動態參照、樞紐分析表四區＋樞紐分析圖與資訊素養',
    goal: '(1) 熟練編寫跨工作表參照公式；(2) 看懂樞紐分析表 4 大區域（列／欄／值／篩選）與樞紐分析圖（Pivot Chart）；(3) 掌握資訊時代與資訊素養（Information Literacy）。',
    interactive: null,
    s1Html: `
      <ul class="bullet-list">
        <li><strong>跨工作表動態參照（Multiple Worksheets Reference）</strong>：當資料分散在多個工作表（如 <code>Term1</code>、<code>Term2</code>、<code>Summary</code>），可在 <code>Summary</code> 工作表用 <strong><code>工作表名!儲存格</code></strong> 動態引用，來源表一改，總表自動同步更新！
          <ul class="bullet-list">
            <li>一般表名：<code>=Term1!B2 + Term2!B2</code></li>
            <li>表名含空格或特殊字元須加單引號：<code>='上學期 成績'!$B$2</code></li>
            <li>跨表 VLOOKUP：<code>=VLOOKUP(A2, 價目表!$A$2:$C$50, 2, FALSE)</code></li>
          </ul>
        </li>
        <li><strong>樞紐分析表（Pivot Table）四大拖放區域（5** 必懂操作！）</strong>：
          <ul class="bullet-list">
            <li><strong>列（Rows）</strong>：作為橫向分組標題（例：分店名稱）。</li>
            <li><strong>欄（Columns）</strong>：作為直向交叉分組標題（例：產品類別或月份）。</li>
            <li><strong>值（Values）</strong>：要匯總計算的數值欄位（可自由切換總和 <code>SUM</code>、平均值 <code>AVERAGE</code>、計數 <code>COUNT</code>、百分比）。</li>
            <li><strong>篩選（Filters）</strong>：全局過濾整張報表（例：只看「2026 年」）。</li>
          </ul>
        </li>
        <li><strong>樞紐分析圖（Pivot Chart）</strong>：與樞紐分析表即時連動！只要在樞紐分析表切換篩選條件或拖動欄位，圖表立即動態更新，最適合管理層做趨勢分析與決策。</li>
        <li><strong>資訊時代與資訊素養（Information Literacy — EDB A1 必考概念！）</strong>：資訊素養是指個人能<strong>① 確認資訊需求 → ② 有效搜尋與獲取資訊 → ③ 批判性評估真偽與可靠性 → ④ 合法、合乎道德地整理並轉化為知識作決策</strong>的能力。</li>
      </ul>`,
    trapsHtml: [
      '<p><strong>陷阱 1：跨工作表公式漏掉驚嘆號 <code>!</code></strong> — 寫成 <code>=Sheet1A1</code> 會報錯！正確語法必須在工作表名與儲存格之間加上驚嘆號 <code>!</code>（如 <code>=Sheet1!A1</code>）。</p>'
    ],
    chant: '跨表參照加驚嘆號，源表一改總表動；樞紐分析四個框：列分組、欄交叉、值統計、篩選濾全表，配樞紐圖秒看趨勢！',
    examples: [{
      qHtml: '<p><strong>【例題 — 跨工作表公式與樞紐分析表（3 分）】</strong>某公司把各月銷售放於 <code>Jan</code> 及 <code>Feb</code> 工作表，兩表 B2 均為總額。(a) 在 <code>Summary</code> 工作表寫公式計算兩月合計；(b) 若有 5,000 筆交易（含地區、貨品、金額），說明如何設定樞紐分析表的列、欄與值來分析「各地區每類貨品的平均銷售額」。</p>',
      msHtml: '<p><strong>滿分拆解／Marking Scheme：</strong>(a) <code>=Jan!B2 + Feb!B2</code>（1 分）；(b) 「列」放<strong>地區</strong>、「欄」放<strong>貨品</strong>、「值」放<strong>金額</strong>並將計算方式設為<strong>平均值（Average）</strong>（2 分）。</p>'
    }],
    s4Html: '<ul class="bullet-list"><li>跨表引用用 <code>表名!儲存格</code>；樞紐分析表＋樞紐分析圖動態連動分析多維數據。</li></ul>',
    searchBlob: 'A4.4b 跨工作表 動態參照 Sheet1! 樞紐分析表 Pivot Table Pivot Chart 資訊素養 Information Literacy'
  },
  {
    id: 'B1.2b',
    part: 'B',
    unit: 'B1 電腦系統硬體',
    title: '考綱補全：時間單位（µs/ns/ps）、二進制 vs SI 前綴與記憶體最大定址計算',
    goal: '(1) 熟背微秒/納秒/皮秒與 CPU 頻率換算；(2) 徹底搞懂電腦二進制前綴（1024）vs 國際標準 SI 前綴（1000）；(3) 掌握位址匯流排寬度與字長計算最大記憶體容量。',
    interactive: null,
    s1Html: `
      <ul class="bullet-list">
        <li><strong>極短時間單位換算（EDB 官方明確要求！）</strong>：電腦運作極快，每級相差 <strong>1,000 倍（<code>10³</code>）</strong>：
          <code>1 秒 (s) = 10³ 毫秒 (ms) = 10⁶ 微秒 (µs) = 10⁹ 納秒 (ns) = 10¹² 皮秒 (ps)</code>。
          <br>👉 <strong>時脈頻率與周期換算公式</strong>：<code>1 個時脈周期時間 = 1 ÷ 時脈頻率（Hz）</code>。例如 <strong>2 GHz（<code>2 × 10⁹ Hz</code>）</strong>CPU 每個周期僅需 <code>1 ÷ (2×10⁹) = 0.5 納秒（ns）</code>！
        </li>
        <li><strong>電腦前綴（二進制 1024）vs 國際單位制 SI 前綴（十進制 1000）</strong>：
          <br>👉 <strong>生活解謎：為何買回來的「1 TB」硬碟插進電腦只顯示約 931 GB？</strong>
          因為硬碟廠商按 <strong>SI 十進制</strong>標示（<code>1 TB = 10¹² Bytes</code>），但作業系統（Windows）按<strong>二進制 1024</strong>計算（<code>10¹² ÷ 1024³ ≈ 931.3 GiB</code>）！並不是廠商偷工減料！
        </li>
        <li><strong>記憶體最大定址容量公式（5** 必考硬核計算！）</strong>：
          <br>想像記憶體是一棟大樓：<strong>位址匯流排寬度（<code>n</code> bits）</strong>決定總共有多少個獨立房間門牌（<strong><code>2ⁿ</code> 個位址</strong>）；<strong>字長／每址儲存單位（Word Length，常為 1 Byte 或 4 Bytes）</strong>決定每個房間能放多少 Bytes。
          <br>👉 <strong>公式</strong>：<code>最大可支援記憶體容量 = 2^(位址匯流排位元數) × 每個位址的大小</code>！
          <br>例：32-bit 位址匯流排（每址 1 Byte）= <code>2³² Bytes = 4 × 2³⁰ Bytes = 4 GB</code>！這就是為何舊式 32-bit 電腦插 16 GB RAM 也只能用到 4 GB！
        </li>
      </ul>
      <div class="table-scroll"><table class="dse-table">
        <thead><tr><th>單位級別</th><th>電腦二進制（IEC：KiB / MiB / GiB / TiB）</th><th>國際標準 SI 十進制（KB / MB / GB / TB）</th></tr></thead>
        <tbody>
          <tr><td>千（Kilo / Kibi）</td><td><code>2¹⁰ = 1,024 Bytes</code></td><td><code>10³ = 1,000 Bytes</code></td></tr>
          <tr><td>百萬（Mega / Mebi）</td><td><code>2²⁰ = 1,024² Bytes</code></td><td><code>10⁶ = 1,000² Bytes</code></td></tr>
          <tr><td>十億（Giga / Gibi）</td><td><code>2³⁰ = 1,024³ Bytes</code></td><td><code>10⁹ = 1,000³ Bytes</code></td></tr>
          <tr><td>萬億（Tera / Tebi）</td><td><code>2⁴⁰ = 1,024⁴ Bytes</code></td><td><code>10¹² = 1,000⁴ Bytes</code></td></tr>
        </tbody>
      </table></div>`,
    trapsHtml: [
      '<p><strong>陷阱 1：忘記時間單位順序（ms / µs / ns / ps）</strong> — 記住英文首字母由大到小：<strong>毫（m, -3）→ 微（µ, -6）→ 納（n, -9）→ 皮（p, -12）</strong>，每跳一級差 1000 倍！</p>',
      '<p><strong>陷阱 2：計算最大 RAM 容量時把「數據匯流排」和「位址匯流排」搞反</strong> — 決定<strong>最大記憶體空間</strong>的是<strong>位址匯流排（Address Bus）</strong>；決定<strong>每次傳輸多少數據</strong>的是<strong>數據匯流排（Data Bus）</strong>！</p>'
    ],
    chant: '時間單位毫微納皮每級千倍；電腦按 1024 廠商按 1000，所以 1TB 變 931G；位址寬度定門牌（2 的 n 次方），門牌乘房大小就是最大記憶體！',
    examples: [{
      qHtml: '<p><strong>【例題 — 位址匯流排與時間周期（3 分）】</strong>某電腦的位址匯流排寬度為 24 bits，每個記憶體位址儲存 1 Byte 數據；CPU 時脈頻率為 2.5 GHz。(a) 計算該系統最大可定址的記憶體容量（以 MiB 表示）；(b) 計算一個時脈周期的時間（以納秒 ns 表示）。</p>',
      msHtml: '<p><strong>滿分拆解／Marking Scheme：</strong>(a) <code>2²⁴ Bytes = 2⁴ × 2²⁰ Bytes = 16 MiB</code>（1.5 分）；(b) <code>1 ÷ (2.5 × 10⁹) = 0.4 × 10⁻⁹ s = 0.4 ns</code>（1.5 分）。</p>'
    }],
    s4Html: '<ul class="bullet-list"><li>1 GHz 對應 1 ns 周期；32-bit 位址匯流排上限為 4 GB RAM；硬碟廠商用 1000、作業系統用 1024。</li></ul>',
    searchBlob: 'B1.2b 微秒 納秒 皮秒 ms us ns ps 二進制前綴 SI 1024 1000 931GB 位址匯流排 字長 最大記憶體'
  },
  {
    id: 'B2.0',
    part: 'B',
    unit: 'B2 系統軟件與作業系統',
    title: '考綱補全：四層系統關係、五大作業系統比較、檔案／系統監察與 NAS 網絡儲存',
    goal: '(1) 理解用戶、應用軟件、系統軟件與硬體四層互動；(2) 比較 Windows、macOS、Linux、iOS 與 Android；(3) 認識檔案管理員、系統監察程式及 NAS 網絡儲存。',
    interactive: null,
    s1Html: `
      <ul class="bullet-list">
        <li><strong>四層互動關係（EDB 官方必考圖解！）</strong>：<code>用戶（User） ↔ 應用軟件（如 Excel/瀏覽器） ↔ 系統軟件（作業系統 OS＋驅動程式） ↔ 電腦硬體（CPU/RAM/SSD）</code>。應用軟件不會直接操控硬體，必須透過作業系統作為中介翻譯與排程！</li>
        <li><strong>容易漏背的兩大公用程式（EDB 官方點名！）</strong>：
          <ul class="bullet-list">
            <li><strong>檔案管理員（File Manager）</strong>：提供圖形化資料夾樹狀結構，方便建立、複製、移動、搜尋、重命名及設定檔案權限（如 Windows 檔案總管、macOS Finder）。</li>
            <li><strong>系統監察軟件（System Monitoring Software）</strong>：即時顯示 CPU、RAM、硬碟與網絡使用率，揪出卡頓元兇並強制關閉無回應程式（如 Windows 工作管理員 Task Manager）。</li>
          </ul>
        </li>
        <li><strong>網絡儲存（NAS, Network-Attached Storage）與儲存趨勢</strong>：NAS 是連接到學校／公司／家居 LAN 的專用儲存盒子（內裝多塊硬碟做 RAID 鏡像防壞碟），讓內網多部裝置透過網絡高速共享檔案及集中備份，毋須繳付雲端月費。整體儲存裝置演進趨勢為：<strong>速度越來越快、容量越來越大、實體體積越來越細小、每 GB 成本越來越低</strong>！</li>
      </ul>
      <div class="table-scroll"><table class="dse-table">
        <thead><tr><th>作業系統（OS）</th><th>類型與授權</th><th>特點與典型應用（5** 比較）</th></tr></thead>
        <tbody>
          <tr><td><strong>Windows</strong></td><td>桌面／專有商業</td><td>市佔率最高、軟件與遊戲相容性最廣；商業辦公與學校主流</td></tr>
          <tr><td><strong>macOS</strong></td><td>桌面／專有（限 Apple 硬體）</td><td>介面精緻流暢、與 iPhone 生態整合佳；設計剪片常用</td></tr>
          <tr><td><strong>Linux（如 Ubuntu）</strong></td><td>桌面與伺服器／<strong>免費開源</strong></td><td>極穩定安全、資源佔用低、可自由修改原始碼；<strong>網頁伺服器與雲端主導</strong></td></tr>
          <tr><td><strong>iOS / iPadOS</strong></td><td>流動裝置／專有封閉</td><td>專為觸控設計、省電、App Store 嚴格審核保安高</td></tr>
          <tr><td><strong>Android</strong></td><td>流動裝置／開源核心</td><td>支援眾多手機品牌、高度自訂化、市佔最廣</td></tr>
        </tbody>
      </table></div>`,
    trapsHtml: [
      '<p><strong>陷阱 1：問「公司想省去雲端月費、資料留在公司內部不交第三方，又要讓 20 位員工在辦公室共用檔案」選什麼？</strong> — 最佳答案是 <strong>NAS（網絡附加儲存）</strong>！</p>'
    ],
    chant: '用戶找應用，應用找系統，系統控硬體；Linux 開源穩做伺服器，Windows 兼容最普及；系統監察查卡頓，NAS 內網共享免月費！',
    examples: [{
      qHtml: '<p><strong>【例題 — 作業系統與公用程式（2 分）】</strong>(a) 解釋為何大型網站伺服器普遍選用 Linux 而非 Windows 作為作業系統；(b) 電腦突然極度卡頓，哪種公用程式可幫用戶找出佔用 100% CPU 的程式並關閉它？</p>',
      msHtml: '<p><strong>滿分拆解／Marking Scheme：</strong>(a) Linux 屬<strong>開源免費</strong>（省卻高昂授權費）、系統穩定性高且資源佔用較少（1 分）；(b) <strong>系統監察軟件（System Monitoring Software，如工作管理員）</strong>（1 分）。</p>'
    }],
    s4Html: '<ul class="bullet-list"><li>四層架構：用戶 ↔ 應用軟件 ↔ 系統軟件（OS）↔ 硬體；儲存演進：更快、更大、更細、更便宜。</li></ul>',
    searchBlob: 'B2.0 四層關係 Windows macOS Linux iOS Android 檔案管理員 系統監察 NAS 網絡儲存'
  },
  {
    id: 'C1.3b',
    part: 'C',
    unit: 'C1 網絡與互聯網基礎',
    title: '考綱補全：無線網絡四大概念（頻率 / 頻寬 / 干擾 / 漫遊）與 Wi-Fi 保安協定',
    goal: '(1) 徹底掌握 EDB 考綱必考無線 4 概念：頻率（2.4 vs 5 GHz）、頻寬、干擾與漫遊（Roaming）；(2) 認識 Wi-Fi 標準（IEEE 802.11）與 WPA2/WPA3 無線加密。',
    interactive: null,
    s1Html: `
      <ul class="bullet-list">
        <li><strong>無線網絡標準</strong>：Wi-Fi 屬於 <strong>IEEE 802.11</strong> 家族（如 <code>802.11ac</code> = Wi-Fi 5、<code>802.11ax</code> = Wi-Fi 6、<code>802.11be</code> = Wi-Fi 7），每代不斷提升頻寬與多裝置併發能力。</li>
        <li><strong>干擾（Interference）成因與解決</strong>：牆壁、金屬櫃阻擋訊號；同頻設備（微波爐、藍牙、鄰居路由器）造成同頻干擾 → 解決方法：切換至較少干擾的 <strong>5 GHz 頻段</strong>，或在 2.4 GHz 把相鄰 AP 錯開設定在互不重疊的<strong>頻道 1、6、11</strong>！</li>
        <li><strong>漫遊（Roaming — 學校／商場無縫上網原理！）</strong>：在多樓層建築物安裝多個 AP，全部設定<strong>相同的無線網絡名稱（SSID）及密碼</strong>（並連回同一個區域網絡 Switch）。當學生拿著平板從 1 樓走向 3 樓，裝置會自動斷開變弱的 AP-1、無縫切換連上訊號更強的 AP-2，過程<strong>不斷線、無須重新手動選擇 Wi-Fi</strong>！</li>
        <li><strong>無線保安協定演進</strong>：<code>WEP</code>（極不安全，幾分鐘即被破解，已淘汰）→ <code>WPA</code> → <strong><code>WPA2</code>（AES 加密，主流）</strong> → <strong><code>WPA3</code>（最新最強，防離線字典暴力破解）</strong>。</li>
      </ul>
      <div class="table-scroll"><table class="dse-table">
        <thead><tr><th>比較項目</th><th>2.4 GHz 頻段</th><th>5 GHz 頻段（及 6 GHz）</th></tr></thead>
        <tbody>
          <tr><td>覆蓋距離與穿牆能力</td><td><strong>較遠、穿牆能力較強</strong>（波長較長）</td><td><strong>較短、穿牆能力較弱</strong>（遇厚牆訊號急跌）</td></tr>
          <tr><td>最高傳輸速度（頻寬）</td><td>較低</td><td><strong>極高（頻寬更闊）</strong></td></tr>
          <tr><td>受干擾程度</td><td><strong>極易受干擾</strong>（僅 3 個不重疊頻道，且與藍牙／微波爐衝突）</td><td><strong>干擾極少</strong>（可用頻道極多）</td></tr>
          <tr><td>適用場景</td><td>遠離路由器、穿牆房間、低速 IoT 智能家電</td><td>同房／近距離高清 4K 串流、線上遊戲、視像會議</td></tr>
        </tbody>
      </table></div>`,
    trapsHtml: [
      '<p><strong>陷阱 1：以為 5 GHz 一定全方位比 2.4 GHz 好！</strong> — 錯！如果房間和路由器之間隔了兩道厚牆，<strong>2.4 GHz 穿牆較好、連線更穩</strong>；只有在無阻隔近距離時，5 GHz 才發揮最高速度！</p>',
      '<p><strong>陷阱 2：把 5 GHz Wi-Fi 誤當成 5G 流動網絡！</strong> — 兩者完全不同！5 GHz 是室內 Wi-Fi 的無線電頻段；5G 是第五代電訊商流動蜂窩網絡！</p>'
    ],
    chant: '2.4G 穿牆遠但慢又易干擾，5G 頻寬大速度飛快怕厚牆；多台 AP 同名（SSID）錯開頻道，行路無縫漫遊不斷網；無線加密必開 WPA2 或 WPA3！',
    examples: [{
      qHtml: '<p><strong>【例題 — 2.4 GHz vs 5 GHz 與漫遊（3 分）】</strong>(a) 小明在客廳（路由器旁）看 4K 影片應連 2.4 GHz 還是 5 GHz？若走進隔了兩道牆的睡房卻訊號微弱，應改連哪個頻段？解釋原因。(b) 學校每層走廊裝有多個 AP，如何設定才可讓師生走動時自動無縫切換（漫遊）？</p>',
      msHtml: '<p><strong>滿分拆解／Marking Scheme：</strong>(a) 客廳近距離選 <strong>5 GHz</strong>（頻寬較高、干擾少，適合 4K 串流，1 分）；睡房隔厚牆改選 <strong>2.4 GHz</strong>（穿牆能力較強、覆蓋距離較遠，1 分）；(b) 將所有 AP 設為<strong>相同 SSID 及加密密碼</strong>並連接至同一 LAN（相鄰 AP 錯開頻道）（1 分）。</p>'
    }],
    s4Html: '<ul class="bullet-list"><li>無線四概念：頻率（2.4 vs 5 GHz）、頻寬、干擾（頻道 1/6/11）、漫遊（同 SSID 無縫切換）。</li></ul>',
    searchBlob: 'C1.3b 無線網絡 2.4GHz 5GHz 頻率 頻寬 干擾 漫遊 Roaming SSID WPA2 WPA3 IEEE 802.11'
  },
  {
    id: 'C4.4',
    part: 'C',
    unit: 'C4 互聯網威脅與保安',
    title: '考綱補全：身份驗證 vs 授權、密鑰長度與安全性、電子交易保安與資訊可靠性評估',
    goal: '(1) 徹底區分身份驗證（Authentication）與授權（Authorisation）；(2) 掌握密鑰長度（Key Size）與安全性的指數關係；(3) 掌握電子交易保安工具、遠端登入（SSH/Telnet）與網上資訊可靠性評估準則。',
    interactive: null,
    s1Html: `
      <ul class="bullet-list">
        <li><strong>身份驗證（Authentication）vs 授權（Authorisation）— EDB p.26 必考區分！</strong>
          <ul class="bullet-list">
            <li><strong>身份驗證（Authentication）</strong>：核實<strong>「你是誰」</strong>（例：輸入帳密、刷指紋、SMS OTP、驗證數碼證書）。</li>
            <li><strong>授權（Authorisation / 存取控制 Access Control）</strong>：在你通過身份驗證登入後，決定<strong>「你有權做什麼／看什麼」</strong>（例：普通學生只能查看自己的成績表，班主任有權修改全班成績，系統管理員有權增刪帳號）。</li>
          </ul>
        </li>
        <li><strong>密鑰長度（Key Size）與加密安全性的關係（EDB p.25 必考！）</strong>：
          密鑰每增加 1 個位元（bit），可能的密鑰總組合數便<strong>翻倍（<code>2ⁿ</code> 呈指數級增長）</strong>！例如 256-bit 密鑰比 128-bit 密鑰安全得多，令黑客暴力破解（Brute-force）變得在實際時間內不可能完成；但代價是<strong>加密與解密所需運算時間及 CPU 資源亦會增加</strong>。
        </li>
        <li><strong>電子交易保安五大措施（EDB p.26）</strong>：① <strong>SSL/TLS（HTTPS）</strong>加密傳輸防截聽；② <strong>數碼證書（CA / 香港 PKI）</strong>核實商戶真偽；③ <strong>保安編碼器（Security Token）或手機流動保安編碼</strong>產生一次性密碼；④ <strong>SMS OTP（短訊一次性密碼）</strong>；⑤ <strong>智能卡（Smart Card，晶片信用卡）</strong>防複製磁帶。</li>
        <li><strong>遠端登入（Remote Logon）與動態網頁入侵</strong>：<strong>SSH（加密）</strong>取代舊式明文 <strong>Telnet</strong> 讓管理員安全遙距操作伺服器；動態網頁若欠缺過濾易遭<strong>SQL 注入（SQL Injection）</strong>或<strong>跨站腳本（XSS）</strong>入侵。</li>
        <li><strong>批判性評估網上資訊可靠性 5 大準則（EDB p.23 必考問答！）</strong>：① <strong>來源權威性</strong>（是否來自官方 <code>.gov.hk</code>、大學 <code>.edu.hk</code> 或具公信力機構）；② <strong>客觀與偏見</strong>（是否含商業廣告或情緒煽動）；③ <strong>時效性</strong>（資料發佈與更新日期是否過時）；④ <strong>交叉求證（Cross-checking）</strong>（對照多個獨立來源核實）；⑤ <strong>引用證據</strong>（有否提供數據出處與參考文獻）。</li>
      </ul>
      <div class="table-scroll"><table class="dse-table">
        <thead><tr><th>比較項目</th><th>身份驗證（Authentication）</th><th>授權（Authorisation）</th></tr></thead>
        <tbody>
          <tr><td>回答的問題</td><td><strong>「你是誰？」</strong></td><td><strong>「你能存取或修改什麼？」</strong></td></tr>
          <tr><td>執行先後</td><td><strong>先執行</strong>（登入核實身份）</td><td><strong>後執行</strong>（登入後分配權限）</td></tr>
          <tr><td>生活比喻</td><td>進入辦公大樓門口刷職員證＋人臉辨識</td><td>搭電梯刷卡只能按自己部門樓層，不能進財務機房</td></tr>
        </tbody>
      </table></div>`,
    trapsHtml: [
      '<p><strong>陷阱 1：把 Authentication 與 Authorisation 混為一談！</strong> — 記住先 <strong>Authentication（驗身份）</strong>，再 <strong>Authorisation（給權限）</strong>！</p>',
      '<p><strong>陷阱 2：以為密鑰從 128-bit 加倍到 256-bit，破解難度只是變 2 倍！</strong> — 大錯！難度不是變 2 倍，而是變 <strong><code>2¹²⁸</code> 倍（指數級增長）</strong>！</p>'
    ],
    chant: '先驗身份（Authentication）再給權限（Authorisation）；密鑰每加一位難度翻一倍，越長越安全但算越慢；查網上資料五步驗真偽：權威、客觀、時效、交叉、看引用！',
    examples: [{
      qHtml: '<p><strong>【例題 — 身份驗證 vs 授權及密鑰長度（3 分）】</strong>(a) 在學校網上成績系統中，舉例說明「身份驗證」與「授權」的分別（2 分）；(b) 解釋為何銀行將加密密鑰由 128-bit 升級至 256-bit 可大幅提高防暴力破解能力，並指出一個代價（1 分）。</p>',
      msHtml: '<p><strong>滿分拆解／Marking Scheme：</strong>(a) <strong>身份驗證</strong>是核實登入者真實身份（如輸入密碼＋手機 OTP）；<strong>授權</strong>是登入後控制存取權限（如學生只可瀏覽自己成績、老師可輸入全班分數）（2 分）；(b) 密鑰長度增加令可能組合呈指數級（<code>2ⁿ</code>）暴增，大幅延長暴力破解所需時間；代價是加解密運算負荷及處理時間增加（1 分）。</p>'
    }],
    s4Html: '<ul class="bullet-list"><li>Authentication（驗你是誰）≠ Authorisation（管你能做什麼）；SSH 加密遠端登入取代明文 Telnet。</li></ul>',
    searchBlob: 'C4.4 身份驗證 Authentication 授權 Authorisation 密鑰長度 Key Size PKI 電子交易 SSH Telnet 資訊可靠性 評估'
  },
  {
    id: 'C5.4',
    part: 'C',
    unit: 'C5 必修 C 補遺與滿分總結',
    title: '⭐[已從選修移入必修] 必考補齊：TCP/IP 四層、Cookie、RWD、GET/POST、排錯指令與 CDN',
    goal: '把原本放在選修 B、但 DSE 必修 C 卷一同樣有機會考到的 6 大核心知識點全部移入必修 C！不選修網絡單元也能 100% 覆蓋零遺漏。',
    interactive: null,
    s1Html: `
      <div style="background:#fef3c7;border:1px solid #f59e0b;border-radius:10px;padding:10px 14px;margin-bottom:14px;font-size:13.5px;color:#92400e;">
        <strong>⭐ 導覽記號說明：</strong>本課內容原本散落在選修 B（EB1.2 / EB2.2 / EB2.4 / EB2.6 / EB3.1 / EB3.4），經核對 DSE 必修 C 考綱後，已將<strong>所有必修必考部分</strong>完整移入這裡，你不需要再去翻選修 B！
      </div>
      <ul class="bullet-list">
        <li><strong>1. TCP/IP 四層模型各層功能（原在 EB3.1，現已同步加入 C1.4 互動圖解）：</strong>
          <ol>
            <li><strong>應用層（Application Layer）</strong>：面向用戶應用程式提供網絡服務（<code>HTTP/HTTPS</code>、<code>FTP</code>、<code>SMTP/IMAP</code>、<code>DNS</code>）。</li>
            <li><strong>傳輸層（Transport Layer）</strong>：端對端通訊——將檔案<strong>分割成小數據包</strong>、加序號、按序重組與<strong>漏包重傳（TCP）</strong>，或高速即時傳輸（<code>UDP</code>），透過埠號（Port）交給正確程式。</li>
            <li><strong>互聯網層（Internet Layer）</strong>：加上來源／目標 <strong>IP 位址</strong>並負責<strong>跨網絡路由（Routing）</strong>（<code>IP</code>）。</li>
            <li><strong>網絡存取層（Network Access Layer）</strong>：在區域網絡內透過 <strong>MAC 位址</strong>傳送訊框，轉為電／光／無線訊號在實體媒介上傳輸（<code>Ethernet</code>、<code>Wi-Fi</code>）。</li>
          </ol>
        </li>
        <li><strong>2. Cookie 與 Session 基礎概念及私隱（原在 EB2.4）：</strong>
          <br>• <strong>Cookie</strong>：儲存在<strong>用戶瀏覽器（客戶端）</strong>的小型純文字檔案，用來記住登入狀態、語言偏好、購物車內容。<strong>私隱隱憂</strong>：第三方 Cookie 可跨網站追蹤用戶瀏覽習慣以推送精準廣告。
          <br>• <strong>Session</strong>：把敏感用戶資料（如登入權限）儲存在<strong>伺服器端</strong>，只把一個隨機 Session ID 交給瀏覽器，比把資料直接存 Cookie 更安全！
        </li>
        <li><strong>3. 響應式網頁設計（RWD, Responsive Web Design）（原在 EB2.2）：</strong>
          <br>指網頁能自動偵測用戶裝置的<strong>螢幕寬度</strong>（手機、平板、桌面電腦），自動調整版面排列、圖片大小與字體，確保不同裝置都有良好閱讀體驗，無需另外維護獨立手機版網站。
        </li>
        <li><strong>4. 客戶端驗證 vs 伺服器端驗證（原在 EB2.2 / EB2.3）：</strong>
          <br>• <strong>客戶端驗證（Client-side，如 HTML5 / JavaScript）</strong>：在用戶瀏覽器即時檢查輸入（如電郵格式），<strong>反應極快、減輕伺服器負荷</strong>；但可被黑客繞過，<strong>不夠安全</strong>。
          <br>• <strong>伺服器端驗證（Server-side）</strong>：資料傳回伺服器後再檢查，<strong>無法被繞過、最安全</strong>，但需等待網絡來回。<strong>5** 最佳實踐</strong>：兩者同時使用！
        </li>
        <li><strong>5. HTTP GET vs POST 與常見狀態碼（原在 EB1.2）：</strong>
          <br>• <strong>GET</strong>：把表單參數直接拼在<strong>網址列（URL）</strong>後面，適合搜尋與書籤分享，但有長度限制且<strong>絕不可傳密碼</strong>。
          <br>• <strong>POST</strong>：把資料隱藏在 <strong>HTTP 請求主體（Body）</strong>內，無長度限制，適合<strong>密碼登入、提交大量表單與上載檔案</strong>。
          <br>• <strong>常見狀態碼</strong>：<code>200 OK</code>（成功）、<code>404 Not Found</code>（找不到網頁）、<code>500 Internal Server Error</code>（伺服器內部錯誤）。
        </li>
        <li><strong>6. 基礎網絡排錯指令 ＋ CDN 與負載平衡器（原在 EB2.6 / EB3.4）：</strong>
          <br>• <code>ping</code>：測試目標主機是否連通及往返延遲（Latency）。
          <br>• <code>ipconfig</code>：查看本機 IP 位址、子網絡掩碼、預設閘道及 MAC 位址。
          <br>• <code>nslookup</code>：測試 DNS 能否把域名正確解析成 IP。
          <br>• <strong>CDN（內容傳遞網絡）</strong>：把圖片／影片快取到離用戶最近的全球節點，大幅降低延遲並分擔主伺服器流量；<strong>負載平衡器（Load Balancer）</strong>：把海量請求平均分流到多部伺服器，防止單點故障（防 DDoS 必背！）。
        </li>
      </ul>`,
    trapsHtml: [
      '<p><strong>陷阱 1：以為 Cookie 存在伺服器上！</strong> — 錯！<strong>Cookie 存在用戶電腦（瀏覽器）</strong>，<strong>Session 資料才存在伺服器</strong>！</p>',
      '<p><strong>陷阱 2：以為做了客戶端驗證（JavaScript）就足夠安全！</strong> — 錯！黑客可直接停用 JavaScript 或繞過瀏覽器發送請求，敏感資料<strong>必須配合伺服器端驗證</strong>！</p>'
    ],
    chant: 'Cookie 存本地記偏好、Session 存伺服最安全；RWD 自動適應大小屏；GET 露網址 POST 藏封包；ping 測連通 ipconfig 查本機，CDN 就近快取負載平衡防當機！',
    examples: [{
      qHtml: '<p><strong>【例題 — Cookie 與 RWD（3 分）】</strong>某網上書店在網站上使用 Cookie 記錄顧客的購物車內容，並採用響應式網頁設計（RWD）。(a) 指出 Cookie 儲存在哪一端，以及用戶為何可能擔心第三方 Cookie 的私隱問題（2 分）；(b) 說明採用 RWD 對該書店的一項好處（1 分）。</p>',
      msHtml: '<p><strong>滿分拆解／Marking Scheme：</strong>(a) Cookie 儲存在<strong>用戶端（瀏覽器）</strong>（1 分）；第三方 Cookie 可跨網站追蹤用戶的瀏覽紀錄與購物習慣，造成個人私隱外洩或精準廣告滋擾（1 分）；(b) 網頁能自動適應手機、平板及電腦等不同螢幕尺寸，提升用戶體驗，且書店只需維護一套網頁，節省開發與維護成本（1 分）。</p>'
    }],
    s4Html: '<ul class="bullet-list"><li>本課已把所有可能出現在必修 C 卷一的選修 B 重疊考點 100% 補齊；選修 B 剩餘的 PHP 程式碼、SQLi/CSRF 程式實作、子網劃分計算等均屬純選修內容，不選修網絡可完全略過！</li></ul>',
    searchBlob: 'C5.4 已從選修移入必修 TCP/IP 四層 Cookie Session RWD 響應式網頁設計 GET POST 404 ping ipconfig nslookup CDN 負載平衡器'
  }
,
  {
    id: 'A4.5b',
    part: 'A',
    unit: 'A4 數據操縱與分析',
    title: '⭐ 零基礎第 0 課：必修數據庫基礎全補齊（6 層組織、DBMS 5 大優勢、最基本 SQL 語法）',
    goal: '為零基礎同學徹底補齊卷一必修數據庫所有底層基礎：6 層數據組織、DBMS vs Excel 5 大優勢、CHAR/VARCHAR/DECIMAL 陷阱、以及最基本的 SQL 查／增／改／刪／建表語法！',
    interactive: null,
    s1Html: `
      <h3>1. 數據組織 6 層次（由小到大，卷一必背！）</h3>
      <p><strong>位元（Bit）</strong> → <strong>位元組／字元（Byte）</strong> → <strong>欄位（Field，直欄）</strong> → <strong>記錄（Record，橫列）</strong> → <strong>資料表（Table）</strong> → <strong>數據庫（Database）</strong>。</p>
      <h3>2. 為何用 DBMS 取代多個分散 Excel 檔？（5** 必背 5 大優勢）</h3>
      <ul class="bullet-list">
        <li>① <strong>減少數據冗餘</strong>（資料只存一份）；② <strong>保持數據一致性</strong>（改一處全同步）；③ <strong>多用戶共享與併發控制</strong>（不互相覆蓋）；④ <strong>集中保安與權限控制</strong>；⑤ <strong>數據獨立性</strong>（改表結構免重寫前端）。</li>
        <li><strong>數據類型必考陷阱</strong>：香港 8 位電話／學號必用 <code>CHAR</code>/<code>VARCHAR</code>（不作數學運算、保留開頭 0）；金額必用 <code>DECIMAL(6,2)</code> 防浮點誤差！</li>
      </ul>
      <h3>3. 零基礎最基本 SQL：查、增、改、刪、建表</h3>
      <pre style="background:#0f172a;color:#f8fafc;padding:12px 14px;border-radius:10px;overflow-x:auto;font-size:12.5px;line-height:1.55;"><code>-- 1. 查資料（文字加單引號、數字不加引號）
SELECT SNAME, SCORE FROM STUDENT
WHERE CLASS = '6A' AND SCORE &gt; 60
ORDER BY SCORE DESC;

-- 2. 新增 / 修改 / 刪除（UPDATE 與 DELETE 千萬別忘 WHERE！）
INSERT INTO STUDENT (SID, SNAME, CLASS, SCORE) VALUES ('S05', '嘉欣', '6A', 90);
UPDATE STUDENT SET SCORE = SCORE + 5 WHERE SID = \'S01\';
DELETE FROM STUDENT WHERE SCORE &lt; 60;

-- 3. 建表 / 改表 / 刪表
CREATE TABLE STUDENT (SID CHAR(3) PRIMARY KEY, SNAME VARCHAR(20) NOT NULL, SCORE INT);
ALTER TABLE STUDENT ADD PHONE CHAR(8);
DROP TABLE STUDENT;</code></pre>`,
    trapsHtml: [
      '<p><strong>新手 3 大地雷：</strong>① 文字忘加單引號（必寫 <code>\'6A\'</code>）；② <code>UPDATE</code>/<code>DELETE</code> 漏寫 <code>WHERE</code> 導致全表被改或清空；③ <code>DELETE</code> 只刪記錄，<code>DROP TABLE</code> 連表結構一起徹底刪除！</p>'
    ],
    chant: '位元字節欄記表庫，DBMS 減冗餘保一致；查用 SELECT 配 FROM、WHERE、ORDER BY；增 INSERT、改 UPDATE、刪 DELETE 別忘 WHERE；文字加單引號，數字不用加！',
    examples: [
      {
        qHtml: '<p><strong>【熱身練習 1】</strong>列出 <code>STUDENT</code> 表中所有 <code>6B</code> 班學生的 <code>SID</code> 與 <code>SNAME</code>，按 <code>SCORE</code> 由高至低排列。</p>',
        msHtml: '<p><code>SELECT SID, SNAME FROM STUDENT WHERE CLASS = \'6B\' ORDER BY SCORE DESC;</code></p>'
      },
      {
        qHtml: '<p><strong>【熱身練習 2】</strong>把學號 <code>S01</code> 的分數加 5 分。</p>',
        msHtml: '<p><code>UPDATE STUDENT SET SCORE = SCORE + 5 WHERE SID = \'S01\';</code></p>'
      }
    ],
    s4Html: '<ul class="bullet-list"><li>已與獨立 A4 Google Doc《零基礎第 0 課：SQL 最基本語法》完全同步！</li></ul>',
    searchBlob: 'A4.5b 零基礎 SQL 最基本語法 SELECT FROM WHERE ORDER BY INSERT UPDATE DELETE CREATE TABLE DBMS'
  }
];
