# StudioNomad 3.0 — Rebuild Guardrails and Bug Avoidance

> Purpose:
> rebuild cleaner,
> but do not repeat the same mess.

## 1. Rebuild 原則

StudioNomad 3.0 可以重建，但只可以：

## rebuild the shell and architecture
不是
## rebuild the product idea from zero

## 2. 一定要保留的 essence

- one `/workspace`
- one shared shell
- Pin-up Board
- Discussion Desk
- Drawer
- profile mode
- project mode
- onboarding → brief → directions → refine → final
- StudioProfile / requestState / selectedDirection / messages 這條資料骨架

## 3. 過去已暴露的 failure patterns

### 3.1 Split identity
舊 repo 還留有 portal / rendering platform 的身份殘影。

### 3.2 Giant shell problem
單一 shell component 承擔太多責任：
- route
- storage
- workflow
- chat
- upload
- state
- toast
- drawer

### 3.3 Form drift
板很容易重新變成 form page。

### 3.4 Generic chat drift
Discussion Desk 很容易變成普通 chatbot panel。

### 3.5 Local storage parsing risk
舊邏輯已經顯示 messages parse failure、profile parse failure 都有可能發生。

### 3.6 Duplicate action / race condition risk
workflow actions 曾需要 in-flight guard。

### 3.7 Invalid project state risk
例如：
- no base image
- no selected direction
- stale route direction
- stale saved profile

### 3.8 Fallback neglect
AI draft 失敗與 fallback 已經是現實情況。

## 4. Architecture guardrails

### Frontend
- one workspace shell
- no split-page mentality
- board metaphor first
- one Discussion Desk only
- board focus states should be explicit

### Backend / services
- profile service
- storage service
- workflow service
- chat service
- image / vision service
- presentation service

不要再把 UI、workflow、storage 混寫在同一個 component 裡。

## 5. UI guardrails

### Do
- calm editorial hierarchy
- tonal layers
- soft fillet geometry
- board depth
- discussion desk attachment
- present mode and working mode

### Don’t
- dashboard widgets
- enterprise chrome
- PM tool language
- hard panel splitting
- generic AI chatbot styling

## 6. Build order guardrail

永遠按這個順序做：

### Step 1
freeze essence

### Step 2
rebuild shell

### Step 3
extract services

### Step 4
deepen boards

### Step 5
add plug-ins

不要反過來先做 plug-ins。

## 7. 最後一句

StudioNomad 3.0 的重建，不是要更複雜，而是要：

## 更清楚、更穩、更不會再亂掉。
