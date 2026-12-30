# 🎵 UltraSoundEngine v1.0 — POINT STUDIO 공용 프리미엄 사운드 엔진 가이드

> 모든 게임이 공유하는 Web Audio 신스 사운드 엔진. **단일 IIFE · 외부 의존 0 · 외부 요청 0 · 30KB 미만.**
> `window.UltraSoundEngine` 노출, `UltraSoundEngine.version === '1.0.0'`.

| 항목 | 값 |
| --- | --- |
| 엔진 본체 | `assets/code/ultra-sound-engine.v1.js` (29.8 KB, **동결 · 영구 보존**) |
| 라이브 데모 | `assets/demos/ultra-sound-engine-v1-demo.html` |
| 허브 등록 | `assets.json` → `id: "ultra-sound-engine"` (type `code`, version `v1.0`, `changelog[]` 포함) |
| 절대 URL | `https://redtreesun.github.io/point/assets/code/ultra-sound-engine.v1.js` |
| 데모 URL | `https://redtreesun.github.io/point/assets/demos/ultra-sound-engine-v1-demo.html` |
| 문서 위치 | 이 파일 (`docs/ultra-sound-engine-guide.md`) — `docs.json`의 게임 기획서 100개 규약에는 넣지 않음 |

---

## 1. 게임 연결법 (5줄)

```html
<script src="https://redtreesun.github.io/point/assets/code/ultra-sound-engine.v1.js"></script>
<script>
  const snd = UltraSoundEngine.create();          // 1) 인스턴스 생성 (AudioContext는 첫 제스처 때 생성)
  snd.playMusic('citypop-synthwave', { mood: 'battle' }); // 2) 장르 BGM 시작 (프리셋 id 또는 커스텀 스코어)
  snd.playSfx('coin');                             // 3) 효과음 — 언제든 겹쳐 재생
  snd.setMood('boss');                             // 4) 무드 전환 (calm | battle | boss | story)
</script>
```

- 허브 안 게임(`games/*.html`)에서는 상대 경로 `../assets/code/ultra-sound-engine.v1.js`를 쓴다.
- iOS/Android 자동재생 잠금은 엔진이 자동으로 푼다. 생성 시 `pointerdown · touchstart · keydown · click`을 캡처해 첫 제스처에서 `unlock()` 하므로, 게임 쪽에서 별도 처리 없이 버튼 클릭과 동시에 소리가 난다.
- `AudioContext` 미지원/생성 실패 환경에서는 **조용한 no-op 폴백**으로 전환된다(`getState().dead === true`, 모든 호출이 예외 없이 무시됨).

### 신호 체인

```
musicBus(악기) ─┐
sfxBus(SFX) ────┴→ lowpass(BiquadFilter, setMix.cutoff)
                    ├→ dry ───────────────────────────────────────────┐
                    ├→ reverbSend → Convolver(프로시저럴 IR) → reverbReturn ─┤
                    └→ delaySend → 스테레오 핑퐁 딜레이(+lowpass 피드백) → delayReturn ─┤
                                                                                   ▼
                       DynamicsCompressor(마스터 리미터) ⇄ bypass → masterGain → Analyser → destination
```

- **프로시저럴 컨볼루션 리버브**: 2.6초 임펄스 응답을 코드로 생성(노이즈 감쇠 + 초기 반사 + 꼬리 저역 감쇠). 외부 IR·오디오 파일 **0개**.
- **스테레오 핑퐁 딜레이**: 템포의 점8분음표(`60/BPM × 0.75`)에 맞춰 자동 변경, 피드백 경로에 4.2kHz 로우패스.
- **마스터 리미터**: `DynamicsCompressorNode`(threshold −14dB · ratio 10 · attack 4ms · release 180ms), `mix.compressor`로 ON/OFF 바이패스.

---

## 2. API 레퍼런스 (`UltraSoundEngine.create(opts)` 인스턴스)

### 정적 멤버

| 멤버 | 설명 |
| --- | --- |
| `UltraSoundEngine.version` | `'1.0.0'` |
| `UltraSoundEngine.create(opts?)` | 새 엔진 인스턴스. `opts = { mix, mood, muted }` |
| `UltraSoundEngine.shared(opts?)` | 앱 전체가 공유하는 싱글턴 (게임 1개당 1개 인스턴스 권장) |
| `UltraSoundEngine.presets` | BGM 프리셋 6종 배열 (각 항목: id·name·emoji·bpm·beats·key·swing·desc·mix·chords·tracks) |
| `UltraSoundEngine.sfxNames` | SFX 12종 이름 배열 |
| `UltraSoundEngine.instruments` | 악기 8종 키 배열 |
| `UltraSoundEngine.moods` | `['calm','battle','boss','story']` |
| `UltraSoundEngine.noteToMidi('C4')` / `midiToFreq(60)` | 음이름 ↔ MIDI ↔ Hz 변환 |

### 인스턴스 메서드

| 메서드 | 설명 |
| --- | --- |
| `unlock()` | AudioContext 생성/재개(iOS·Android 잠금 해제). 첫 제스처 핸들러에서 자동 호출됨. 성공 시 `true` |
| `playMusic(presetOrScore, opts?)` | BGM 시작. `presetOrScore`는 프리셋 id(별칭 허용) 또는 커스텀 스코어 객체. `opts = { mood }`. 같은 프리셋을 다시 부르면 처음부터 재시작 |
| `stopMusic(fadeMs?)` | BGM 정지(기본 160ms 페이드아웃). SFX는 계속 재생 가능 |
| `setMood(mood)` | `calm`(0.94×·드럼 약)·`battle`(1.0×)·`boss`(1.10×·+옥타브 더블링·저역 강화)·`story`(0.86×·드럼 거의 제거) |
| `playSfx(name, opts?)` | SFX 재생. `opts = { gain, pitch, when }` (`pitch`=배율, `when`=초 단위 지연). 별칭: attack→hit, crit→critical, guard/block→parry, explode/boom→explosion, roll/dodge→dash, pickup→coin, select/draw→card, type/key→typing, alarm/alert→warning, victory/win→clear |
| `playNote(inst, note, opts?)` | 단음/악기 연주. `note`는 `'C4'`/`'F#3'`/`'Bb2'` 또는 MIDI 번호. `opts = { dur, gain, when }` |
| `setMix(partial)` | 믹서 부분 갱신(아래 표). 재생 중에도 즉시 반영(스무딩 램프) |
| `setMute(bool?)` / `toggleMute()` | 음소거. `setMute()` 인자 없으면 토글. 반환값은 현재 muted |
| `getAnalyser()` | 마스터 `AnalyserNode`(fftSize 2048). 오실로스코프/스펙트럼 시각화용. 준비 전 `null` |
| `getState()` | `{ version, ready, dead, playing, mood, preset, bpm, muted, mix, ctxState, sampleRate }` |
| `dispose()` | 타이머·이벤트·AudioContext 정리 |

### `setMix()` 키

| 키 | 기본값 | 범위 | 설명 |
| --- | --- | --- | --- |
| `master` | `0.8` | 0–1.5 | 마스터 볼륨 |
| `music` | `0.85` | 0–1.5 | BGM 버스 |
| `sfx` | `0.9` | 0–1.5 | SFX 버스 |
| `reverb` | `0.35` | 0–1.5 | 리버브 리턴 믹스(프로시저럴 IR) |
| `delay` | `0.22` | 0–1.2 | 딜레이 리턴 믹스 |
| `delayFeedback` | `0.32` | 0–0.9 | 딜레이 피드백 |
| `cutoff` | `11000` | 80–18000 Hz | 버스 로우패스 컷오프 (무드 배율이 곱해짐) |
| `compressor` | `true` | bool | 마스터 리미터 ON/OFF |

프리셋의 `mix` 제안값(데모가 슬라이더에 반영): 각 프리셋 데이터의 `mix: { reverb, delay, delayFeedback, cutoff }`.

---

## 3. 내장 콘텐츠

### 장르 BGM 프리셋 6종 (`playMusic(id)`)

| id (별칭) | 이름 | BPM | 박자 | 조성 | 특징 |
| --- | --- | --- | --- | --- | --- |
| `steampunk-metal` (steampunk·metal) | ⚙️ 스팀펑크 메탈 | 128 | 4/4 | E minor | 증기 톱니 킥·스네어, 갤럽 베이스, 브라스 스탭, 디스토션 신스 리드(heavy 레이어) |
| `jazz-funk-brass` (jazz·funk) | 🎷 재즈펑크 브라스 | 98 | 4/4 스윙 0.62 | C (Dm7–G7–Cmaj7–Am7) | 브라스 스탭, 슬랩 베이스, 글래스 피아노 애드립, 벨 |
| `citypop-synthwave` (citypop·synthwave) | 🌃 시티팝 신스웨이브 | 112 | 4/4 | A major (Amaj7–F#m7–Dmaj7–E7) | 오프비트 디스코 베이스, 현악 패드, 글래스 피아노 컴핑, 브라스 멜로디 |
| `nordic-folk-drums` (folk·nordic) | 🛡️ 북유럽 포크×드럼 | 88 | 3/4 (12스텝) | D minor | 톰·프레임 드럼·셰이커, 마림바 리프, 낮은 현악 드론 |
| `dark-noir-piano` (noir·piano) | 🕵️ 다크 누아르 피아노 | 72 | 4/4 스윙 0.5 | D minor (Dm9–Gm7–BbM7–A7) | 비 오는 밤의 글래스 피아노, 림·브러시, 낮은 현악 |
| `fairy-orchestra` (fairy·orchestra) | 🧚 동화 오케스트라 | 140 | 4/4 | C major (C–G–Am–F) | 현악 패드, 글래스 피아노 아르페지오, 브라스 멜로디, 벨 |

스케줄러: 25ms 인터벌 + 0.14s 룩어헤드, 16분음표 그리드(3/4는 12스텝), `AudioContext.currentTime` 기준 절대 시각 예약 → 백그라운드 타이머 흔들림 최소화.

### 악기 8종 (`playNote(inst, note)`)

| 키 | 이름 | 합성 방식 |
| --- | --- | --- |
| `glassPiano` | 유리 피아노 | FM(비율 3.01 + 4.01 배음), 글래스 틴 |
| `brass` | 황동 브라스 | 2×소우 + 트라이앵글, 로우패스 엔벨로프, 비브라토 |
| `electricBass` | 일렉트릭 베이스 | 소우+스퀘어 → 로우패스 엔벨로프 + 서브 사인 |
| `synthLead` | 신스 리드 | 디튠 소우 2기 + 옥타브 스퀘어, 비브라토 |
| `stringsPad` | 현악 패드 | 3×디튠 소우 + 서브, 슬로우 어택(0.42s)·롱 릴리즈 |
| `organ` | 오르간 | 가산 8배음(0.5×~8×) + 키 클릭 노이즈 + 코러스 |
| `marimba` | 마림바 | FM 목금(비율 3.93) + 말렛 노이즈 |
| `bell` | 벨 | 비배음 FM(3.5×) + 2.76×·5.4× 부분음 |

### SFX 12종 (`playSfx(name)`)

`hit` 타격 · `critical` 크리티컬 · `parry` 패리 · `explosion` 폭발 · `dash` 대시 · `jump` 점프 · `card` 카드 · `coin` 코인 · `levelup` 레벨업 · `typing` 타이핑 · `warning` 경고 · `clear` 클리어

---

## 4. 커스텀 스코어 (`playMusic(score)`)

프리셋과 같은 구조의 객체를 넘기면 게임 전용 BGM이 된다.

```js
snd.playMusic({
  id: 'dungeon', bpm: 104, beats: 3, key: 45, swing: 0.3,       // key = 코드 루트 MIDI (A2=45)
  chords: [[0, 'm'], [8, 'M'], [3, 'm'], [10, 'M']],           // [key 기준 반음, 코드] 1코드=1마디
  tracks: [
    { k: 'drum', inst: 'kick',  pat: 'x.....x.....', gain: 0.9, layer: 'rhythm' },
    { k: 'drum', inst: 'shaker', pat: 'x.x.x.x.x.x.', gain: 0.25, layer: 'rhythm' },
    { k: 'seq', inst: 'electricBass', seq: [0, null, 0, 7, null, 0], gain: 0.8, oct: 0, len: 0.9 },
    { k: 'seq', inst: 'marimba', seq: [12, 7, 12, 14, 12, 7], gain: 0.28, oct: 2, len: 0.5, layer: 'lead' },
    { k: 'chord', inst: 'stringsPad', pat: 'x...........', gain: 0.2, oct: 1, len: 12 }
  ]
});
```

- `k: 'drum'` → `pat` 문자 `x`(정상) · `o`(강조: 스네어 고스트/오픈 햇/클랩) · `.`(쉼). `inst`: kick·snare·hat·clap·tom·rim·shaker
- `k: 'seq'` → `seq` 배열의 각 값은 **코드 루트 기준 반음 오프셋**, `null`은 쉼. `oct`(옥타브 추가), `len`(음 길이, 스텝 단위)
- `k: 'chord'` → `pat` 위치에 코드 화음 전체 재생. `oct`, `len`(스텝), `strum`(초, 아르페지오 간격)
- `layer`: `core`(항상) · `rhythm`(무드에 따라 감쇠) · `lead` · `heavy`(calm/story에서 0 — boss에서 가산)
- 코드 종류: `m` `M` `5` `m7` `M7` `7` `sus4` `dim` `m9` `M9` `add9` `m6`

---

## 5. 버전 고정(pin) · 롤백 규칙 (중요)

이 저장소의 게임들은 "이전 버전을 지우지 않고 나란히 보존"하는 방식으로 롤백한다. 사운드 엔진도 같은 규칙을 따른다.

### 파일 규칙 — 절대 덮어쓰지 않는다

- **`assets/code/ultra-sound-engine.v1.js` 는 v1.0.0 릴리스 시점 그대로 동결(frozen).** 버그 수정·기능 추가로 이 파일을 수정하지 말 것.
- 새 버전은 **새 파일명으로 추가만** 한다:
  - v1 계열 패치/마이너 → `assets/code/ultra-sound-engine.v1.1.js` (v1.0 연속)
  - 차기 메이저 → `assets/code/ultra-sound-engine.v2.js`
- 데모도 같은 규칙: `assets/demos/ultra-sound-engine-v1-demo.html`, 이후 `…-v2-demo.html`.
- `assets/images/`에 이 엔진용 PNG를 추가하지 않는다(용량 절약 규칙).

### 핀(pin) — 게임은 정확한 파일을 참조한다

```html
<!-- v1.0에 고정 -->
<script src="https://redtreesun.github.io/point/assets/code/ultra-sound-engine.v1.js"></script>
<!-- 런타임 확인 -->
<script>console.log(UltraSoundEngine.version); // '1.0.0'</script>
```

- 파일명에 버전이 박혀 있으므로 URL만으로 버전이 고정된다. 언제 로드하든 같은 코드가 온다.
- 새 버전이 나와도 핀한 게임은 아무 영향도 받지 않는다.

### 롤백 — 이전 파일로 되돌리면 끝

1. **게임 단위 롤백**: `<script src>`를 이전 버전 파일명으로 되돌린다(예: `v2.js` → `v1.js`). 이전 파일이 남아 있으므로 즉시 롤백된다.
2. **허브 표시 롤백**: `assets.json`의 `ultra-sound-engine` 항목 `version`을 이전 값으로, `path`/`url`을 이전 파일로 되돌리면 에셋 카드의 "실시간 테스트"·"코드 복사"도 이전 버전을 가리킨다. `changelog[]` 항목은 지우지 말고 그대로 남긴다(이력 보존).
3. **허브 UI**: 에셋 카드의 `🏷️ 버전` 칩과 `📜 히스토리 N` 버튼(게임 카드의 히스토리와 동일한 모달)에서 각 버전의 노트와 `▶ 이 버전 파일 열기` / `▶ 이 버전 데모` 링크로 이전 버전을 확인·복원한다.

### 새 버전 추가 절차

1. 직전 버전 파일은 그대로 두고 새 파일을 만든다: `assets/code/ultra-sound-engine.v2.js` (내부 `VERSION = '2.0.0'`, `window.UltraSoundEngine.version`).
2. 데모를 추가한다: `assets/demos/ultra-sound-engine-v2-demo.html` (v1 데모는 보존).
3. `assets.json`의 `ultra-sound-engine` 항목을 갱신(합집합 병합 · 기존 항목 감소 금지):
   - `version`: `"v2.0"`
   - `path` / `url`: 새 파일 경로
   - `demoUrl`: 새 데모
   - `changelog` **맨 앞(최신)** 에 새 항목 추가:
     ```json
     { "version": "v2.0", "date": "YYYY-MM-DD", "note": "변경 요약", "url": "./assets/code/ultra-sound-engine.v2.js", "demoUrl": "./assets/demos/ultra-sound-engine-v2-demo.html" }
     ```
   - 기존 `v1.0` 항목은 손대지 않는다 (구 `url`·`demoUrl`이 그대로 이전 버전 링크가 된다).
4. 이 가이드의 버전 표를 갱신하고, 게임은 새 파일명으로 한 줄만 바꿔 핀을 올린다.
5. 푸시 전 `git fetch origin main && git rebase origin/main`, 라이브 HTTP 200 확인(엔진·데모·이 가이드).

---

## 6. 라이브 데모 (`assets/demos/ultra-sound-engine-v1-demo.html`)

- 장르 BGM 6종 버튼 · 무드 4종 · 정지
- 악기 패드 8종(대표 프레이즈) · SFX 12종
- 실시간 믹서: 마스터 볼륨 · 리버브 믹스 · 딜레이 피드백 · 로우패스 컷오프 · 컴프레서 토글
- 실시간 오실로스코프 + 스펙트럼 Canvas (`getAnalyser()`)
- A/B 즉시 비교: **A. 구형 단순 비프음**(오실레이터 1개 원음) vs **B. 프리미엄 엔진**(FM 유리 피아노 + 현악 패드 + 벨 + 코인 SFX가 리버브·딜레이·리미터를 통과)
- 요청은 `ultra-sound-engine-v1-demo.html` + `ultra-sound-engine.v1.js` 2건뿐(외부 도메인 요청 0건)

## 7. 게임별 빠른 사용 예

```js
const snd = UltraSoundEngine.create({ mix: { master: 0.75, reverb: 0.35 } });
btnAttack.onclick = () => snd.playSfx('hit');
btnCrit.onclick   = () => { snd.playSfx('critical'); };
btnStart.onclick  = () => { snd.playMusic('steampunk-metal'); snd.setMood('battle'); };
bossSpawn         = () => snd.setMood('boss');
storyMode         = () => snd.setMood('story');
gameOver          = () => { snd.stopMusic(400); snd.playSfx('warning'); };
```

---

# 🎵 UltraSoundEngine v2.0 — 몽환·무잡음 (v1.0 원문은 위에 그대로 보존)

> 실제 폰 청음 피드백: **"잔잔하거나 몽환적인 분위기의 느린 곡은 구사하지 못하는 것 같아. 그리고 지지직거려."**
> v1.0 파일(`ultra-sound-engine.v1.js` · `ultra-sound-engine-v1-demo.html`)은 **한 글자도 수정하지 않고 영구 보존**한다. 롤백은 `assets.json`의 `changelog[]` → `▶ 이 버전 파일 열기`로 v1.0을 그대로 다시 쓰면 된다.

| 항목 | v2.0 값 |
| --- | --- |
| 엔진 본체 | `assets/code/ultra-sound-engine.v2.js` (61 KB) — `UltraSoundEngine.version === '2.0.0'` |
| 라이브 데모 | `assets/demos/ultra-sound-engine-v2-demo.html` (🌙 몽환 4 / 🔥 리듬 6 탭 + v1↔v2 실측 비교 + 피크 미터) |
| 절대 URL | `https://redtreesun.github.io/point/assets/code/ultra-sound-engine.v2.js` |
| v1.0 (영구 보존) | `assets/code/ultra-sound-engine.v1.js` · `assets/demos/ultra-sound-engine-v1-demo.html` |

## 1. 지지직·클리핑·팝을 없앤 방법

| 원인(v1.0) | v2.0 처리 |
| --- | --- |
| 무거운 2.6s 컨볼루션 리버브(모바일 CPU 크랙클) | **경량 FDN 리버브**(8 컴브 + 올패스 2단, DelayNode만 사용) |
| 1~3ms 어택(팝/클릭) | 모든 엔벨로프 최소 어택 **0.006s**, 모든 감쇠는 **0.0001로 페이드**(0 직행 금지) |
| 출력 상한 없음 | 마스터 기본 0.68 · **소프트 클립 0.86 + 가드 0.90**(4x 오버샘플 링잉까지 차단) · 글루 컴프(-20dB, 2.4:1) |
| 스케줄러 밀리면 몰아서 예약(버스트 클릭) | 룩어헤드 **0.20s** · 인터벌 **40ms** · 밀리면 그리드로 건너뜀(`stats.lateSkips`) |
| 동시 발음 무제한 | **보이스 풀 32**(악기별 잔향 길이로 점유 계산, 초과 시 새 음만 생략) |
| 리버브/딜레이 리턴이 다시 센드로(되먹임) | dry/wet 합류점(`outIn`) 분리 — 젖은 소리는 센드로 돌아가지 않음 |
| 화음 음별 게인 미정규화 | 화음은 `gain × 0.9 / √(음수)`로 정규화 |
| SFX 12종 음량 편차(대시 0.09 vs 폭발 0.76) | `SFX_TRIM`으로 체감 음량 통일(0.24~0.62) |

### 실측 (Playwright · Float32 타임도메인, 390×800 / 1280×800 동일)

| 측정 | v1.0 | v2.0 |
| --- | --- | --- |
| 프리셋 10종 최대 피크 | 0.81 (6종 중) | **0.823** |
| 0.99 이상 클리핑 샘플 | 0 | **0** |
| 8연타 스트레스 피크 | 0.943 | **0.874** (리미터 ON) |
| RMS(스팀펑크) | 0.245 | **0.204** |
| RMS(다크 누아르) | 0.211 | **0.135** |
| 리미터 OFF + 마스터 0.95 | (상한 없음) | 1.24 · 클리핑 541샘플 → ON이면 0.85 · **0** |

> 주의: 리미터를 끄면 v1.0과 같은 무제한 경로가 되어 마스터를 올릴 때 실제로 1.0을 넘는다. 기본값은 항상 ON.

## 2. 새 프리셋 4종 (총 10종 = 잔잔·몽환 4 + 활기찬 리듬 6)

| id (별칭) | 이름 | BPM | 박자 | 악기 구성 |
| --- | --- | --- | --- | --- |
| `dawn-mist-ambient` (dawn·ambient·mist) | 🌫️ 새벽 안개 앰비언트 | 56 | 4/4 | **드럼 없음** · softPad(2마디 코드) + airChoir + 먼 glassBell + wind 베드 |
| `moonlight-musicbox` (moon·musicbox·lullaby) | 🌙 달빛 유리 오르골 | 64 | 3/4 | musicBox 왈츠 아르페지오 + glassPiano + softPad + 깊은 리버브(0.56) |
| `rain-lofi-pad` (rain·lofi·lo-fi) | 🌧️ 빗소리 로파이 패드 | 68 | 4/4 | softPad + rain 베드 + vinyl 잡음 + brush 림 + 낮은 베이스 + marimba |
| `abyss-dream-drone` (abyss·drone·deep) | 🌀 심해 드림 드론 | 52 | 4/4 | subDrone(55Hz A1) + fmPad 하모닉스 + softPad + 긴 딜레이 에코(0.48) |

- `spanBars`(한 코드가 몇 마디 지속되는지) 지원 — `dawn`, `abyss`는 `spanBars: 2`.
- 새 무드 **`dream`**(bpmScale 0.97 · cutoff 0.52 · air 1.15 · amb 1.1) 추가. 기존 `calm/battle/boss/story` 유지.

## 3. v2.0 API 추가분 (v1 API는 그대로 동작)

| 추가 | 설명 |
| --- | --- |
| `UltraSoundEngine.groups` | `{ dream: '잔잔·몽환', rhythm: '활기찬 리듬' }` |
| `UltraSoundEngine.tune` | 헤드룸·보이스·스케줄러 상수(마스터 0.68 · 0.86/0.90 · 32보이스 · 0.20s/40ms) |
| `engine.startMeter(ms)` / `stopMeter()` / `getMeters()` / `resetMeters()` | 실측 피크 미터: `{ peak, prePeak, rms, live, clip, polls }` (peak = 최종 출력, prePeak = 리미터 전) |
| `create({ maxVoices, mix: { limiter, headroom } })` | 보이스 상한·리미터·헤드룸 조절 |
| 악기 6종 추가 | `softPad` · `airChoir` · `musicBox` · `glassBell` · `subDrone` · `fmPad` (총 14종) |
| 트랙 종류 `bed` | `{ k:'bed', bed:'wind'|'rain'|'vinyl', pat, gain, len }` — 바람·빗소리·LP 잡음 바닥 |
| `seq` 트랙의 `pat` 게이팅 | `seq`에서도 `pat`의 `x` 위치에서만 소리 (멜로디 리듬 제어) |
| `mix.delayFeedback` 최대 0.55 | 되먹임 폭주 방지(v1은 0.9까지 허용) |

### 게임에서 쓰는 법

```html
<script src="https://redtreesun.github.io/point/assets/code/ultra-sound-engine.v2.js"></script>
<script>
  const snd = UltraSoundEngine.create();        // 기본값이 이미 안전(마스터 0.68 · 리미터 ON)
  snd.playMusic('dawn-mist-ambient', { mood: 'dream' });   // 잔잔한 몽환 BGM
  snd.playMusic('steampunk-metal', { mood: 'battle' });     // 활기찬 리듬
  snd.playSfx('hit');
  snd.startMeter(60);                            // 실측 피크/클리핑을 화면에 표시하려면
</script>
```

- 저사양 폰에서 더 가볍게: `UltraSoundEngine.create({ maxVoices: 18, mix: { reverb: 0.2 } })`.
- 롤백: 위 v1.0 절대 URL로 `src`만 바꾸면 즉시 v1 동작으로 돌아간다.
