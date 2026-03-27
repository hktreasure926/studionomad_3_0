# StudioNomad 3.0 — Agent Skills Hierarchy v1

> Positioning:
> **StudioNomad 3.0 = AI Pin-up Board System**
> for architecture / interior / small design studio workflows.
>
> 核心不是生圖，不是炫技式 AI magic。
> 核心是把 messy input 變成 **clear direction output**，
> 讓前期設計討論更清楚、更可 review、更可 present。

## 1. Hierarchy 原則

StudioNomad 3.0 的 skills 不應該全部平排。

應該分成三層：

### Core
真正的產品靈魂。沒有這些，就不是 StudioNomad 3.0。

### Secondary
很重要，會大幅提升使用價值，但不是產品 identity 本身。

### Plug-in
加速工具、驗證工具、視覺工具。有用，但不應該主導產品主語。

## 2. Core Skills

### `brief_interpreter`
把很亂的 brief、meeting notes、client 想法、keywords，整理成可工作的設計 framing。

作用：
- 抽出 project intent
- 抽出 must keep
- 抽出 must explore
- 抽出 decision target
- 抽出風險與模糊區

### `reference_clusterer`
把 reference images / links / videos / notes，整理成幾條不同方向的 reference clusters。

作用：
- 分群 mood
- 分群 material cues
- 分群 atmosphere
- 分群 style tendencies
- 找出互相矛盾或重疊的 references

### `studio_profile_summarizer`
把 studio 的 style habits、presentation tone、avoid list、偏好材料與 mood，整理成 reusable studio context。

作用：
- 建立 studio background layer
- 保存 style modes
- 保存 brief logic
- 保存 presentation preference
- 保存 avoid patterns

### `direction_framer`
根據 brief + references + studio profile，提出 2–3 條真正有差異的 concept paths。

作用：
- 輸出 Option A / B / C
- 每個 option 有清楚 concept title
- 每個 option 有 concept statement
- 每個 option 有 key words
- 每個 option 有 pros / trade-offs
- 每個 option 有 recommended use

### `board_curator`
把板上的內容重新整理、pin 重點、建立 hierarchy，讓 output 變得可 review、可 present。

作用：
- 整理 board layout
- 決定什麼要 pin
- 決定什麼要 collapse
- 決定哪些卡應該 grouped
- 讓 output 從 messy working state 變成 readable board

### `context_linker`
把不同板之間的內容連起來，讓 Discussion Desk 知道現在在談哪塊板、哪張圖、哪個 option。

作用：
- link board to board
- link message to board
- link reference to option
- link brief item to direction logic
- 保持上下文不散

## 3. Secondary Skills

### `presentation_packer`
把 direction board 整理成 review-ready / client-ready output。

### `board_compare_helper`
幫使用者比較不同 option，例如 safe vs bold、balanced vs identity-driven。

### `annotation_helper`
幫板上的圖、字、reference、sketch 做標註、callout、issue tags、rationale tags。

### `discussion_memory`
幫 Discussion Desk 保持對話脈絡，記得這次 project 正在討論的板和方向。

### `profile_compare`
比較 current studio profile、saved version、seed version。

## 4. Plug-in Skills

### `massing_to_render`
把 massing 很快轉成 render-like visual。

### `angle_shift`
快速換視角。

### `weather_shift`
快速換天氣 / 時段 / lighting mood。

### `style_transfer`
快速換材料、視覺風格、色調。

### `vision_analysis`
讓 AI 看 reference、看 sketch、看 output，快速產生 summary 或 remarks。

## 5. 最終 Layering

### Core
- `brief_interpreter`
- `reference_clusterer`
- `studio_profile_summarizer`
- `direction_framer`
- `board_curator`
- `context_linker`

### Secondary
- `presentation_packer`
- `board_compare_helper`
- `annotation_helper`
- `discussion_memory`
- `profile_compare`

### Plug-in
- `massing_to_render`
- `angle_shift`
- `weather_shift`
- `style_transfer`
- `vision_analysis`

## 6. 一句總結

StudioNomad 3.0 的主體不是 rendering system，而是 **interactive AI pin-up board system**。
真正該 keep 的 skills，是那些讓板會思考、會整理、會比較、會固定方向的 skills。
rendering 相關能力，應該降成 plug-in。
