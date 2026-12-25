# CLine46 Custom Firmware & Config (Default: Mac US / BT 4: Windows JIS)

1台の **CLine46** を **Mac（英字配列・デフォルト）** と **Windows（JIS配列・BT 4）** の両方で快適に使うための ZMK カスタムファームウェア設定リポジトリです。

ベース構成は [jpttm/zmk_config_CLine46 (`feat/scroll-inertia`)](https://github.com/jpttm/zmk_config_CLine46/tree/feat/scroll-inertia)（ころころKit 2026-08-24 標準版）と同等で、以下の機能をすべて維持しています。

* **DYA Studio** 対応（ブラウザからのキーマップ・マクロ・トラックボール調整）
* **ころころKit** トラックボールジェスチャー（レイヤー 7〜10、最大6グループ）
* **慣性スクロール**（`zmk-input-processor-scroll-inertia`）
* **JIS/US 配列切り替え**（`kot149/zmk-layout-shift`）

---

## レイヤー構成

**デフォルト（Layer 0）を Mac (US)**、**BT 4 接続時（Layer 1）を Windows (JIS)** としています。起動直後は Mac (US) モード・Layout Shift OFF のため、Mac では再起動後も押し直し不要でそのまま使えます。

| Layer | 名前 | 用途 |
|---:|---|---|
| 0 | `default_layer` | Mac (US) ベース（起動時のデフォルト。左 `Opt` / 右 `Cmd`、スペース左右は `LANG2` 英数 / `LANG1` かな、`Enter` 長押し＝Layer 6） |
| 1 | `WIN` | **Windows (JIS) 用**ベース（左 `Win` / 右 `Alt`、`無変換`/`変換`、`Enter` 通常キー。他は `&trans` で透過） |
| 2 | `NUM_SYM` | 数字・記号（`,`位置＝`` ` `` / `.`位置＝`~` を追加。Mac時はUS出力、Win時はLayout Shift ONでJIS補正） |
| 3 | `SCROLL` | スクロール・**BLE＋OS連動切替**・手動OS切替・`studio_unlock` |
| 4 | `MAC_MOUSE` | **Mac 用**ファンクション・`Cmd` ショートカット・マウス・カーソル（`英数`長押し） |
| 5 | `WIN_MOUSE` | **Windows 用**ファンクション・`Ctrl` ショートカット・マウス・カーソル（`無変換`長押し） |
| 6 | `MAGNET` | **Mac 用 Magnet** ウィンドウ配置（右親指 `Enter` 長押し） |
| 7〜10 | `GESTURE1`〜`4` | ころころKit ジェスチャー用（`CLine46_R.overlay` で Layer 0,1,2,4,5,6 は保護済み） |

---

## BLE 切替と Mac/Win 連動（Layer 3: `SCROLL`）

Layer 3（`.` の右隣キー長押し）で BLE プロファイルを切り替えると、**OS レイヤーと JIS/US 配列変換（Layout Shift）も同時に切り替わります**。

| キー位置（Layer 0基準） | マクロ | 動作 |
|---|---|---|
| `LALT`（Zの下） | `&bt_mac0` | **BT 0** + JIS変換 OFF (`&tog_ls_off`) + Macベース (`&to 0`) |
| `X` | `&bt_mac1` | **BT 1** + JIS変換 OFF (`&tog_ls_off`) + Macベース (`&to 0`) |
| `C` | `&bt_mac2` | **BT 2** + JIS変換 OFF (`&tog_ls_off`) + Macベース (`&to 0`) |
| `V` | `&bt_mac3` | **BT 3** + JIS変換 OFF (`&tog_ls_off`) + Macベース (`&to 0`) |
| `S` | `&bt_win4` | **BT 4** + JIS変換 ON (`&tog_ls_on`) + Winベース (`&to 1`) |
| `Y` | `&mode_mac` | BLE切替なしで Mac(US) モードへ切替（USB接続時等） |
| `U` | `&mode_win` | BLE切替なしで Win(JIS) モードへ切替（USB接続時や再起動直後用） |
| `I` | `&tog_ls` | JIS/US 配列変換のみ手動トグル |

> **電源入れ直し直後の挙動**  
> 電源スイッチを入れ直すと ZMK は初期状態（Layer 0 = Mac US / Layout Shift OFF）で起動します。Mac 接続時はそのまま使え、Windows (BT 4) 接続のまま再起動した場合のみ `&bt_win4` または `&mode_win` を1回押してください。

---

## ショートカット差分（Layer 4: Mac / Layer 5: Win）

| 位置（Layer 0基準） | Layer 4（Mac・デフォルト） | Layer 5（Win・BT 4） | 機能 |
|---|---|---|---|
| `Y` | `Cmd+Shift+Z` | `Ctrl+Y` | やり直し (Redo) |
| `U` | `Cmd+C` | `Ctrl+C` | コピー |
| `I` | `Cmd+V` | `Ctrl+V` | ペースト |
| `O` | `Cmd+X` | `Ctrl+X` | カット |
| `P` | `Cmd+W` | `Ctrl+W` | タブを閉じる |
| `[`（Pの右） | `Cmd+T` | `Ctrl+T` | 新規タブ |
| `H` | `Cmd+Z` | `Ctrl+Z` | 元に戻す (Undo) |
| `-`（Lの右） | `Cmd+F` | `Ctrl+F` | 検索 |
| `]`（-の右） | `Cmd+R` | `Ctrl+R` | リロード |
| `N` | `Cmd+A` | `Ctrl+A` | 全選択 |
| `.` の右（`SCROLL`位置） | 無効 (`&none`) | 無効 (`&none`) | 矢印横の誤爆防止 |
| 右端（`RSHIFT`位置） | 透過 (`RShift`) | 透過 (`RShift`) | 矢印と併用で範囲選択 |
| 右下（`DEL`左） | `Ctrl+A` | `Home` | 行頭移動（ターミナル・テキスト共通） |
| 右下（`DEL`） | `Ctrl+E` | `End` | 行末移動（ターミナル・テキスト共通） |

---

## Mac 用 Magnet レイヤー（Layer 6: `Enter` 長押し）

右親指の `Enter` を長押ししている間、左手の 3×3 グリッド（`QWE / ASD / ZXC`）で画面の 9 エリアへ配置でき、右手で 3分割・2/3分割を操作できます。

| エリア | キー（Layer 0基準） | Magnet 動作 | ショートカット |
|---|---|---|---|
| 左手 3×3 | `Q` / `W` / `E` | 左上 1/4 ・ 上半分 ・ 右上 1/4 | `⌃⌥U` / `⌃⌥↑` / `⌃⌥I` |
| 左手 3×3 | `A` / `S` / `D` | 左半分 ・ 最大化 ・ 右半分 | `⌃⌥←` / `⌃⌥↵` / `⌃⌥→` |
| 左手 3×3 | `Z` / `X` / `C` | 左下 1/4 ・ 下半分 ・ 右下 1/4 | `⌃⌥J` / `⌃⌥↓` / `⌃⌥K` |
| 左手 補助 | `R` / `T` | 前モニタ ・ 次モニタ | `⌃⌥⌘←` / `⌃⌥⌘→` |
| 左手 補助 | `F` / `G` / `Space` | 中央寄せ ・ 元に戻す ・ 最大化 | `⌃⌥C` / `⌃⌥⌫` / `⌃⌥↵` |
| 右手 分割 | `U` / `I` / `O` | 左 2/3 ・ 中央寄せ ・ 右 2/3 | `⌃⌥E` / `⌃⌥C` / `⌃⌥T` |
| 右手 分割 | `J` / `K` / `L` | 左 1/3 ・ 中央 1/3 ・ 右 1/3 | `⌃⌥D` / `⌃⌥F` / `⌃⌥G` |
| 右手 補助 | `M` / `,` / `.` / `BS` | 前モニタ ・ 元に戻す ・ 次モニタ ・ 元に戻す | `⌃⌥⌘←` / `⌃⌥⌫` / `⌃⌥⌘→` / `⌃⌥⌫` |

---

## Mac 側 Karabiner-Elements 設定について

Mac モード（Layer 0）ではキーボードから直接 **`LANG2`（英数）** / **`LANG1`（かな）** を送出するため、**Karabiner-Elements なしでも** Mac / iPad で英数・かな切替が動作します。

既存の Karabiner-Elements 設定（`japanese_pc_nfer` → `japanese_eisuu`、`japanese_pc_xfer` → `japanese_kana`）を入れたままでも競合は起きません。

---

## ビルドと書き込み手順

1. このリポジトリを GitHub に push します。
2. GitHub の **Actions** タブでビルドワークフロー（`.github/workflows/build.yml`）の完了を待ち、Artifacts から `firmware.zip` をダウンロードします。
3. 解凍した `.uf2` を左右のコントローラ（Seeed XIAO nRF52840）へ書き込みます。
   * 片側を USB 接続 → Reset スイッチをダブルクリック → `XIAO-SENSE` ドライブへ対応するファイルをコピー
   * 右側: `CLine46_R.uf2` / 左側: `CLine46_L.uf2`

> **注意**: 以前に DYA Studio 上でキーマップを保存していた場合、ZMK 内部フラッシュ（NVS）の保存内容がファームウェア側より優先されます。新しいキーマップが反映されない場合は、DYA Studio 上でリセットするか `settings_reset.uf2` を一度書き込んでから再度ファームウェアを書き込んでください（`settings_reset` を行うと BLE ペアリングも初期化されます）。

---

## タイピング特訓ウェブアプリ (`trainer/`)

このリポジトリの CLine46 キーマップに完全連動した、プログラマー・Linux Shell・Vim 向けのタイピング練習アプリを [trainer/index.html](trainer/index.html) に同梱しています。

* **起動方法（ビルド・サーバ不要）**:
  ```bash
  open trainer/index.html
  ```
* **主な機能**:
  * **CLine46 実機レイアウトガイド**：次に打つ文字に応じて Layer 0 / Layer 1（`Hold Space`）や `Shift` の同時押し位置をリアルタイム点灯
  * **6つの練習カテゴリ**：記号特訓 (L1) / Linux Shell / Vim モーション & Ex / プログラミング (TS, Python, Rust, Go, SQL, Regex) / 技術英文 & Commit / 苦手キー集中特訓
  * **ブラインドモード & ヒートマップ**：ミス時のみヒント表示、累積ミス率のキーボードヒートマップ、任意テキスト持ち込み対応

