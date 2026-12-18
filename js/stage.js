/* =========================================================================
   ARK-ISLAND // JT8-3 × 荒蕪拉普蘭德 (sale#15) 全套 Spine + 官方技能特效版
   ========================================================================= */

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

const PAD_R = 3;
const PAD_C = 3;
const ORIG_ROWS = 9;
const ORIG_COLS = 15;
const COLS = ORIG_COLS + PAD_C * 2; // 21
const ROWS = ORIG_ROWS + PAD_R * 2; // 15
const ROW_LABELS = ['L', 'K', 'J', 'I', 'H', 'G', 'F', 'E', 'D', 'C', 'B', 'A', 'X', 'Y', 'Z'];
const coordLabel = (r, c) => `${ROW_LABELS[r]}${c + 1}`;
const keyOf = (r, c) => `${r},${c}`;
const shiftPt = ([r, c]) => [r + PAD_R, c + PAD_C];

// =========================================================================
// 多語系同步引擎（跟隨主網頁 EN / 繁中 / 日本語）
// =========================================================================
const STAGE_I18N = {
  en: {
    hud_hp: 'Target HP', hud_kills: 'Enemies Defeated', hud_kg: 'Purify Score', hud_raw: 'Kills SCORE',
    hud_alloy: 'Elite / Boss', hud_dp: 'Deploy DP', hud_p: 'Power P', hud_pollution: 'Ocean Pollution',
    hud_power: 'Operators CAP', hud_time: 'Wave Timer',
    btn_start: '▶ Start JT8-3 Battle', btn_running: '⚔ In Combat',
    btn_pause: '⏸ Pause', btn_resume: '▶ Resume', btn_reset: '↺ Reset',
    tog_scene: '🗺 Official Map', tog_coords: 'Grid Coords', tog_routes: 'Boss & Paths',
    tog_power: 'Power Grid', btn_reset_cam: '⌖ Reset View', tog_sfx_on: '🔊 SFX', tog_sfx_off: '🔇 Muted',
    guide_title: '▸ VFX Guide', dir_back: 'Back', dir_front: 'Front',
    wave_prep: 'PREP · JT8-3 Official Stage & Data',
    wave_combat: (w, n) => `Wave ${w} Active · ${n} Enemies`,
    deploy_cap: (a, m) => `Operators ${a}/${m}`,
    time_prep: 'PREP 00:00',
    spine_loading: 'SPINE 3.8.99 Loading assets...',
    spine_ready: (w, s, k, c, sk, y, wd) => `SPINE 3.8.99 Ready · Lappland(${w}) · SilverAsh(${s}) · Texas · Kal'tsit(${k}) · Chongyue(${c}) · Skadi(${sk}) · Yu(${y}) · Wis'adel(${wd})`,
    spine_loading_fx: 'SPINE 3.8.99 Ready · Loading Skill VFX...',
    dock_pylon: 'Power Pylon', dock_pump: 'Water Pump', dock_deployed: 'Deployed',
    dock_wait_sa: 'Need SilverAsh', dock_s3_ready: 'S3 Sync Ready', dock_sync: 'Sync', dock_item: 'Item',
    dock_tip_pylon: 'Power Pylon (25 P): Place on powered flat tiles to extend 1·3·5·3·1 diamond power grid',
    dock_tip_pump: 'Water Pump (100 P): Place on powered coastal tiles to filter 500 ocean pollution (+100 P per 100 purified)',
    dock_tip_eagle: 'Snowstorm Eye: Deploy onto an ally during SilverAsh S3 to fire coordinated aurora waves',
    op_names: {
      WHITW2: 'Lappland Alter', SVASH2: 'SilverAsh Alter', TEXAS2: 'Texas the Omertosa', KALTS2: "Kal'tsit Alter",
      CHYUE: 'Chongyue', SKADI2: 'Skadi Alter', SEABORN: 'Seaborn', YU: 'Yu', WISDEL: "Wis'adel",
      EAGLE: 'Snowstorm Eye', ANCHOR: 'Tactical Anchor', PYLON: 'Power Pylon', PUMP: 'Water Pump'
    },
    insp_cost: 'Build Cost', insp_range: 'Power Range', insp_range_val: '1·3·5·3·1 Diamond',
    insp_pwr_stat: 'Power Status', insp_pwr_on: '⚡ Powered', insp_pwr_off: '❌ Unpowered',
    insp_conn: 'Grid Link', insp_conn_val: 'PAC Power BFS', insp_eff: 'Filter Rate',
    insp_fb: 'P Feedback', insp_fb_val: '+100 P / 100 Poll.', insp_rem_pol: 'Pollution Left',
    insp_pwr_ok: '⚡ Connected to Power Grid', insp_pwr_warn: '⚠ Unpowered: Connect to PAC / Pylon grid',
    insp_dismantle: (p) => `✕ Dismantle (Refund +${p} P)`, insp_retreat: (dp) => `✕ Retreat Operator (Refund ${dp} DP)`,
    insp_hp: 'HP', insp_atk_attr: 'ATK / Type', insp_cur_anim: 'Current Anim',
    insp_dir_lbl: 'Facing Direction (Front / Back Spine)', insp_sk_lbl: 'Skills & VFX Test (Hotkeys 1 / 2 / 3)',
    insp_test_btn: '✦ Test Normal Attack VFX', insp_badge_tile: 'JT8-3 Tile',
    terrains: {
      red: ['Enemy Entry (Red Gate)', 'Enemy waves enter from here.'],
      blue: ['Protocol Core (PAC)', 'Endfield Industrial Core defending the objective. Do not let enemies breach.'],
      high: ['Ranged High Ground', 'Elevated tactical tile for ranged operators.'],
      ground: ['Ground Deployment Tile', 'Standard melee deployment tile.'],
      path: ['Enemy Path', 'Hostile movement route; undeployable.'],
      portal_in: ['Abyssal Tunnel IN', 'Enemy warp entrance.'],
      portal_out: ['Abyssal Tunnel OUT', 'Enemy warp exit.'],
      ocean: ['Open Ocean', 'Deep polluted sea around the rig; deploy coastal Water Pumps to purify.'],
      infra_land: ['Endfield Infra Deck (B11)', 'Industrial equipment only (Power Pylon 25P / Water Pump 100P).'],
      land: ['Flat Deck Tile', 'Supports Endfield equipment; click empty space to cancel selection.']
    },
    rep_kg_lbl: 'Purify Score', rep_boss_lbl: 'Boss: Immortal Black Snake', rep_hp_lbl: 'Objective Integrity', rep_rank_lbl: 'Operation Rank',
    res_btn_restart: '↺ Restart JT8-3 Mission',
    res_win_full: 'TOTAL VICTORY // STAGE & OCEAN PURIFIED',
    res_win: 'MISSION ACCOMPLISHED // JT8-3 CLEARED',
    res_loss: 'DEFENSE BREACHED // OBJECTIVE LOST',
    res_sub_full: 'All 44 enemies defeated and all 500 ocean pollution points completely purified!',
    res_sub_win: (rem) => `All 44 JT8-3 enemies defeated! (${rem} / 500 ocean pollution remaining)`,
    res_sub_loss: 'Objective HP reached 0. Try using Lappland Alter S3 global wolves and Yu barriers.',
    res_boss_yes: '✔ Immortal Black Snake Defeated', res_boss_no: '✘ Not Defeated',
    res_purified: (done, max) => `Purified ${done}/${max}`,
    toast_start: 'JT8-3 Combat Started!',
    toast_pump_unpowered: (n, c) => `Built ${n} (-${c} P) · ⚠ Unpowered, connect to Pylon/PAC`,
    toast_built: (n, lbl, c) => `Built ${n} at ${lbl} (-${c} P)`,
    toast_dismantled: (n, p) => `Dismantled ${n}, refunded +${p} P`,
    toast_purify_fb: '💧 Purified 100 ocean pollution · +100 P!',
    float_purify_fb: '+100 P · Purified!',
    tip_op: (n, l) => `${n} (${l}) · Click to inspect / activate skill`,
    tip_bld: (n, l, pwr) => `${n} (${l}) · ${pwr ? '⚡Active' : '⚠No Power'} · Click to inspect`,
    tip_pac: (l) => `${l} · Protocol Core (1·3·5·7·5·3·1 Power)`,
    tip_infra: (l) => `${l} · B11 Infra Deck (Endfield Only)`
  },
  zh: {
    hud_hp: '目標生命 HP', hud_kills: 'JT8-3 敵軍擊破', hud_kg: '作戰淨化積分', hud_raw: '擊破數 SCORE',
    hud_alloy: '精英/領袖擊破', hud_dp: '部署費用 DP', hud_p: '工業能量 P', hud_pollution: '海洋汙染度',
    hud_power: '幹員上限 CAP', hud_time: '波次計時',
    btn_start: '▶ 開始 JT8-3 作戰', btn_running: '⚔ 戰鬥進行中',
    btn_pause: '⏸ 暫停', btn_resume: '▶ 繼續', btn_reset: '↺ 重置',
    tog_scene: '🗺 官方戰場圖', tog_coords: '座標網格', tog_routes: '黑蛇&敵軍路徑',
    tog_power: '電力覆蓋圈', btn_reset_cam: '⌖ 重置視角', tog_sfx_on: '🔊 音效', tog_sfx_off: '🔇 靜音',
    guide_title: '▸ 特效簡報', dir_back: '背面', dir_front: '正面',
    wave_prep: '整備期 · JT8-3 官方場景與數據',
    wave_combat: (w, n) => `官方波次 ${w} 作戰中 · 場上敵軍 ${n}`,
    deploy_cap: (a, m) => `幹員 ${a}/${m}`,
    time_prep: '整備期 00:00',
    spine_loading: 'SPINE 3.8.99 & 技能特效載入中...',
    spine_ready: (w, s, k, c, sk, y, wd) => `SPINE 3.8.99 就緒 · 拉普蘭德(${w}) · 銀灰(${s}) · 德克薩斯 · 凱爾希(${k}) · 重岳(${c}) · 濁心斯卡蒂(${sk}) · 余(${y}) · 維什戴爾(${wd})`,
    spine_loading_fx: 'SPINE 3.8.99 就緒 · 載入幹員技能特效中...',
    dock_pylon: '供電樁', dock_pump: '水泵', dock_deployed: '作戰中',
    dock_wait_sa: '待銀灰入場', dock_s3_ready: 'S3 協同就緒', dock_sync: '協同', dock_item: '道具',
    dock_tip_pylon: '供電樁 (25 P)：須放置於協議核心或電力網覆蓋內之平地，延伸 1·3·5·3·1 菱形供電範圍',
    dock_tip_pump: '水泵／海水過濾器 (100 P)：須放置於鄰接海洋之平地且接入電力網運作，過濾海洋汙染並每 100 點回饋 +100 P',
    dock_tip_eagle: '風雪之眼：凜御銀灰待機欄召喚物；三技能開啟期間可點擊並部署於隊友身上協同攻擊',
    op_names: {
      WHITW2: '荒蕪拉普蘭德', SVASH2: '凜御銀灰', TEXAS2: '緘默德克薩斯', KALTS2: '凱爾希·思衡托',
      CHYUE: '重岳', SKADI2: '濁心斯卡蒂', SEABORN: '海嗣', YU: '余', WISDEL: '維什戴爾',
      EAGLE: '風雪之眼', ANCHOR: '戰術錨點', PYLON: '供電樁', PUMP: '水泵（海水過濾器）'
    },
    insp_cost: '建造成本', insp_range: '延伸範圍', insp_range_val: '1·3·5·3·1 菱形',
    insp_pwr_stat: '電力狀態', insp_pwr_on: '⚡ 正常供電', insp_pwr_off: '❌ 斷電',
    insp_conn: '連線方式', insp_conn_val: '協議核心電力網 BFS', insp_eff: '淨化效率',
    insp_fb: '資源回饋', insp_fb_val: '每 100 汙染 → +100 P', insp_rem_pol: '剩餘汙染',
    insp_pwr_ok: '⚡ 電力網已連接運作中', insp_pwr_warn: '⚠ 斷電警告：請接入協議核心/供電樁電力網',
    insp_dismantle: (p) => `✕ 拆除設備（全額返還 +${p} P）`, insp_retreat: (dp) => `✕ 撤退幹員（返還 ${dp} DP）`,
    insp_hp: '生命值 HP', insp_atk_attr: '攻擊 / 屬性', insp_cur_anim: '當前動作',
    insp_dir_lbl: '即時切換朝向（正 / 背面 Spine）', insp_sk_lbl: '特效與技能發動（快捷鍵 1 / 2 / 3）',
    insp_test_btn: '✦ 試放普攻特效', insp_badge_tile: 'JT8-3 地塊',
    terrains: {
      red: ['敵軍登陸紅門', '海廢波次將由此湧入戰場。'],
      blue: ['協議核心 (PAC)', '終末地集成工業核心，取代原藍門防禦目標點，不可讓敵軍突破。'],
      high: ['白色凸起高台位', '遠程戰術高台，可部署遠程幹員。'],
      ground: ['淺灰地面位', '地面戰線格網。'],
      path: ['暗礁行進路徑', '敵軍行進路線，無法部署。'],
      portal_in: ['深海暗流入口 (IN)', 'Boss 傳送入口。'],
      portal_out: ['深海暗流出口 (OUT)', 'Boss 傳送出口。'],
      ocean: ['深海海域', '離岸鋼鐵平台外圍深海（含海洋汙染 500，可於岸邊平地建造通電水泵淨化）。'],
      infra_land: ['終末地基建平地 (B11 擴建圈)', '不可部署明日方舟幹員，僅能建造終末地工業設備（供電樁 25P / 水泵 100P）。'],
      land: ['深色平地區', '可建造終末地設備；點擊空白處可取消選取部署。']
    },
    rep_kg_lbl: '作戰淨化積分', rep_boss_lbl: 'Boss 不死的黑蛇', rep_hp_lbl: '目標生命完好度', rep_rank_lbl: '作戰評級',
    res_btn_restart: '↺ 重新展開 JT8-3 作戰',
    res_win_full: '作戰＋海洋淨化完全勝利 // JT8-3',
    res_win: '敵軍防線殲滅 // JT8-3 作戰達成',
    res_loss: '防線失守 // 目標生命歸零',
    res_sub_full: '全數 44 隻 JT8-3 敵軍已殲滅，且已將 500 海洋汙染徹底淨化！',
    res_sub_win: (rem) => `全數 44 隻 JT8-3 敵軍已擊破！（海洋汙染尚餘 ${rem} / 500）`,
    res_sub_loss: '目標生命耐久歸零，可善用幹員技能組合壓制敵軍波次。',
    res_boss_yes: '✔ 已擊破不死的黑蛇', res_boss_no: '✘ 未擊破',
    res_purified: (done, max) => `淨化 ${done}/${max}`,
    toast_start: 'JT8-3 戰鬥開始！幹員與工業設備已就位！',
    toast_pump_unpowered: (n, c) => `已建造 ${n}（-${c} P）· ⚠ 尚未通電，上方顯示斷電標誌`,
    toast_built: (n, lbl, c) => `已建造 ${n} 於 ${lbl}（-${c} P）`,
    toast_dismantled: (n, p) => `已拆除 ${n}，返還 +${p} P`,
    toast_purify_fb: '💧 水泵完成 100 海洋汙染過濾 · 回饋 +100 P！',
    float_purify_fb: '+100 P · 淨化回饋!',
    tip_op: (n, l) => `${n} (${l}) · 點擊檢視／開技能`,
    tip_bld: (n, l, pwr) => `${n} (${l}) · ${pwr ? '⚡運作中' : '⚠斷電'} · 點擊檢視／拆除`,
    tip_pac: (l) => `座標 ${l} · 協議核心 (PAC 供電 1-3-5-7-5-3-1)`,
    tip_infra: (l) => `座標 ${l} · B11 平地 (限終末地基建)`
  },
  ja: {
    hud_hp: '防衛ライン耐久', hud_kills: '敵撃破数', hud_kg: '浄化スコア', hud_raw: '撃破 SCORE',
    hud_alloy: 'エリート/ボス', hud_dp: '配置コスト DP', hud_p: '工業電力 P', hud_pollution: '海洋汚染度',
    hud_power: '同時配置上限', hud_time: 'ウェーブ経過',
    btn_start: '▶ JT8-3 作戦開始', btn_running: '⚔ 戦闘進行中',
    btn_pause: '⏸ 一時停止', btn_resume: '▶ 再開', btn_reset: '↺ リセット',
    tog_scene: '🗺 公式マップ', tog_coords: '座標グリッド', tog_routes: '進軍ルート',
    tog_power: '電力網表示', btn_reset_cam: '⌖ 視点リセット', tog_sfx_on: '🔊 SE ON', tog_sfx_off: '🔇 消音',
    guide_title: '▸ エフェクト概要', dir_back: '背面', dir_front: '正面',
    wave_prep: '作戦準備中 · JT8-3 公式ステージ',
    wave_combat: (w, n) => `Wave ${w} 交戦中 · 場内敵数 ${n}`,
    deploy_cap: (a, m) => `配置 ${a}/${m}`,
    time_prep: '準備 00:00',
    spine_loading: 'SPINE 3.8.99 モデル読込中...',
    spine_ready: (w, s, k, c, sk, y, wd) => `SPINE 3.8.99 準備完了 · ラップランド(${w}) · シルバーアッシュ(${s}) · テキサス · ケルシー(${k}) · チョンユエ(${c}) · スカジ(${sk}) · ユー(${y}) · ウィシャデル(${wd})`,
    spine_loading_fx: 'SPINE 3.8.99 準備完了 · エフェクト読込中...',
    dock_pylon: '配電塔', dock_pump: '排水ポンプ', dock_deployed: '配置中',
    dock_wait_sa: '銀灰配置待ち', dock_s3_ready: 'S3 連携可能', dock_sync: '連携', dock_item: '装置',
    dock_tip_pylon: '配電塔 (25 P)：通電範囲内の平地に配置し、1·3·5·3·1 ひし形範囲へ電力を延長します',
    dock_tip_pump: '排水ポンプ (100 P)：海沿いの平地に配置し電力網に接続すると、海洋汚染(500)を浄化し100毎に+100 P還元します',
    dock_tip_eagle: '風雪の瞳：シルバーアッシュS3発動中に味方へ配置し、連携斬撃を放ちます',
    op_names: {
      WHITW2: '荒蕪ラップランド', SVASH2: '凛御シルバーアッシュ', TEXAS2: '血掟テキサス', KALTS2: 'ケルシー・思衡托',
      CHYUE: 'チョンユエ', SKADI2: '濁心スカジ', SEABORN: '海嗣', YU: 'ユー', WISDEL: 'ウィシャデル',
      EAGLE: '風雪の瞳', ANCHOR: '戦術アンカー', PYLON: '配電塔', PUMP: '排水ポンプ'
    },
    insp_cost: '建設コスト', insp_range: '電力範囲', insp_range_val: '1·3·5·3·1 ひし形',
    insp_pwr_stat: '通電状態', insp_pwr_on: '⚡ 通電中', insp_pwr_off: '❌ 停電中',
    insp_conn: '接続方式', insp_conn_val: 'プロトコルコア BFS', insp_eff: '浄化速度',
    insp_fb: '電力還元', insp_fb_val: '汚染100毎 → +100 P', insp_rem_pol: '残り汚染度',
    insp_pwr_ok: '⚡ 電力網接続済み・稼働中', insp_pwr_warn: '⚠ 停電警告：コアまたは配電塔に接続してください',
    insp_dismantle: (p) => `✕ 設備解体（返却 +${p} P）`, insp_retreat: (dp) => `✕ オペレーター撤退（返却 ${dp} DP）`,
    insp_hp: '耐久値 HP', insp_atk_attr: '攻撃力 / 属性', insp_cur_anim: '現在モーション',
    insp_dir_lbl: '向きを即時切替（正面 / 背面 Spine）', insp_sk_lbl: 'スキル発動・テスト（キー 1 / 2 / 3）',
    insp_test_btn: '✦ 通常攻撃エフェクト試射', insp_badge_tile: 'JT8-3 地形',
    terrains: {
      red: ['敵出現地点（赤ゲート）', '敵ウェーブの出現ポイントです。'],
      blue: ['プロトコルコア (PAC)', 'エンドフィールド工業中枢。敵の突破を阻止してください。'],
      high: ['高台配置マス', '遠距離オペレーター用の配置タイルです。'],
      ground: ['地上配置マス', '近接オペレーター用の配置タイルです。'],
      path: ['敵進軍ルート', '敵の通過経路です（配置不可）。'],
      portal_in: ['深海トンネル入口 (IN)', 'ボスの移動入口です。'],
      portal_out: ['深海トンネル出口 (OUT)', 'ボスの移動出口です。'],
      ocean: ['外洋海域', '海上プラットフォーム周辺の汚染海域（500）。沿岸ポンプで浄化可能です。'],
      infra_land: ['エンドフィールド工業平地 (B11)', '設備専用マス（配電塔 25P / 排水ポンプ 100P）。'],
      land: ['平坦デッキマス', '工業設備を設置可能です。']
    },
    rep_kg_lbl: '浄化作戦スコア', rep_boss_lbl: 'ボス「不死の黒蛇」', rep_hp_lbl: '防衛耐久残存率', rep_rank_lbl: '作戦評価ランク',
    res_btn_restart: '↺ JT8-3 作戦を再挑戦',
    res_win_full: '作戦＆海洋浄化 完全勝利 // JT8-3',
    res_win: '作戦成功 // JT8-3 全敵殲滅',
    res_loss: '防衛失敗 // 耐久値ゼロ',
    res_sub_full: '全44体のJT8-3敵ユニットを撃破し、海洋汚染500ポイントも完全浄化しました！',
    res_sub_win: (rem) => `全44体のJT8-3敵ユニットを撃破！（残り海洋汚染：${rem} / 500）`,
    res_sub_loss: '防衛耐久値が0になりました。スキル連携を活用して再挑戦してください。',
    res_boss_yes: '✔ 不死の黒蛇を撃破', res_boss_no: '✘ 未撃破',
    res_purified: (done, max) => `浄化 ${done}/${max}`,
    toast_start: 'JT8-3 作戦開始！オペレーター＆設備準備完了！',
    toast_pump_unpowered: (n, c) => `${n} を建設（-${c} P）· ⚠ 未通電のため配電塔へ接続してください`,
    toast_built: (n, lbl, c) => `${lbl} に ${n} を建設（-${c} P）`,
    toast_dismantled: (n, p) => `${n} を解体し +${p} P を回収`,
    toast_purify_fb: '💧 海洋汚染を100浄化 · +100 P 獲得！',
    float_purify_fb: '+100 P · 浄化還元!',
    tip_op: (n, l) => `${n} (${l}) · クリックで詳細／スキル発動`,
    tip_bld: (n, l, pwr) => `${n} (${l}) · ${pwr ? '⚡稼働中' : '⚠停電'} · クリックで詳細／解体`,
    tip_pac: (l) => `座標 ${l} · プロトコルコア (1·3·5·7·5·3·1 給電)`,
    tip_infra: (l) => `座標 ${l} · B11 工業平地 (設備専用)`
  }
};

function detectInitialStageLang() {
  try {
    const sp = new URLSearchParams(window.location.search).get('lang');
    if (sp && STAGE_I18N[sp]) return sp;
  } catch (_) {}
  try {
    if (window.parent && window.parent !== window) {
      const pLang = window.parent.document.documentElement.lang || '';
      if (pLang.startsWith('zh')) return 'zh';
      if (pLang.startsWith('ja')) return 'ja';
      if (pLang.startsWith('en')) return 'en';
    }
  } catch (_) {}
  try {
    const saved = localStorage.getItem('sdg14_lang');
    if (saved && STAGE_I18N[saved]) return saved;
  } catch (_) {}
  return (window.parent && window.parent !== window) ? 'en' : 'zh';
}

let stageLang = detectInitialStageLang();
function tr(key, ...args) {
  const pack = STAGE_I18N[stageLang] || STAGE_I18N.zh;
  const val = pack[key] !== undefined ? pack[key] : (STAGE_I18N.zh[key] !== undefined ? STAGE_I18N.zh[key] : key);
  return typeof val === 'function' ? val(...args) : val;
}
function trOpName(type) {
  const pack = STAGE_I18N[stageLang] || STAGE_I18N.zh;
  return (pack.op_names && pack.op_names[type]) || (OP_DEFS[type] && OP_DEFS[type].name) || (INFRA_DEFS[type] && INFRA_DEFS[type].name) || type;
}
function setStageLanguage(lang) {
  if (!STAGE_I18N[lang]) return;
  stageLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : lang;
  document.querySelectorAll('[data-si18n]').forEach(el => {
    el.textContent = tr(el.getAttribute('data-si18n'));
  });
  const btnP = document.getElementById('btn-phase');
  if (btnP && typeof state !== 'undefined') {
    btnP.textContent = state.phase === 'COMBAT' ? tr('btn_running') : tr('btn_start');
  }
  const btnPause = document.getElementById('btn-pause');
  if (btnPause && typeof state !== 'undefined') {
    btnPause.textContent = state.paused ? tr('btn_resume') : tr('btn_pause');
  }
  const btnRst = document.getElementById('btn-reset');
  if (btnRst) btnRst.textContent = tr('btn_reset');
  const setTxt = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
  setTxt('tog-scene', tr('tog_scene'));
  setTxt('tog-coords', tr('tog_coords'));
  setTxt('tog-routes', tr('tog_routes'));
  setTxt('tog-power', tr('tog_power'));
  setTxt('btn-reset-cam', tr('btn_reset_cam'));
  if (typeof sfxEnabled !== 'undefined') setTxt('tog-sfx', sfxEnabled ? tr('tog_sfx_on') : tr('tog_sfx_off'));
  setTxt('btn-restart-modal', tr('res_btn_restart'));
  if (typeof updateSpineStatusBanner === 'function') updateSpineStatusBanner();
  if (typeof state !== 'undefined') {
    if (state.phase === 'PREP') setTxt('wave-label', tr('wave_prep'));
    updateHUD();
    renderDeploymentBar();
    if (typeof selectedTileKey !== 'undefined' && selectedTileKey) refreshInspector();
    if (state.phase === 'VICTORY' || state.phase === 'DEFEAT') triggerEndModal(state.phase === 'VICTORY');
  }
}
window.addEventListener('message', (ev) => {
  if (ev.data && ev.data.type === 'setLang' && ev.data.lang) {
    setStageLanguage(ev.data.lang);
  }
});

// =========================================================================
// 1. 擴展 21×15 JT8-3 (main_08-17) 地圖：外圍額外兩圈 B11 平地（限終末地基建）＋外圍深海
// =========================================================================
const JT8_3 = window.JT8_3_OFFICIAL_DATA || null;
const STAGE_OPTS = (JT8_3 && JT8_3.options) || {
  characterLimit: 9, maxLifePoint: 3, initialCost: 15, maxCost: 99, costIncreaseTime: 1.0
};
const RED_GATES = (JT8_3 ? JT8_3.redGates : [[1,1], [3,1], [4,1]]).map(shiftPt);
const BLUE_CORES = (JT8_3 ? JT8_3.blueCores : [[0,9], [3,9], [7,12]]).map(shiftPt);
const HIGH_TILES = (JT8_3 ? JT8_3.highTiles : [
  [1,10], [2,6], [2,8], [4,6], [4,7], [4,9], [4,10],
  [6,7], [6,8], [6,10], [6,11]
]).map(shiftPt);
const GROUND_TILES = [];
const PATH_TILES = [];
if (JT8_3 && JT8_3.tiles) {
  for (let r = 0; r < ORIG_ROWS; r++) {
    for (let c = 0; c < ORIG_COLS; c++) {
      const tk = JT8_3.tiles[r][c].tileKey;
      if (tk === 'tile_road') GROUND_TILES.push([r + PAD_R, c + PAD_C]);
      else if (tk === 'tile_floor') PATH_TILES.push([r + PAD_R, c + PAD_C]);
    }
  }
} else {
  [
    [1,3],[1,5],[1,6],[1,7],[1,8],[1,9],[1,11],[1,12],
    [2,4],[2,5],[3,4],[3,7],[3,8],[3,11],[3,12],[4,4],[4,5],
    [5,5],[5,6],[5,7],[5,8],[5,9],[5,12],[6,9],[7,5],[7,6],[7,9],[7,10],[7,11]
  ].forEach(pt => GROUND_TILES.push(shiftPt(pt)));
  [[1,2], [3,2], [3,3], [4,2], [4,3]].forEach(pt => PATH_TILES.push(shiftPt(pt)));
}
const FLAME_TRAPS = (JT8_3 ? JT8_3.flames : []).map(ft => ({ ...ft, r: ft.r + PAD_R, c: ft.c + PAD_C }));
const PORTAL_PAIRS = [
  { id: 1, in: [0,3], out: [3,13] },
  { id: 2, in: [3,10], out: [7,4] },
  { id: 3, in: [7,7], out: [1,13] },
  { id: 4, in: [0,11], out: [5,13] },
  { id: 5, in: [5,11], out: [3,6] }
].map(p => ({ id: p.id, in: shiftPt(p.in), out: shiftPt(p.out) }));

const RAW_OCEAN_TILES = [
  ...Array.from({ length: 15 }, (_, c) => [8, c]),
  [7,0],[7,1],[7,2],[7,3],[7,13],[7,14],
  [6,0],[6,1],[6,2],[6,3],[6,13],[6,14],
  [5,0],[5,1],[5,2],[5,14],
  [4,0],[4,14],
  [3,0],[3,14],
  [2,0],[2,14],
  [1,0],[1,14],
  [0,0],[0,1],[0,14]
];
const RAW_OCEAN_SET = new Set(RAW_OCEAN_TILES.map(([r, c]) => keyOf(r, c)));
const ORIG_RIG_TILES = [];
for (let r = 0; r < ORIG_ROWS; r++) {
  for (let c = 0; c < ORIG_COLS; c++) {
    if (!RAW_OCEAN_SET.has(keyOf(r, c))) ORIG_RIG_TILES.push([r + PAD_R, c + PAD_C]);
  }
}
const ORIG_RIG_SET = new Set(ORIG_RIG_TILES.map(([r, c]) => keyOf(r, c)));
const INFRA_LAND_TILES = [];
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    if (ORIG_RIG_SET.has(keyOf(r, c))) continue;
    const nearRig = ORIG_RIG_TILES.some(([rr, rc]) => Math.max(Math.abs(r - rr), Math.abs(c - rc)) <= 2);
    if (nearRig) INFRA_LAND_TILES.push([r, c]);
  }
}

const TILE_Z = {
  ocean: 0.08, land: 0.24, infra_land: 0.24, portal_in: 0.22, portal_out: 0.22,
  path: 0.24, ground: 0.24, red: 0.24, blue: 0.24, high: 0.42
};

// =========================================================================
// 2. 終末地工業設備 & 幹員資料庫
// =========================================================================
const PUMP_POLLUTION_RATE = 0.56; // 單座通電水泵每秒過濾 0.56 海洋汙染；5座×300s=840(<1000)，需至少 6 座方能在敵軍殲滅時清光 1000 汙染
const INFRA_DEFS = {
  PYLON: {
    id: 'PYLON', name: '供電樁', en: 'POWER PYLON',
    costP: 25,
    desc: '須放置於「協議核心」(1,3,5,7,5,3,1 十字) 或既有供電網範圍內的平地；向外延伸 1·3·5·3·1 菱形供電範圍。'
  },
  PUMP: {
    id: 'PUMP', name: '水泵（海水過濾器）', en: 'WATER PUMP FILTER',
    costP: 100, pumpRate: PUMP_POLLUTION_RATE,
    desc: '須放置於鄰接海洋的平地。需處於協議核心或供電樁電力網內才運作（未供電顯示終末地斷電標誌）；每抽 100 海洋汙染獲得 +100 P，可將 500 海洋汙染徹底淨化。'
  }
};

const OP_DEFS = {
  WHITW2: {
    id: 'char_1038_whitw2_sale#15',
    name: '荒蕪拉普蘭德',
    en: 'LAPPLAND THE DECADENZA',
    archetype: '6★ 術師 · 馭械術師',
    prof: 'CASTER',
    tile: 'high',
    dp: 21,
    block: 0,
    hp: 1655,
    atk: 460,
    def: 132,
    res: 20,
    atkCd: 1.25,
    dmgType: 'ARTS',
    // 預設攻擊範圍（圖一：馭械術師精二 10 格菱形射界）
    rangeOffsets: [
      [-1,0],[-1,1],[-1,2],
      [0,0],[0,1],[0,2],[0,3],
      [1,0],[1,1],[1,2]
    ],
    skills: {
      1: {
        name: '一技能：慵怠者悲鳴',
        prefix: 'Skill_1',
        duration: 10,
        spInit: 15, spCost: 25, autoTrigger: false,
        atkMult: 1.55,
        spdMult: 1.35,
        drones: 1,
        global: false,
        splash: 0.0,
        fearDur: 2.5,
        desc: '金色雙層軌道圓環環繞自身與旋轉小金幣，射出銳利白金光束並施加紫影印記減速 30%。'
      },
      2: {
        name: '二技能：逐獵狂飆',
        prefix: 'Skill_2',
        duration: 12,
        spInit: 20, spCost: 35, autoTrigger: false,
        atkMult: 1.85,
        spdMult: 1.50,
        drones: 2,
        global: false,
        splash: 0.9,
        fearDur: 3.0,
        // 二技能開啟時擴展至 14 格階梯射界（圖二）
        rangeOffsets: [
          [-2,0],[-2,1],
          [-1,0],[-1,1],[-1,2],
          [0,0],[0,1],[0,2],[0,3],
          [1,0],[1,1],[1,2],
          [2,0],[2,1]
        ],
        desc: '攻擊範圍擴展為 14 格並點亮香檳金閃爍跑馬燈邊框，雙狼以銳利金芒斬擊引爆敵軍！'
      },
      3: {
        name: '三技能：終幕·浩劫',
        prefix: 'Skill_3',
        duration: 16,
        spInit: 30, spCost: 50, autoTrigger: false,
        atkMult: 2.25,
        spdMult: 1.65,
        drones: 4,
        global: true,
        splash: 1.45,
        fearDur: 4.0,
        desc: '腳底展開香檳金光池與斜角暗紫金結晶光柱！解放 4 隻 2D 禮帽暗狼全圖紫金流星轟炸！'
      }
    },
    desc: '6★ 馭械術師（忒斯特收藏「無序的謙卑」）。搭載 Spine 3.8 戰鬥正/背面模型、純 2D 黑金禮帽暗狼召喚物精靈圖與全套香檳金×暗紫結晶技能特效。'
  },
  SVASH2: {
    id: 'char_1045_svash2',
    name: '凜御銀灰',
    en: 'SILVERASH THE REIGNFROST',
    archetype: '6★ 先鋒 · 策士',
    prof: 'VANGUARD',
    tile: 'ground',
    dp: 13,
    block: 2,
    hp: 2218,
    atk: 618,
    def: 397,
    res: 15,
    atkCd: 1.2,
    dmgType: 'PHYS',
    // 常態攻擊範圍（策士近戰 2 格：自身 + 前方 1 格）
    rangeOffsets: [
      [0,0],[0,1]
    ],
    skills: {
      1: {
        name: '一技能：周旋的謀略',
        prefix: 'Skill_1',
        duration: 0,
        spInit: 19, spCost: 29, autoTrigger: true,
        atkMult: 1.35,
        spdMult: 1.15,
        drones: 0,
        eagleCost: 16,
        global: false,
        desc: '自動回復·自動觸發：立刻 +10 DP，待部署欄距離風雪之眼最近幹員 -5 DP 並獲得 50% 生命寒霜護盾（若場上單獨作戰則銀灰自身獲得護盾）。'
      },
      2: {
        name: '二技能：御敵的鋒銳',
        prefix: 'Skill_2',
        duration: 0,
        spInit: 9, spCost: 17, maxCharges: 2, autoTrigger: false,
        atkMult: 3.80,
        spdMult: 1.25,
        drones: 0,
        eagleCost: 14,
        global: false,
        // 16 格真銀斬前方扇形射界
        rangeOffsets: [
          [-3,0],
          [-2,0],[-2,1],
          [-1,0],[-1,1],[-1,2],
          [0,0],[0,1],[0,2],[0,3],
          [1,0],[1,1],[1,2],
          [2,0],[2,1],
          [3,0]
        ],
        desc: '可充能 2 次·手動瞬發：揮出巨型冰藍真銀斬重創前方 16 格至多 6 名敵人；待機欄距離風雪之眼最近 1 名幹員 -11 費（優先右側近衛／術師／狙擊），左側所有幹員部署時以自身攻擊力施放本技能範圍效果（最多疊加 2 次）。'
      },
      3: {
        name: '三技能：變革已至',
        prefix: 'Skill_3',
        duration: 48,
        spInit: 46, spCost: 55, autoTrigger: false,
        atkMult: 2.00,
        spdMult: 1.35,
        drones: 0,
        eagleCost: 19,
        global: false,
        // 10 格廣域直線貫通射界
        rangeOffsets: [
          [-1,0],[-1,1],[-1,2],
          [0,0],[0,1],[0,2],[0,3],
          [1,0],[1,1],[1,2]
        ],
        desc: '展開 48s 極寒雪域並圍繞暴風雪渦霧！+9 DP 並持續 +24 DP，首次釋放調換待機欄最高/最低初始費用；可將「風雪之眼」部署於隊友身上協同釋放三技能直線極光斬波！'
      }
    },
    desc: '6★ 策士先鋒「凜御銀灰」。待部署欄生成可調動費用之「風雪之眼」，開啟三技能後可附身隊友協同發射極寒直線斬波，為全隊提供 30% 脆弱與極寒控制。'
  },
  TEXAS2: {
    id: 'char_1028_texas2_epoque#36',
    name: '緘默德克薩斯',
    en: 'TEXAS THE OMERTOSA · 幽蘭秘辛',
    archetype: '6★ 特種 · 處決者',
    prof: 'SPECIALIST',
    tile: 'ground',
    dp: 10,
    block: 1,
    hp: 1598,
    atk: 659,
    def: 320,
    res: 0,
    atkCd: 0.93,
    redeployCd: 18,
    dmgType: 'PHYS',
    // 常態攻擊範圍（處決者近戰 2 格：自身 + 前方 1 格）
    rangeOffsets: [
      [0,0],[0,1]
    ],
    skills: {
      1: {
        name: '一技能：細雨無聲',
        prefix: 'Skill_1',
        passive: true,
        duration: 12,
        spInit: 0, spCost: 0, autoTrigger: false,
        atkMult: 1.70 * 1.20, // +70% (S1 M3) × +20% (第一天賦 德克薩斯傳統)
        spdMult: 1.0,
        silenceDur: 10,
        dotDmg: 400,
        dmgType: 'PHYS',
        desc: '被動（部署即觸發·12s）：攻擊力 +70%（含天賦1 +20%），命中使用目標失去特殊能力（沉默）10s 並每秒受到 400 點法術持續傷害。'
      },
      2: {
        name: '二技能：陣雨連綿',
        prefix: 'Skill_2',
        passive: true,
        duration: 10,
        spInit: 0, spCost: 0, autoTrigger: false,
        atkMult: 1.55 * 1.20, // +55% (S2 M3) × +20% (第一天賦)
        spdMult: 1.0,
        aoeMult: 2.40,
        resDebuff: 30,
        resDebuffDur: 10,
        doubleHit: true,
        dmgType: 'ARTS',
        rangeOffsets: [
          [-1,-1],[-1,0],[-1,1],
          [0,-1],[0,0],[0,1],
          [1,-1],[1,0],[1,1]
        ],
        desc: '被動（部署即觸發·10s·3×3）：部署立刻施放圓刃斬對周圍敵人造成 240% 法傷並 10s 法抗 -30%；攻擊力 +55%（含天賦1 +20%），對敵攻擊變為法術二連擊！'
      },
      3: {
        name: '三技能：劍雨滂沱',
        prefix: 'Skill_3',
        passive: true,
        duration: 8,
        spInit: 0, spCost: 0, autoTrigger: false,
        atkMult: 1.20, // 天賦1 被動持續期間攻擊力 +20%
        spdMult: 1.0,
        aoeMult: 1.65,
        rainMult: 1.30,
        stunInit: 2.0,
        stunRain: 0.2,
        dmgType: 'ARTS',
        rangeOffsets: [
          [-1,-1],[-1,0],[-1,1],
          [0,-1],[0,0],[0,1],
          [1,-1],[1,0],[1,1]
        ],
        desc: '被動（部署即觸發·8s·3×3）：部署後從四角降下細劍並對周圍敵軍造成 2 次 165% 法傷與 2s 暈眩；隨後每秒降下劍雨攻擊至多 4 名敵人（130% 法傷＋0.2s 暈眩，可對空）！'
      }
    },
    desc: '6★ 處決者「緘默德克薩斯」（【時代】系列「幽蘭秘辛」epoque#36）。天賦：首次擊倒回復全生命並重放被動技能；首殺前攻速 +8、減傷 25%。'
  },
  KALTS2: {
    id: 'char_1052_kalts2',
    name: '凱爾希·思衡托',
    en: 'KAL\'TSIT ESPERANTA · 守望者（高空起飛）',
    archetype: '6★ 醫療 · 守望者',
    prof: 'MEDIC',
    tile: 'high',
    dp: 19,
    block: 2,
    hp: 2650,
    atk: 510,
    def: 383,
    res: 0,
    atkCd: 2.85,
    redeployCd: 70,
    dmgType: 'HEAL',
    // E2 守望者常態治療/保護範圍（前 2 後 1 共 16 格）
    rangeOffsets: [
      [-2,0],[-2,1],
      [-1,-1],[-1,0],[-1,1],[-1,2],
      [0,-1],[0,0],[0,1],[0,2],
      [1,-1],[1,0],[1,1],[1,2],
      [2,0],[2,1]
    ],
    skills: {
      1: {
        name: '一技能：應急肅正防線',
        prefix: 'Skill_1',
        duration: 35,
        spInit: 28, spCost: 35, autoTrigger: false,
        atkMult: 1.90,
        spdMult: 1.50,
        dmgType: 'HEAL',
        desc: '緊急醫療協定（35s）：攻擊力 +90%、攻擊速度 +50，並擴大其他起飛友方幹員之阻擋範圍。'
      },
      2: {
        name: '二技能：保護性拒止',
        prefix: 'Skill_2',
        duration: 0,
        maxAmmo: 10,
        spInit: 28, spCost: 35, autoTrigger: false,
        atkMult: 2.50,
        spdMult: 1.0,
        dmgMult: 3.80,
        healMult: 2.00,
        slowDur: 5.0,
        dmgType: 'TRUE',
        // 開啟時前向擴大 1 列（+3 列 × 3 格，共 19 格）
        rangeOffsets: [
          [-2,0],[-2,1],
          [-1,-1],[-1,0],[-1,1],[-1,2],[-1,3],
          [0,-1],[0,0],[0,1],[0,2],[0,3],
          [1,-1],[1,0],[1,1],[1,2],[1,3],
          [2,0],[2,1]
        ],
        desc: '裝有 10 發彈藥（可隨時手動停止）：攻擊範圍擴大，攻擊力 +150%，優先鎖定敵人射出深紅爆裂單元造成 380% 真實傷害＋5 秒停頓，並回復目標周圍友軍 200% 生命。'
      },
      3: {
        name: '三技能：破梏重生',
        prefix: 'Skill_3',
        duration: 35,
        spInit: 35, spCost: 50, autoTrigger: false,
        atkMult: 2.50,
        atkIntervalDelta: -1.55,
        spdMult: 2.85 / 1.30, // 攻擊間隔由 2.85s 縮短為 1.30s
        extraHealTargets: 1,
        dmgType: 'HEAL',
        desc: '破梏重塑（35s）：立刻獲得「戰術錨點」，攻擊力 +150%、攻擊間隔大幅縮小至 1.30s、額外治療 1 名目標；將「戰術錨點」部署至範圍外高台時，自身化為碧翠流光飛躍至該處並沿途刷新天賦2 護盾與回復！'
      }
    },
    desc: '6★ 守望者醫療「凱爾希·思衡托」。天賦1【遺塵守望】：生命/防禦 +25%、阻擋 +1、部署後自身高空起飛；天賦2【醫者豐碑】：友軍進入範圍即獲 1 層護盾與 30s 持續生命回復。'
  },
  CHYUE: {
    id: 'char_2024_chyue_nian#10',
    name: '重岳',
    en: 'CHONGYUE · 何處棲',
    archetype: '6★ 近衛 · 鬥士',
    prof: 'GUARD',
    tile: 'ground',
    dp: 11,
    block: 1,
    hp: 2635,
    atk: 650,
    def: 393,
    res: 0,
    atkCd: 0.78,
    redeployCd: 70,
    dmgType: 'PHYS',
    // 常態攻擊範圍（鬥士近戰 2 格：自身 + 前方 1 格）
    rangeOffsets: [
      [0,0],[0,1]
    ],
    // S3 第5次施放變身後擴大範圍
    s3ExpandedRangeOffsets: [
      [-1,0],[-1,1],
      [0,0],[0,1],[0,2],
      [1,0],[1,1]
    ],
    skills: {
      1: {
        name: '一技能：沖盈',
        prefix: 'Skill_1',
        duration: 0,
        offensiveRecovery: true,
        spInit: 0, spCost: 3, maxCharges: 3, autoTrigger: false,
        atkMult: 4.00,
        spdMult: 1.0,
        dmgType: 'PHYS',
        desc: '攻擊回復·可充能3次（消耗3技力）：對目標造成 400% 物理傷害；達到最大充能（3層）時消耗所有充能，連續造成 3 次 400% 物理傷害！'
      },
      2: {
        name: '二技能：拂塵',
        prefix: 'Skill_2',
        duration: 0,
        spInit: 9, spCost: 10, maxCharges: 2, autoTrigger: false,
        atkMult: 4.50,
        hit2Mult: 6.50,
        maxTargets: 4,
        levitateDur: 2.0,
        spdMult: 1.0,
        dmgType: 'PHYS',
        rangeOffsets: [
          [-1,-1],[-1,0],[-1,1],
          [0,-1],[0,0],[0,1],
          [1,-1],[1,0],[1,1]
        ],
        desc: '自動回復·可充能2次（消耗10技力）：對周圍至多 4 名敵人造成 450% 物理傷害並使天賦1「止戈」生效目標浮空；隨即震落所有浮空敵人，100% 觸發止戈（傷害+65%）並造成 650% 物理傷害！'
      },
      3: {
        name: '三技能：我無',
        prefix: 'Skill_3',
        duration: 0,
        offensiveRecovery: true,
        spInit: 0, spCost: 8, autoTrigger: false,
        atkMult: 3.80,
        splashRadius: 0.90,
        spdMult: 1.0,
        dmgType: 'PHYS',
        desc: '攻擊回復（消耗8技力）：對目標及周圍敵人造成 380% 物理傷害；累計施放 5 次後進入【變身】：攻擊範圍擴大、普攻變為二連擊、技力滿時自動釋放且造成額外一次 380% 傷害！'
      }
    },
    desc: '6★ 鬥士近衛「重岳」（【0011製造】「何處棲」nian#10）。天賦1【止戈】：普攻 23% 機率使目標 2.5s 受重岳傷害 +65%；天賦2【萬象為賓】：技能擊倒敵人後回復 3 點技力。'
  },
  SKADI2: {
    id: 'char_1012_skadi2_iteration#2',
    name: '濁心斯卡蒂',
    en: 'SKADI2 · 紅女爵',
    archetype: '6★ 輔助 · 吟游者',
    prof: 'SUPPORTER',
    tile: 'high',
    dp: 8,
    block: 1,
    hp: 1603,
    atk: 418,
    def: 263,
    res: 0,
    atkCd: 1.30,
    redeployCd: 70,
    dmgType: 'TRUE',
    // E2 吟游者菱形 13 格範圍（曼哈頓距離 ≤ 2）
    rangeOffsets: [
      [-2,0],
      [-1,-1],[-1,0],[-1,1],
      [0,-2],[0,-1],[0,0],[0,1],[0,2],
      [1,-1],[1,0],[1,1],
      [2,0]
    ],
    skills: {
      1: {
        name: '一技能：同歸殊途之吟',
        prefix: 'Skill_1',
        duration: 30,
        spInit: 30, spCost: 50, autoTrigger: false,
        atkMult: 1.0,
        healRate: 0.80,
        hpMaxBonus: 1.70,
        dmgShareRatio: 0.50,
        spdMult: 1.0,
        dmgType: 'HEAL',
        desc: '自動回復·手動觸發（消耗50技力，持續30s）：立即回復自身全部生命並使生命上限 +170%，特性治療提高至 80% 攻擊力/秒，且範圍內所有我方單位受到傷害的 50% 轉由濁心斯卡蒂承擔！'
      },
      2: {
        name: '二技能：同葬無光之願',
        prefix: 'Skill_2',
        duration: 180000,
        spInit: 0, spCost: 56, autoTrigger: true,
        atkMult: 1.0,
        healRate: 0.20,
        inspireAtkRatio: 0.60,
        inspireDefRatio: 0.60,
        spdMult: 1.0,
        dmgType: 'BUFF',
        desc: '自動回復·自動觸發（消耗56技力，永續）：展開虹彩蝶翼與星輝法陣，使範圍內其他友方單位獲得相當於濁心斯卡蒂 60% 攻擊力與防禦力的鼓舞，特性治療提高至 20% 攻擊力/秒！'
      },
      3: {
        name: '三技能："潮涌，潮枯"',
        prefix: 'Skill_3',
        duration: 20,
        spInit: 15, spCost: 35, autoTrigger: false,
        atkMult: 1.0,
        trueDmgRatio: 0.70,
        inspireAtkRatio: 1.10,
        selfHpLossRate: 0.05,
        spdMult: 1.0,
        dmgType: 'TRUE',
        desc: '自動回復·手動觸發（消耗35技力，持續20s）：每秒流失自身 5% 生命，使自身與海嗣範圍內敵人每秒受到 70% 攻擊力真實傷害（重疊可疊加！），並賦予範圍內友軍 110% 攻擊力鼓舞！'
      }
    },
    desc: '6★ 吟游者「濁心斯卡蒂」（「紅女爵」iteration#2）。特性：不攻擊，每秒回復自身及海嗣範圍內所有友軍 10% 攻擊力生命（不受鼓舞影響）。天賦1【遠古血親】：可使用持續 25s、全地形可部署且無敵的【海嗣】延伸範圍；天賦2【捕食習性】：範圍內有其他我方幹員時自身攻擊力 +9%。'
  },
  SEABORN: {
    id: 'token_10017_skadi2_dedant_iteration#2',
    name: '斯卡蒂的海嗣',
    en: 'SEABORN · 遠古血親',
    archetype: '召喚物 · 共鳴裝置',
    prof: 'TOKEN',
    tile: 'all',
    isSummon: true,
    dp: 5,
    block: 0,
    hp: 100,
    atk: 100,
    def: 0,
    res: 0,
    atkCd: 1.0,
    duration: 25,
    redeployCd: 30,
    dmgType: 'TRUE',
    rangeOffsets: [
      [-1,-1],[-1,0],[-1,1],
      [0,-1],[0,0],[0,1],
      [1,-1],[1,0],[1,1]
    ],
    skills: {},
    desc: '【遠古血親】召喚物（5 DP，不佔部署上限，全地形部署，無敵且持續 25s、冷卻 30s）：其 3×3 範圍視為濁心斯卡蒂攻擊範圍的延伸，三技能期間可與本體疊加真實傷害！'
  },
  YU: {
    id: 'char_2026_yu_nian#12',
    name: '余',
    en: 'YU · 願清曉',
    archetype: '6★ 重裝 · 本源鐵衛',
    prof: 'DEFENDER',
    tile: 'ground',
    dp: 26,
    block: 3,
    hp: 3633,
    atk: 715,
    def: 607,
    res: 10,
    atkCd: 1.60,
    redeployCd: 70,
    dmgType: 'PHYS',
    rangeOffsets: [[0,0]],
    skills: {
      1: {
        name: '一技能：今日做東',
        prefix: 'Skill_1',
        duration: 30,
        spInit: 0, spCost: 16, autoTrigger: false, defensiveRecovery: true,
        atkMult: 1.0, spdMult: 1.0,
        hpBonus: 0.70, defBonus: 0.70, burnCounterRatio: 0.50,
        desc: '受擊回復·手動觸發（消耗16技力，持續30s；裝備時+1嘲諷）：最大生命 +70%、防禦 +70%，每次受擊時對攻擊來源造成相當於自身攻擊力 50% 的灼燃損傷！'
      },
      2: {
        name: '二技能：厚禮上賓',
        prefix: 'Skill_2',
        duration: 20,
        spInit: 20, spCost: 26, autoTrigger: false,
        atkMult: 1.0, atkBonus: 2.90, hpBonus: 1.60, blockBonus: 2, spdMult: 1.0,
        burstMult: 1.0,
        dmgType: 'ARTS',
        rangeOffsets: [
          [-2,0],
          [-1,-1],[-1,0],[-1,1],
          [0,-2],[0,-1],[0,0],[0,1],[0,2],
          [1,-1],[1,0],[1,1],
          [2,0]
        ],
        desc: '自動回復·手動觸發（消耗26技力，持續20s）：立即對13格菱形範圍所有敵人造成100%攻擊力法傷並傳送至自身所在格；期間攻擊範圍擴大至13格、阻擋+2、最大生命+160%、攻擊力+290%，改為群體法術攻擊！'
      },
      3: {
        name: '三技能：灶裡乾坤',
        prefix: 'Skill_3',
        duration: 45,
        spInit: 42, spCost: 55, autoTrigger: false,
        atkMult: 1.0, atkBonus: 1.10, hpBonus: 1.10, defBonus: 1.10, spdMult: 1.0,
        wallBurnRatio: 0.10, projClearChance: 0.20,
        desc: '自動回復·手動觸發（消耗55技力，持續45s）：生命/攻擊/防禦+110%，天賦2治療擴至全場；前方展開橫跨戰場的青翠防禦火牆，20%機率消除穿牆敵彈，友軍跨牆造成法傷時額外附加余10%攻擊力的灼燃損傷！'
      }
    },
    desc: '6★ 本源鐵衛「余」（「願清曉」歲新春節造型 char_2026_yu_nian#12）。特性：阻擋3、可累積灼燃損傷（1000/領袖2000引爆 7000 元素傷與10s -20法抗）。天賦1【禮尚往來】：阻擋時獲得25%庇護，每秒對阻擋敵人造成40%攻擊力法傷並附帶其30%灼燃損傷；天賦2【閒雲隱市】：場上≥4名幹員時，自身及周圍四格每秒回復2%生命。'
  }
};

// 维什戴尔「超新星」(char_1035_wisdel_sale#14) — 6★ 狙擊·投擲手（PRTS：2.1s、阻擋1、19格射程）
OP_DEFS.WISDEL = {
  id: 'char_1035_wisdel_sale#14',
  name: '維什戴爾',
  en: 'W · 超新星',
  archetype: '6★ 狙擊 · 投擲手',
  prof: 'SNIPER',
  tile: 'high',
  dp: 25,
  block: 1,
  hp: 1888,
  atk: 777,
  def: 256,
  res: 15,
  atkCd: 2.1,
  redeployCd: 70,
  dmgType: 'PHYS',
  rangeOffsets: [
    [-2,0],[-2,1],[-2,2],
    [-1,0],[-1,1],[-1,2],[-1,3],
    [0,0],[0,1],[0,2],[0,3],[0,4],
    [1,0],[1,1],[1,2],[1,3],
    [2,0],[2,1],[2,2]
  ],
  skills: {
    1: {
      name: '一技能：定點清算',
      prefix: 'Skill_1',
      duration: 0,
      spInit: 0, spCost: 2, autoTrigger: false, offensiveRecovery: true,
      atkMult: 1.0, spdMult: 1.0,
      desc: '攻擊回復·自動觸發（2 次攻擊後強化下一次攻擊）：下次攻擊額外造成 2 次余震並使所有目標暈眩 1.5s，溅射範圍略微擴大（半徑 1.1），余震傷害變為攻擊力的 120%。'
    },
    2: {
      name: '二技能：飽和復仇',
      prefix: 'Skill_2',
      duration: 25,
      spInit: 15, spCost: 25, autoTrigger: false,
      atkMult: 1.0, spdMult: 1.0,
      desc: '自動回復·手動觸發（消耗 25 技力，持續 25s）：攻擊力 +35%，攻擊間隔縮短 0.7s，可同時攻擊 3 名敵人；技能進行到一半（12.5s）進入「過載」：攻擊改為攻擊力 80% 的 4 連發，4 次攻擊分別隨機索敵。可隨時主動關閉。'
    },
    3: {
      name: '三技能：爆裂黎明',
      prefix: 'Skill_3',
      duration: 0, maxAmmo: 6,
      spInit: 40, spCost: 50, autoTrigger: false,
      atkMult: 1.0, spdMult: 1.0,
      desc: '自動回復·手動觸發（消耗 50 技力，6 發彈藥）：立刻召喚 2 個魂靈之影（最多存在 3 個，技能結束後保留），攻擊力 +180%，攻擊間隔 +2.9s；攻擊前先施加「爆裂鎖定」，攻擊時攻擊力提升至 220%，溅射半徑擴大至 2.5 且天賦「好禮」殘影爆炸機率提高至 100%。彈藥打完後結束，可隨時停止。'
    }
  },
  desc: '6★ 投擲手「維什戴爾」（「超新星」sale#14）。特性：攻擊對小範圍（半徑 0.9）的地面敵人造成兩次物理傷害，第二次為余震（攻擊力 50%）。天賦1【好禮】：攻擊時對主目標攻擊力提升至 115% 並附著殘影，余震判定 15% 機率令殘影爆炸，對周圍（半徑 1.1）敵人造成 150% 攻擊力物理傷害並暈眩 1s；天賦2【死魂靈的餘息】：部署後於攻擊範圍內召喚「魂靈之影」（每 5 技力對範圍內敵人造成法術傷害、1s 停頓並附著殘影），在魂靈之影周圍時獲得迷彩。'
};

// =========================================================================
// 3. 官方技能特效貼圖載入器（12 張來自 battle/prefabs/effects/whitw2.ab）
// =========================================================================
const FxAssets = {
  ready: false,
  imgs: {},

  // 啟動時一次性將官方禮帽狼頭烘焙為純 2D 平面側臉精靈圖（之後全程純 2D drawImage，絕無 3D 翻轉）
  bakeWolf2DSprite(wolfTexImg) {
    const mesh = window.WHITW2_WOLF_MESH;
    if (!mesh || !wolfTexImg) return;
    try {
      const sz = 224;
      const glCanvas = document.createElement('canvas');
      glCanvas.width = sz; glCanvas.height = sz;
      const gl = glCanvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, preserveDrawingBuffer: true });
      if (!gl) return;

      const vsSrc = `
        attribute vec3 aPos;
        attribute vec2 aUv;
        attribute vec3 aNorm;
        uniform mat4 uProj;
        uniform mat4 uModel;
        varying vec2 vUv;
        varying vec3 vNorm;
        void main() {
          vUv = vec2(aUv.x, 1.0 - aUv.y);
          vNorm = mat3(uModel) * aNorm;
          gl_Position = uProj * uModel * vec4(aPos, 1.0);
        }
      `;
      const fsSrc = `
        precision mediump float;
        uniform sampler2D uTex;
        varying vec2 vUv;
        varying vec3 vNorm;
        void main() {
          vec4 t = texture2D(uTex, vUv);
          vec3 n = normalize(vNorm);
          // 乾淨 2D 賽璐璐平面提亮 + 細微暖金描邊感（貼合 2D Spine 立繪風格）
          float cel = 0.94 + max(dot(n, normalize(vec3(0.3, 0.7, 0.8))), 0.0) * 0.24;
          float rim = pow(1.0 - clamp(abs(n.z), 0.0, 1.0), 2.8);
          vec3 rgb = t.rgb * cel + vec3(0.95, 0.78, 0.42) * rim * 0.28;
          gl_FragColor = vec4(rgb * t.a, t.a);
        }
      `;
      const mk = (tp, sr) => { const s = gl.createShader(tp); gl.shaderSource(s, sr); gl.compileShader(s); return s; };
      const prog = gl.createProgram();
      gl.attachShader(prog, mk(gl.VERTEX_SHADER, vsSrc));
      gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, fsSrc));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      // 固定純 2D 側臉視角（微側 3/4 朝右，清晰呈現黑金高禮帽、尖耳、發光狼眼與狼吻）
      const yaw = -0.22, pitch = 0.06, roll = 0.02;
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const cr = Math.cos(roll), sr = Math.sin(roll);
      const model = new Float32Array([
        cy*cr, cp*sr+sp*sy*cr, sp*sr-cp*sy*cr, 0,
        -cy*sr, cp*cr-sp*sy*sr, sp*cr+cp*sy*sr, 0,
        sy, -sp*cy, cp*cy, 0,
        0, -0.05, -6.4, 1
      ]);
      const f = 1.0 / Math.tan(0.58 * 0.5), nf = 1.0 / (0.5 - 30.0);
      const proj = new Float32Array([
        f,0,0,0, 0,f,0,0, 0,0,(30.5)*nf,-1, 0,0,2*30*0.5*nf,0
      ]);

      gl.uniformMatrix4fv(gl.getUniformLocation(prog, 'uProj'), false, proj);
      gl.uniformMatrix4fv(gl.getUniformLocation(prog, 'uModel'), false, model);

      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, wolfTexImg);
      gl.uniform1i(gl.getUniformLocation(prog, 'uTex'), 0);

      const bindAttr = (name, arr, size) => {
        const b = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      };
      bindAttr('aPos', mesh.positions, 3);
      bindAttr('aUv', mesh.uvs, 2);
      bindAttr('aNorm', mesh.normals, 3);

      const ib = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh.indices), gl.STATIC_DRAW);

      gl.viewport(0, 0, sz, sz);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.disable(gl.CULL_FACE);
      gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);

      // 轉存為純靜態 2D Canvas 精靈圖並釋放暫時 WebGL context
      const sprite2d = document.createElement('canvas');
      sprite2d.width = sz; sprite2d.height = sz;
      sprite2d.getContext('2d').drawImage(glCanvas, 0, 0);
      this.imgs.wolf2d = sprite2d;
      const loseExt = gl.getExtension('WEBGL_lose_context');
      if (loseExt) loseExt.loseContext();
    } catch (err) {
      console.warn('2D wolf sprite bake fallback:', err);
    }
  },

  init() {
    const bundle = {
      ...(window.WHITW2_FX_BUNDLE || {}),
      ...(window.WHITW2_FX_EXTRA || {}),
      ...(window.SVASH2_FX_BUNDLE || {}),
      ...(window.TEXAS2_FX_BUNDLE || {}),
      ...(window.KALTS2_FX_BUNDLE || {}),
      ...(window.CHYUE_FX_BUNDLE || {}),
      ...(window.SKADI2_FX_BUNDLE || {}),
      ...(window.YU_FX_BUNDLE || {}),
      ...(window.WISDEL_FX_BUNDLE || {}),
      ...(window.ENEMY_FX_BUNDLE || {})
    };
    const keys = Object.keys(bundle);
    const isFile = window.location.protocol === 'file:';

    // 載入官方 JT8-3 戰場實景圖 (main_08-17.png)
    if (JT8_3 && (JT8_3.mapSrc || JT8_3.mapDataUrl)) {
      const mapImg = new Image();
      mapImg.onload = () => { this.imgs.jt83Map = mapImg; };
      mapImg.onerror = () => {
        if (JT8_3.mapDataUrl && mapImg.src !== JT8_3.mapDataUrl) mapImg.src = JT8_3.mapDataUrl;
      };
      mapImg.src = isFile ? (JT8_3.mapDataUrl || JT8_3.mapSrc) : (JT8_3.mapSrc || JT8_3.mapDataUrl);
    }

    if (keys.length === 0) return;
    let loaded = 0;
    keys.forEach(k => {
      const img = new Image();
      img.onload = () => {
        this.imgs[k] = img;
        if (k === 'wolfTex') this.bakeWolf2DSprite(img);
        loaded++;
        if (loaded === keys.length) {
          this.ready = true;
          updateSpineStatusBanner();
          renderDeploymentBar();
        }
      };
      img.onerror = () => {
        if (img.src !== bundle[k].dataUrl) img.src = bundle[k].dataUrl;
      };
      img.src = isFile ? bundle[k].dataUrl : bundle[k].file;
    });
  }
};

// =========================================================================
// 4. Spine 3.8 離屏 WebGL 渲染引擎
// =========================================================================
const SpineEngine = {
  ready: false,
  canvas: null,
  context: null,
  gl: null,
  shader: null,
  batcher: null,
  mvp: null,
  renderer: null,
  models: {},
  previewInst: null,

  init() {
    const size = 384;
    const glCanvas = document.createElement('canvas');
    glCanvas.width = size;
    glCanvas.height = size;
    this.canvas = glCanvas;

    const config = { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true };
    this.context = new spine.webgl.ManagedWebGLRenderingContext(glCanvas, config);
    this.gl = this.context.gl;
    if (!this.gl) return;

    this.shader = spine.webgl.Shader.newTwoColoredTextured(this.context);
    this.batcher = new spine.webgl.PolygonBatcher(this.context, true);
    this.mvp = new spine.webgl.Matrix4();
    this.renderer = new spine.webgl.SkeletonRenderer(this.context, true);

    Promise.all([
      this.loadModel('whitw2_battle_front'),
      this.loadModel('whitw2_battle_back'),
      this.loadModel('svash2_battle_front'),
      this.loadModel('svash2_battle_back'),
      this.loadModel('texas2_battle_front'),
      this.loadModel('texas2_battle_back'),
      this.loadModel('kalts2_battle_front'),
      this.loadModel('kalts2_battle_back'),
      this.loadModel('chyue_battle_front'),
      this.loadModel('chyue_battle_back'),
      this.loadModel('skadi2_battle_front'),
      this.loadModel('seaborn_battle_front'),
      this.loadModel('yu_battle_front'),
      this.loadModel('yu_battle_back'),
      this.loadModel('wisdel_battle_front'),
      this.loadModel('wisdel_battle_back'),
      this.loadModel('wisdel_token_front'),
      this.loadModel('enemy_1108_uterer'),
      this.loadModel('enemy_1110_uamord'),
      this.loadModel('enemy_1111_ucommd'),
      this.loadModel('enemy_1515_bsnake')
    ]).then(() => {
      this.ready = true;
      updateSpineStatusBanner();
      showToast('全幹員 Spine 3.8 模型（含余 · 願清曉）載入完成！');
    }).catch(err => {
      console.error('Spine load error:', err);
      const sub = document.getElementById('spine-status-sub');
      if (sub) sub.textContent = 'SPINE 載入失敗：' + (err.message || err);
    });
  },

  detectPma(img) {
    try {
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const c2 = c.getContext('2d');
      c2.drawImage(img, 0, 0);
      const d = c2.getImageData(0, 0, c.width, c.height).data;
      let semi = 0, straight = 0;
      for (let i = 0; i < d.length; i += 16) {
        const r = d[i], g = d[i + 1], b = d[i + 2], a = d[i + 3];
        if (a > 8 && a < 248) {
          semi++;
          if (r > a + 2 || g > a + 2 || b > a + 2) straight++;
        }
      }
      return !(semi > 20 && straight / semi > 0.1);
    } catch (_) { return true; }
  },

  base64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  },

  loadFromInline(key) {
    return new Promise((resolve, reject) => {
      const bundle = (window.WHITW2_SPINE_BUNDLE && window.WHITW2_SPINE_BUNDLE[key])
        ? window.WHITW2_SPINE_BUNDLE
        : (window.SVASH2_SPINE_BUNDLE && window.SVASH2_SPINE_BUNDLE[key])
          ? window.SVASH2_SPINE_BUNDLE
          : (window.TEXAS2_SPINE_BUNDLE && window.TEXAS2_SPINE_BUNDLE[key])
            ? window.TEXAS2_SPINE_BUNDLE
            : (window.KALTS2_SPINE_BUNDLE && window.KALTS2_SPINE_BUNDLE[key])
              ? window.KALTS2_SPINE_BUNDLE
              : (window.CHYUE_SPINE_BUNDLE && window.CHYUE_SPINE_BUNDLE[key])
                ? window.CHYUE_SPINE_BUNDLE
                : (window.SKADI2_SPINE_BUNDLE && window.SKADI2_SPINE_BUNDLE[key])
                  ? window.SKADI2_SPINE_BUNDLE
                  : (window.YU_SPINE_BUNDLE && window.YU_SPINE_BUNDLE[key])
                    ? window.YU_SPINE_BUNDLE
                    : (window.WISDEL_SPINE_BUNDLE && window.WISDEL_SPINE_BUNDLE[key])
                      ? window.WISDEL_SPINE_BUNDLE
                      : window.ENEMY_SPINE_BUNDLE;
      if (!bundle || !bundle[key]) { reject(new Error('找不到內嵌資源：' + key)); return; }
      const entry = bundle[key];
      const urlEntries = entry.pngDataUrls
        ? Object.entries(entry.pngDataUrls)
        : [['default', entry.pngDataUrl]];
      Promise.all(urlEntries.map(([pageName, url]) => new Promise((res, rej) => {
        const img = new Image();
        img.onload = () => res([pageName, img]);
        img.onerror = () => rej(new Error('無法解碼圖片：' + key + ' / ' + pageName));
        img.src = url;
      }))).then(pairs => {
        try {
          const pma = this.detectPma(pairs[0][1]);
          const texMap = {};
          pairs.forEach(([pageName, img]) => {
            texMap[pageName] = new spine.webgl.GLTexture(this.context, img, false);
          });
          const fallbackTex = texMap[pairs[0][0]];
          const atlas = new spine.TextureAtlas(entry.atlasText, pageName => texMap[pageName] || fallbackTex);
          const skelBytes = this.base64ToBytes(entry.skelBase64);
          resolve({ atlas, skelBytes, pma });
        } catch (err) { reject(err); }
      }).catch(reject);
    });
  },

  loadFromHttp(key) {
    return new Promise((resolve, reject) => {
      const baseFolder = key.startsWith('enemy_') ? `assets/enemies/${key}/` : `assets/${key}/`;
      const am = new spine.webgl.AssetManager(this.context, baseFolder);
      am.loadBinary(`${key}.skel`);
      am.loadTextureAtlas(`${key}.atlas`);
      const poll = () => {
        if (am.hasErrors()) { reject(new Error('HTTP 載入失敗')); return; }
        if (am.isLoadingComplete()) {
          const atlas = am.get(`${key}.atlas`);
          const skelBytes = am.get(`${key}.skel`);
          let pma = true;
          if (atlas.pages && atlas.pages[0] && atlas.pages[0].texture) {
            const img = atlas.pages[0].texture.getImage();
            if (img) pma = this.detectPma(img);
          }
          resolve({ atlas, skelBytes, pma });
        } else requestAnimationFrame(poll);
      };
      requestAnimationFrame(poll);
    });
  },

  async loadModel(key) {
    const loaded = (window.location.protocol === 'file:')
      ? await this.loadFromInline(key)
      : await this.loadFromHttp(key).catch(() => this.loadFromInline(key));
    const atlasLoader = new spine.AtlasAttachmentLoader(loaded.atlas);
    const binary = new spine.SkeletonBinary(atlasLoader);
    binary.scale = 1.0;
    const skeletonData = binary.readSkeletonData(loaded.skelBytes);
    this.models[key] = { skeletonData, pma: loaded.pma, animNames: skeletonData.animations.map(a => a.name) };
  },

  resolveFace(dir, opType = 'WHITW2') {
    if (opType === 'WSHADOW') {
      return { modelKey: 'wisdel_token_front', flipX: false, viewLabel: '魂靈之影' };
    }
    if (opType === 'SKADI2' || opType === 'SEABORN') {
      const mk = opType === 'SEABORN' ? 'seaborn_battle_front' : 'skadi2_battle_front';
      const lbl = opType === 'SEABORN'
        ? (dir === 'LEFT' ? 'BattleFront (海嗣·左向)' : 'BattleFront (海嗣)')
        : (dir === 'LEFT' ? 'BattleFront (戰鬥正面·左向)' : 'BattleFront (戰鬥正面)');
      return { modelKey: mk, flipX: dir === 'LEFT', viewLabel: lbl };
    }
    const prefix = opType === 'SVASH2' ? 'svash2' : opType === 'TEXAS2' ? 'texas2' : opType === 'KALTS2' ? 'kalts2' : opType === 'CHYUE' ? 'chyue' : opType === 'YU' ? 'yu' : opType === 'WISDEL' ? 'wisdel' : 'whitw2';
    if (dir === 'UP') return { modelKey: `${prefix}_battle_back`, flipX: false, viewLabel: 'BattleBack (戰鬥背面)' };
    if (dir === 'LEFT') return { modelKey: `${prefix}_battle_front`, flipX: true, viewLabel: 'BattleFront (戰鬥正面·左向)' };
    if (dir === 'DOWN') return { modelKey: `${prefix}_battle_front`, flipX: false, viewLabel: 'BattleFront (戰鬥正面·下向)' };
    return { modelKey: `${prefix}_battle_front`, flipX: false, viewLabel: 'BattleFront (戰鬥正面·右向)' };
  },

  createEnemyInstance(enemyType) {
    if (!this.ready) return null;
    const m = this.models[enemyType];
    if (!m) return null;
    const skeleton = new spine.Skeleton(m.skeletonData);
    const stateData = new spine.AnimationStateData(m.skeletonData);
    stateData.defaultMix = 0.1;
    const animState = new spine.AnimationState(stateData);
    const initAnim = m.animNames.includes('Idle_A') ? 'Idle_A' : (m.animNames.includes('Idle') ? 'Idle' : (m.animNames.includes('Combat') ? 'Combat' : (m.animNames.includes('Move') ? 'Move' : 'Default')));
    try {
      animState.setAnimation(0, initAnim, true);
      animState.update(0.02);
      animState.apply(skeleton);
      skeleton.updateWorldTransform();
    } catch (_) {}
    return {
      modelKey: enemyType, flipX: false, pma: m.pma,
      animNames: m.animNames, skeleton, animState, currentAnim: initAnim
    };
  },

  syncEnemyAnim(e) {
    const inst = e && e.spineInst;
    if (!inst) return;
    inst.flipX = !!e.facingLeft;
    let want = null, loop = true;
    const isBoss = e.type === 'enemy_1515_bsnake';
    const isCommd = e.type === 'enemy_1111_ucommd';
    if (e.dying || e.phase2DieDelay > 0) {
      const dieRem = e.dying ? (e.dieTimer || 0) : (e.phase2DieDelay || 0);
      want = isBoss && inst.animNames.includes('Reborn_2_Start') && dieRem > 1.1 ? 'Reborn_2_Start' : 'Die';
      loop = false;
    } else if (e.reviving && isBoss) {
      if (e.reviveTimer > 4.2 && inst.animNames.includes('Reborn_1_Start')) { want = 'Reborn_1_Start'; loop = false; }
      else if (e.reviveTimer < 0.7 && inst.animNames.includes('Reborn_1_End')) { want = 'Reborn_1_End'; loop = false; }
      else { want = 'Reborn_1_Idle'; loop = true; }
    } else if (e.atkAnimTimer > 0) {
      want = isBoss ? (e.phase === 2 ? 'Attack_B' : 'Attack_A') : 'Attack';
      loop = false;
    } else {
      const stopped = !!(e.blockedBy || e.waitTimer > 0 || e.stunTimer > 0 || e.freezeTimer > 0 || e.levitateTimer > 0 || e.chyueStopTimer > 0);
      if (isBoss) want = stopped ? (e.phase === 2 ? 'Idle_B' : 'Idle_A') : (e.phase === 2 ? 'Move_B' : 'Move_A');
      else if (isCommd) want = stopped ? 'Combat' : 'Move';
      else want = stopped ? 'Idle' : 'Move_Loop';
    }
    if (want && inst.animNames.includes(want) && inst.currentAnim !== want) {
      inst.animState.setAnimation(0, want, loop);
      inst.currentAnim = want;
    }
  },

  resolveAnim(inst, name) {
    if (!inst || !name) return null;
    if (inst.modelKey === 'yu_battle_back' && inst.animNames.includes(name + 'C')) return name + 'C';
    if (inst.animNames.includes(name)) return name;
    if (inst.animNames.includes(name + 'I')) return name + 'I';
    if (inst.animNames.includes(name + 'C')) return name + 'C';
    return null;
  },

  createInstance(dir, playStart = true, opType = 'WHITW2') {
    if (!this.ready) return null;
    const face = this.resolveFace(dir, opType);
    const m = this.models[face.modelKey];
    if (!m) return null;

    const skeleton = new spine.Skeleton(m.skeletonData);
    const stateData = new spine.AnimationStateData(m.skeletonData);
    stateData.defaultMix = 0.12;
    const animState = new spine.AnimationState(stateData);

    const inst = {
      modelKey: face.modelKey, opType, flipX: face.flipX, viewLabel: face.viewLabel,
      pma: m.pma, animNames: m.animNames, skeleton, animState, currentAnim: 'Idle',
      onAttackCb: null
    };
    animState.addListener({
      event: (entry, ev) => {
        if (ev && ev.data && ev.data.name === 'OnAttack' && typeof inst.onAttackCb === 'function') {
          const fn = inst.onAttackCb;
          inst.onAttackCb = null;
          fn(entry, ev);
        }
      }
    });

    const startName = this.resolveAnim(inst, 'Start');
    const idleName = this.resolveAnim(inst, 'Idle');
    if (playStart && startName) {
      animState.setAnimation(0, startName, false);
      if (idleName) animState.addAnimation(0, idleName, true, 0);
      inst.currentAnim = startName;
    } else if (idleName) {
      animState.setAnimation(0, idleName, true);
      inst.currentAnim = idleName;
    }
    skeleton.setToSetupPose();
    animState.update(0.02);
    animState.apply(skeleton);
    skeleton.updateWorldTransform();
    return inst;
  },

  setAnim(inst, name, loop, fallbackLoop = 'Idle') {
    const actual = this.resolveAnim(inst, name);
    if (!actual) return null;
    inst.animState.setAnimation(0, actual, loop);
    const fb = fallbackLoop ? this.resolveAnim(inst, fallbackLoop) : null;
    if (!loop && fb) {
      inst.animState.addAnimation(0, fb, true, 0);
    }
    inst.currentAnim = actual;
    return actual;
  },

  hasOnAttack(inst, animName) {
    if (!inst || !inst.skeleton || !inst.skeleton.data || !animName) return false;
    const anim = inst.skeleton.data.findAnimation(animName);
    if (!anim || !anim.timelines) return false;
    for (const tl of anim.timelines) {
      if (tl.events) {
        for (const ev of tl.events) {
          if (ev && ev.data && ev.data.name === 'OnAttack') return true;
        }
      }
    }
    return false;
  },

  playSkillSequence(inst, prefix) {
    if (!inst) return;
    const isKaltsS2 = !!(inst.modelKey && inst.modelKey.startsWith('kalts2_') && prefix === 'Skill_2');
    const begin = this.resolveAnim(inst, `${prefix}_Begin`)
      || (prefix === 'Skill_2' ? this.resolveAnim(inst, 'Start_2') : null)
      || (prefix === 'Skill_3' ? this.resolveAnim(inst, 'Start_3') : null);
    const idle = this.resolveAnim(inst, `${prefix}_Idle`);
    const loopAnim = this.resolveAnim(inst, `${prefix}_Loop`);
    const single = this.resolveAnim(inst, prefix) || this.resolveAnim(inst, `${prefix}_A`);
    const defIdle = this.resolveAnim(inst, 'Idle');
    if (isKaltsS2 && begin) {
      // 凱爾希 S2 開啟無敵人時保持 Skill_2_Begin 待機，待有敵人時才轉為 Skill_2_Attack
      inst.animState.setAnimation(0, begin, true);
      inst.currentAnim = begin;
      return;
    }
    if (begin) {
      inst.animState.setAnimation(0, begin, false);
      if (idle) inst.animState.addAnimation(0, idle, true, 0);
      else if (inst.modelKey && inst.modelKey.startsWith('skadi2_') && loopAnim) inst.animState.addAnimation(0, loopAnim, true, 0);
      else if (defIdle) inst.animState.addAnimation(0, defIdle, true, 0);
      inst.currentAnim = idle || begin;
    } else if (idle) {
      inst.animState.setAnimation(0, idle, true);
      inst.currentAnim = idle;
    } else if (single) {
      inst.animState.setAnimation(0, single, false);
      if (defIdle) inst.animState.addAnimation(0, defIdle, true, 0);
      inst.currentAnim = single;
    } else if (defIdle) {
      inst.animState.setAnimation(0, defIdle, true);
      inst.currentAnim = defIdle;
    }
  },

  syncSkillIdleLoop(inst, prefix, hasTarget) {
    if (!inst || !prefix) return;
    const isKaltsS2 = !!(inst.modelKey && inst.modelKey.startsWith('kalts2_') && prefix === 'Skill_2');
    if (isKaltsS2) return; // 凱爾希 S2 由 Skill_2_Attack <-> Skill_2_Begin 單次揮擊控制
    const loopAnim = this.resolveAnim(inst, `${prefix}_Loop`) || (prefix === 'Skill_3' ? this.resolveAnim(inst, 'Skill_3_Combat') : null);
    const idleAnim = this.resolveAnim(inst, `${prefix}_Idle`);
    if (!loopAnim || !idleAnim) return;
    const tr = inst.animState.getCurrent ? inst.animState.getCurrent(0) : null;
    const curName = tr && tr.animation ? tr.animation.name : inst.currentAnim;
    inst.currentAnim = curName;
    // 等待起手/單次斬擊播放完畢後再切換 Loop/Idle
    if (tr && !tr.loop && !tr.isComplete()) return;
    const want = hasTarget ? loopAnim : idleAnim;
    if (curName !== want) {
      inst.animState.setAnimation(0, want, true);
      inst.currentAnim = want;
      if (selectedTileKey && operators.get(selectedTileKey) && operators.get(selectedTileKey).spineInst === inst) {
        refreshInspector();
      }
    }
  },

  endSkillSequence(inst, prefix) {
    if (!inst) return;
    const end = this.resolveAnim(inst, `${prefix}_End`);
    const idle = this.resolveAnim(inst, 'Idle');
    if (end) {
      inst.animState.setAnimation(0, end, false);
      if (idle) inst.animState.addAnimation(0, idle, true, 0);
      inst.currentAnim = end;
    } else if (idle) {
      inst.animState.setAnimation(0, idle, true);
      inst.currentAnim = idle;
    }
  },

  renderToOffscreen(inst, hitFlash = 0) {
    if (!this.ready || !inst) return null;
    const gl = this.gl;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const skel = inst.skeleton;
    skel.scaleX = inst.flipX ? -1 : 1;
    skel.scaleY = 1;
    if (hitFlash > 0) skel.color.set(1.0, 0.45, 0.55, 1.0);
    else skel.color.set(1.0, 1.0, 1.0, 1.0);

    inst.animState.apply(skel);
    skel.updateWorldTransform();

    const viewW = 680, viewH = 680;
    this.mvp.ortho2d(-viewW / 2, -120, viewW, viewH);

    this.shader.bind();
    this.shader.setUniformi(spine.webgl.Shader.SAMPLER, 0);
    this.shader.setUniform4x4f(spine.webgl.Shader.MVP_MATRIX, this.mvp.values);
    this.batcher.begin(this.shader);
    this.renderer.premultipliedAlpha = inst.pma;
    this.renderer.draw(this.batcher, skel);
    this.batcher.end();
    this.shader.unbind();
    return this.canvas;
  }
};

function updateSpineStatusBanner() {
  const sub = document.getElementById('spine-status-sub');
  if (!sub) return;
  if (SpineEngine.ready && FxAssets.ready) {
    const wF = SpineEngine.models.whitw2_battle_front.animNames.length;
    const sF = SpineEngine.models.svash2_battle_front.animNames.length;
    const kF = SpineEngine.models.kalts2_battle_front ? SpineEngine.models.kalts2_battle_front.animNames.length : 0;
    const cF = SpineEngine.models.chyue_battle_front ? SpineEngine.models.chyue_battle_front.animNames.length : 0;
    const skF = SpineEngine.models.skadi2_battle_front ? SpineEngine.models.skadi2_battle_front.animNames.length : 0;
    const yF = SpineEngine.models.yu_battle_front ? SpineEngine.models.yu_battle_front.animNames.length : 0;
    const wdF = SpineEngine.models.wisdel_battle_front ? SpineEngine.models.wisdel_battle_front.animNames.length : 0;
    sub.textContent = tr('spine_ready', wF, sF, kF, cF, skF, yF, wdF);
  } else if (SpineEngine.ready) {
    sub.textContent = tr('spine_loading_fx');
  } else {
    sub.textContent = tr('spine_loading');
  }
}

// =========================================================================
// 5. 官方 JT8-3 敵種與 44 隻波次／路線定義（排除黑蛇點燃／引爆／能量聚合體）
// =========================================================================
function makeEnemyDefFromDb(dbKey, fallback) {
  const e = JT8_3 && JT8_3.enemies && JT8_3.enemies[dbKey];
  if (!e) return fallback;
  return {
    ...fallback,
    id: dbKey,
    name: e.name || fallback.name,
    orig: e.description || fallback.orig,
    hp: e.maxHp || fallback.hp,
    atk: e.atk || fallback.atk,
    def: e.def !== undefined ? e.def : fallback.def,
    res: e.res !== undefined ? e.res : fallback.res,
    spd: e.moveSpeed || fallback.spd,
    atkCd: e.baseAttackTime || fallback.atkCd,
    range: e.rangeRadius || fallback.range,
    dmgType: e.applyWay === 'RANGED' && dbKey === 'enemy_1110_uamord' ? 'ARTS' : fallback.dmgType,
    coreDmg: e.lifePointReduce || fallback.coreDmg
  };
}

const ENEMY_DEFS = {
  enemy_1515_bsnake: makeEnemyDefFromDb('enemy_1515_bsnake', {
    name: '“不死的黑蛇”', orig: 'JT8-3 領袖（級別0｜無點燃/引爆/聚合體）', hp: 50000, atk: 770, def: 800, res: 50,
    spd: 0.5, atkCd: 4.5, range: 2.0, blockReq: 1, dmgType: 'TRUE',
    rawDrop: 1, kgDrop: 1200, coreDmg: 2, radius: 19, color: '#ff2a5f', boss: true
  }),
  enemy_1108_uterer: makeEnemyDefFromDb('enemy_1108_uterer', {
    name: '烏薩斯裂獸', orig: '烏薩斯軍訓練的作戰生物', hp: 3500, atk: 380, def: 100, res: 20,
    spd: 1.7, atkCd: 1.5, range: 0, blockReq: 1, dmgType: 'PHYS',
    rawDrop: 1, kgDrop: 60, coreDmg: 1, radius: 10, color: '#ff8fa3'
  }),
  enemy_1111_ucommd: makeEnemyDefFromDb('enemy_1111_ucommd', {
    name: '烏薩斯突擊者', orig: '精英近戰單位（需阻擋數≥2）', hp: 7500, atk: 550, def: 500, res: 50,
    spd: 1.5, atkCd: 2.2, range: 0, blockReq: 2, dmgType: 'PHYS',
    rawDrop: 1, kgDrop: 180, coreDmg: 1, radius: 14, color: '#ff9f1c', elite: true
  }),
  enemy_1110_uamord: makeEnemyDefFromDb('enemy_1110_uamord', {
    name: '烏薩斯著鎧術師', orig: '烏薩斯軍中的基礎術師', hp: 5000, atk: 340, def: 500, res: 50,
    spd: 0.9, atkCd: 2.8, range: 2.2, blockReq: 1, dmgType: 'ARTS',
    rawDrop: 1, kgDrop: 140, coreDmg: 1, radius: 12, color: '#c77dff'
  })
};

function convertOfficialRoute(rt) {
  if (!rt || !rt.start || !rt.end) return [];
  const steps = [];
  steps.push({ kind: 'MOVE', r: rt.start.r + PAD_R, c: rt.start.c + PAD_C });
  (rt.checkpoints || []).forEach(cp => {
    if (cp.type === 'DISAPPEAR') {
      steps.push({ kind: 'DISAPPEAR' });
    } else if (cp.type === 'APPEAR_AT_POS' && cp.pos) {
      steps.push({ kind: 'APPEAR', r: cp.pos.r + PAD_R, c: cp.pos.c + PAD_C });
    } else if (cp.type === 'WAIT_FOR_SECONDS' || cp.type === 'WAIT_CURRENT_FRAGMENT_TIME') {
      steps.push({ kind: 'WAIT', wait: cp.time || 3.0 });
    } else if (cp.pos) {
      steps.push({ kind: 'MOVE', r: cp.pos.r + PAD_R, c: cp.pos.c + PAD_C });
    }
  });
  steps.push({ kind: 'MOVE', r: rt.end.r + PAD_R, c: rt.end.c + PAD_C });
  return steps;
}

const OFFICIAL_ROUTES = (JT8_3 && JT8_3.routes)
  ? JT8_3.routes.map(convertOfficialRoute)
  : [];

const TOP_ROUTE = OFFICIAL_ROUTES[6] || [
  { kind: 'MOVE', r: 4 + PAD_R, c: 1 + PAD_C }, { kind: 'MOVE', r: 4 + PAD_R, c: 5 + PAD_C },
  { kind: 'MOVE', r: 5 + PAD_R, c: 5 + PAD_C }, { kind: 'MOVE', r: 5 + PAD_R, c: 9 + PAD_C },
  { kind: 'MOVE', r: 7 + PAD_R, c: 9 + PAD_C }, { kind: 'MOVE', r: 7 + PAD_R, c: 12 + PAD_C }
];
const BOT_ROUTE = OFFICIAL_ROUTES[8] || [
  { kind: 'MOVE', r: 3 + PAD_R, c: 1 + PAD_C }, { kind: 'MOVE', r: 3 + PAD_R, c: 4 + PAD_C },
  { kind: 'MOVE', r: 2 + PAD_R, c: 4 + PAD_C }, { kind: 'MOVE', r: 2 + PAD_R, c: 5 + PAD_C },
  { kind: 'MOVE', r: 1 + PAD_R, c: 5 + PAD_C }, { kind: 'MOVE', r: 1 + PAD_R, c: 9 + PAD_C },
  { kind: 'MOVE', r: 0 + PAD_R, c: 9 + PAD_C }
];
const BOSS_ROUTE = OFFICIAL_ROUTES[1] || [];

function buildWaveSchedule() {
  if (JT8_3 && Array.isArray(JT8_3.spawns)) {
    return JT8_3.spawns.map((sp, i) => ({
      id: i + 1,
      wave: sp.wave,
      time: sp.time,
      type: sp.key,
      route: OFFICIAL_ROUTES[sp.routeIndex] || BOT_ROUTE,
      spawned: false
    }));
  }
  return [];
}

// =========================================================================
// 6. 遊戲狀態與特效佇列
// =========================================================================
let grid = [];
let portalMap = new Map();
let buildings = new Map();
let operators = new Map();
let powerCoverage = [];

let waveSchedule = [];
let enemies = [];
let projectiles = [];
let fxParticles = [];
let fxSprites = [];     // 官方貼圖特效（紫金煙霧、黑紅漩渦、衝擊波、金星、斬擊弧）
let coinParticles = []; // 3D 翻轉金色狼徽硬幣雨
let floatTexts = [];
let energyOrbs = [];
let seaPlankton = [];
let fireRainSalvos = [];
let fireRainMeteors = [];
let fireRainZoneTimer = 0;

let state = {
  phase: 'PREP', paused: false, speed: 1, combatTime: 0,
  coreHp: STAGE_OPTS.maxLifePoint || 3, maxCoreHp: STAGE_OPTS.maxLifePoint || 3,
  kills: 0, leaked: 0, totalEnemies: 44,
  bossKilled: false, kgCollected: 0, rawDebris: 0, alloy: 0,
  dp: Math.max(22, STAGE_OPTS.initialCost || 15),
  powerGen: STAGE_OPTS.characterLimit || 9, powerLoad: 0, overload: false,
  maxOperators: STAGE_OPTS.characterLimit || 9
};

const viewOpts = { scene: true, coords: false, routes: false, power: false };
let sfxEnabled = true;
let voiceEnabled = true;
let voiceLang = 'jp'; // 'jp' | 'en' | 'cn'
let voiceSubTimer = null;
let currentVoiceAudio = null;
let activeVoiceOpId = 'whitw2';
let activeVoiceClipKey = null;
let lastAutoVoiceTs = 0;
let activeTab = 'td';
let currentTool = 'INSPECT';
let hoveredTile = null;
let selectedTileKey = null;
let pendingDeploy = null;

const cam = { panX: 0, panY: 0, zoom: 1.0, camY: 12.2, camZ: 15.8 };
let isDragging = false;
let spacePressed = false;
let dragInfo = { x: 0, y: 0, panX: 0, panY: 0, moved: false };
let pointerPos = { x: 0, y: 0 };
let animTime = 0;

// =========================================================================
// 7. 合成音效
// =========================================================================
let audioCtx = null;
function playTone(freq, dur = 0.08, type = 'sine', vol = 0.06, slideTo = null) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + dur);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function playSkillChord(skillIdx) {
  if (skillIdx === 1) {
    playTone(880, 0.12, 'triangle', 0.05, 1320);
    setTimeout(() => playTone(1174, 0.14, 'sine', 0.05, 1568), 60);
  } else if (skillIdx === 2) {
    playTone(330, 0.22, 'sawtooth', 0.06, 660);
    setTimeout(() => playTone(660, 0.2, 'triangle', 0.06, 990), 80);
  } else {
    playTone(196, 0.38, 'sawtooth', 0.07, 98);
    setTimeout(() => playTone(587, 0.3, 'triangle', 0.06, 1174), 70);
    setTimeout(() => playTone(880, 0.35, 'sine', 0.06, 1760), 150);
  }
}

const OP_TYPE_TO_VOICE_KEY = {
  WHITW2: 'whitw2', SVASH2: 'svash2', TEXAS2: 'texas2', KALTS2: 'kalts2',
  CHYUE: 'chyue', SKADI2: 'skadi2', YU: 'yu', WISDEL: 'wisdel'
};
const VOICE_CATEGORY_IDS = {
  select: ['CN_013', 'CN_014', 'CN_017', 'CN_018'],
  deploy: ['CN_019', 'CN_020', 'CN_021', 'CN_022'],
  skill:  ['CN_023', 'CN_024', 'CN_025', 'CN_026'],
  win:    ['CN_029', 'CN_030', 'CN_031'],
  greet:  ['CN_001', 'CN_002', 'CN_042']
};

function playBsnakeSfx(sfxKey, vol = 0.5) {
  if (!sfxEnabled) return;
  const map = window.BSNAKE_SFX_MAP || {};
  const src = map[sfxKey];
  if (!src) return;
  try {
    const a = new Audio(src);
    a.volume = Math.max(0, Math.min(1, vol));
    a.play().catch(() => {});
  } catch (_) {}
}

const VOICE_LANG_LABELS = { jp: '日文 JP', en: '英文 EN', cn: '中文 CN' };

function setVoiceLang(lang) {
  if (!VOICE_LANG_LABELS[lang]) return;
  voiceLang = lang;
  document.querySelectorAll('.btn-lang[data-vlang]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-vlang') === lang);
  });
  if (currentVoiceAudio && !currentVoiceAudio.paused) {
    currentVoiceAudio.pause();
    currentVoiceAudio.currentTime = 0;
    activeVoiceClipKey = null;
    renderVoiceHighlight();
  }
  renderVoiceDrawer(activeVoiceOpId);
  if (selectedTileKey) refreshInspector();
  showToast(`🎙 全幹員語音切換為【${VOICE_LANG_LABELS[lang]}】`);
}

function playOperatorVoice(opTypeOrId, clipOrCat = 'deploy', forceManual = false, showSub = true) {
  if (!voiceEnabled && !forceManual) return;
  const manifest = window.OPERATOR_VOICES_MANIFEST || {};
  const opKey = OP_TYPE_TO_VOICE_KEY[opTypeOrId] || String(opTypeOrId || '').toLowerCase();
  const entry = manifest[opKey];
  if (!entry || !entry.clips || !entry.clips.length) return;

  const now = performance.now();
  if (!forceManual && currentVoiceAudio && !currentVoiceAudio.paused && (now - lastAutoVoiceTs) < 2600) return;

  let clip = null;
  if (VOICE_CATEGORY_IDS[clipOrCat]) {
    const pool = entry.clips.filter(c => VOICE_CATEGORY_IDS[clipOrCat].includes(c.id));
    const pickFrom = pool.length ? pool : entry.clips;
    clip = pickFrom[Math.floor(Math.random() * pickFrom.length)];
  } else {
    clip = entry.clips.find(c => c.id === clipOrCat) || entry.clips[0];
  }
  if (!clip) return;

  const lang = voiceLang || 'jp';
  const sources = lang === 'cn'
    ? [clip.url_cn, clip.url_cn_base, clip.file].filter(Boolean)
    : lang === 'en'
      ? [clip.url_en, clip.url_en_base, clip.file].filter(Boolean)
      : [clip.file];

  try {
    if (currentVoiceAudio) {
      currentVoiceAudio.pause();
      currentVoiceAudio.currentTime = 0;
    }
    let srcIdx = 0;
    const a = new Audio(sources[0]);
    a.volume = 0.85;
    currentVoiceAudio = a;
    activeVoiceClipKey = `${opKey}:${clip.id}`;
    lastAutoVoiceTs = now;
    const updateSub = (langTag) => {
      // 全部角色語音台詞與字幕不顯示於畫面
      return;
    };
    a.onerror = () => {
      if (currentVoiceAudio !== a) return;
      srcIdx++;
      if (srcIdx < sources.length) {
        a.src = sources[srcIdx];
        if (srcIdx === sources.length - 1 && lang !== 'jp') {
          updateSub(`${VOICE_LANG_LABELS[lang]}→日文備援`);
        }
        a.play().catch(() => {});
      }
    };
    a.onended = () => {
      activeVoiceClipKey = null;
      renderVoiceHighlight();
      clearTimeout(voiceSubTimer);
      voiceSubTimer = setTimeout(() => {
        const subEl = document.getElementById('voice-subtitle');
        if (subEl) subEl.classList.remove('show');
      }, 900);
    };
    a.play().catch(() => {});
    updateSub(VOICE_LANG_LABELS[lang]);
    renderVoiceHighlight();
  } catch (_) {}
}

function renderVoiceHighlight() {
  document.querySelectorAll('.voice-item[data-vkey]').forEach(el => {
    el.classList.toggle('playing', el.getAttribute('data-vkey') === activeVoiceClipKey);
  });
}

function toggleVoice() {
  voiceEnabled = !voiceEnabled;
  const btn = document.getElementById('tog-voice');
  if (btn) {
    btn.textContent = voiceEnabled ? '🎙 語音 ON' : '🎙 語音 OFF';
    btn.classList.toggle('active', voiceEnabled);
  }
  if (!voiceEnabled && currentVoiceAudio) {
    currentVoiceAudio.pause();
    const subEl = document.getElementById('voice-subtitle');
    if (subEl) subEl.classList.remove('show');
  }
}

function renderVoiceDrawer(opId = activeVoiceOpId) {
  const manifest = window.OPERATOR_VOICES_MANIFEST || {};
  const order = ['whitw2', 'svash2', 'texas2', 'kalts2', 'chyue', 'skadi2', 'yu', 'wisdel'];
  if (!manifest[opId]) opId = order.find(k => manifest[k]) || opId;
  activeVoiceOpId = opId;

  const tabsEl = document.getElementById('vd-tabs');
  const listEl = document.getElementById('vd-list');
  const subEl = document.getElementById('vd-sub');
  if (!tabsEl || !listEl) return;

  tabsEl.innerHTML = order.filter(k => manifest[k]).map(k => {
    const m = manifest[k];
    return `<button class="vd-tab ${k === opId ? 'active' : ''}" onclick="renderVoiceDrawer('${k}')">${m.name} (${m.clips.length})</button>`;
  }).join('');

  const cur = manifest[opId];
  if (!cur) {
    listEl.innerHTML = '<div style="color:#94a3b8;font-size:11px;">尚未載入語音表</div>';
    return;
  }
  if (subEl) subEl.textContent = `${cur.name} [${VOICE_LANG_LABELS[voiceLang]}] · 共 ${cur.clips.length} 句官方語音（含台詞字幕）`;
  listEl.innerHTML = cur.clips.map(c => {
    const vk = `${opId}:${c.id}`;
    const playing = vk === activeVoiceClipKey;
    const safeText = (c.text || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const safeTitle = (c.title || c.id).replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `<button class="voice-item ${playing ? 'playing' : ''}" data-vkey="${vk}" onclick="playOperatorVoice('${opId}','${c.id}',true)">
      <div class="voice-item-top"><span>▶ ${safeTitle}</span><span>${c.id}</span></div>
      <div class="voice-item-text">${safeText}</div>
    </button>`;
  }).join('');
}

function toggleVoiceDrawer(forceState = null) {
  const dr = document.getElementById('voice-drawer');
  const btn = document.getElementById('btn-voice-lib');
  const sub = document.getElementById('voice-subtitle');
  if (!dr) return;
  const open = forceState !== null ? forceState : !dr.classList.contains('open');
  dr.classList.toggle('open', open);
  if (btn) btn.classList.toggle('active', open);
  if (sub) sub.style.left = open ? '434px' : '14px';
  if (open) renderVoiceDrawer(activeVoiceOpId);
}

// =========================================================================
// 8. 2.5D 透視投影與格網拾取（對齊明日方舟官方 JT8-3 16:10 滿版戰鬥視角）
// =========================================================================
function getStageScreenRect() {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.width / dpr;
  const h = canvas.height / dpr;
  const STAGE_ASPECT = 1.6025;
  const availH = Math.max(260, h - 224);
  const baseW = Math.min(w * 0.88, availH * STAGE_ASPECT);
  const mw = baseW * cam.zoom;
  const mh = mw / STAGE_ASPECT;
  const cx = w * 0.5 + cam.panX;
  const cy = 114 + availH * 0.5 + cam.panY;
  return { w, h, mx: cx - mw * 0.5, my: cy - mh * 0.5, mw, mh };
}

function evalPlaneUV(H, col, row) {
  const den = H[6] * col + H[7] * row + 1.0;
  return {
    u: (H[0] * col + H[1] * row + H[2]) / den,
    v: (H[3] * col + H[4] * row + H[5]) / den,
    den
  };
}

function project3D(col, row, z = 0) {
  const { mx, my, mw, mh } = getStageScreenRect();
  const oc = col - PAD_C;
  const or = row - PAD_R;
  const pg = evalPlaneUV(MAP_UV_H, oc, or);
  const ph = evalPlaneUV(HIGH_UV_H, oc, or);
  const t = (z - 0.24) / (0.42 - 0.24);
  const u = pg.u + (ph.u - pg.u) * t;
  const v = pg.v + (ph.v - pg.v) * t;
  const sx = mx + (u / 512) * mw;
  const sy = my + (v / 512) * mh;
  const den = pg.den + (ph.den - pg.den) * t;
  const scale = ((MAP_UV_H[0] - MAP_UV_H[6] * u) / Math.max(0.25, den)) * (mw / 512);
  return { x: sx, y: sy, scale, depth: den * 20 };
}

function getTileTopQuad(r, c, zOverride = null) {
  const z = zOverride !== null ? zOverride : TILE_Z[grid[r][c]];
  const pad = 0.03;
  return [
    project3D(c + pad, r + pad, z),
    project3D(c + 1 - pad, r + pad, z),
    project3D(c + 1 - pad, r + 1 - pad, z),
    project3D(c + pad, r + 1 - pad, z)
  ];
}

function pointInQuad(px, py, q) {
  let inside = false;
  for (let i = 0, j = q.length - 1; i < q.length; j = i++) {
    const xi = q[i].x, yi = q[i].y, xj = q[j].x, yj = q[j].y;
    const intersect = ((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi + 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function getColumnDrawOrder() {
  const order = [];
  let l = 0, r = COLS - 1;
  while (l <= r) { order.push(l); if (l !== r) order.push(r); l++; r--; }
  return order;
}

function pickTile(mx, my) {
  const colOrder = getColumnDrawOrder().slice().reverse();
  for (let r = ROWS - 1; r >= 0; r--) {
    for (const c of colOrder) {
      if (pointInQuad(mx, my, getTileTopQuad(r, c))) return { r, c };
    }
  }
  return null;
}

// =========================================================================
// 9. 地圖初始化與部署規則
// =========================================================================
function buildMapGrid() {
  grid = Array.from({ length: ROWS }, () => Array(COLS).fill('ocean'));
  portalMap.clear();
  ORIG_RIG_TILES.forEach(([r, c]) => { grid[r][c] = 'land'; });
  INFRA_LAND_TILES.forEach(([r, c]) => { grid[r][c] = 'infra_land'; });
  GROUND_TILES.forEach(([r, c]) => { grid[r][c] = 'ground'; });
  HIGH_TILES.forEach(([r, c]) => { grid[r][c] = 'high'; });
  PATH_TILES.forEach(([r, c]) => { grid[r][c] = 'path'; });
  RED_GATES.forEach(([r, c]) => { grid[r][c] = 'red'; });
  BLUE_CORES.forEach(([r, c]) => { grid[r][c] = 'blue'; });
  PORTAL_PAIRS.forEach(p => {
    grid[p.in[0]][p.in[1]] = 'portal_in';
    grid[p.out[0]][p.out[1]] = 'portal_out';
    portalMap.set(keyOf(p.in[0], p.in[1]), { ...p, kind: 'in' });
    portalMap.set(keyOf(p.out[0], p.out[1]), { ...p, kind: 'out' });
  });
}

let powerLinks = [];
function isAdjacentToOcean(r, c) {
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  return dirs.some(([dr, dc]) => {
    const nr = r + dr, nc = c + dc;
    return nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc] === 'ocean';
  });
}

/** Iterates valid grid coordinates within a Pylon's 1·3·5·3·1 (|dr|+|dc| <= 2) power diamond. */
function forEachPylonCell(r0, c0, cb) {
  for (let nr = r0 - 2; nr <= r0 + 2; nr++) {
    for (let nc = c0 - 2; nc <= c0 + 2; nc++) {
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      if (Math.abs(nr - r0) + Math.abs(nc - c0) <= 2) cb(nr, nc);
    }
  }
}

function recalculatePowerGrid() {
  powerCoverage = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
  powerLinks = [];
  const cellSource = new Map();

  // 1. 協議核心初始供電範圍：1,3,5,7,5,3,1 菱形十字（|dr| + |dc| <= 3）
  BLUE_CORES.forEach(([br, bc]) => {
    for (let r = br - 3; r <= br + 3; r++) {
      for (let c = bc - 3; c <= bc + 3; c++) {
        if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
        if (Math.abs(r - br) + Math.abs(c - bc) <= 3) {
          powerCoverage[r][c] = true;
          const k = keyOf(r, c);
          if (!cellSource.has(k)) cellSource.set(k, { r: br, c: bc, kind: 'pac' });
        }
      }
    }
  });

  // 2. BFS 由已供電之「供電樁 (1·3·5·3·1 菱形)」逐層向電力網外延伸
  buildings.forEach(b => { b.powered = false; });
  const visitedPylons = new Set();
  const queue = [];
  buildings.forEach((b, bk) => {
    if (b.kind === 'PYLON' && powerCoverage[b.r][b.c]) {
      b.powered = true;
      visitedPylons.add(bk);
      queue.push(b);
      const src = cellSource.get(bk);
      if (src) powerLinks.push({ fr: src.r, fc: src.c, tr: b.r, tc: b.c, kind: 'relay' });
    }
  });

  while (queue.length > 0) {
    const py = queue.shift();
    forEachPylonCell(py.r, py.c, (nr, nc) => {
      powerCoverage[nr][nc] = true;
      const nk = keyOf(nr, nc);
      if (!cellSource.has(nk)) cellSource.set(nk, { r: py.r, c: py.c, kind: 'pylon' });
      const nb = buildings.get(nk);
      if (nb && nb.kind === 'PYLON' && !visitedPylons.has(nk)) {
        nb.powered = true;
        visitedPylons.add(nk);
        queue.push(nb);
        powerLinks.push({ fr: py.r, fc: py.c, tr: nb.r, tc: nb.c, kind: 'relay' });
      }
    });
  }

  // 3. 更新水泵（以及其他基建）的即時供電狀態與連線視覺
  buildings.forEach((b, bk) => {
    if (b.kind === 'PUMP') {
      b.powered = Boolean(powerCoverage[b.r][b.c]);
      if (b.powered) {
        const src = cellSource.get(bk);
        if (src) powerLinks.push({ fr: src.r, fc: src.c, tr: b.r, tc: b.c, kind: 'feed' });
      }
    }
  });

  state.powerGen = STAGE_OPTS.characterLimit || 9;
  state.powerLoad = Array.from(operators.values()).filter(o => !o.isSummon).length;
  state.overload = false;
  updateHUD();
  refreshInspector();
}

function getRotatedRange(r, c, type, dir, skillIdx = null) {
  const def = OP_DEFS[type];
  if (!def) return [];
  const offsets = (skillIdx === 'S3_EXPANDED' && def.s3ExpandedRangeOffsets)
    ? def.s3ExpandedRangeOffsets
    : (skillIdx && def.skills && def.skills[skillIdx] && def.skills[skillIdx].rangeOffsets)
      ? def.skills[skillIdx].rangeOffsets
      : def.rangeOffsets;
  const cells = [];
  offsets.forEach(([dr, dc]) => {
    let nr = r, nc = c;
    if (dir === 'RIGHT') { nr = r + dr; nc = c + dc; }
    else if (dir === 'LEFT') { nr = r - dr; nc = c - dc; }
    else if (dir === 'DOWN') { nr = r + dc; nc = c - dr; }
    else if (dir === 'UP') { nr = r - dc; nc = c + dr; }
    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) cells.push({ r: nr, c: nc });
  });
  return cells;
}

// 待部署列／風雪之眼狀態管理
let texas2DefaultSkill = 3;
let wdShadows = [];
let rosterState = {
  WHITW2: { baseDp: 21, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
  SVASH2: { baseDp: 13, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
  TEXAS2: { baseDp: 10, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
  KALTS2: { baseDp: 19, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
  CHYUE: { baseDp: 11, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
  SKADI2: { baseDp: 8, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
  YU: { baseDp: 26, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
  WISDEL: { baseDp: 25, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
  seabornCd: 0,
  eagleCost: 16,
  s3Swapped: false
};

function isOpDeployed(type) {
  for (const op of operators.values()) {
    if (op.type === type && !op.dying) return true;
  }
  return false;
}

function getSvash2Op() {
  for (const op of operators.values()) {
    if (op.type === 'SVASH2' && !op.dying) return op;
  }
  return null;
}

function getKalts2Op() {
  for (const op of operators.values()) {
    if (op.type === 'KALTS2' && !op.dying) return op;
  }
  return null;
}

function getSkadi2Op() {
  for (const op of operators.values()) {
    if (op.type === 'SKADI2' && !op.dying) return op;
  }
  return null;
}

function getSeabornOp() {
  for (const op of operators.values()) {
    if (op.type === 'SEABORN' && !op.dying) return op;
  }
  return null;
}

function getYuOp() {
  for (const op of operators.values()) {
    if (op.type === 'YU' && !op.dying) return op;
  }
  return null;
}

function getYuFirewallLine(yuOp) {
  if (!yuOp) return null;
  if (yuOp.dir === 'RIGHT') return { axis: 'C', coord: yuOp.c + 1.0 };
  if (yuOp.dir === 'LEFT') return { axis: 'C', coord: yuOp.c };
  if (yuOp.dir === 'DOWN') return { axis: 'R', coord: yuOp.r + 1.0 };
  return { axis: 'R', coord: yuOp.r };
}

function segmentCrossesYuFirewall(yuOp, r1, c1, r2, c2) {
  const line = getYuFirewallLine(yuOp);
  if (!line) return false;
  const a = line.axis === 'C' ? (c1 + 0.5) : (r1 + 0.5);
  const b = line.axis === 'C' ? (c2 + 0.5) : (r2 + 0.5);
  return Math.abs(a - line.coord) > 0.02 && ((a - line.coord) * (b - line.coord) <= 0);
}

function getSkadi2ExtendedCells(skOp) {
  if (!skOp) return [];
  const sb = getSeabornOp();
  if (!sb) return skOp.rangeCells;
  const seen = new Set();
  const merged = [];
  skOp.rangeCells.concat(sb.rangeCells).forEach(cell => {
    const ck = cell.r + ',' + cell.c;
    if (!seen.has(ck)) { seen.add(ck); merged.push(cell); }
  });
  return merged;
}

function getOpEffectiveAtk(op) {
  if (!op || !op.defObj) return 0;
  if (op.type === 'SKADI2') {
    const ext = getSkadi2ExtendedCells(op);
    let hasAlly = false;
    operators.forEach(a => {
      if (a !== op && !a.isSummon && !a.dying && ext.some(c => c.r === a.r && c.c === a.c)) {
        hasAlly = true;
      }
    });
    return Math.round(op.defObj.atk * (hasAlly ? 1.09 : 1.0));
  }
  if (op.type === 'YU') {
    const yuMult = op.activeSkill === 2 ? 3.90 : op.activeSkill === 3 ? 2.10 : 1.0;
    return Math.round(op.defObj.atk * yuMult + (op.inspireAtk || 0));
  }
  if (op.type === 'WISDEL') {
    const wdMult = op.activeSkill === 2 ? 1.35 : op.activeSkill === 3 ? 2.80 : 1.0;
    return Math.round(op.defObj.atk * wdMult + (op.inspireAtk || 0));
  }
  return Math.round(op.defObj.atk + (op.inspireAtk || 0));
}

function getOpCurrentDp(type) {
  const r = rosterState[type];
  if (!r) return OP_DEFS[type] ? OP_DEFS[type].dp : 0;
  return Math.max(0, r.baseDp + (r.dpMod || 0));
}

function getWaitingEntriesSorted() {
  const list = [];
  ['SKADI2', 'TEXAS2', 'CHYUE', 'SVASH2', 'KALTS2', 'YU', 'WISDEL', 'WHITW2'].forEach((key, i) => {
    if (!isOpDeployed(key)) {
      list.push({ kind: 'op', key, dp: getOpCurrentDp(key), order: i });
    }
  });
  const svOp = getSvash2Op();
  if (svOp) {
    list.push({ kind: 'eagle', key: 'EAGLE', dp: rosterState.eagleCost, order: 99 });
  }
  const kalOp = getKalts2Op();
  if (kalOp && kalOp.activeSkill === 3) {
    list.push({ kind: 'anchor', key: 'ANCHOR', dp: 3, order: 100 });
  }
  list.sort((a, b) => (a.dp - b.dp) || (a.order - b.order));
  return list;
}

function getOpsLeftOfEagle() {
  const sorted = getWaitingEntriesSorted();
  const eIdx = sorted.findIndex(x => x.kind === 'eagle');
  if (eIdx < 0) return [];
  return sorted.slice(0, eIdx).filter(x => x.kind === 'op').map(x => x.key);
}

function findNearestWaitingToEagle(preferRightOffensive = false) {
  const sorted = getWaitingEntriesSorted();
  const eIdx = sorted.findIndex(x => x.kind === 'eagle');
  if (eIdx < 0) return null;
  const offensiveProfs = new Set(['GUARD', 'CASTER', 'SNIPER']);
  if (preferRightOffensive) {
    let bestRight = null, bestRightDist = 999;
    sorted.forEach((item, idx) => {
      if (item.kind !== 'op' || idx <= eIdx || item.dp <= 0) return;
      const def = OP_DEFS[item.key];
      if (!def || !offensiveProfs.has(def.prof)) return;
      const d = idx - eIdx;
      if (d < bestRightDist) {
        bestRightDist = d; bestRight = item.key;
      }
    });
    if (bestRight) return bestRight;
  }
  let bestPos = null, bestPosDist = 999;
  sorted.forEach((item, idx) => {
    if (item.kind !== 'op' || item.dp <= 0) return;
    const d = Math.abs(idx - eIdx);
    // 距離相同時優先選取風雪之眼右側幹員
    if (d < bestPosDist || (d === bestPosDist && idx > eIdx)) {
      bestPosDist = d; bestPos = item.key;
    }
  });
  const fallback = null;
  return bestPos || fallback;
}

function renderDeploymentBar() {
  const strip = document.getElementById('strip-td');
  if (!strip) return;
  const imgs = FxAssets.imgs;
  const bundle = { ...(window.SVASH2_FX_BUNDLE || {}), ...(window.TEXAS2_FX_BUNDLE || {}), ...(window.KALTS2_FX_BUNDLE || {}), ...(window.CHYUE_FX_BUNDLE || {}), ...(window.SKADI2_FX_BUNDLE || {}), ...(window.YU_FX_BUNDLE || {}), ...(window.WISDEL_FX_BUNDLE || {}) };
  const svOp = getSvash2Op();
  const svS3 = !!(svOp && svOp.activeSkill === 3);
  const kalOp = getKalts2Op();
  const kalS3 = !!(kalOp && kalOp.activeSkill === 3);
  const skOp = getSkadi2Op();
  const eagleLeftKeys = new Set(getOpsLeftOfEagle());

  const cards = [];
  ['SKADI2', 'TEXAS2', 'CHYUE', 'SVASH2', 'KALTS2', 'YU', 'WISDEL', 'WHITW2'].forEach((key, idx) => {
    const def = OP_DEFS[key];
    const deployed = isOpDeployed(key);
    const curDp = getOpCurrentDp(key);
    cards.push({ kind: 'op', key, dp: curDp, deployed, def, order: idx });
  });
  if (skOp) {
    const sbDeployed = isOpDeployed('SEABORN');
    const sbCd = Math.ceil(rosterState.seabornCd || 0);
    cards.push({
      kind: 'seaborn',
      key: 'SEABORN',
      dp: 5,
      deployed: sbDeployed || sbCd > 0,
      sbCd,
      order: 98
    });
  }
  cards.push({
    kind: 'eagle',
    key: 'EAGLE',
    dp: rosterState.eagleCost,
    deployed: false,
    order: 99
  });
  if (kalS3) {
    cards.push({
      kind: 'anchor',
      key: 'ANCHOR',
      dp: 3,
      deployed: false,
      order: 100
    });
  }
  cards.sort((a, b) => (a.dp - b.dp) || (a.order - b.order));

  let html = '';
  cards.forEach(item => {
    const isActive = currentTool === item.key;
    if (item.kind === 'seaborn') {
      const isFile = window.location.protocol === 'file:';
      const avatarSrc = (imgs.avatarSeaborn && imgs.avatarSeaborn.src) || (bundle.avatarSeaborn && (isFile ? bundle.avatarSeaborn.dataUrl : bundle.avatarSeaborn.file)) || '';
      const sbReady = !item.deployed;
      const sCls = `ak-card ${isActive ? 'active' : ''} ${sbReady ? 'eagle-ready' : 'deployed'}`;
      const bannerTxt = isOpDeployed('SEABORN') ? '共鳴中' : (item.sbCd > 0 ? `冷卻 ${item.sbCd}s` : '');
      html += `
        <button class="${sCls}" data-tool="SEABORN" onclick="selectTool('SEABORN')" title="斯卡蒂的海嗣（遠古血親）：5 DP 全地形部署（不佔部署上限），持續 25s，3×3 範圍視為濁心斯卡蒂範圍延伸">
          <img class="ak-avatar" src="${avatarSrc}" alt="海嗣" />
          <span class="ak-dp-pill">${item.dp}</span>
          <div class="ak-top-badges"><span class="ak-mini-tag ${sbReady ? 'shield' : ''}">${sbReady ? '全地形' : '海嗣'}</span></div>
          ${bannerTxt ? `<div class="ak-deployed-banner" style="color:#fda4af;">${bannerTxt}</div>` : ''}
        </button>`;
      return;
    }
    if (item.kind === 'anchor') {
      const isFile = window.location.protocol === 'file:';
      const avatarSrc = (imgs.kalts2Vortex && imgs.kalts2Vortex.src) || (bundle.kalts2Vortex && (isFile ? bundle.kalts2Vortex.dataUrl : bundle.kalts2Vortex.file)) || '';
      const aCls = `ak-card ${isActive ? 'active' : ''} eagle-ready`;
      html += `
        <button class="${aCls}" data-tool="ANCHOR" onclick="selectTool('ANCHOR')" title="戰術錨點：部署於凱爾希攻擊範圍外的高台格，凱爾希·思衡托將化為碧翠流光移動至該處並切換朝向">
          <img class="ak-avatar" src="${avatarSrc}" alt="戰術錨點" style="background:radial-gradient(circle,#1e293b,#064e3b);object-fit:contain;" />
          <span class="ak-dp-pill discounted">${item.dp}</span>
          <div class="ak-top-badges"><span class="ak-mini-tag strat">S3 傳送錨點</span></div>
          <div class="ak-deployed-banner" style="color:#6ee7b7;">範圍外高台</div>
        </button>`;
      return;
    }
    if (item.kind === 'eagle') {
      const isFile = window.location.protocol === 'file:';
      const avatarSrc = (imgs.avatarEagle && imgs.avatarEagle.src) || (bundle.avatarEagle && (isFile ? bundle.avatarEagle.dataUrl : bundle.avatarEagle.file)) || '';
      const eCls = `ak-card ${isActive ? 'active' : ''} ${svS3 ? 'eagle-ready' : (!svOp ? 'deployed' : '')}`;
      const dpTxt = svS3 ? '0' : item.dp;
      html += `
        <button class="${eCls}" data-tool="EAGLE" onclick="selectTool('EAGLE')" title="${tr('dock_tip_eagle')}">
          <img class="ak-avatar" src="${avatarSrc}" alt="${trOpName('EAGLE')}" />
          <span class="ak-dp-pill ${svS3 ? 'discounted' : ''}">${dpTxt}</span>
          <div class="ak-top-badges">
            <span class="ak-mini-tag ${svS3 ? 'shield' : ''}">${svS3 ? tr('dock_sync') : tr('dock_item')}</span>
          </div>
          ${!svOp ? `<div class="ak-deployed-banner">${tr('dock_wait_sa')}</div>` : (svS3 ? `<div class="ak-deployed-banner" style="color:#7dd3fc;">${tr('dock_s3_ready')}</div>` : '')}
        </button>`;
      return;
    }
    const k = item.key;
    const st = rosterState[k];
    const isFile = window.location.protocol === 'file:';
    const avatarKey = k === 'WHITW2' ? 'avatarWhitw2' : k === 'SVASH2' ? 'avatarSvash2' : k === 'KALTS2' ? 'avatarKalts2' : k === 'CHYUE' ? 'avatarChyue' : k === 'SKADI2' ? 'avatarSkadi2' : k === 'YU' ? 'avatarYu' : k === 'WISDEL' ? 'avatarWisdel' : 'avatarTexas2';
    const avatarSrc = (imgs[avatarKey] && imgs[avatarKey].src) || (bundle[avatarKey] && (isFile ? bundle[avatarKey].dataUrl : bundle[avatarKey].file)) || '';
    const dpClass = st.dpMod < 0 ? 'discounted' : (st.baseDp !== OP_DEFS[k].dp ? 'swapped' : '');
    const isLeftOfEagle = svOp && !item.deployed && eagleLeftKeys.has(k);
    let topBadges = '';
    if (k === 'TEXAS2' && !item.deployed) topBadges += `<span class="ak-mini-tag">S${texas2DefaultSkill}</span>`;
    if (st.barrierRatio > 0) topBadges += `<span class="ak-mini-tag shield">❄50%</span>`;
    if (st.deploySlashStacks > 0) topBadges += `<span class="ak-mini-tag slash">⚔×${st.deploySlashStacks}</span>`;
    if (isLeftOfEagle) topBadges += `<span class="ak-mini-tag strat">◀</span>`;
    html += `
      <button class="ak-card ${isActive ? 'active' : ''} ${item.deployed ? 'deployed' : ''}" data-tool="${k}" onclick="selectTool('${k}')" title="${trOpName(k)} (${item.dp} DP)">
        <img class="ak-avatar" src="${avatarSrc}" alt="${trOpName(k)}" />
        <span class="ak-dp-pill ${dpClass}">${item.dp}</span>
        <div class="ak-top-badges">${topBadges}</div>
        ${item.deployed ? `<div class="ak-deployed-banner">${tr('dock_deployed')}</div>` : ''}
      </button>`;
  });

  const pylonThumb = window.EndfieldModels && window.EndfieldModels.getCardThumb ? window.EndfieldModels.getCardThumb('PYLON') : '';
  const pumpThumb = window.EndfieldModels && window.EndfieldModels.getCardThumb ? window.EndfieldModels.getCardThumb('PUMP') : '';
  const curP = Math.floor(state.pPoints || 0);
  html += `<div class="dock-sep" title="Endfield Industrial Infrastructure"></div>`;
  html += `
    <button class="ak-card infra-card ${currentTool === 'PYLON' ? 'active' : ''} ${curP < 25 ? 'insufficient' : ''}" data-tool="PYLON" onclick="selectTool('PYLON')" title="${tr('dock_tip_pylon')}">
      <img class="ak-avatar" src="${pylonThumb}" alt="${tr('dock_pylon')}" />
      <span class="ak-dp-pill p-cost">25P</span>
      <div class="ak-footer"><span class="ak-name">${tr('dock_pylon')}</span></div>
    </button>
    <button class="ak-card infra-card ${currentTool === 'PUMP' ? 'active' : ''} ${curP < 100 ? 'insufficient' : ''}" data-tool="PUMP" onclick="selectTool('PUMP')" title="${tr('dock_tip_pump')}">
      <img class="ak-avatar" src="${pumpThumb}" alt="${tr('dock_pump')}" />
      <span class="ak-dp-pill p-cost">100P</span>
      <div class="ak-footer"><span class="ak-name">${tr('dock_pump')}</span></div>
    </button>`;
  strip.innerHTML = html;
}

function isInfraFlatTile(tType) {
  return tType === 'infra_land' || tType === 'land' || tType === 'ground';
}

function validatePlacement(r, c, tool) {
  const tType = grid[r][c];
  const k = keyOf(r, c);
  if (tool === 'PYLON') {
    const def = INFRA_DEFS.PYLON;
    if (tType === 'ocean') return { ok: false, msg: '深海無法建造供電樁' };
    if (!isInfraFlatTile(tType)) {
      return { ok: false, msg: '供電樁僅可放置於外圍 B11 平地或地面格' };
    }
    if (buildings.has(k)) return { ok: false, msg: '該格已有工業設備' };
    if (operators.has(k)) return { ok: false, msg: '該格已部署幹員' };
    if (!powerCoverage[r][c]) return { ok: false, msg: '須在「協議核心」電力網 (1·3·5·7·5·3·1 或既有供電樁 1·3·5·3·1) 內延伸建造！' };
    if (Math.floor(state.pPoints || 0) < def.costP) return { ok: false, msg: `工業能量 P 不足（需 ${def.costP} P）` };
    return { ok: true, msg: `建造供電樁（-${def.costP} P，延伸 1·3·5·3·1 電力網）` };
  }
  if (tool === 'PUMP') {
    const def = INFRA_DEFS.PUMP;
    if (tType === 'ocean') return { ok: false, msg: '不可直接放於深海中，請放在海洋旁邊的 B11 平地' };
    if (!isInfraFlatTile(tType)) return { ok: false, msg: '水泵僅可放置於鄰接海洋的平地' };
    if (!isAdjacentToOcean(r, c)) return { ok: false, msg: '水泵必須擺放在「緊鄰海洋」的岸邊平地格！' };
    if (buildings.has(k)) return { ok: false, msg: '該格已有工業設備' };
    if (operators.has(k)) return { ok: false, msg: '該格已部署幹員' };
    if (Math.floor(state.pPoints || 0) < def.costP) return { ok: false, msg: `工業能量 P 不足（需 ${def.costP} P）` };
    const poweredHint = powerCoverage[r][c] ? '已接入電網，建造後立即運轉' : '⚠ 尚未通電，建造後將顯示斷電標誌（請接供電樁）';
    return { ok: true, msg: `建造水泵（-${def.costP} P · ${poweredHint}）` };
  }
  if (tool === 'EAGLE') {
    const svOp = getSvash2Op();
    if (!svOp || svOp.activeSkill !== 3) {
      return { ok: false, msg: '僅限凜御銀灰開啟三技能「變革已至」期間可將風雪之眼部署至隊友身上' };
    }
    if (operators.has(k)) {
      const target = operators.get(k);
      return { ok: true, msg: `將「風雪之眼」附著於 ${target.defObj.name} 協同釋放三技能極光斬波` };
    }
    return { ok: false, msg: '請點擊場上任一已部署隊友' };
  }
  if (tool === 'ANCHOR') {
    const kalOp = getKalts2Op();
    if (!kalOp || kalOp.activeSkill !== 3) {
      return { ok: false, msg: '僅限凱爾希·思衡托開啟三技能「破梏重生」期間可部署戰術錨點' };
    }
    if (tType !== 'high') return { ok: false, msg: '戰術錨點僅可部署於「白色凸起高台」' };
    if (operators.has(k) || buildings.has(k)) return { ok: false, msg: '該高台格已有單位' };
    const inKalRange = kalOp.rangeCells.some(cell => cell.r === r && cell.c === c);
    if (inKalRange) return { ok: false, msg: '戰術錨點僅可部署於凱爾希·思衡托攻擊範圍之外的高台格！' };
    if (Math.floor(state.dp) < 3) return { ok: false, msg: '部署費用 DP 不足（需 3）' };
    return { ok: true, msg: '部署戰術錨點（-3 DP，凱爾希將移形至此並刷新天賦2！）' };
  }
  if (tool === 'SEABORN') {
    if (!getSkadi2Op()) return { ok: false, msg: '須先部署「濁心斯卡蒂」方可使用海嗣' };
    if (isOpDeployed('SEABORN')) return { ok: false, msg: '場上同時只能存在 1 隻「斯卡蒂的海嗣」' };
    if ((rosterState.seabornCd || 0) > 0) return { ok: false, msg: `海嗣再部署冷卻中（剩餘 ${Math.ceil(rosterState.seabornCd)}s）` };
    if (tType === 'ocean') return { ok: false, msg: '深海海域無法部署' };
    if (tType === 'infra_land') return { ok: false, msg: '外圍 B11 平地僅供終末地基建使用，無法部署幹員／召喚物' };
    if (!['high', 'ground', 'path', 'land'].includes(tType)) return { ok: false, msg: '此格無法部署海嗣' };
    if (operators.has(k) || buildings.has(k)) return { ok: false, msg: '該格已有單位或設備' };
    if (Math.floor(state.dp) < 5) return { ok: false, msg: '部署費用 DP 不足（需 5）' };
    return { ok: true, msg: '部署「斯卡蒂的海嗣」（-5 DP，持續 25s，延伸濁心斯卡蒂範圍）' };
  }
  if (OP_DEFS[tool]) {
    const def = OP_DEFS[tool];
    const curDp = getOpCurrentDp(tool);
    if (isOpDeployed(tool)) return { ok: false, msg: `${def.name} 已部署於戰場上` };
    const nonSummonCount = Array.from(operators.values()).filter(o => !o.isSummon).length;
    if (!def.isSummon && nonSummonCount >= state.maxOperators) return { ok: false, msg: `已達幹員部署上限 (${state.maxOperators})` };
    if (operators.has(k) || buildings.has(k)) return { ok: false, msg: '該格已部署幹員或工業設備' };
    if (tType === 'ocean') return { ok: false, msg: '深海海域無法部署' };
    if (tType === 'infra_land') return { ok: false, msg: '外圍 B11 平地不可部署幹員，僅能放置終末地基建（供電樁／水泵）' };
    if (tType !== def.tile) {
      const tileLabel = def.tile === 'high' ? '白色凸起高台' : '近戰地面道路格';
      return { ok: false, msg: `僅限部署於「${tileLabel}」` };
    }
    if (Math.floor(state.dp) < curDp) return { ok: false, msg: `部署費用 DP 不足（需 ${curDp}）` };
    return { ok: true, msg: `部署 ${def.name}（-${curDp} DP，點擊選擇正/背面朝向）` };
  }
  return { ok: false, msg: '' };
}

function initPlankton() {
  seaPlankton = Array.from({ length: 48 }, () => ({
    x: Math.random(), y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00018,
    vy: -0.00012 - Math.random() * 0.00025,
    r: 1.1 + Math.random() * 1.8, phase: Math.random() * Math.PI * 2
  }));
}

function resetGame() {
  buildMapGrid();
  buildings.clear();
  operators.clear();
  enemies = [];
  projectiles = [];
  fxParticles = [];
  fxSprites = [];
  coinParticles = [];
  floatTexts = [];
  energyOrbs = [];
  wdShadows = [];
  fireRainSalvos = [];
  fireRainMeteors = [];
  fireRainZoneTimer = 0;
  waveSchedule = buildWaveSchedule();
  rosterState = {
    WHITW2: { baseDp: 21, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
    SVASH2: { baseDp: 13, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
    TEXAS2: { baseDp: 10, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
    KALTS2: { baseDp: 19, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
    CHYUE: { baseDp: 11, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
    SKADI2: { baseDp: 8, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
    YU: { baseDp: 26, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
  WISDEL: { baseDp: 25, dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 },
    seabornCd: 0,
    eagleCost: 16,
    s3Swapped: false
  };

  state = {
    phase: 'PREP', paused: false, speed: 1, combatTime: 0,
    coreHp: STAGE_OPTS.maxLifePoint || 3, maxCoreHp: STAGE_OPTS.maxLifePoint || 3,
    kills: 0, leaked: 0, totalEnemies: waveSchedule.length || 44,
    bossKilled: false, kgCollected: 0, rawDebris: 0, alloy: 0,
    dp: Math.max(22, STAGE_OPTS.initialCost || 15),
    pPoints: 300, pollution: 500, maxPollution: 500, pollutionExtractedPool: 0,
    pRewardFlash: 0, allEnemiesDefeated: false,
    powerGen: STAGE_OPTS.characterLimit || 9, powerLoad: 0, overload: false,
    maxOperators: STAGE_OPTS.characterLimit || 9
  };
  const alertBanner = document.getElementById('alert-banner');
  if (alertBanner) alertBanner.style.display = 'none';

  recalculatePowerGrid();
  cancelDeploy();
  closeInspector();
  document.getElementById('result-modal').classList.remove('open');
  const btnP = document.getElementById('btn-phase');
  btnP.textContent = tr('btn_start');
  btnP.classList.remove('running');
  document.getElementById('btn-speed').textContent = '1x';
  document.getElementById('btn-pause').textContent = tr('btn_pause');
  document.getElementById('phase-dot').classList.remove('combat');
  document.getElementById('wave-label').textContent = tr('wave_prep');
  resetCamera();
  updateHUD();
  renderDeploymentBar();
}

// =========================================================================
// 10. 官方 VFX 特效生成引擎（狼徽金幣、紫金煙霧、黑紅漩渦、舞台皇冠、浮游暗狼）
// =========================================================================
function applyKalts2MonumentTalent(kalOp) {
  if (!kalOp || kalOp.dying || kalOp.type !== 'KALTS2') return;
  operators.forEach(ally => {
    if (ally === kalOp || ally.dying) return;
    const inRange = kalOp.rangeCells.some(cell => cell.r === ally.r && cell.c === ally.c);
    if (inRange) {
      ally.shieldHp = Math.max(ally.shieldHp || 0, 350);
      ally.kalts2RegenTimer = 30.0;
      if (!ally.kalts2MonBlessed) {
        ally.kalts2MonBlessed = true;
        spawnFxSprite('kalts2Diamond', ally.r, ally.c, 0.42, 0.45, 0.35, 1.05, 'lighter', 0, { flat: true, alpha: 0.90 });
        spawnFxSprite('kalts2Orb', ally.r, ally.c, 0.85, 0.45, 0.35, 0.95, 'lighter', 0, { alpha: 0.92 });
        spawnFloatText(ally.r, ally.c, '醫者豐碑 · 護盾+回復', '#6ee7b7');
      }
    }
  });
}

function launchKalts2ToAnchor(kalOp, toR, toC, newDir) {
  if (!kalOp || kalOp.dying) return;
  const fromR = kalOp.r, fromC = kalOp.c;
  const oldKey = keyOf(fromR, fromC);
  const newKey = keyOf(toR, toC);
  spawnFxSprite('kalts2Vortex', fromR, fromC, 0.85, 0.55, 0.45, 1.65, 'lighter', 0, { flat: false, alpha: 0.95, rotVel: 4.5 });
  spawnFxSprite('kalts2BladeFacet', fromR, fromC, 0.85, 0.50, 0.45, 1.55, 'lighter', 0, { flat: false, alpha: 0.90 });

  // 發射碧翠飛躍流光軌跡並移動凱爾希本體至錨點格
  for (let sIdx = 0; sIdx <= 6; sIdx++) {
    const u = sIdx / 6;
    const mr = fromR + (toR - fromR) * u;
    const mc = fromC + (toC - fromC) * u;
    spawnFxSprite('kalts2TrailWave', mr, mc, 0.85, 0.42 + u * 0.25, 0.65, 1.25, 'lighter', Math.atan2((toR - fromR) * 0.72, toC - fromC), { alpha: 0.90 });
    spawnFxSprite('kalts2Orb', mr, mc, 0.85, 0.38 + u * 0.25, 0.45, 1.05, 'lighter', 0, { alpha: 0.95 });
    operators.forEach(ally => {
      if (ally === kalOp || ally.dying) return;
      if (Math.hypot(ally.r - mr, ally.c - mc) <= 2.2) {
        ally.shieldHp = Math.max(ally.shieldHp || 0, 350);
        ally.kalts2RegenTimer = 30.0;
        spawnFxSprite('kalts2Diamond', ally.r, ally.c, 0.44, 0.45, 0.35, 1.10, 'lighter', 0, { flat: true, alpha: 0.92 });
        spawnFloatText(ally.r, ally.c, '🛡 豐碑刷新', '#6ee7b7');
      }
    });
  }

  operators.delete(oldKey);
  kalOp.r = toR;
  kalOp.c = toC;
  kalOp.dir = newDir;
  kalOp.rangeCells = getRotatedRange(toR, toC, 'KALTS2', newDir, kalOp.activeSkill);
  kalOp.spineInst = SpineEngine.createInstance(newDir, false, 'KALTS2');
  if (kalOp.spineInst) SpineEngine.playSkillSequence(kalOp.spineInst, OP_DEFS.KALTS2.skills[3].prefix);
  operators.set(newKey, kalOp);

  spawnFxSprite('kalts2Vortex', toR, toC, 0.85, 0.65, 0.55, 1.85, 'lighter', 0, { flat: true, alpha: 0.92, rotVel: -4.8 });
  applyKalts2MonumentTalent(kalOp);
  spawnFloatText(toR, toC, '戰術錨點 · 破梏降臨！', '#6ee7b7');
  playTone(620, 0.18, 'triangle', 0.05, 1180);
}

// 重岳（何處棲 nian#10）官方技能特效與戰鬥機制（止戈 23%/+65%、萬象為賓 +3SP、S1 三充能、S2 浮空震落、S3 五次變身）
function spawnChyueImpactVfx(r, c, mode = 'normal') {
  const z = 0.52;
  if (mode === 's3') {
    // 我無：巨大金琥珀墨氣球型衝擊波 + 四角墨金爆閃 + 濺射墨片
    spawnFxSprite('chyueS3ShockSphere', r, c, z + 0.14, 0.62, 0.68, 2.58, 'source-over', 0.35, { flat: false, alpha: 0.96, instantPop: true });
    spawnFxSprite('chyueBaodian', r, c, z + 0.18, 0.42, 0.55, 1.95, 'lighter', (Math.random() - 0.5) * 0.4, { flat: false, alpha: 0.98, instantPop: true });
    spawnFxSprite('chyueEightPetal', r, c, 0.44, 0.50, 0.45, 1.75, 'lighter', 0.8, { flat: true, alpha: 0.85 });
    spawnFxSprite('chyueInkShards', r, c, z + 0.10, 0.45, 0.52, 1.48, 'source-over', (Math.random() - 0.5) * 1.4, { flat: false, alpha: 0.94, instantPop: true });
    spawnFxSprite('chyueInkStones', r, c, z + 0.16, 0.48, 0.45, 1.42, 'source-over', 1.2, { flat: false, alpha: 0.90 });
    spawnFxSprite('chyueStarCross', r, c, z + 0.22, 0.32, 0.65, 1.65, 'lighter', 0, { flat: false, alpha: 0.95, instantPop: true });
    spawnBurst(r, c, '#f59e0b', 14);
  } else if (mode === 's2') {
    // 拂塵受擊：四芒星閃 + 黑墨碎塊 + 金粉
    spawnFxSprite('chyueBaodian', r, c, z + 0.12, 0.36, 0.52, 1.55, 'lighter', (Math.random() - 0.5) * 0.5, { flat: false, alpha: 0.94, instantPop: true });
    spawnFxSprite('chyueInkShards', r, c, z + 0.08, 0.38, 0.45, 1.32, 'source-over', (Math.random() - 0.5) * 1.2, { flat: false, alpha: 0.92, instantPop: true });
    spawnFxSprite('chyueStarCross', r, c, z + 0.16, 0.28, 0.52, 1.38, 'lighter', 0.35, { flat: false, alpha: 0.95, instantPop: true });
    spawnBurst(r, c, '#fcd34d', 8);
  } else if (mode === 's1') {
    // 沖盈（step_85.png）：亮金四角星火 + 暖琥珀閃光 + 飛濺黑墨滴
    spawnFxSprite('chyueBaodian', r, c, z + 0.12, 0.34, 0.48, 1.45, 'lighter', 0.18, { flat: false, alpha: 0.96, instantPop: true });
    spawnFxSprite('chyueStarCross', r, c, z + 0.18, 0.30, 0.55, 1.52, 'lighter', -0.25, { flat: false, alpha: 0.98, instantPop: true });
    spawnFxSprite('chyueInkShards', r, c, z + 0.10, 0.40, 0.46, 1.35, 'source-over', (Math.random() - 0.5) * 1.6, { flat: false, alpha: 0.95, instantPop: true });
    spawnBurst(r, c, '#fbbf24', 8);
  } else {
    // 普攻（step_71.png）：黑墨碎屑濺射 + 細微暖金火花
    spawnFxSprite('chyueInkShards', r, c, z + 0.08, 0.30, 0.38, 1.05, 'source-over', (Math.random() - 0.5) * 1.8, { flat: false, alpha: 0.92, instantPop: true });
    spawnFxSprite('chyueStarCross', r, c, z + 0.14, 0.22, 0.32, 0.85, 'lighter', (Math.random() - 0.5) * 0.6, { flat: false, alpha: 0.86, instantPop: true });
    spawnBurst(r, c, '#fbbf24', 4);
  }
}

function applyChyueTalent1(e, isGuaranteed = false) {
  if (!e || !enemies.includes(e)) return false;
  if (isGuaranteed || Math.random() < 0.23) {
    e.chyueStopTimer = 2.5;
    return true;
  }
  return false;
}

function fireChyueAttack(op, targetOrPt, isShowcase = false) {
  const tr = targetOrPt ? targetOrPt.r : op.r;
  const tc = targetOrPt ? targetOrPt.c : op.c + (op.dir === 'LEFT' ? -1 : 1);
  const dirRot = { RIGHT: 0, DOWN: Math.PI * 0.5, LEFT: Math.PI, UP: -Math.PI * 0.5 }[op.dir] || 0;
  const fwdR = op.dir === 'DOWN' ? 0.38 : op.dir === 'UP' ? -0.38 : 0;
  const fwdC = op.dir === 'RIGHT' ? 0.38 : op.dir === 'LEFT' ? -0.38 : 0;
  const step = (op.atkStep || 0) % 2;
  op.atkStep = (op.atkStep || 0) + 1;

  const anim = op.s3Transformed
    ? (step === 0 ? 'Skill_3_Loop_A' : 'Skill_3_Loop_B')
    : (step === 0 ? 'Attack_A' : 'Attack_B');
  const fallback = op.s3Transformed ? 'Skill_3_Idle' : 'Idle';

  const emitStrike = (hitIdx) => {
    if (!op || op.dying) return;
    const rotOff = hitIdx === 1 ? -0.24 : 0.18;
    playTone(op.s3Transformed ? 460 + hitIdx * 90 : 390, 0.08, 'triangle', 0.04, 210);
    spawnFxSprite('chyueInkWave', op.r + fwdR, op.c + fwdC, 0.56, 0.28, 0.72, 1.32, 'source-over', 0, {
      rot: dirRot + rotOff, flat: false, alpha: 0.92, instantPop: true
    });
    spawnFxSprite('chyueTrailGold', op.r + fwdR * 1.1, op.c + fwdC * 1.1, 0.60, 0.24, 0.68, 1.24, 'lighter', 0, {
      rot: dirRot + rotOff, flat: false, alpha: 0.84, instantPop: true
    });
    if (op.s3Transformed) {
      spawnFxSprite('chyueFistWave', op.r + fwdR * 1.3, op.c + fwdC * 1.3, 0.58, 0.26, 0.72, 1.28, 'lighter', 0, {
        rot: dirRot, flat: false, alpha: 0.88, instantPop: true
      });
    }
    spawnChyueImpactVfx(tr, tc, 'normal');

    if (!isShowcase && targetOrPt && targetOrPt.uid && enemies.includes(targetOrPt)) {
      applyChyueTalent1(targetOrPt, false);
      dealDamageToEnemy(targetOrPt, getOpEffectiveAtk(op), 'PHYS', op);
    }
  };

  scheduleOnSpineSwing(op, anim, fallback, 0.22, () => {
    emitStrike(0);
    if (op.s3Transformed) {
      op.swingQueue = op.swingQueue || [];
      op.swingQueue.push({ timer: 0.15, cb: () => emitStrike(1) });
    }
    // 攻擊回復技力 (S1 沖盈 / S3 我無)：每次攻擊回復 1 點技力
    if (!isShowcase) {
      const eqIdx = op.equippedSkill || 3;
      const eqSk = op.defObj.skills[eqIdx];
      if (eqSk && eqSk.offensiveRecovery) {
        const spMax = eqSk.maxCharges ? eqSk.spCost * eqSk.maxCharges : eqSk.spCost;
        op.sp = Math.min(spMax, (op.sp || 0) + 1);
        // S3 變身後技力滿且範圍內有敵人時自動釋放我無
        if (eqIdx === 3 && op.s3Transformed && op.sp >= eqSk.spCost && enemies.some(e => !e.hidden && isEnemyInOpRange(e, op))) {
          op.swingQueue = op.swingQueue || [];
          op.swingQueue.push({ timer: 0.24, cb: () => triggerOpSkill(op.r, op.c, 3) });
        } else if (selectedTileKey === keyOf(op.r, op.c)) {
          refreshInspector();
        }
      }
    }
  });
}

function triggerChyueSkill(op, skillIdx, isManualPreview = false) {
  const sk = op.defObj.skills[skillIdx];
  if (!sk) return;
  const r = op.r, c = op.c;
  const dirRot = { RIGHT: 0, DOWN: Math.PI * 0.5, LEFT: Math.PI, UP: -Math.PI * 0.5 }[op.dir] || 0;
  const fwdR = op.dir === 'DOWN' ? 0.55 : op.dir === 'UP' ? -0.55 : 0;
  const fwdC = op.dir === 'RIGHT' ? 0.55 : op.dir === 'LEFT' ? -0.55 : 0;
  const isShowcase = state.phase === 'PREP' || isManualPreview;
  const idleFallback = op.s3Transformed ? 'Skill_3_Idle' : 'Idle';

  if (skillIdx === 1) {
    // 一技能：沖盈（400% 物傷；滿 3 層充能時消耗全層並造成 3 次傷害）
    const charges = (!isShowcase && op.sp >= sk.spCost * 3) ? 3 : 1;
    if (state.phase === 'COMBAT' && op.sp >= sk.spCost) {
      op.sp = Math.max(0, op.sp - sk.spCost * charges);
    }
    const target = enemies.filter(e => !e.hidden && isEnemyInOpRange(e, op))
      .sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)))[0];
    const tr = target ? target.r : r + fwdR * 1.4;
    const tc = target ? target.c : c + fwdC * 1.4;
    const animName = charges >= 3 ? 'Skill_1_Charged' : 'Skill_1';

    scheduleOnSpineSwing(op, animName, idleFallback, 0.24, () => {
      if (!op || op.dying) return;
      let killedAny = false;
      for (let h = 0; h < charges; h++) {
        const fireHit = () => {
          if (!op || op.dying) return;
          playTone(540 + h * 80, 0.11, 'sawtooth', 0.045, 280);
          spawnFxSprite('chyueFistWave', r + fwdR, c + fwdC, 0.58, 0.30, 0.82, 1.48, 'lighter', 0, {
            rot: dirRot, flat: false, alpha: 0.94, instantPop: true
          });
          spawnFxSprite('chyueTrailGold', r + fwdR, c + fwdC, 0.56, 0.28, 0.78, 1.42, 'lighter', 0, {
            rot: dirRot + (h % 2 ? -0.18 : 0.18), flat: false, alpha: 0.88, instantPop: true
          });
          spawnChyueImpactVfx(tr, tc, 's1');
          if (target && enemies.includes(target)) {
            dealDamageToEnemy(target, getOpEffectiveAtk(op) * sk.atkMult, 'PHYS', op);
            if (!enemies.includes(target)) killedAny = true;
          }
          if (h === charges - 1 && killedAny && op.equippedSkill === 1) {
            op.sp = Math.min(sk.spCost * sk.maxCharges, (op.sp || 0) + 3);
            spawnFloatText(r, c, '萬象為賓 +3 SP', '#fde68a');
          }
        };
        if (h === 0) fireHit();
        else {
          op.swingQueue = op.swingQueue || [];
          op.swingQueue.push({ timer: h * 0.14, cb: fireHit });
        }
      }
    });
    spawnFloatText(r, c, charges >= 3 ? '沖盈·滿充連擊！' : '沖盈！', '#fcd34d');
  } else if (skillIdx === 2) {
    // 二技能：拂塵（450% 群傷並浮空止戈目標 -> 震落浮空敵人 100% 止戈並造成 650% 物理傷害）
    if (state.phase === 'COMBAT' && op.sp >= sk.spCost) {
      op.sp = Math.max(0, op.sp - sk.spCost);
    }
    op.chyueS2FieldTimer = 1.75;
    const s2Cells = getRotatedRange(r, c, 'CHYUE', op.dir, 2);
    const inS2 = enemies.filter(e => !e.hidden && s2Cells.some(cell => Math.abs(e.r - cell.r) <= 0.58 && Math.abs(e.c - cell.c) <= 0.58))
      .slice(0, sk.maxTargets || 4);

    const inst = op.spineInst;
    if (inst) {
      const b = SpineEngine.resolveAnim(inst, 'Skill_2_Begin');
      const eAnim = SpineEngine.resolveAnim(inst, 'Skill_2_End');
      if (b) {
        inst.animState.setAnimation(0, b, false);
        if (eAnim) inst.animState.addAnimation(0, eAnim, false, 0);
        inst.animState.addAnimation(0, idleFallback, true, 0);
        inst.currentAnim = b;
      }
    }
    // 起手金白八芒星閃＋地面水墨飛石＋水墨氣勁（step_20_shot_5.png）
    playTone(480, 0.16, 'triangle', 0.05, 760);
    spawnFxSprite('chyueStarCross', r, c, 0.72, 0.42, 0.55, 1.85, 'lighter', 0, { flat: false, alpha: 0.96, instantPop: true });
    spawnFxSprite('chyueBaodian', r, c, 0.56, 0.48, 0.78, 2.25, 'lighter', 0.2, { flat: false, alpha: 0.88, instantPop: true });
    spawnFxSprite('chyueInkWave', r, c, 0.52, 0.44, 0.92, 2.15, 'source-over', 0, { rot: dirRot + 0.35, flat: false, alpha: 0.92, instantPop: true });
    spawnFxSprite('chyueS2InkHalo', r, c, 0.46, 0.58, 1.15, 2.55, 'source-over', 1.8, { flat: true, alpha: 0.88, instantPop: true });
    for (let d = 0; d < 4; d++) {
      const da = (d / 4) * Math.PI * 2 + 0.4;
      spawnFxSprite('chyueInkStones', r + Math.sin(da) * 0.85, c + Math.cos(da) * 0.85, 0.52, 0.58, 0.42, 1.05, 'source-over', da, { flat: false, alpha: 0.90, floatUp: 0.35 });
    }

    let killedAny = false;
    inS2.forEach(tgt => {
      spawnChyueImpactVfx(tgt.r, tgt.c, 's2');
      const stopActive = tgt.chyueStopTimer > 0;
      dealDamageToEnemy(tgt, getOpEffectiveAtk(op) * sk.atkMult, 'PHYS', op);
      if (!enemies.includes(tgt)) killedAny = true;
      else if (stopActive) {
        tgt.levitateTimer = Math.max(tgt.levitateTimer || 0, sk.levitateDur);
        spawnFloatText(tgt.r, tgt.c, '浮空！', '#fde68a');
      }
    });
    op.swingQueue = op.swingQueue || [];
    op.swingQueue.push({
      timer: 0.28,
      cb: () => {
        if (!op || op.dying) return;
        playTone(320, 0.18, 'sawtooth', 0.05, 160);
        spawnFxSprite('chyueS2InkHalo', r, c, 0.55, 0.42, 1.15, 2.45, 'source-over', -2.8, { flat: true, alpha: 0.88, instantPop: true });
        const levTargets = enemies.filter(e => !e.hidden && e.levitateTimer > 0 && s2Cells.some(cell => Math.abs(e.r - cell.r) <= 0.65 && Math.abs(e.c - cell.c) <= 0.65));
        const finalTgts = levTargets.length > 0 ? levTargets : inS2.filter(e => enemies.includes(e));
        finalTgts.forEach(tgt => {
          tgt.levitateTimer = 0;
          applyChyueTalent1(tgt, true); // 100% 觸發止戈
          spawnChyueImpactVfx(tgt.r, tgt.c, 's2');
          dealDamageToEnemy(tgt, getOpEffectiveAtk(op) * sk.hit2Mult, 'PHYS', op);
          if (!enemies.includes(tgt)) killedAny = true;
        });
        if (killedAny && op.equippedSkill === 2) {
          op.sp = Math.min(sk.spCost * sk.maxCharges, (op.sp || 0) + 3);
          spawnFloatText(r, c, '萬象為賓 +3 SP', '#fde68a');
        }
      }
    });
    spawnFloatText(r, c, '拂塵！', '#fde68a');
  } else if (skillIdx === 3) {
    // 三技能：我無（380% 範圍傷害；第 5 次施放進入【變身】範圍擴大＋普攻二連＋自動釋放額外傷害）
    if (state.phase === 'COMBAT' && op.sp >= sk.spCost) {
      op.sp = Math.max(0, op.sp - sk.spCost);
    }
    op.s3Casts = (op.s3Casts || 0) + 1;
    const justTransformed = (op.s3Casts >= 5 && !op.s3Transformed);
    if (justTransformed) {
      op.s3Transformed = true;
      op.rangeCells = getRotatedRange(op.r, op.c, 'CHYUE', op.dir, 'S3_EXPANDED');
      spawnFloatText(op.r, op.c, '【我無】五層蛻變！範圍擴大＋二連擊', '#fcd34d');
    }
    const target = enemies.filter(e => !e.hidden && isEnemyInOpRange(e, op))
      .sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)))[0];
    const tr = target ? target.r : r + fwdR * 1.8;
    const tc = target ? target.c : c + fwdC * 1.8;
    const animName = justTransformed ? 'Skill_3_Change' : (op.s3Transformed ? 'Skill_3_Charged' : 'Skill_3');
    const nextIdle = op.s3Transformed ? 'Skill_3_Idle' : 'Idle';

    op.chyueS3FieldTimer = 1.95;
    scheduleOnSpineSwing(op, animName, nextIdle, 0.28, () => {
      if (!op || op.dying) return;
      // 自身周圍四角金線菱印 ＋ 描金墨刃簇（step_36.png, step_43_shot_1.png）
      spawnFxSprite('chyueS3DiamondSeal', r, c, 0.48, 0.72, 1.45, 2.95, 'lighter', 0, { flat: true, alpha: 0.94, instantPop: true });
      spawnFxSprite('chyueInkBlades', r, c, 0.78, 0.54, 0.75, 1.78, 'source-over', 0, { flat: false, alpha: 0.94, instantPop: true });
      spawnFxSprite('chyueS3GoldBrush', r + fwdR * 0.75, c + fwdC * 0.75, 0.65, 0.46, 0.95, 1.85, 'lighter', 0, { rot: dirRot, flat: false, alpha: 0.90, instantPop: true });
      spawnFxSprite(op.s3Casts % 2 ? 'chyueGhost2' : 'chyueGhost3', r, c, 0.74, 0.50, 0.88, 1.55, 'lighter', 0, { flat: false, alpha: 0.76 });
      spawnFxSprite('chyueFistWave', r + fwdR * 1.1, c + fwdC * 1.1, 0.60, 0.36, 0.95, 1.85, 'lighter', 0, {
        rot: dirRot, flat: false, alpha: 0.96, instantPop: true
      });

      const totalHits = op.s3Transformed ? 2 : 1;
      let killedAny = false;
      for (let h = 0; h < totalHits; h++) {
        const doShock = () => {
          if (!op || op.dying) return;
          playTone(260 + h * 70, 0.22, 'sawtooth', 0.055, 120);
          spawnChyueImpactVfx(tr, tc, 's3');
          const splashTgts = enemies.filter(e => !e.hidden && Math.hypot(e.r - tr, e.c - tc) <= (sk.splashRadius || 0.90) + 0.35);
          splashTgts.forEach(tgt => {
            dealDamageToEnemy(tgt, getOpEffectiveAtk(op) * sk.atkMult, 'PHYS', op);
            if (!enemies.includes(tgt)) killedAny = true;
          });
          if (h === totalHits - 1 && killedAny && op.equippedSkill === 3) {
            op.sp = Math.min(sk.spCost, (op.sp || 0) + 3);
            spawnFloatText(r, c, '萬象為賓 +3 SP', '#fde68a');
          }
        };
        if (h === 0) doShock();
        else {
          op.swingQueue = op.swingQueue || [];
          op.swingQueue.push({ timer: 0.16, cb: doShock });
        }
      }
    });
    spawnFloatText(r, c, justTransformed ? '我無·變身！' : `我無 (${Math.min(5, op.s3Casts)}/5)`, '#fcd34d');
  }
}

// 濁心斯卡蒂（紅女爵 iteration#2）＆海嗣（遠古血親）特性治療、鼓舞、真傷脈衝與技能特效
function applySkadi2BuffsAll() {
  operators.forEach(a => {
    a.inspireAtk = 0;
    a.inspireDef = 0;
    a.skadi2InRange = false;
  });
  const skOp = getSkadi2Op();
  if (!skOp || skOp.dying) return;
  const extCells = getSkadi2ExtendedCells(skOp);
  const effAtk = getOpEffectiveAtk(skOp);
  const effDef = skOp.defObj.def;
  const sk = skOp.activeSkill ? skOp.defObj.skills[skOp.activeSkill] : null;
  operators.forEach(a => {
    if (a.isSummon || a.dying) return;
    const inExt = extCells.some(c => c.r === a.r && c.c === a.c);
    if (!inExt) return;
    a.skadi2InRange = true;
    if (a === skOp) return; // 自身不受鼓舞影響
    if (skOp.activeSkill === 2 && sk) {
      a.inspireAtk = Math.max(a.inspireAtk || 0, Math.round(effAtk * sk.inspireAtkRatio));
      a.inspireDef = Math.max(a.inspireDef || 0, Math.round(effDef * sk.inspireDefRatio));
    } else if (skOp.activeSkill === 3 && sk) {
      a.inspireAtk = Math.max(a.inspireAtk || 0, Math.round(effAtk * sk.inspireAtkRatio));
    }
  });
}

function testSkadi2Pulse(op, isShowcase = false) {
  if (!op || op.dying) return;
  const skIdx = op.activeSkill || 0;
  const extCells = getSkadi2ExtendedCells(op);
  const effAtk = getOpEffectiveAtk(op);
  const sb = getSeabornOp();

  if (op.spineInst && !op.activeSkill) {
    SpineEngine.setAnim(op.spineInst, 'Attack', false, 'Idle');
  }
  if (sb && sb.spineInst) {
    SpineEngine.setAnim(sb.spineInst, skIdx === 3 ? 'Skill' : 'Attack', false, 'Idle');
  }

  if (skIdx === 3) {
    const sk = op.defObj.skills[3];
    // S3 脈衝：白藍晶輝＋燦金星環波紋（BV1nz421S777 01:35-01:39）
    spawnFxSprite('skadi2S3GoldenWave', op.r, op.c, 0.56, 0.72, 1.35, 2.75, 'lighter', 1.4, { flat: true, alpha: 0.88, instantPop: true });
    spawnFxSprite('skadi2Star184', op.r, op.c, 1.08, 0.44, 0.52, 1.18, 'lighter', 0.4, { flat: false, alpha: 0.88 });
    if (sb) {
      spawnFxSprite('skadi2S3GoldenWave', sb.r, sb.c, 0.52, 0.68, 1.05, 2.05, 'lighter', -1.2, { flat: true, alpha: 0.84, instantPop: true });
    }
    playTone(420, 0.16, 'triangle', 0.045, 680);

    if (!isShowcase) {
      // 特性轉為每秒流失 5% 生命
      const selfLoss = Math.max(1, Math.round(op.maxHp * sk.selfHpLossRate));
      op.hp -= selfLoss;
      op.hitFlash = 0.10;
      if (op.hp <= 0 && !op.dying) {
        op.hp = 0; op.dying = true; op.dieTimer = 0.9;
        if (op.spineInst && op.spineInst.animNames.includes('Die')) SpineEngine.setAnim(op.spineInst, 'Die', false, null);
        const curSb = getSeabornOp();
        if (curSb) operators.delete(keyOf(curSb.r, curSb.c));
        showToast(`${op.defObj.name} 三技能生命流失歸零撤離戰場！`);
        return;
      }
      // 對濁心斯卡蒂自身範圍內敵人造成 70% ATK 真傷；對海嗣範圍內敵人另計一次 70% ATK 真傷（重疊可疊加）
      const trueDmg = effAtk * sk.trueDmgRatio;
      enemies.slice().forEach(e => {
        if (e.hidden) return;
        const inMain = isEnemyInOpRange(e, op);
        const inSb = sb ? isEnemyInOpRange(e, sb) : false;
        if (inMain) {
          spawnFxSprite('skadi2S3TrueHit', e.r, e.c, 0.60, 0.36, 0.45, 1.35, 'lighter', 0, { flat: false, alpha: 0.96, instantPop: true });
          dealDamageToEnemy(e, trueDmg, 'TRUE', op);
        }
        if (inSb && enemies.includes(e)) {
          spawnFxSprite('skadi2S3TrueHit', e.r, e.c, 0.64, 0.36, 0.45, 1.30, 'lighter', 0.6, { flat: false, alpha: 0.94, instantPop: true });
          dealDamageToEnemy(e, trueDmg, 'TRUE', op);
        }
      });
    }
  } else {
    // 常態 / S1 / S2 吟游治療脈衝＋蝶舞星輝
    const healMult = skIdx === 1 ? op.defObj.skills[1].healRate : skIdx === 2 ? op.defObj.skills[2].healRate : 0.10;
    const healAmt = Math.round(effAtk * healMult);
    const fxKey = skIdx === 2 ? 'skadi2S2PrismRing' : 'skadi2S1MistHalo';
    spawnFxSprite(fxKey, op.r, op.c, 0.50, 0.68, 0.85, skIdx === 2 ? 2.15 : 1.75, 'lighter', 0.8, { flat: true, alpha: 0.82, instantPop: true });
    spawnFxSprite('skadi2Butterfly', op.r + (Math.random() - 0.5) * 0.6, op.c + (Math.random() - 0.5) * 0.6, 0.95, 0.85, 0.38, 0.52, 'lighter', 0, { flat: false, alpha: 0.92, floatUp: 0.45 });
    if (sb) {
      spawnFxSprite(fxKey, sb.r, sb.c, 0.48, 0.65, 0.72, 1.65, 'lighter', -0.8, { flat: true, alpha: 0.76, instantPop: true });
    }
    playTone(620, 0.12, 'sine', 0.03, 860);
    if (!isShowcase) {
      operators.forEach(ally => {
        if (ally.isSummon || ally.dying) return;
        if (!extCells.some(c => c.r === ally.r && c.c === ally.c)) return;
        if (ally.hp < ally.maxHp) {
          const actual = Math.min(ally.maxHp - ally.hp, healAmt);
          ally.hp += actual;
          if (actual >= 15) spawnFloatText(ally.r, ally.c, `+${Math.round(actual)}`, skIdx === 1 ? '#f9a8d4' : '#86efac');
        }
        spawnFxSprite('skadi2Star164', ally.r, ally.c, 0.86, 0.42, 0.35, 0.62, 'lighter', 0.4, { flat: false, alpha: 0.85 });
      });
    }
  }
}

function triggerSkadi2Skill(op, skillIdx, isShowcase = false) {
  if (!op || op.dying) return;
  const sk = op.defObj.skills[skillIdx];
  if (!sk) return;

  // 若此前在 S1 增加生命上限期間切換其他技能，先還原生命上限
  if (op.activeSkill === 1 && skillIdx !== 1) {
    op.maxHp = op.defObj.hp;
    op.hp = Math.min(op.hp, op.maxHp);
  }

  op.activeSkill = skillIdx;
  op.skillTimer = sk.duration || 0;
  op.skillFxTimer = 0.25;
  op.skadi2TickTimer = 0.12;
  op.sp = sk.spCost;
  op.rangeCells = getRotatedRange(op.r, op.c, op.type, op.dir, skillIdx);

  if (op.spineInst) SpineEngine.playSkillSequence(op.spineInst, sk.prefix);
  const sb = getSeabornOp();
  if (sb && sb.spineInst) SpineEngine.setAnim(sb.spineInst, 'Skill', false, 'Idle');

  if (skillIdx === 1) {
    // S1 同歸殊途之吟：先回復至當前上限 100%，再提高生命上限 +170%（並同步提升當前生命）
    const preMax = op.defObj.hp;
    op.hp = preMax;
    op.maxHp = Math.round(preMax * (1 + sk.hpMaxBonus));
    op.hp = op.maxHp;
    spawnFxSprite('skadi2S1MistHalo', op.r, op.c, 0.52, 0.75, 0.95, 2.20, 'lighter', 0, { flat: true, alpha: 0.86, instantPop: true });
    spawnFxSprite('skadi2StarCross', op.r, op.c, 1.25, 0.42, 0.42, 1.25, 'lighter', 0, { flat: false, alpha: 0.92, instantPop: true });
    spawnBurst(op.r, op.c, '#f472b6', 14);
    spawnFloatText(op.r, op.c, '同歸殊途之吟 · HP+170%', '#f9a8d4');
  } else if (skillIdx === 2) {
    // S2 同葬無光之願：白紅十字星芒爆裂＋展翼＋粉紫星環脈衝（BV1nz421S777 01:07-01:24）
    spawnFxSprite('skadi2Star57', op.r, op.c, 1.15, 0.36, 0.52, 1.45, 'lighter', 0.2, { flat: false, alpha: 0.92, instantPop: true });
    spawnFxSprite('skadi2RainbowArc', op.r, op.c, 0.76, 0.56, 0.55, 1.85, 'lighter', 0, { flat: false, alpha: 0.82, instantPop: true });
    spawnFxSprite('skadi2S2PrismRing', op.r, op.c, 0.52, 0.82, 0.95, 2.45, 'lighter', 1.2, { flat: true, alpha: 0.90, instantPop: true });
    spawnBurst(op.r, op.c, '#e879f9', 16);
    spawnFloatText(op.r, op.c, '同葬無光之願 · 永續鼓舞', '#f0abfc');
  } else if (skillIdx === 3) {
    // S3 "潮涌，潮枯"：水平白藍炫光＋全範圍燦金珀波爆發（step_89_media_0.jpg）
    spawnFxSprite('skadi2S3LensFlare', op.r, op.c, 1.32, 0.42, 0.75, 2.35, 'lighter', 0, { flat: false, alpha: 0.96, instantPop: true });
    spawnFxSprite('skadi2S3GoldenWave', op.r, op.c, 0.54, 0.92, 2.25, 5.40, 'lighter', 1.2, { flat: true, alpha: 0.92, instantPop: true });
    spawnFxSprite('skadi2Star184', op.r, op.c, 1.12, 0.52, 0.68, 1.75, 'lighter', 0, { flat: false, alpha: 0.94 });
    spawnBurst(op.r, op.c, '#fcd34d', 18);
    spawnFloatText(op.r, op.c, '潮涌，潮枯 · 真傷＆110%鼓舞', '#fde68a');
  }
  applySkadi2BuffsAll();
}

// =========================================================================
// 維什戴爾「超新星」(char_1035_wisdel_sale#14)：投擲手主彈＋余震、殘影、魂靈之影、三技能爆裂黎明
// =========================================================================
function getWisdelOp() {
  for (const op of operators.values()) {
    if (op.type === 'WISDEL' && !op.dying) return op;
  }
  return null;
}

function wdInterval(op) {
  if (op.activeSkill === 2) return 1.4;
  if (op.activeSkill === 3) return 5.0;
  return op.defObj.atkCd;
}

function wdEnemiesInRange(op) {
  return enemies.filter(e => !e.hidden && isEnemyInOpRange(e, op));
}

function wdSortByProgress(list) {
  return list.sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)));
}

function wdEnemiesNear(r, c, rad) {
  return enemies.filter(e => !e.hidden && Math.hypot(e.r - r, e.c - c) <= rad);
}

// 天賦2【死魂靈的餘息】：優先在距離自身最近 > 地圖下方行 > 地圖左側列的可部署位召喚魂靈之影
function wdFindShadowTile(op) {
  const okTypes = ['high', 'ground', 'path', 'land'];
  const cells = op.rangeCells.filter(cell =>
    !(cell.r === op.r && cell.c === op.c) &&
    okTypes.includes(grid[cell.r][cell.c]) &&
    !operators.has(keyOf(cell.r, cell.c)) &&
    !wdShadows.some(s => s.r === cell.r && s.c === cell.c));
  if (!cells.length) return null;
  cells.sort((a, b) => {
    const da = Math.hypot(a.r - op.r, a.c - op.c), db = Math.hypot(b.r - op.r, b.c - op.c);
    if (Math.abs(da - db) > 0.01) return da - db;
    if (a.r !== b.r) return b.r - a.r;
    return a.c - b.c;
  });
  return cells[0];
}

function wdSpawnShadow(op, initSp = 0) {
  if (wdShadows.length >= 3) return null;
  const t = wdFindShadowTile(op);
  if (!t) return null;
  const inst = SpineEngine.ready ? SpineEngine.createInstance('RIGHT', true, 'WSHADOW') : null;
  const sh = { r: t.r, c: t.c, sp: initSp, inst, hitFlash: 0 };
  wdShadows.push(sh);
  spawnFxSprite('wdSpikes', t.r, t.c, 0.40, 0.60, 0.55, 1.30, 'lighter', 0, { flat: false, alpha: 0.85, instantPop: true });
  spawnFxSprite('wdCracks', t.r, t.c, 0.05, 0.95, 0.80, 1.55, 'lighter', 0, { flat: true, alpha: 0.80 });
  spawnBurst(t.r, t.c, '#fb7185', 10);
  playTone(240, 0.20, 'sawtooth', 0.05, 120);
  return sh;
}

function wdShadowStrike(wd, sh, tgt, isShowcase) {
  if (sh.inst) SpineEngine.setAnim(sh.inst, 'Attack', false, 'Idle');
  spawnFxSprite('wdStarRed', sh.r, sh.c, 0.60, 0.26, 0.40, 1.05, 'lighter', 0, { flat: false, alpha: 0.95, instantPop: true });
  spawnProjectile(sh.r, sh.c, tgt.r, tgt.c, '#fb7185', () => {
    spawnFxSprite('wdHitBurst', tgt.r, tgt.c, 0.50, 0.42, 0.60, 1.30, 'lighter', (Math.random() - 0.5) * 0.4, { flat: false, alpha: 0.95, instantPop: true });
    spawnFxSprite('wdStarWhite', tgt.r, tgt.c, 0.60, 0.30, 0.35, 0.95, 'lighter', 0, { flat: false, alpha: 0.95, instantPop: true });
    if (!isShowcase && tgt.uid && enemies.includes(tgt)) {
      dealDamageToEnemy(tgt, wd.defObj.atk, 'ARTS', wd);
      if (enemies.includes(tgt)) {
        tgt.stunTimer = Math.max(tgt.stunTimer || 0, 1.0);
        tgt.wdMark = true;
      }
    }
  }, 'wdBolt', 0);
}

function updateWisdelShadows(dt) {
  const wd = getWisdelOp();
  if (!wd) {
    if (wdShadows.length) wdShadows = [];
    return;
  }
  wdShadows.forEach(sh => {
    if (sh.inst) sh.inst.animState.update(dt);
    if (sh.hitFlash > 0) sh.hitFlash -= dt;
    if (state.phase !== 'COMBAT') return;
    sh.sp = Math.min(5, sh.sp + dt);
    if (sh.sp >= 5) {
      const cands = wdEnemiesInRange(wd);
      if (!cands.length) return;
      const unmarked = cands.filter(e => !e.wdMark);
      const tgt = wdSortByProgress((unmarked.length ? unmarked : cands).slice())[0];
      sh.sp = Math.floor(Math.random() * 3);
      wdShadowStrike(wd, sh, tgt, false);
    }
  });
}

function updateWisdelState(op, dt) {
  op.wdCamo = wdShadows.some(s => Math.abs(s.r - op.r) + Math.abs(s.c - op.c) <= 1);
  if (op.wdSpawnTimer > 0) {
    op.wdSpawnTimer -= dt;
    if (op.wdSpawnTimer <= 0) wdSpawnShadow(op, 0);
  }
  // 二技能「過載」：技能進行到一半（12.5s）觸發且不再回退
  if (op.activeSkill === 2) {
    if (!op.wdOverload && op.skillTimer <= 12.5) {
      op.wdOverload = true;
      if (op.spineInst) SpineEngine.setAnim(op.spineInst, 'Skill_2_Overload_Begin', false, 'Skill_2_Overload_Idle');
      spawnFxSprite('wdStarBurst', op.r, op.c, 0.85, 0.5, 0.6, 1.8, 'lighter', 0, { flat: false, alpha: 0.95, instantPop: true });
      spawnFloatText(op.r, op.c, '過載！ 80% × 4 連發', '#fb7185');
      if (selectedTileKey === keyOf(op.r, op.c)) refreshInspector();
    }
  } else if (op.wdOverload) {
    op.wdOverload = false;
  }
  // 三技能「爆裂鎖定」：發射前約 1.25s 對範圍內一名敵人施加鎖定
  if (op.activeSkill === 3) {
    const lk = op.wdLockUid ? enemies.find(e => e.uid === op.wdLockUid && !e.hidden && isEnemyInOpRange(e, op)) : null;
    if (!lk) op.wdLockUid = null;
    if (!op.wdLockUid && op.atkTimer <= 1.25) {
      const c = wdEnemiesInRange(op);
      if (c.length) {
        op.wdLockUid = wdSortByProgress(c.slice())[0].uid;
        playTone(880, 0.10, 'square', 0.03, 1200);
      }
    }
  } else if (op.wdLockUid) {
    op.wdLockUid = null;
  }
}

function wdImpactFx(r, c, m, idx) {
  const z = 0.5;
  if (idx === 0) {
    if (m.skIdx === 3) {
      spawnFxSprite('wdNova', r, c, z, 1.05, 2.9, 4.3, 'lighter', 0, { flat: false, alpha: 1.0, instantPop: true, big: true });
      spawnFxSprite('wdCracks', r, c, 0.04, 1.2, 2.2, 3.6, 'lighter', 0, { flat: true, alpha: 0.85 });
      spawnBurst(r, c, '#fb7185', 26);
      playTone(110, 0.55, 'sawtooth', 0.09, 38);
    } else if (m.s1) {
      spawnFxSprite('wdNova', r, c, z, 0.85, 2.0, 2.8, 'lighter', 0, { flat: false, alpha: 0.98, instantPop: true });
      spawnBurst(r, c, '#fb7185', 16);
      playTone(160, 0.35, 'sawtooth', 0.07, 60);
    } else if (m.skIdx === 2) {
      spawnFxSprite('wdFlameOrange', r, c, 0.55, 0.45, 0.85, 1.25, 'lighter', 0, { flat: false, alpha: 0.95, instantPop: true });
      spawnFxSprite('wdHitBurst', r, c, z, 0.34, 0.60, 1.25, 'lighter', (Math.random() - 0.5) * 0.5, { flat: false, alpha: 0.92, instantPop: true });
      spawnFxSprite('wdStarWhite', r + (Math.random() - 0.5) * 0.5, c + (Math.random() - 0.5) * 0.5, 0.75, 0.30, 0.30, 0.80, 'lighter', 0, { flat: false, alpha: 0.95 });
      spawnBurst(r, c, '#fdba74', 8);
    } else {
      spawnFxSprite('wdHitBurst', r, c, z, 0.42, 0.85, 1.75, 'lighter', (Math.random() - 0.5) * 0.5, { flat: false, alpha: 0.96, instantPop: true });
      spawnFxSprite('wdStarWhite', r, c, 0.62, 0.32, 0.40, 1.15, 'lighter', 0, { flat: false, alpha: 0.95, instantPop: true });
      spawnFxSprite('wdStarRed', r + (Math.random() - 0.5) * 0.6, c + (Math.random() - 0.5) * 0.6, 0.78, 0.45, 0.35, 0.75, 'lighter', 0, { flat: false, alpha: 0.9, floatUp: 0.3 });
      spawnBurst(r, c, '#fda4af', 8);
      playTone(220, 0.14, 'sawtooth', 0.05, 90);
    }
  } else {
    // 余震：深玫紅圓形衝擊波＋放射狀粉刺
    const rs = m.skIdx === 3 ? 4.2 : m.s1 ? 2.4 : 1.8;
    spawnFxSprite('wdRing', r, c, 0.12, 0.5, rs * 0.45, rs, 'source-over', 0, { flat: true, alpha: 0.95, instantPop: false });
    spawnFxSprite('wdStarRed', r, c, 0.6, 0.35, 0.45, 1.0, 'lighter', 0, { flat: false, alpha: 0.9, instantPop: true });
    playTone(150, 0.16, 'triangle', 0.05, 70);
  }
}

function wdDetonateAfterimage(op, e) {
  spawnFxSprite('wdNova', e.r, e.c, 0.5, 0.7, 1.2, 1.8, 'lighter', 0, { flat: false, alpha: 0.95, instantPop: true });
  spawnFxSprite('wdRing', e.r, e.c, 0.12, 0.45, 0.9, 1.9, 'source-over', 0, { flat: true, alpha: 0.9 });
  spawnFloatText(e.r, e.c, '殘影爆炸！', '#fb7185');
  playTone(180, 0.24, 'sawtooth', 0.06, 60);
  const effAtk = getOpEffectiveAtk(op);
  wdEnemiesNear(e.r, e.c, 1.1).slice().forEach(t => {
    if (!enemies.includes(t)) return;
    dealDamageToEnemy(t, effAtk * 1.5, 'PHYS', op);
    if (enemies.includes(t)) t.stunTimer = Math.max(t.stunTimer || 0, 1.0);
  });
}

function wdAftershock(op, main, tr, tc, m, isShowcase) {
  wdImpactFx(tr, tc, m, 1);
  if (isShowcase || !op || op.dying) return;
  const effAtk = getOpEffectiveAtk(op);
  const baseMult = m.skIdx === 3 ? 2.2 : (m.shotRatio || 1.0);
  const shockMult = m.s1 ? 1.2 : 0.5 * baseMult;
  const prob = m.skIdx === 3 ? 1.0 : 0.15;
  const aoe = wdEnemiesNear(tr, tc, m.rad);
  if (main && enemies.includes(main) && !aoe.includes(main)) aoe.push(main);
  aoe.slice().forEach(e => {
    if (!enemies.includes(e)) return;
    dealDamageToEnemy(e, effAtk * shockMult * (e === main ? 1.15 : 1.0), 'PHYS', op);
    if (!enemies.includes(e)) return;
    if (m.s1) e.stunTimer = Math.max(e.stunTimer || 0, 1.5);
    if (e.wdMark && Math.random() < prob) wdDetonateAfterimage(op, e);
  });
}

function wdResolveHit(op, tgt, m, isShowcase) {
  if (!op || op.dying) return;
  const tr = tgt.r, tc = tgt.c;
  const main = (tgt.uid !== undefined && enemies.includes(tgt)) ? tgt : null;
  wdImpactFx(tr, tc, m, 0);
  if (!isShowcase) {
    const effAtk = getOpEffectiveAtk(op);
    const baseMult = m.skIdx === 3 ? 2.2 : (m.shotRatio || 1.0);
    const aoe = wdEnemiesNear(tr, tc, m.rad);
    if (main && !aoe.includes(main)) aoe.push(main);
    aoe.slice().forEach(e => {
      if (!enemies.includes(e)) return;
      dealDamageToEnemy(e, effAtk * baseMult * (e === main ? 1.15 : 1.0), 'PHYS', op);
      if (m.s1 && enemies.includes(e)) e.stunTimer = Math.max(e.stunTimer || 0, 1.5);
    });
    if (main && enemies.includes(main)) main.wdMark = true;
  }
  op.swingQueue = op.swingQueue || [];
  for (let i = 0; i < m.shocks; i++) {
    op.swingQueue.push({ timer: 0.34 + i * 0.26, cb: () => wdAftershock(op, main, tr, tc, m, isShowcase) });
  }
}

function wdPerformAttack(op, targets, isShowcase = false, forceS1 = false) {
  if (!op || op.dying || !targets.length) return;
  const skIdx = op.activeSkill || 0;
  let s1 = false;
  if (skIdx === 0) {
    if (forceS1) s1 = true;
    else if (!isShowcase && op.equippedSkill === 1) {
      const cost = op.defObj.skills[1].spCost;
      if ((op.sp || 0) >= cost) { s1 = true; op.sp = 0; }
      else op.sp = Math.min(cost, (op.sp || 0) + 1);
    }
  }
  const overload = skIdx === 2 && !!op.wdOverload;
  const normalAnim = ['Attack_A', 'Attack_B', 'Attack_C'][(op.atkStep = (op.atkStep || 0) + 1) % 3];
  const anim = skIdx === 3 ? 'Skill_3_Loop' : overload ? 'Skill_2_Overload_Loop' : skIdx === 2 ? 'Skill_2_Loop' : s1 ? 'Skill_1' : normalAnim;
  const fallback = skIdx === 3 ? 'Skill_3_Idle' : overload ? 'Skill_2_Overload_Idle' : skIdx === 2 ? 'Skill_2_Idle' : 'Idle';
  const off = { RIGHT: [0, 0.42], LEFT: [0, -0.42], DOWN: [0.42, 0], UP: [-0.42, 0] }[op.dir] || [0, 0.42];

  scheduleOnSpineSwing(op, anim, fallback, skIdx === 3 ? 0.45 : 0.26, () => {
    if (!op || op.dying) return;
    const m = { skIdx, s1, rad: skIdx === 3 ? 2.5 : s1 ? 1.1 : 0.9, shocks: s1 ? 3 : 1, shotRatio: overload ? 0.8 : 1.0 };
    const shoot = (tgt, extraDelay = 0) => {
      if (!tgt) return;
      const fire = () => {
        if (!op || op.dying) return;
        if (tgt.uid !== undefined && !enemies.includes(tgt) && !isShowcase) return;
        spawnFxSprite(skIdx === 3 ? 'wdStarBurst' : 'wdStarRed', op.r + off[0], op.c + off[1], 0.80, skIdx === 3 ? 0.55 : 0.28, 0.40, skIdx === 3 ? 1.9 : 1.15, 'lighter', 0, { flat: false, alpha: 0.98, instantPop: true });
        if (skIdx === 3) spawnFxSprite('wdLightning', op.r + off[0], op.c + off[1], 0.80, 0.50, 0.9, 2.0, 'lighter', 0, { flat: false, alpha: 0.9, instantPop: true });
        playTone(skIdx === 3 ? 90 : 320, skIdx === 3 ? 0.35 : 0.10, 'sawtooth', skIdx === 3 ? 0.09 : 0.05, skIdx === 3 ? 40 : 120);
        spawnProjectile(op.r, op.c, tgt.r, tgt.c, '#fb7185', () => wdResolveHit(op, tgt, m, isShowcase), skIdx === 3 ? 'wdBeam' : 'wdBolt', 0);
      };
      if (extraDelay > 0) {
        op.swingQueue = op.swingQueue || [];
        op.swingQueue.push({ timer: extraDelay, cb: fire });
      } else fire();
    };

    if (skIdx === 3) {
      let main = op.wdLockUid ? enemies.find(e => e.uid === op.wdLockUid) : null;
      if (!main || !isEnemyInOpRange(main, op)) main = targets[0];
      op.wdLockUid = null;
      shoot(main);
      if (!isShowcase) {
        op.s2Ammo = Math.max(0, (op.s2Ammo ?? op.defObj.skills[3].maxAmmo) - 1);
        if (op.s2Ammo <= 0) {
          op.swingQueue = op.swingQueue || [];
          op.swingQueue.push({ timer: 1.6, cb: () => { if (op.activeSkill === 3) endWisdelSkill(op, true); } });
        }
      }
    } else if (overload) {
      for (let i = 0; i < 4; i++) {
        op.swingQueue = op.swingQueue || [];
        op.swingQueue.push({
          timer: i * 0.17 + 0.01,
          cb: () => {
            const pool = isShowcase ? targets : wdEnemiesInRange(op);
            if (!pool.length) return;
            shoot(pool[Math.floor(Math.random() * pool.length)]);
          }
        });
      }
    } else if (skIdx === 2) {
      targets.slice(0, 3).forEach(t => shoot(t));
    } else {
      shoot(targets[0]);
    }
  });
}

function endWisdelSkill(op, silent = false) {
  if (!op || op.dying || !op.activeSkill) return;
  const sk = op.defObj.skills[op.activeSkill];
  op.activeSkill = null;
  op.skillTimer = 0;
  op.sp = 0;
  op.wdLockUid = null;
  op.wdOverload = false;
  op.rangeCells = getRotatedRange(op.r, op.c, op.type, op.dir, null);
  if (op.spineInst && sk) SpineEngine.endSkillSequence(op.spineInst, sk.prefix);
  if (!silent) showToast(`${op.defObj.name} 手動停止「${sk ? sk.name : ''}」`);
  renderDeploymentBar();
  refreshInspector();
}

function triggerWisdelSkill(op, skillIdx, isShowcase = false) {
  if (!op || op.dying) return;
  const sk = op.defObj.skills[skillIdx];
  if (!sk) return;
  if (op.activeSkill === skillIdx) { endWisdelSkill(op); return; }
  if (op.activeSkill) endWisdelSkill(op, true);

  if (skillIdx === 1) {
    op.equippedSkill = 1;
    op.sp = sk.spCost;
    spawnFxSprite('wdStarRed', op.r, op.c, 0.85, 0.5, 0.5, 1.5, 'lighter', 0, { flat: false, alpha: 0.95, instantPop: true });
    spawnFloatText(op.r, op.c, '定點清算 · 下次攻擊強化', '#fda4af');
    showToast(`${op.defObj.name} 裝備「${sk.name}」（下一次攻擊為強化連鎖余震）`);
    if (isShowcase) {
      const last = op.rangeCells[Math.floor(op.rangeCells.length * 0.62)] || { r: op.r, c: op.c + 2 };
      wdPerformAttack(op, [{ r: last.r, c: last.c }], true, true);
      op.sp = sk.spCost;
    }
    return;
  }

  op.equippedSkill = skillIdx;
  op.activeSkill = skillIdx;
  op.skillTimer = sk.duration || 0;
  op.sp = sk.spCost;
  op.wdOverload = false;
  op.wdLockUid = null;
  if (op.spineInst) SpineEngine.playSkillSequence(op.spineInst, sk.prefix);

  if (skillIdx === 2) {
    spawnFxSprite('wdFlame', op.r, op.c, 0.75, 0.9, 1.0, 1.7, 'lighter', 0, { flat: false, alpha: 0.9, instantPop: true });
    spawnFxSprite('wdStarWhite2', op.r, op.c, 0.90, 0.6, 0.6, 1.5, 'lighter', 0, { flat: false, alpha: 0.95, instantPop: true });
    spawnFloatText(op.r, op.c, '飽和復仇 · 同時攻擊 3 名', '#fda4af');
  } else if (skillIdx === 3) {
    op.s2Ammo = sk.maxAmmo;
    const first = wdSpawnShadow(op, 3);
    const second = wdSpawnShadow(op, 0);
    if (!first && !second) spawnFloatText(op.r, op.c, '魂靈之影已達上限', '#fda4af');
    spawnFxSprite('wdStarBurst', op.r, op.c, 0.85, 0.7, 0.8, 2.4, 'lighter', 0, { flat: false, alpha: 0.98, instantPop: true });
    spawnFxSprite('wdRing', op.r, op.c, 0.12, 0.8, 1.0, 3.2, 'source-over', 0, { flat: true, alpha: 0.9 });
    spawnFloatText(op.r, op.c, '爆裂黎明 · 6 發彈藥', '#fb7185');
  }
}

function applyBurnInjury(e, amount, sourceOp = null, quiet = false) {
  if (!e || !enemies.includes(e) || e.hidden || amount <= 0) return;
  if ((e.burnBurstTimer || 0) > 0) return;
  const cap = ENEMY_DEFS[e.type] && ENEMY_DEFS[e.type].boss ? 2000 : 1000;
  e.burnAccum = (e.burnAccum || 0) + amount;
  if (!quiet) {
    spawnFxSprite('yuFlipEmber', e.r, e.c, 0.58, 0.42, 0.35, 0.85, 'lighter', 0, { alpha: 0.85, floatUp: 0.32 });
  }
  if (e.burnAccum >= cap) {
    e.burnAccum = 0;
    e.burnBurstTimer = 10.0;
    spawnFxSprite('yuBurnBurstRing', e.r, e.c, 0.48, 0.72, 0.65, 2.35, 'lighter', Math.random() * 1.5, { flat: true, alpha: 0.96, instantPop: true });
    spawnFxSprite('yuHitBurst', e.r, e.c, 0.62, 0.55, 0.55, 1.85, 'lighter', Math.random() * 2.0, { flat: false, alpha: 0.94, instantPop: true });
    spawnFxSprite('yuSkyLantern', e.r, e.c, 0.95, 1.15, 0.45, 0.85, 'lighter', 0, { flat: false, alpha: 0.92, floatUp: 0.95 });
    spawnBurst(e.r, e.c, '#fb923c', 18);
    playTone(300, 0.24, 'sawtooth', 0.06, 150);
    spawnFloatText(e.r, e.c, '🔥 灼燃爆發 7000！', '#fb923c');
    dealDamageToEnemy(e, 7000, 'ELEMENTAL', sourceOp);
  }
}

function fireYuAttack(op, targetOrPt, isShowcase = false) {
  if (!op || op.dying) return;
  const skIdx = op.activeSkill || 0;
  const tr = targetOrPt.r, tc = targetOrPt.c;
  const ang = Math.atan2((tr - op.r) * 0.72, tc - op.c);

  const emitStrike = () => {
    if (!op || op.dying) return;
    const slashR = op.r + (tr - op.r) * 0.34;
    const slashC = op.c + (tc - op.c) * 0.34;
    spawnFxSprite('yuAtkSlash', slashR, slashC, 0.62, 0.38, 0.78, skIdx === 2 ? 1.85 : 1.38, 'source-over', ang, { flat: false, alpha: 0.95, instantPop: true });
    for (let i = 0; i < 2; i++) {
      spawnFxSprite('yuBlossom', tr + (Math.random() - 0.5) * 0.35, tc + (Math.random() - 0.5) * 0.35, 0.58 + i * 0.12, 0.55, 0.24, 0.48, 'source-over', Math.random() * 6, { alpha: 0.88, floatUp: 0.32, rotVel: 2.2 });
    }
    const effAtk = getOpEffectiveAtk(op);
    if (skIdx === 2) {
      spawnFxSprite('yuPlumWreath', tr, tc, 0.48, 0.50, 0.65, 1.55, 'lighter', Math.random() * 1.2, { flat: true, alpha: 0.86 });
      if (!isShowcase) {
        enemies.filter(e => !e.hidden && isEnemyInOpRange(e, op)).forEach(e => {
          spawnFxSprite('yuHitBurst', e.r, e.c, 0.58, 0.42, 0.48, 1.35, 'lighter', Math.random() * 3, { flat: false, alpha: 0.92, instantPop: true });
          spawnFxSprite('yuFlipEmber', e.r, e.c, 0.55, 0.45, 0.32, 0.80, 'lighter', 0, { alpha: 0.85, floatUp: 0.28 });
          dealDamageToEnemy(e, effAtk, 'ARTS', op);
        });
      } else {
        spawnFxSprite('yuHitBurst', tr, tc, 0.58, 0.42, 0.55, 1.50, 'lighter', ang, { flat: false, alpha: 0.94, instantPop: true });
      }
      playTone(430, 0.12, 'triangle', 0.05, 620);
    } else {
      spawnFxSprite('yuHitBurst', tr, tc, 0.58, 0.38, 0.48, 1.32, 'lighter', ang, { flat: false, alpha: 0.94, instantPop: true });
      spawnFxSprite('yuFlipEmber', tr, tc, 0.55, 0.40, 0.28, 0.72, 'lighter', 0, { alpha: 0.82, floatUp: 0.24 });
      if (!isShowcase && targetOrPt.uid) {
        dealDamageToEnemy(targetOrPt, effAtk, 'PHYS', op);
      }
      playTone(340, 0.10, 'triangle', 0.045, 520);
    }
  };

  if (skIdx === 3) {
    emitStrike();
  } else {
    scheduleOnSpineSwing(op, 'Attack', 'Idle', 0.22, emitStrike);
  }
}

function triggerYuSkill(op, skillIdx, isShowcase = false) {
  if (!op || op.dying) return;
  const sk = op.defObj.skills[skillIdx];
  if (!sk) return;

  // 先依現有比例還原基礎生命上限，再套用新技能生命加成
  const curRatio = op.hp / Math.max(1, op.maxHp);
  const newMax = Math.round(op.defObj.hp * (1 + (sk.hpBonus || 0)));
  op.maxHp = newMax;
  op.hp = Math.min(newMax, Math.max(1, Math.round(newMax * curRatio)));

  op.activeSkill = skillIdx;
  op.skillTimer = sk.duration || 30;
  op.skillFxTimer = 0.25;
  op.sp = sk.spCost;
  op.rangeCells = getRotatedRange(op.r, op.c, op.type, op.dir, skillIdx);

  if (op.spineInst) SpineEngine.playSkillSequence(op.spineInst, sk.prefix);

  if (skillIdx === 1) {
    spawnFxSprite('yuS1InkFlame', op.r, op.c, 0.44, 0.65, 0.72, 2.25, 'source-over', 0, { flat: true, alpha: 0.90, instantPop: true });
    spawnFxSprite('yuS1VermFlame', op.r, op.c, 0.52, 0.60, 0.65, 1.95, 'lighter', 0.4, { flat: false, alpha: 0.88, instantPop: true });
    spawnFxSprite('yuS1IndigoFlame', op.r, op.c, 0.48, 0.60, 0.62, 1.85, 'lighter', -0.4, { flat: false, alpha: 0.86, instantPop: true });
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      spawnFxSprite('yuBlossom', op.r + Math.sin(ang) * 0.48, op.c + Math.cos(ang) * 0.48, 0.65, 0.65, 0.28, 0.55, 'source-over', ang, { alpha: 0.90, floatUp: 0.42, rotVel: 2.5 });
    }
    spawnFloatText(op.r, op.c, '今日做東 · 生命/防禦+70% 灼燃反傷', '#5eead4');
  } else if (skillIdx === 2) {
    op.yuS2CastFxTimer = 1.15;
    // 巨大化 S2「厚禮上賓」瞬間範圍特效（施放完自動退場，不留範圍框）
    spawnFxSprite('yuS2JadeSwirl', op.r, op.c, 0.44, 1.05, 2.2, 6.4, 'source-over', 0.3, { flat: true, alpha: 0.94, rotVel: 2.2, instantPop: true });
    spawnFxSprite('yuPlumWreath', op.r, op.c, 0.48, 0.95, 1.8, 5.4, 'lighter', -0.4, { flat: true, alpha: 0.88, rotVel: -1.8, instantPop: true });
    spawnFxSprite('yuCloudWave', op.r, op.c, 0.52, 0.92, 1.8, 5.2, 'source-over', 0, { flat: true, alpha: 0.86, instantPop: true });
    spawnFxSprite('yuCloudPuffs', op.r, op.c, 0.54, 0.92, 1.6, 4.8, 'source-over', 0, { flat: true, alpha: 0.78 });
    for (let b = 0; b < 4; b++) {
      const ang = (b / 4) * Math.PI * 2 + 0.35;
      spawnFxSprite(b % 2 === 0 ? 'yuBeastDarkL' : 'yuBeastDarkR', op.r + Math.sin(ang) * 1.65, op.c + Math.cos(ang) * 1.65, 0.65, 0.92, 0.85, 1.45, 'source-over', 0, { flat: false, alpha: 0.96, instantPop: true });
    }
    spawnBurst(op.r, op.c, '#99f6e4', 24);

    if (!isShowcase) {
      const burstDmg = getOpEffectiveAtk(op) * (sk.burstMult || 1.0);
      enemies.filter(e => !e.hidden && isEnemyInOpRange(e, op)).forEach(e => {
        spawnFxSprite('yuHitBurst', e.r, e.c, 0.58, 0.55, 0.75, 2.05, 'lighter', Math.random() * 2, { flat: false, alpha: 0.96, instantPop: true });
        dealDamageToEnemy(e, burstDmg, 'ARTS', op);
      });
    }

    op.swingQueue = op.swingQueue || [];
    op.swingQueue.push({
      timer: 0.14,
      cb: () => {
        if (!op || op.dying) return;
        spawnFxSprite('yuS2JadeSwirl', op.r, op.c, 0.46, 0.78, 5.6, 1.15, 'lighter', 1.8, { flat: true, alpha: 0.92, rotVel: 4.2 });
        if (!isShowcase) {
          let pulled = 0;
          enemies.filter(e => !e.hidden && isEnemyInOpRange(e, op)).forEach(e => {
            spawnFxSprite('yuHitBurst', e.r, e.c, 0.54, 0.48, 0.65, 1.75, 'lighter', 0, { alpha: 0.90 });
            e.r = op.r + (Math.random() - 0.5) * 0.16;
            e.c = op.c + (Math.random() - 0.5) * 0.16;
            e.tpFlash = 0.72;
            e.blockedBy = null;
            pulled++;
          });
          if (pulled > 0) spawnFloatText(op.r, op.c, `厚禮上賓 · 聚敵 ×${pulled}！`, '#5eead4');
        } else {
          spawnFloatText(op.r, op.c, '厚禮上賓 · 13格菱陣吸聚', '#5eead4');
        }
      }
    });
  } else if (skillIdx === 3) {
    spawnFxSprite('yuMoonGate', op.r, op.c, 0.92, 0.85, 0.95, 2.25, 'source-over', 0, { flat: false, alpha: 0.94, instantPop: true });
    spawnFxSprite('yuPavilionEaves', op.r, op.c, 1.05, 0.85, 0.85, 1.95, 'source-over', 0, { flat: false, alpha: 0.90 });
    spawnFxSprite('yuSkyLantern', op.r, op.c, 1.10, 1.25, 0.55, 0.95, 'lighter', 0, { flat: false, alpha: 0.94, floatUp: 0.85 });
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      spawnFxSprite(i % 2 === 0 ? 'yuBlossom' : 'yuLeaves', op.r + Math.sin(ang) * 0.65, op.c + Math.cos(ang) * 0.65, 0.68, 0.70, 0.30, 0.60, 'source-over', ang, { alpha: 0.90, floatUp: 0.48, rotVel: 2.2 });
    }
    spawnFloatText(op.r, op.c, '灶裡乾坤 · 青玉湖水火牆', '#2dd4bf');
  }
}

function spawnKalts2ImpactVfx(r, c, skIdx) {
  const z = 0.55;
  if (skIdx === 2) {
    // S2 保護性拒止：紅球命中敵人後爆炸成深紅黑大球＋四角星芒＋隨即轉為翡翠治療光球（對齊用戶 4 張參考圖）
    spawnFxSprite('kalts2S2SphereBlast', r, c, z + 0.16, 0.78, 0.55, 2.38, 'source-over', 0, {
      flat: false, alpha: 0.98, instantPop: true
    });
    spawnFxSprite('kalts2SplashRed', r, c, z + 0.12, 0.44, 0.55, 1.85, 'source-over', (Math.random() - 0.5) * 0.6, { alpha: 0.88 });
    spawnFxSprite('kalts2BeamRed', r, c, z + 0.22, 0.36, 0.55, 1.95, 'lighter', -0.35, { alpha: 0.98, instantPop: true });
    spawnFxSprite('kalts2BeamRed', r, c, z + 0.22, 0.36, 0.55, 1.95, 'lighter', 1.22, { alpha: 0.96, instantPop: true });
    spawnBurst(r, c, '#ef4444', 12);
  } else {
    // 常態 / S1 / S3：碧翠晶輝光束＋療癒脈衝
    spawnFxSprite('kalts2FlowGreen', r, c, z + 0.10, 0.42, 0.45, skIdx === 3 ? 1.55 : 1.15, 'lighter', 0, { flat: true, alpha: 0.88 });
    spawnFxSprite('kalts2Crescent', r, c, z + 0.16, 0.36, 0.45, skIdx === 3 ? 1.48 : 1.05, 'lighter', -0.45, { alpha: 0.92 });
    spawnFxSprite('kalts2BeamGreen', r, c, z + 0.22, 0.32, 0.52, skIdx === 3 ? 1.68 : 1.15, 'lighter', Math.PI * 0.5, { alpha: 0.95 });
    spawnFxSprite('kalts2Orb', r, c, z + 0.20, 0.35, 0.40, skIdx === 3 ? 1.35 : 0.95, 'lighter', 0, { alpha: 0.96 });
    spawnBurst(r, c, '#34d399', skIdx === 3 ? 10 : 6);
  }
}

function fireKalts2Attack(op, targetOrPt, isShowcase = false) {
  const skIdx = op.activeSkill || 0;
  const sk = skIdx ? op.defObj.skills[skIdx] : null;
  const tr = targetOrPt.r, tc = targetOrPt.c;
  const animName = skIdx === 2 ? 'Skill_2_Attack' : skIdx === 3 ? 'Skill_3_Attack' : 'Attack_Loop';
  const loopName = skIdx === 2 ? 'Skill_2_Begin' : skIdx === 3 ? 'Skill_3_Idle' : 'Idle';

  scheduleOnSpineSwing(op, animName, loopName, 0.26, () => {
    if (!op || op.dying) return;
    const atk = getOpEffectiveAtk(op) * (sk ? sk.atkMult : 1.0);
    if (skIdx === 2 && sk) {
      // 二技能：射出深紅爆裂單元 -> 380% 真實傷害 + 5s 停頓 + 200% 周圍友軍回復 + 消耗 1 發彈藥
      spawnFxSprite('kalts2BeamRed', op.r, op.c, 0.92, 0.24, 0.45, 1.25, 'lighter', Math.atan2((tr - op.r) * 0.72, tc - op.c), { alpha: 0.92 });
      playTone(460, 0.14, 'sawtooth', 0.04, 240);
      spawnProjectile(op.r, op.c, tr, tc, 'kalts2S2Orb', () => {
        spawnKalts2ImpactVfx(tr, tc, 2);
        if (!isShowcase) {
          const trueDmg = atk * sk.dmgMult;
          enemies.slice().forEach(e => {
            if (!e.hidden && Math.hypot(e.r - tr, e.c - tc) <= 1.55) {
              e.slowTimer = Math.max(e.slowTimer || 0, sk.slowDur);
              dealDamageToEnemy(e, trueDmg, 'TRUE', op);
            }
          });
          const healVal = Math.round(atk * sk.healMult);
          operators.forEach(ally => {
            if (!ally.dying && Math.hypot(ally.r - tr, ally.c - tc) <= 1.55 && ally.hp < ally.maxHp) {
              const actual = Math.min(ally.maxHp - ally.hp, healVal);
              ally.hp += actual;
              if (actual > 0) spawnFloatText(ally.r, ally.c, `+${actual}`, '#4ade80');
            }
          });
        }
      }, 'kalts2S2Orb', 0);

      if (!isShowcase && typeof op.s2Ammo === 'number') {
        op.s2Ammo = Math.max(0, op.s2Ammo - 1);
        if (op.s2Ammo <= 0) {
          op.activeSkill = null;
          op.skillTimer = 0;
          op.sp = 0;
          op.rangeCells = getRotatedRange(op.r, op.c, op.type, op.dir, null);
          if (op.spineInst) SpineEngine.endSkillSequence(op.spineInst, sk.prefix);
          if (selectedTileKey === keyOf(op.r, op.c)) refreshInspector();
        } else if (selectedTileKey === keyOf(op.r, op.c)) {
          refreshInspector();
        }
      }
    } else {
      // 常態 / S1 / S3：碧翠晶流治療光束
      spawnFxSprite('kalts2Orb', op.r, op.c, 0.92, 0.24, 0.35, 1.05, 'lighter', 0, { alpha: 0.90 });
      playTone(720, 0.10, 'sine', 0.03, 980);
      spawnProjectile(op.r, op.c, tr, tc, 'kalts2HealBeam', () => {
        spawnKalts2ImpactVfx(tr, tc, skIdx);
        if (!isShowcase && targetOrPt.defObj) {
          const healAmt = Math.round(atk);
          const actual = Math.min(targetOrPt.maxHp - targetOrPt.hp, healAmt);
          targetOrPt.hp += actual;
          if (actual > 0) spawnFloatText(targetOrPt.r, targetOrPt.c, `+${actual}`, '#6ee7b7');
        }
      }, 'kalts2HealBeam', 7.2);
    }
  });
}

function createWolfDrones(op, count) {
  const drones = [];
  const baseZ = TILE_Z[grid[op.r][op.c]] + 0.58;
  op.orbitPhase = op.orbitPhase || 0;
  for (let i = 0; i < count; i++) {
    const angle = op.orbitPhase + (Math.PI * 2 * i) / count;
    drones.push({
      idx: i,
      r: op.r + Math.sin(angle) * 0.76 * 0.82,
      c: op.c + Math.cos(angle) * 0.76,
      z: baseZ,
      orbitAngle: angle,
      facingLeft: Math.sin(angle) > 0,
      targetEnemy: null,
      showcasePt: null,
      dashTimer: 0,
      trail: []
    });
  }
  return drones;
}

function ensureDroneCount(op, targetCount) {
  if (!op.drones) op.drones = [];
  op.orbitPhase = op.orbitPhase || 0;
  while (op.drones.length < targetCount) {
    const idx = op.drones.length;
    const a = op.orbitPhase + (Math.PI * 2 * idx) / Math.max(1, targetCount);
    op.drones.push({
      idx, r: op.r, c: op.c, z: TILE_Z[grid[op.r][op.c]] + 0.58,
      orbitAngle: a, facingLeft: Math.sin(a) > 0,
      targetEnemy: null, showcasePt: null, dashTimer: 0, trail: []
    });
    spawnFxSprite('star', op.r, op.c, 1.2, 0.35, 0.9, 1.5, 'lighter', 0);
  }
  if (op.drones.length > targetCount) {
    op.drones.length = targetCount;
  }
  for (let i = 0; i < op.drones.length; i++) {
    op.drones[i].idx = i;
  }
}

function createEagleDrones(op, count = 0) {
  // 銀灰平時不生成長期繞頭飛行的 2D 老鷹（Spine 本體已有支架上的老鷹）；老鷹主要附身於「風雪之眼」指定的隊友身上
  return [];
}

function ensureEagleCount(op, targetCount) {
  if (!op.drones) op.drones = [];
  op.drones.length = 0;
}

function spawnSvash2DpShards(r, c, count = 4) {
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const offR = (Math.random() - 0.5) * 0.55;
    const offC = (Math.random() - 0.5) * 0.55;
    spawnFxSprite('svash2DpDiamond', r + offR, c + offC, 0.92 + Math.random() * 0.45, 0.72, 0.36, 0.58, 'lighter', 0, {
      rot: 0, flat: false, alpha: 0.96
    });
    spawnFxSprite('svash2SnowP', r + Math.sin(ang) * 0.35, c + Math.cos(ang) * 0.35, 0.65, 0.48, 0.42, 1.15, 'lighter', 0.4, {
      rot: ang, flat: false, alpha: 0.92
    });
  }
}

function spawnSvash2ImpactVfx(r, c, skIdx) {
  const z = 0.45;
  const ang = -0.52 + (Math.random() - 0.5) * 0.45;
  spawnFxSprite('svash2FrostRing', r, c, z + 0.04, 0.34, 0.36, skIdx >= 2 ? 1.25 : 0.92, 'lighter', 0, { flat: true, alpha: 0.88 });
  spawnFxSprite('svash2SlashArc', r, c, z + 0.14, 0.26, 0.55, skIdx >= 2 ? 1.38 : 1.02, 'lighter', 0, { rot: ang, alpha: 0.95 });
  if (skIdx >= 2) {
    spawnFxSprite('svash2SlashArc', r, c, z + 0.14, 0.26, 0.50, 1.28, 'lighter', 0, { rot: ang + 1.45, alpha: 0.90 });
    spawnFxSprite('svash2S3RayBurst', r, c, z + 0.15, 0.30, 0.52, 1.35, 'lighter', (Math.random() - 0.5) * 0.4, { flat: false, alpha: 0.92 });
  }
  spawnFxSprite('svash2HitBurst', r, c, z + 0.16, 0.30, 0.45, skIdx === 3 ? 1.50 : skIdx === 2 ? 1.32 : 0.98, 'lighter', (Math.random() - 0.5) * 0.4, { alpha: 0.98 });
  spawnFxSprite('svash2HitBeams', r, c, z + 0.14, 0.28, 0.48, skIdx >= 2 ? 1.26 : 0.94, 'lighter', (Math.random() - 0.5) * 0.8, { alpha: 0.92 });
  spawnFxSprite('svash2SnowP', r, c, z + 0.18, 0.42, 0.36, 1.08, 'lighter', 0.5, { alpha: 0.9 });
  spawnBurst(r, c, skIdx === 3 ? '#a5b4fc' : '#93c5fd', skIdx >= 2 ? 8 : 5);
}

function scheduleOnSpineSwing(op, animName, fallbackLoop, fallbackDelaySec, cb) {
  if (!op || op.dying) return;
  op.swingQueue = op.swingQueue || [];
  const inst = op.spineInst;
  if (inst) {
    inst.onAttackCb = null;
    const tr = inst.animState.getCurrent ? inst.animState.getCurrent(0) : null;
    const curName = tr && tr.animation ? tr.animation.name : inst.currentAnim;
    const resolvedAnim = SpineEngine.resolveAnim(inst, animName);
    const isContinuousLoop = !!(resolvedAnim && fallbackLoop && resolvedAnim === SpineEngine.resolveAnim(inst, fallbackLoop));
    if (isContinuousLoop && curName === resolvedAnim && tr && tr.loop && !SpineEngine.hasOnAttack(inst, resolvedAnim)) {
      op.swingQueue.push({ timer: fallbackDelaySec, cb });
      return;
    }
    const actual = isContinuousLoop
      ? SpineEngine.setAnim(inst, animName, true, fallbackLoop)
      : SpineEngine.setAnim(inst, animName, false, fallbackLoop);
    if (selectedTileKey === keyOf(op.r, op.c)) {
      const animEl = document.getElementById('insp-cur-anim');
      if (animEl && actual) animEl.textContent = actual;
    }
    if (actual && SpineEngine.hasOnAttack(inst, actual)) {
      inst.onAttackCb = () => {
        if (!op.dying) cb();
      };
      return;
    }
  }
  op.swingQueue.push({ timer: fallbackDelaySec, cb });
}

function getSvash2S2Cells(op) {
  return getRotatedRange(op.r, op.c, 'SVASH2', op.dir, 2);
}

function performSvash2S2Slash(op, isShowcase = false, fromAllyTrigger = false) {
  const dirRot = { RIGHT: 0, DOWN: Math.PI * 0.5, LEFT: Math.PI, UP: -Math.PI * 0.5 }[op.dir] || 0;
  const fwdR = op.dir === 'DOWN' ? 1.55 : op.dir === 'UP' ? -1.55 : 0;
  const fwdC = op.dir === 'RIGHT' ? 1.55 : op.dir === 'LEFT' ? -1.55 : 0;
  const emitS2Cleave = () => {
    if (!op || op.dying) return;
    op.s2RangeShowTimer = 0.72;
    // 巨型真銀斬（對應官方實機圖：內圈凜霜環＋橫掃 16 格巨型弧形冰霜斬波＋水平風壓高速線）
    spawnFxSprite('svash2S2Sector', op.r, op.c, 0.50, 0.56, 1.0, 1.05, 'source-over', 0, {
      rot: dirRot, dir: op.dir, flat: false, alpha: 0.96, instantPop: true
    });
    for (let p = 0; p < 5; p++) {
      const angOff = (p - 2) * 0.34;
      const dist = 1.15 + (p % 3) * 0.72;
      const pr = op.r + (Math.sin(dirRot + angOff)) * dist;
      const pc = op.c + (Math.cos(dirRot + angOff)) * dist;
      spawnFxSprite('svash2SnowP', pr, pc, 0.45 + (p % 2) * 0.25, 0.52 + p * 0.05, 0.28, 0.48, 'lighter', (p - 2) * 0.3, {
        alpha: 0.65, rotVel: (p % 2 ? 1.8 : -1.8), floatUp: 0.28
      });
    }
    playTone(440, 0.16, 'sawtooth', 0.045, 880);

    const s2Cells = getSvash2S2Cells(op);
    const inS2Range = e => s2Cells.some(cell => Math.abs(e.r - cell.r) <= 0.58 && Math.abs(e.c - cell.c) <= 0.58);

    if (isShowcase) {
      const pick = s2Cells.length ? s2Cells[Math.floor(s2Cells.length * 0.5)] : { r: op.r + fwdR, c: op.c + fwdC };
      spawnSvash2ImpactVfx(pick.r, pick.c, 2);
      return;
    }

    const targets = enemies
      .filter(e => inS2Range(e))
      .sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)))
      .slice(0, 6);
    // 隊友由「風雪之眼」左側觸發時，依規則以自身攻擊力施放本技能範圍效果
    const rawAtk = getOpEffectiveAtk(op) * OP_DEFS.SVASH2.skills[2].atkMult;
    targets.forEach(t => {
      spawnSvash2ImpactVfx(t.r, t.c, 2);
      dealDamageToEnemy(t, rawAtk, 'PHYS', op);
      if (t.coldTimer > 0) {
        t.freezeTimer = Math.max(t.freezeTimer || 0, 3.5);
        t.coldTimer = 0;
        spawnFloatText(t.r, t.c, '❄ 凍結！', '#bae6fd');
      } else {
        t.coldTimer = 6.0;
      }
      t.antiInvisTimer = 6.0;
    });
  };

  if (!fromAllyTrigger && op.spineInst) {
    scheduleOnSpineSwing(op, 'Skill_2', 'Idle', 0.20, emitS2Cleave);
  } else {
    emitS2Cleave();
  }
}

function fireSvash2S3StraightWave(caster, svOp, targetOrPt, isShowcase = false) {
  const sk = OP_DEFS.SVASH2.skills[3];
  const rawAtk = (svOp ? getOpEffectiveAtk(svOp) : getOpEffectiveAtk(caster)) * sk.atkMult;
  const dr = caster.dir === 'DOWN' ? 3.3 : caster.dir === 'UP' ? -3.3 : 0;
  const dc = caster.dir === 'RIGHT' ? 3.3 : caster.dir === 'LEFT' ? -3.3 : 0;
  const endR = Math.max(0, Math.min(ROWS - 1, caster.r + dr));
  const endC = Math.max(0, Math.min(COLS - 1, caster.c + dc));
  const dirRot = { RIGHT: 0, DOWN: Math.PI * 0.5, LEFT: Math.PI, UP: -Math.PI * 0.5 }[caster.dir] || 0;
  spawnFxSprite('svash2AtkArc', caster.r, caster.c, 0.55, 0.30, 1.05, 1.75, 'lighter', 0, { rot: dirRot, flat: true, alpha: 0.90 });
  const lineHitSet = new Set();
  spawnProjectile(caster.r, caster.c, endR, endC, '#93c5fd', () => {
    spawnSvash2ImpactVfx(endR, endC, 3);
    if (!isShowcase) {
      enemies.slice().forEach(e => {
        if (lineHitSet.has(e.uid)) return;
        const distToSeg = Math.hypot(e.r - (caster.r + endR) * 0.5, e.c - (caster.c + endC) * 0.5);
        if (distToSeg <= 2.35 && Math.hypot(e.r - caster.r, e.c - caster.c) <= 3.6) {
          lineHitSet.add(e.uid);
          e.fragileTimer = Math.max(e.fragileTimer || 0, 6.0);
          e.antiInvisTimer = 6.0;
          spawnSvash2ImpactVfx(e.r, e.c, 3);
          dealDamageToEnemy(e, rawAtk, 'PHYS', svOp || caster);
        }
      });
    }
  }, 'svash2Wave', 0);

  if (!isShowcase && targetOrPt && targetOrPt.uid && enemies.includes(targetOrPt)) {
    lineHitSet.add(targetOrPt.uid);
    targetOrPt.fragileTimer = Math.max(targetOrPt.fragileTimer || 0, 6.0);
    targetOrPt.antiInvisTimer = 6.0;
    spawnSvash2ImpactVfx(targetOrPt.r, targetOrPt.c, 3);
    dealDamageToEnemy(targetOrPt, rawAtk, 'PHYS', svOp || caster);
  } else if (targetOrPt) {
    spawnSvash2ImpactVfx(targetOrPt.r, targetOrPt.c, 3);
  }
}

function fireSvash2Attack(op, targetOrPt, isShowcase = false) {
  const skIdx = op.activeSkill || 0;
  const sk = skIdx ? op.defObj.skills[skIdx] : null;
  const tr = targetOrPt ? targetOrPt.r : op.r;
  const tc = targetOrPt ? targetOrPt.c : op.c + (op.dir === 'LEFT' ? -1 : 1);
  const dirRot = { RIGHT: 0, DOWN: Math.PI * 0.5, LEFT: Math.PI, UP: -Math.PI * 0.5 }[op.dir] || 0;

  if (skIdx === 2) {
    performSvash2S2Slash(op, isShowcase);
    return;
  }

  if (skIdx === 3) {
    scheduleOnSpineSwing(op, 'Skill_3_Combat', 'Skill_3_Idle', 0.22, () => {
      if (!op || op.dying) return;
      playTone(340, 0.14, 'sawtooth', 0.045, 760);
      fireSvash2S3StraightWave(op, op, targetOrPt, isShowcase);
      operators.forEach(ally => {
        if (ally !== op && ally.hasEagleBuff && !ally.dying) {
          ally.eagleFlyTimer = 0.7;
          const allyTgt = enemies.find(e => !e.hidden && isEnemyInOpRange(e, ally)) ||
            { r: Math.max(0, Math.min(ROWS - 1, ally.r + (ally.dir === 'DOWN' ? 2 : ally.dir === 'UP' ? -2 : 0))), c: Math.max(0, Math.min(COLS - 1, ally.c + (ally.dir === 'RIGHT' ? 2 : ally.dir === 'LEFT' ? -2 : 0))) };
          fireSvash2S3StraightWave(ally, op, allyTgt, isShowcase);
        }
      });
    });
    return;
  }

  const seq = ['Attack_A', 'Attack_B', 'Attack_C'];
  const anim = seq[(op.atkStep || 0) % seq.length];
  const swingFlip = (op.atkStep || 0) % 2 === 0 ? 0.14 : -0.14;
  op.atkStep = (op.atkStep || 0) + 1;
  scheduleOnSpineSwing(op, anim, 'Idle', 0.26, () => {
    if (!op || op.dying) return;
    // 與凜御銀灰揮刀瞬間 (OnAttack) 精準同步！
    playTone(520, 0.09, 'triangle', 0.04, 320);
    const nFwdR = op.dir === 'DOWN' ? 0.30 : op.dir === 'UP' ? -0.30 : 0;
    const nFwdC = op.dir === 'RIGHT' ? 0.30 : op.dir === 'LEFT' ? -0.30 : 0;
    spawnFxSprite('svash2AtkArc', op.r + nFwdR, op.c + nFwdC, 0.62, 0.34, 1.25, 1.85, 'source-over', 0, {
      rot: dirRot + swingFlip, flat: false, alpha: 0.95, instantPop: true
    });
    spawnFxSprite('svash2SlashArc', op.r + nFwdR * 1.5, op.c + nFwdC * 1.5, 0.56, 0.28, 0.85, 1.35, 'lighter', 0, {
      rot: dirRot + swingFlip, flat: true, alpha: 0.78, instantPop: true
    });
    spawnSvash2ImpactVfx(tr, tc, skIdx);
    if (!isShowcase && targetOrPt && targetOrPt.uid && enemies.includes(targetOrPt)) {
      const rawAtk = getOpEffectiveAtk(op) * (sk ? sk.atkMult : 1.0);
      dealDamageToEnemy(targetOrPt, rawAtk, 'PHYS', op);
    }
  });
}

// 緘默德克薩斯「幽蘭秘辛 (epoque#36)」專屬特效與戰鬥引擎（消除疊加光汙染，對齊揮刀與圓刃斬）
function spawnTexas2ImpactVfx(r, c, skIdx, isSwordDrop = false) {
  const z = 0.44;
  const ang = -0.45 + (Math.random() - 0.5) * 0.55;
  spawnFxSprite('texas3SlashDark', r, c, z + 0.08, 0.30, 0.45, skIdx >= 2 ? 0.88 : 0.72, 'source-over', 0, {
    rot: ang, flat: false, alpha: 0.68, instantPop: true
  });
  spawnFxSprite('texas3DaoGold', r, c, z + 0.12, 0.24, 0.42, skIdx >= 2 ? 0.82 : 0.66, 'source-over', 0, {
    rot: ang, flat: false, alpha: 0.88, instantPop: true
  });
  spawnFxSprite('texas3StarFlare', r, c, z + 0.16, 0.24, 0.34, skIdx >= 2 ? 0.72 : 0.56, 'source-over', ang * 0.3, {
    flat: false, alpha: 0.86, instantPop: true
  });
  if (skIdx === 1) {
    for (let k = 0; k < 2; k++) {
      const sa = (Math.PI * k) + ang;
      spawnFxSprite('texas3SlashDark', r, c, z + 0.12, 0.32, 0.40, 0.75, 'source-over', 0, {
        rot: sa, outStart: 0.05, outEnd: 0.40, flat: false, alpha: 0.75, instantPop: true
      });
    }
  }
  if (isSwordDrop) {
    spawnFxSprite('texas3Ribbons', r, c, z + 0.22, 0.50, 0.42, 0.85, 'source-over', 0.8, {
      flat: false, alpha: 0.88
    });
  }
  spawnBurst(r, c, skIdx === 2 ? '#fcd34d' : '#a78bfa', isSwordDrop ? 6 : 4);
}

function dropTexas2SwordOn(op, tr, tc, rawDmg, stunDur, isShowcase = false, targetEnemy = null, delay = 0, stickCorner = false) {
  // 金柄銀刃細劍由高空垂直墜落 (z=2.05 -> 0.14)，落地爆發衝擊；四角劍雨並插地停留展現落劍感
  spawnProjectile(tr - 0.06, tc + 0.02, tr, tc, '#fcd34d', () => {
    spawnFxSprite('svash2FrostRing', tr, tc, 0.26, 0.42, 0.42, 1.05, 'source-over', 0, { flat: true, alpha: 0.72, instantPop: true });
    if (stickCorner) {
      spawnFxSprite('texas2PlantedSword', tr, tc, 0.22, 0.55, 1.0, 1.0, 'source-over', 0, { flat: false, alpha: 0.96, instantPop: true });
    }
    spawnTexas2ImpactVfx(tr, tc, 3, true);
    if (!isShowcase && targetEnemy && enemies.includes(targetEnemy)) {
      targetEnemy.stunTimer = Math.max(targetEnemy.stunTimer || 0, stunDur);
      dealDamageToEnemy(targetEnemy, rawDmg, 'ARTS', op);
    }
  }, 'texas2SwordRain', delay);
}

function triggerTexas2SwordRainVolley(op, isInitBurst = false, isShowcase = false) {
  const sk = OP_DEFS.TEXAS2.skills[3];
  const baseAtk = getOpEffectiveAtk(op) * sk.atkMult;
  const inRange = enemies
    .filter(e => isEnemyInOpRange(e, op))
    .sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)));

  if (isInitBurst) {
    playTone(392, 0.20, 'sawtooth', 0.045, 880);
    // 部署落地初擊：3×3 領域四個角落同時降下金柄細劍並插地＋範圍 2 次 165% 法傷與 2s 暈眩
    spawnFxSprite('texas2RoundSlash', op.r, op.c, 0.42, 0.52, 1.25, 2.25, 'source-over', 0, { flat: true, alpha: 0.90, instantPop: true });
    spawnFxSprite('texas3Balloons', op.r - 0.18, op.c + 0.18, 1.05, 1.15, 0.62, 1.02, 'source-over', 0, { flat: false, alpha: 0.88 });
    const cornerOffsets = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    cornerOffsets.forEach(([dr, dc], idx) => {
      const cr = Math.max(0, Math.min(ROWS - 1, op.r + dr));
      const cc = Math.max(0, Math.min(COLS - 1, op.c + dc));
      dropTexas2SwordOn(op, cr, cc, 0, 0, true, null, idx * 0.02, true);
    });
    if (!isShowcase) {
      const hitDmg = baseAtk * sk.aoeMult;
      inRange.forEach(e => {
        e.stunTimer = Math.max(e.stunTimer || 0, sk.stunInit);
        spawnTexas2ImpactVfx(e.r, e.c, 3, true);
        dealDamageToEnemy(e, hitDmg, 'ARTS', op);
        if (enemies.includes(e)) {
          dealDamageToEnemy(e, hitDmg, 'ARTS', op);
        }
      });
    }
    return;
  }

  // 每秒劍雨：僅針對實戰 3×3 範圍內敵人降劍（最多 4 名）
  if (!isShowcase && inRange.length > 0) {
    playTone(580, 0.11, 'triangle', 0.032, 340);
    if (op.spineInst) {
      SpineEngine.syncSkillIdleLoop(op.spineInst, 'Skill_3', true);
    }
    const chosen = inRange.slice(0, 4);
    chosen.forEach((t, idx) => {
      dropTexas2SwordOn(op, t.r, t.c, baseAtk * sk.rainMult, sk.stunRain, false, t, idx * 0.04);
    });
  }
}

function fireTexas2Attack(op, targetOrPt, isShowcase = false) {
  const skIdx = op.activeSkill || 0;
  const sk = skIdx ? op.defObj.skills[skIdx] : null;
  const tr = targetOrPt ? targetOrPt.r : op.r;
  const tc = targetOrPt ? targetOrPt.c : op.c + (op.dir === 'LEFT' ? -1 : 1);
  const dirRot = { RIGHT: 0, DOWN: Math.PI * 0.5, LEFT: Math.PI, UP: -Math.PI * 0.5 }[op.dir] || 0;
  const fwdR = op.dir === 'DOWN' ? 0.35 : op.dir === 'UP' ? -0.35 : 0;
  const fwdC = op.dir === 'RIGHT' ? 0.35 : op.dir === 'LEFT' ? -0.35 : 0;

  const anim = skIdx === 3
    ? (op.spineInst && op.spineInst.animNames.includes('Skill_3_Loop') ? 'Skill_3_Loop' : 'Skill_3_Attack')
    : skIdx === 2
      ? (op.spineInst && op.spineInst.animNames.includes('Skill_2_Loop') ? 'Skill_2_Loop' : 'Attack')
      : 'Attack';
  const fallback = skIdx === 3 ? 'Skill_3_Loop' : skIdx === 2 ? 'Skill_2_Loop' : 'Idle';

  const emitSlash = (hitNum) => {
    if (!op || op.dying) return;
    const flip = hitNum % 2 === 1;
    const rot = dirRot + (flip ? -0.22 : 0.18);
    playTone(skIdx === 2 ? (flip ? 740 : 620) : skIdx === 1 ? 540 : 480, 0.08, 'triangle', 0.038, flip ? 980 : 320);

    if (skIdx >= 2) {
      spawnFxSprite('texas2RoundSlash', op.r, op.c, 0.52, 0.46, 1.15, 2.05, 'source-over', 0, { flat: true, alpha: 0.92, instantPop: true });
      if (skIdx === 2) {
        spawnFxSprite('texas2S2Crescent', op.r + fwdR * 0.45, op.c + fwdC * 0.45, 0.58, 0.34, 1.15, 1.85, 'source-over', 0, {
          rot, flat: false, alpha: 0.94, flipY: flip, instantPop: true
        });
      }
    } else {
      spawnFxSprite('texas3SlashWave', op.r + fwdR, op.c + fwdC, 0.58, 0.28, 0.88, 1.24, 'source-over', 0, {
        rot, flat: false, alpha: 0.94, flipY: flip, instantPop: true
      });
      spawnFxSprite('texas3SlashDark', op.r + fwdR * 0.85, op.c + fwdC * 0.85, 0.54, 0.26, 0.72, 1.05, 'source-over', 0, {
        rot, flat: false, alpha: 0.65, instantPop: true
      });
    }
    spawnTexas2ImpactVfx(tr, tc, skIdx, false);

    if (!isShowcase && targetOrPt && targetOrPt.uid && enemies.includes(targetOrPt)) {
      const dmgType = skIdx >= 2 ? 'ARTS' : 'PHYS';
      const rawAtk = getOpEffectiveAtk(op) * (sk ? sk.atkMult : 1.0);
      dealDamageToEnemy(targetOrPt, rawAtk, dmgType, op);
      if (skIdx === 1 && hitNum === 0 && enemies.includes(targetOrPt)) {
        targetOrPt.silenceTimer = Math.max(targetOrPt.silenceTimer || 0, sk.silenceDur);
        targetOrPt.dotTimer = Math.max(targetOrPt.dotTimer || 0, sk.silenceDur);
        targetOrPt.dotDmg = sk.dotDmg;
      }
    }
  };

  scheduleOnSpineSwing(op, anim, fallback, 0.20, () => {
    emitSlash(0);
    if (skIdx === 2) {
      op.swingQueue = op.swingQueue || [];
      op.swingQueue.push({ timer: 0.16, cb: () => emitSlash(1) });
    }
  });
}

function recastTexas2Passive(op) {
  if (!op || op.type !== 'TEXAS2' || op.dying) return;
  const skIdx = op.equippedSkill || 3;
  op.hp = op.maxHp;
  spawnFloatText(op.r, op.c, '✦ 德克薩斯傳統 · 滿血再啟!', '#fde68a');
  triggerOpSkill(op.r, op.c, skIdx, true);
}

function spawnFxSprite(kind, r, c, z, life, scaleStart, scaleEnd, blend = 'source-over', rotSpeed = 0, extra = {}) {
  if (fxSprites.length > 90) fxSprites.shift();
  fxSprites.push({
    kind, r, c, z,
    life, maxLife: life,
    scaleStart, scaleEnd,
    blend,
    rot: extra.rot !== undefined ? extra.rot : Math.random() * Math.PI * 2,
    rotSpeed,
    alpha: extra.alpha !== undefined ? extra.alpha : 1.0,
    ringColor: extra.ringColor || null,
    outStart: extra.outStart || 0,
    outEnd: extra.outEnd || 0,
    flat: extra.flat !== undefined ? extra.flat : true,
    flipY: Boolean(extra.flipY),
    dir: extra.dir || 'RIGHT',
    instantPop: Boolean(extra.instantPop),
    big: Boolean(extra.big)
  });
}

function spawnCoinShower(r, c, count = 6, spread = 1.1) {
  for (let i = 0; i < count; i++) {
    if (coinParticles.length > 60) coinParticles.shift();
    const ang = Math.random() * Math.PI * 2;
    const spd = 0.35 + Math.random() * spread;
    coinParticles.push({
      r, c, z: 0.72 + Math.random() * 0.35,
      vr: Math.sin(ang) * spd * 0.55,
      vc: Math.cos(ang) * spd,
      vz: 0.9 + Math.random() * 1.1,
      spin: Math.random() * Math.PI * 2,
      spinSpd: 7 + Math.random() * 7,
      // 對齊官方 whitw2 prefab coin_01 (sz = 0.08~0.13) 的精緻小金幣比例
      size: 0.085 + Math.random() * 0.045,
      life: 0.75 + Math.random() * 0.45,
      maxLife: 1.2
    });
  }
}

function spawnImpactVfx(r, c, skillIdx) {
  const z = 0.45;
  // 依 BV1ios1zME8f (無序的謙卑) 實機打擊受創表現配置各技能命中特效
  if (skillIdx === 0) {
    // 普攻：銳利黑金斜斬 + 貼身水平金粉漩渦環 + 小四角星芒 + 金粉火花
    const ang = -0.58 + (Math.random() - 0.5) * 0.45;
    spawnFxSprite('hitSwirlRing', r, c, z + 0.04, 0.38, 0.96, 0.28, 'lighter', Math.random() * 6, { flat: true, alpha: 0.92 });
    spawnFxSprite('hitSlashLance', r, c, z + 0.12, 0.62, 1.12, 0.24, 'source-over', ang, { alpha: 0.98 });
    spawnFxSprite('star', r, c, z + 0.14, 0.26, 0.72, 0.26, 'lighter', ang * 0.5, { alpha: 0.95 });
    spawnFxSprite('sandDust', r, c, z + 0.14, 0.34, 0.92, 0.34, 'lighter', 0.4, { alpha: 0.85 });
    spawnBurst(r, c, z + 0.14, 5, '#ffd166', 0.9);
  } else if (skillIdx === 1) {
    // 技一：白金強光星爆核心 + 緊湊水平金橙漩渦環 + 交叉黑金穿刺斬 + 金屑火花
    const baseAng = (Math.random() - 0.5) * 0.35;
    spawnFxSprite('hitSwirlRing', r, c, z + 0.04, 0.42, 1.08, 0.32, 'lighter', Math.random() * 6, { flat: true, alpha: 0.95 });
    spawnFxSprite('hitSlashLance', r, c, z + 0.13, 0.65, 1.24, 0.26, 'source-over', -0.66 + baseAng, { alpha: 0.98 });
    spawnFxSprite('hitSlashLance', r, c, z + 0.13, 0.52, 1.05, 0.26, 'source-over', 0.68 + baseAng, { alpha: 0.92 });
    spawnFxSprite('star', r, c, z + 0.16, 0.36, 1.15, 0.30, 'lighter', baseAng, { alpha: 1.0 });
    spawnFxSprite('sandDust', r, c, z + 0.14, 0.38, 1.02, 0.38, 'lighter', 0.4, { alpha: 0.92 });
    spawnBurst(r, c, z + 0.16, 7, '#ffe8a3', 1.15);
  } else if (skillIdx === 2) {
    // 技二：多角金白與黑紫邊緣衝擊星爆 (hitBurstBV) + X 型黑金斬痕 + 水平漩渦環 + 暗紫煙塵 + 頭頂狼紋印記
    const rotB = (Math.random() - 0.5) * 0.55;
    spawnFxSprite('smokeDark', r, c, z + 0.03, 0.36, 1.12, 0.38, 'source-over', Math.random() * 6, { alpha: 0.58 });
    spawnFxSprite('hitSwirlRing', r, c, z + 0.05, 0.44, 1.16, 0.34, 'lighter', Math.random() * 6, { flat: true, alpha: 0.92 });
    spawnFxSprite('hitBurstBV', r, c, z + 0.14, 0.48, 1.46, 0.30, 'source-over', rotB, { alpha: 0.98 });
    spawnFxSprite('hitSlashLance', r, c, z + 0.16, 0.64, 1.26, 0.26, 'source-over', -0.64, { alpha: 0.98 });
    spawnFxSprite('hitSlashLance', r, c, z + 0.16, 0.58, 1.18, 0.26, 'source-over', 0.62, { alpha: 0.96 });
    spawnFxSprite('star', r, c, z + 0.18, 0.34, 1.05, 0.28, 'lighter', 0, { alpha: 0.95 });
    spawnFxSprite('markPurple', r, c, z + 0.38, 0.60, 0.85, 0.40, 'source-over', 0, { rot: 0, alpha: 0.95 });
    spawnBurst(r, c, z + 0.16, 8, '#ffd97d', 1.25);
  } else {
    // 技三：銳利斜斬 + 大型黑金星爆 (hitBurstBV) + 貼地黑紫弧影 (windDark) + 金碎片 + 金幣閃耀 + 頭頂狼冠印記
    const slashAng = -0.56 + (Math.random() - 0.5) * 0.3;
    spawnFxSprite('windDark', r, c, 0.10, 0.55, 1.55, 0.42, 'source-over', (Math.random() - 0.5) * 0.8, { flat: true, alpha: 0.72 });
    spawnFxSprite('smokeDark', r, c, z + 0.04, 0.42, 1.32, 0.40, 'source-over', Math.random() * 6, { alpha: 0.60 });
    spawnFxSprite('hitSwirlRing', r, c, z + 0.05, 0.46, 1.28, 0.36, 'lighter', Math.random() * 6, { flat: true, alpha: 0.95 });
    spawnFxSprite('hitBurstBV', r, c, z + 0.15, 0.52, 1.66, 0.34, 'source-over', (Math.random() - 0.5) * 0.6, { alpha: 1.0 });
    spawnFxSprite('hitSlashLance', r, c, z + 0.18, 0.68, 1.46, 0.28, 'source-over', slashAng, { alpha: 1.0 });
    spawnFxSprite('star', r, c, z + 0.18, 0.40, 1.25, 0.30, 'lighter', 0, { alpha: 1.0 });
    for (let k = 0; k < 3; k++) {
      const ang = (Math.PI * 2 * k) / 3 + (Math.random() - 0.5) * 0.45;
      spawnFxSprite('baociGold', r, c, z + 0.14, 0.24, 0.96, 0.38, 'lighter', 0, { rot: ang, outStart: 0.08, outEnd: 0.72 });
    }
    spawnFxSprite('markPurple', r, c, z + 0.42, 0.62, 1.02, 0.44, 'source-over', 0, { rot: 0, alpha: 0.98 });
    spawnCoinShower(r, c, 2, 0.85);
  }
}

function fireLapplandAttack(op, targetOrPt, isShowcase = false) {
  const skIdx = op.activeSkill || 0;
  const sk = skIdx ? op.defObj.skills[skIdx] : null;
  const isEnemyTarget = targetOrPt && targetOrPt.uid !== undefined;
  const tr = targetOrPt.r;
  const tc = targetOrPt.c;

  const emitLapplandShot = () => {
    if (!op || op.dying) return;
    // 杖尖發光星芒
    spawnFxSprite('star', op.r, op.c, 1.05, 0.24, 0.35, 1.05, 'lighter', 0);

    // 施放瞬間對準目標方向展開官方斬擊弧線＋風壓＋雙環 (attack_01_start_sale#15)
    const castAng = Math.atan2((tr - op.r) * 0.72, tc - op.c);
    spawnFxSprite('windDark', op.r, op.c, 0.85, 0.24, 0.65, 1.35, 'source-over', 0, { rot: castAng, alpha: 0.75 });
    spawnFxSprite('slashArc', op.r, op.c, 0.88, 0.22, 0.60, 1.38, 'lighter', 0, { rot: castAng });
    spawnFxSprite('ring', op.r, op.c, 0.78, 0.24, 0.35, 1.05, 'lighter', 0, { flat: false });

    // 實戰索敵時狼頭會飛出追獵敵人；無敵人或待機繞行時則圍繞角色旋轉並由軌道位置發射彈道
    let launchR = op.r, launchC = op.c;
    if (op.drones && op.drones.length > 0) {
      const dIdx = (op.droneCycle || 0) % op.drones.length;
      op.droneCycle = dIdx + 1;
      const dr = op.drones[dIdx];
      launchR = dr.r;
      launchC = dr.c;
      if (isEnemyTarget) {
        dr.targetEnemy = targetOrPt;
        dr.dashTimer = 1.6;
      }
      spawnFxSprite('star', dr.r, dr.c, dr.z, 0.25, 0.35, 1.05, 'lighter', 0);
    }

    const doHit = (hitR, hitC, dmgMult = 1.0) => {
      spawnImpactVfx(hitR, hitC, skIdx);
      if (isShowcase || !isEnemyTarget) return;

      // 馭械浮游鎖定增傷
      if (op.lockedTargetUid === targetOrPt.uid) {
        op.lockStacks = Math.min(4, (op.lockStacks || 0) + 1);
      } else {
        op.lockedTargetUid = targetOrPt.uid;
        op.lockStacks = 0;
      }
      const droneBonus = 1 + op.lockStacks * 0.15;
      const atkMult = sk ? sk.atkMult : 1.0;
      const rawAtk = getOpEffectiveAtk(op) * atkMult * droneBonus * dmgMult;

      if (enemies.includes(targetOrPt)) {
        dealDamageToEnemy(targetOrPt, rawAtk, op.defObj.dmgType, op);
        if (sk && sk.fearDur) {
          targetOrPt.fearTimer = Math.max(targetOrPt.fearTimer || 0, sk.fearDur);
          targetOrPt.fearColor = skIdx >= 2 ? 'red' : 'purple';
        }
      }

      // S2 / S3 範圍法術濺射
      if (sk && sk.splash > 0) {
        for (const other of enemies.slice()) {
          if (other !== targetOrPt && Math.hypot(other.r - hitR, other.c - hitC) <= sk.splash) {
            dealDamageToEnemy(other, rawAtk * 0.65, op.defObj.dmgType, op);
            if (sk.fearDur) {
              other.fearTimer = Math.max(other.fearTimer || 0, sk.fearDur * 0.7);
              other.fearColor = skIdx >= 2 ? 'red' : 'purple';
            }
          }
        }
      }
    };

    if (skIdx === 1) {
      playTone(760, 0.08, 'triangle', 0.035, 1120);
      spawnProjectile(launchR, launchC, tr, tc, '#ffe09e', () => doHit(tr, tc, 1.0), 's1Beam', 0);
    } else if (skIdx === 2) {
      playTone(460, 0.1, 'sawtooth', 0.035, 840);
      spawnProjectile(launchR, launchC, tr, tc, '#ffd166', () => doHit(tr, tc, 0.65), 'wolfSlash', 0);
      spawnProjectile(launchR, launchC, tr + 0.1, tc - 0.1, '#ffd166', () => doHit(tr, tc, 0.55), 'coin', 0.08);
    } else if (skIdx === 3) {
      playTone(320, 0.12, 'sawtooth', 0.04, 720);
      spawnProjectile(launchR, launchC, tr, tc, '#f6ad7b', () => doHit(tr, tc, 1.0), 's3Nova', 0);
    } else {
      playTone(480, 0.07, 'triangle', 0.032, 300);
      spawnProjectile(launchR, launchC, tr, tc, '#ffe09e', () => doHit(tr, tc, 1.0), 'coin', 0);
    }
  };

  if (!op.activeSkill && op.spineInst) {
    scheduleOnSpineSwing(op, 'Attack', 'Idle', 0.28, emitLapplandShot);
  } else {
    emitLapplandShot();
  }
}

// =========================================================================
// 11. 模擬主迴圈（含整備期完整特效預演 + 實戰浮游暗狼追獵）
// =========================================================================
function updateSimulation(dt) {
  if (state.paused || state.phase === 'VICTORY' || state.phase === 'DEFEAT') return;

  if (rosterState.seabornCd > 0 && state.phase === 'COMBAT') {
    rosterState.seabornCd = Math.max(0, rosterState.seabornCd - dt);
    if (rosterState.seabornCd === 0) renderDeploymentBar();
  }
  applySkadi2BuffsAll();

  operators.forEach((op, opKey) => {
    if (op.type === 'SEABORN' && !op.dying) {
      if (state.phase === 'COMBAT') {
        op.seabornTimer = (op.seabornTimer ?? 25) - dt;
        if (op.seabornTimer <= 0) {
          operators.delete(opKey);
          if (selectedTileKey === opKey) closeInspector();
          rosterState.seabornCd = 30;
          spawnBurst(op.r, op.c, '#f43f5e', 10);
          showToast('斯卡蒂的海嗣持續 25s 結束（再部署冷卻 30s）');
          renderDeploymentBar();
          return;
        }
      }
    }
    if (op.type === 'SKADI2' && !op.dying) {
      const skIdx = op.activeSkill || 0;
      if (skIdx > 0 || state.phase === 'COMBAT') {
        op.skadi2TickTimer = (op.skadi2TickTimer || 0) - dt;
        if (op.skadi2TickTimer <= 0) {
          op.skadi2TickTimer = 1.0;
          testSkadi2Pulse(op, state.phase === 'PREP');
        }
      }
      if (skIdx === 3 && Math.random() < dt * 2.6) {
        spawnFxSprite('skadi2Star184', op.r + (Math.random() - 0.5) * 1.1, op.c + (Math.random() - 0.5) * 1.1, 0.85, 0.45, 0.40, 0.92, 'lighter', 0, { alpha: 0.86, floatUp: 0.4 });
      } else if (Math.random() < dt * 1.35) {
        spawnFxSprite('skadi2Butterfly', op.r + (Math.random() - 0.5) * 0.9, op.c + (Math.random() - 0.5) * 0.9, 0.82, 0.95, 0.34, 0.48, 'lighter', 0, { alpha: 0.84, floatUp: 0.48 });
      }
    }
    if (op.spineInst) {
      const animSpeed = op.activeSkill ? op.defObj.skills[op.activeSkill].spdMult : 1.0;
      op.spineInst.animState.update(dt * animSpeed);
    }
    if (op.swingQueue && op.swingQueue.length) {
      for (let qi = op.swingQueue.length - 1; qi >= 0; qi--) {
        op.swingQueue[qi].timer -= dt;
        if (op.swingQueue[qi].timer <= 0) {
          const fn = op.swingQueue[qi].cb;
          op.swingQueue.splice(qi, 1);
          if (!op.dying && fn) fn();
        }
      }
    }

    // 更新凱爾希天賦2 持續再生 (50 HP/s；羅德島幹員翻倍至 100 HP/s) 與 S2 彈藥 / S3 錨點狀態
    if (op.kalts2RegenTimer > 0) {
      op.kalts2RegenTimer -= dt;
      const regenRate = 100; // 羅德島關聯幹員 50 × 2
      if (op.hp < op.maxHp) op.hp = Math.min(op.maxHp, op.hp + regenRate * dt);
    }

    // 個人倒數特效（S1/S2 短時領域預覽、風雪之眼部署觸發斬擊、老鷹撲翼）
    if (op.s1CastFxTimer > 0) op.s1CastFxTimer -= dt;
    if (op.s2RangeShowTimer > 0) op.s2RangeShowTimer -= dt;
    if (op.chyueS2FieldTimer > 0) op.chyueS2FieldTimer -= dt;
    if (op.chyueS3FieldTimer > 0) op.chyueS3FieldTimer -= dt;
    if (op.yuS2CastFxTimer > 0) op.yuS2CastFxTimer = Math.max(0, op.yuS2CastFxTimer - dt);
    if (op.eagleFlyTimer > 0) op.eagleFlyTimer -= dt;
    if (op.deploySlashTimer > 0) {
      op.deploySlashTimer -= dt;
      if (op.deploySlashTimer <= 0 && op.pendingDeploySlash > 0) {
        op.pendingDeploySlash--;
        performSvash2S2Slash(op, state.phase === 'PREP', true);
        spawnFloatText(op.r, op.c, '風雪銳斬！', '#fde68a');
        if (op.pendingDeploySlash > 0) op.deploySlashTimer = 0.65;
      }
    }

    // 技力 (SP) 自動回復與銀灰 S1 自動觸發（排除攻擊回復與受擊回復）
    const eqSk = op.defObj.skills[op.equippedSkill || 3];
    if (!op.activeSkill && eqSk && state.phase === 'COMBAT' && !eqSk.offensiveRecovery && !eqSk.defensiveRecovery) {
      const spMax = eqSk.maxCharges ? eqSk.spCost * eqSk.maxCharges : eqSk.spCost;
      op.sp = Math.min(spMax, (op.sp || 0) + dt);
      if (eqSk.autoTrigger && op.sp >= eqSk.spCost) {
        triggerOpSkill(op.r, op.c, op.equippedSkill);
      }
    }

    // 余（願清曉）天賦1【禮尚往來】：每秒對阻擋敵人造成40%法傷＋12%灼燃；天賦2【閒雲隱市】：≥4名幹員回血 2%/s
    if (op.type === 'YU') {
      op.yuTalent1Timer = (op.yuTalent1Timer ?? 0.6) - dt;
      if (op.yuTalent1Timer <= 0) {
        op.yuTalent1Timer += 1.0;
        const blockedList = enemies.filter(e => e.blockedBy === op && !e.hidden);
        if (blockedList.length > 0 && state.phase === 'COMBAT') {
          const t1Dmg = getOpEffectiveAtk(op) * 0.40;
          blockedList.forEach(e => {
            dealDamageToEnemy(e, t1Dmg, 'ARTS', op);
            if (enemies.includes(e)) {
              applyBurnInjury(e, t1Dmg * 0.30, op, true);
              spawnFxSprite('yuFlipEmber', e.r, e.c, 0.55, 0.38, 0.30, 0.72, 'lighter', 0, { alpha: 0.85, floatUp: 0.25 });
            }
          });
        }
      }
      const nonSummonOps = Array.from(operators.values()).filter(o => !o.dying && !o.isSummon);
      if (nonSummonOps.length >= 4) {
        const globalRegen = op.activeSkill === 3;
        operators.forEach(ally => {
          if (ally.dying || ally.isSummon) return;
          const in4 = globalRegen || (Math.abs(ally.r - op.r) + Math.abs(ally.c - op.c) <= 1);
          if (in4 && ally.hp < ally.maxHp) {
            ally.hp = Math.min(ally.maxHp, ally.hp + ally.maxHp * 0.02 * dt);
          }
        });
      }
      if (op.activeSkill === 3 && op.spineInst) {
        const hasNearby = enemies.some(e => !e.hidden && (e.blockedBy === op || Math.hypot(e.r - op.r, e.c - op.c) <= 2.3));
        SpineEngine.syncSkillIdleLoop(op.spineInst, 'Skill_3', hasNearby);
      }
    }

    // 技能持續計時 + 持續環境特效
    if (op.activeSkill && (op.skillTimer > 0 || op.defObj.skills[op.activeSkill].maxAmmo)) {
      if (op.skillTimer > 0) op.skillTimer -= dt;
      op.skillFxTimer = (op.skillFxTimer || 0) - dt;

      if (op.type === 'KALTS2') {
        applyKalts2MonumentTalent(op);
      } else if (op.type === 'SVASH2') {
        if (op.activeSkill === 3) {
          state.dp = Math.min(99, state.dp + dt * (24 / 48));
          if (Math.random() < dt * 3.0) {
            spawnFxSprite('svash2SnowP', op.r + (Math.random() - 0.5) * 1.4, op.c + (Math.random() - 0.5) * 1.4, 0.72, 0.55, 0.35, 0.92, 'lighter', 0.4, { alpha: 0.78 });
          }
        }
      } else if (op.type === 'TEXAS2') {
        if (op.activeSkill === 3) {
          if (op.s3InitDelay > 0) {
            op.s3InitDelay -= dt;
            if (op.s3InitDelay <= 0) {
              triggerTexas2SwordRainVolley(op, true, state.phase === 'PREP');
              op.s3RainTick = 0.95;
            }
          } else if (state.phase === 'COMBAT') {
            op.s3RainTick = (op.s3RainTick || 0) - dt;
            if (op.s3RainTick <= 0) {
              op.s3RainTick = 0.95;
              triggerTexas2SwordRainVolley(op, false, false);
            }
          }
        }
      } else if (op.type === 'WISDEL') {
        if (op.activeSkill >= 2 && Math.random() < dt * 3.2) {
          spawnFxSprite(Math.random() < 0.5 ? 'wdStarRed' : 'wdSpeckles', op.r + (Math.random() - 0.5) * 0.9, op.c + (Math.random() - 0.5) * 0.9, 0.55 + Math.random() * 0.5, 0.55, 0.25, 0.55, 'lighter', Math.random() * 4, { alpha: 0.85, floatUp: 0.4, flat: false });
        }
      } else if (op.type === 'YU') {
        if (op.activeSkill === 3 && Math.random() < dt * 2.5) {
          const line = getYuFirewallLine(op);
          const rr = line && line.axis === 'R' ? line.coord - 0.5 : (0.5 + Math.random() * (ROWS - 2));
          const cc = line && line.axis === 'C' ? line.coord - 0.5 : (0.5 + Math.random() * (COLS - 2));
          spawnFxSprite(Math.random() < 0.5 ? 'yuBlossom' : 'yuFlipEmber', rr, cc, 0.65, 0.58, 0.25, 0.60, 'lighter', Math.random() * 6, { alpha: 0.85, floatUp: 0.45, rotVel: 2.0 });
        }
      } else if (op.type === 'WHITW2') {
        if (op.activeSkill === 3 && Math.random() < dt * 2.4) {
          spawnCoinShower(op.r + (Math.random() - 0.5) * 0.9, op.c + (Math.random() - 0.5) * 0.9, 1, 0.7);
        } else if (op.activeSkill === 1 && Math.random() < dt * 1.4) {
          spawnCoinShower(op.r, op.c, 1, 0.6);
        }
      }

      if (op.skillTimer <= 0 && !(op.defObj.skills[op.activeSkill] && op.defObj.skills[op.activeSkill].maxAmmo)) {
        const endedSk = op.activeSkill;
        const sk = op.defObj.skills[endedSk];
        op.activeSkill = null;
        op.skillTimer = 0;
        op.sp = 0;
        op.rangeCells = getRotatedRange(op.r, op.c, op.type, op.dir, null);
        let endPrefix = sk.prefix;
        if (op.type === 'SVASH2') {
          if (endedSk === 3) {
            operators.forEach(ally => { ally.hasEagleBuff = false; });
            renderDeploymentBar();
          }
          ensureEagleCount(op, 0);
        } else if (op.type === 'WHITW2') {
          ensureDroneCount(op, 1);
        } else if (op.type === 'KALTS2') {
          renderDeploymentBar();
        } else if (op.type === 'SKADI2') {
          if (endedSk === 1) {
            op.maxHp = op.defObj.hp;
            op.hp = Math.min(op.hp, op.maxHp);
          }
          applySkadi2BuffsAll();
          renderDeploymentBar();
        } else if (op.type === 'WISDEL') {
          if (endedSk === 2 && op.wdOverload) endPrefix = 'Skill_2_Overload';
          op.wdOverload = false;
          op.wdLockUid = null;
        } else if (op.type === 'YU') {
          const hpRatio = op.hp / Math.max(1, op.maxHp);
          op.maxHp = op.defObj.hp;
          op.hp = Math.max(1, Math.min(op.maxHp, Math.round(op.maxHp * hpRatio)));
        }
        if (op.spineInst) SpineEngine.endSkillSequence(op.spineInst, endPrefix);
        if (selectedTileKey === keyOf(op.r, op.c)) refreshInspector();
      }
    }

    // 更新浮游召喚物（暗狼）
    if (op.type === 'WHITW2') updateWolfDrones(op, dt);
  });

  if (pendingDeploy && SpineEngine.previewInst) {
    SpineEngine.previewInst.animState.update(dt);
  }

  updateFireRain(dt);
  enemies.forEach(e => {
    SpineEngine.syncEnemyAnim(e);
    if (e.spineInst) e.spineInst.animState.update(dt);
  });

  if (state.phase === 'COMBAT') {
    state.combatTime += dt;
    state.dp = Math.min(99, state.dp + dt * 1.0);
    // 協議核心微幅供能＋通電水泵淨化海洋汙染
    const prevPFloor = Math.floor(state.pPoints || 0);
    state.pPoints = (state.pPoints || 0) + dt * 0.45;
    let poweredPumps = 0;
    buildings.forEach(b => {
      if (b.kind === 'PUMP' && b.powered) poweredPumps++;
    });
    if (poweredPumps > 0 && state.pollution > 0) {
      const pumped = Math.min(state.pollution, poweredPumps * PUMP_POLLUTION_RATE * dt);
      state.pollution = Math.max(0, state.pollution - pumped);
      state.pollutionExtractedPool = (state.pollutionExtractedPool || 0) + pumped;
      while (state.pollutionExtractedPool >= 100) {
        state.pollutionExtractedPool -= 100;
        state.pPoints += 100;
        showToast(tr('toast_purify_fb'));
        const firstPump = Array.from(buildings.values()).find(b => b.kind === 'PUMP' && b.powered);
        if (firstPump) spawnFloatText(firstPump.r, firstPump.c, tr('float_purify_fb'), '#fde047');
      }
    }
    if (Math.floor(state.pPoints) !== prevPFloor && currentTool && (currentTool === 'PYLON' || currentTool === 'PUMP')) {
      renderDeploymentBar();
    }

    for (const item of waveSchedule) {
      if (!item.spawned && state.combatTime >= item.time) {
        item.spawned = true;
        spawnEnemy(item);
      }
    }

    updateEnemies(dt);
    updateOperators(dt);
    updateWisdelShadows(dt);

    if (state.coreHp <= 0) {
      state.coreHp = 0;
      triggerEndModal(false);
    } else if (state.kills + state.leaked >= state.totalEnemies && enemies.length === 0) {
      state.allEnemiesDefeated = true;
      triggerEndModal(true);
    }
  }

  // 在敵人移動與幹員索敵更新後，再統一同步所有技能幹員的 Idle / Loop 動作並即時更新檢查面板的當前動作顯示
  operators.forEach(op => {
    if (op.dying || !op.activeSkill || !op.spineInst) return;
    const activeSkObj = op.defObj.skills[op.activeSkill];
    if (!activeSkObj) return;
    const hasEnemyTarget = state.phase === 'COMBAT' && enemies.some(e => !e.hidden && (activeSkObj.global || isEnemyInOpRange(e, op)));
    const syncPrefix = (op.type === 'WISDEL' && op.activeSkill === 2 && op.wdOverload) ? 'Skill_2_Overload' : activeSkObj.prefix;
    SpineEngine.syncSkillIdleLoop(op.spineInst, syncPrefix, hasEnemyTarget);
  });
  if (selectedTileKey) {
    const selOp = operators.get(selectedTileKey);
    if (selOp) {
      const uiStamp = `${Math.floor(selOp.sp || 0)}|${Math.ceil(selOp.skillTimer || 0)}|${selOp.s2Ammo ?? ''}|${selOp.wdOverload ? 1 : 0}|${selOp.wdLockUid ? 1 : 0}|${selOp.activeSkill || 0}`;
      if (selOp._lastUiStamp !== undefined && selOp._lastUiStamp !== uiStamp) {
        selOp._lastUiStamp = uiStamp;
        refreshInspector();
      } else {
        selOp._lastUiStamp = uiStamp;
        const hpEl = document.getElementById('insp-hp-val');
        const hpTxt = `${Math.ceil(selOp.hp)} / ${selOp.maxHp}`;
        if (hpEl && hpEl.textContent !== hpTxt) hpEl.textContent = hpTxt;
      }
      if (selOp.spineInst) {
        const tr = selOp.spineInst.animState.getCurrent ? selOp.spineInst.animState.getCurrent(0) : null;
        const liveAnim = (tr && tr.animation && tr.animation.name) || selOp.spineInst.currentAnim;
        selOp.spineInst.currentAnim = liveAnim;
        const animEl = document.getElementById('insp-cur-anim');
        if (animEl && animEl.textContent !== liveAnim) animEl.textContent = liveAnim;
      }
    }
  }

  // 投射物與 VFX 在整備期與戰鬥期皆同步運作
  updateProjectiles(dt);
  updateVFX(dt);
  updateHUD();
}

function updateEagleDrones(op, dt) {
  if (!op.drones) return;
  const skIdx = op.activeSkill || 0;
  const orbitSpd = skIdx === 3 ? 2.4 : skIdx === 2 ? 2.2 : 1.15;
  op.orbitPhase = (op.orbitPhase || 0) + orbitSpd * dt;
  const baseZ = TILE_Z[grid[op.r][op.c]] + 0.78;
  op.drones.forEach((d, idx) => {
    const slotAngle = op.orbitPhase + idx * Math.PI;
    d.orbitAngle = slotAngle;
    let goalR, goalC, goalZ, chasing = false;
    if (d.targetEnemy && enemies.includes(d.targetEnemy) && !d.targetEnemy.hidden && d.targetEnemy.hp > 0 && d.dashTimer > 0) {
      chasing = true;
      goalR = d.targetEnemy.r + Math.sin(slotAngle * 1.4) * 0.35;
      goalC = d.targetEnemy.c + Math.cos(slotAngle * 1.4) * 0.35;
      goalZ = TILE_Z[grid[Math.min(ROWS - 1, Math.max(0, Math.round(d.targetEnemy.r)))][Math.min(COLS - 1, Math.max(0, Math.round(d.targetEnemy.c)))]] + 0.72;
      d.dashTimer -= dt;
      if (d.dashTimer <= 0) d.targetEnemy = null;
    } else if (d.showcasePt && d.dashTimer > 0) {
      chasing = true;
      goalR = d.showcasePt.r + Math.sin(slotAngle * 1.4) * 0.25;
      goalC = d.showcasePt.c + Math.cos(slotAngle * 1.4) * 0.25;
      goalZ = baseZ;
      d.dashTimer -= dt;
      if (d.dashTimer <= 0) d.showcasePt = null;
    } else if (skIdx >= 2) {
      chasing = true;
      goalR = op.r + Math.sin(slotAngle) * 0.62;
      goalC = op.c + Math.cos(slotAngle) * 0.78;
      goalZ = baseZ + 0.16 + Math.sin(animTime * 4) * 0.08;
    } else {
      // 待機／普攻／S1：老鷹溫馴停駐／低空盤旋於銀灰肩側上方
      goalR = op.r - 0.12 + Math.sin(animTime * 2.1) * 0.06;
      goalC = op.c + (op.dir === 'LEFT' ? -0.36 : 0.36) + Math.cos(animTime * 1.6) * 0.05;
      goalZ = baseZ + Math.sin(animTime * 3.0) * 0.06;
    }
    const lerp = Math.min(1, dt * (chasing ? 7.5 : 8.5));
    const prevC = d.c;
    d.r += (goalR - d.r) * lerp;
    d.c += (goalC - d.c) * lerp;
    d.z += (goalZ - d.z) * lerp;
    const dc = d.c - prevC;
    if (Math.abs(dc) > 0.002) d.facingLeft = dc < 0;
    else d.facingLeft = op.dir === 'LEFT';
    d.isFlying = chasing || skIdx >= 2;
    d.trail.push({ r: d.r, c: d.c, z: d.z });
    if (d.trail.length > (d.isFlying ? 12 : 4)) d.trail.shift();
  });
}

function updateWolfDrones(op, dt) {
  if (!op.drones) return;
  const skIdx = op.activeSkill || 0;
  const orbitSpd = skIdx === 3 ? 3.4 : skIdx === 2 ? 2.7 : skIdx === 1 ? 2.2 : 1.85;
  op.orbitPhase = (op.orbitPhase || 0) + orbitSpd * dt;

  const baseZ = TILE_Z[grid[op.r][op.c]] + 0.58;
  const orbR = skIdx === 3 ? 0.96 : skIdx === 2 ? 0.86 : 0.76;
  const count = Math.max(1, op.drones.length);

  op.drones.forEach((d, idx) => {
    const slotAngle = op.orbitPhase + (Math.PI * 2 * idx) / count;
    d.orbitAngle = slotAngle;
    let goalR, goalC, goalZ, chasing = false;

    if (d.targetEnemy && enemies.includes(d.targetEnemy) && !d.targetEnemy.hidden && d.targetEnemy.hp > 0 && d.dashTimer > 0) {
      // 戰鬥鎖定敵人時：飛出盤旋追獵敵人
      chasing = true;
      const rad = skIdx === 3 ? 0.50 : 0.40;
      const enemySpin = slotAngle * 1.6;
      goalR = d.targetEnemy.r + Math.sin(enemySpin) * rad;
      goalC = d.targetEnemy.c + Math.cos(enemySpin) * rad;
      goalZ = TILE_Z[grid[Math.min(ROWS-1, Math.max(0, Math.round(d.targetEnemy.r)))][Math.min(COLS-1, Math.max(0, Math.round(d.targetEnemy.c)))]] + 0.65 + Math.sin(animTime * 5 + idx) * 0.12;
      d.dashTimer -= dt;
      if (d.dashTimer <= 0) d.targetEnemy = null;
    } else if (d.showcasePt && d.dashTimer > 0) {
      // 試放普攻特效時：短暫出擊再飛回角色身邊繞行
      chasing = true;
      goalR = d.showcasePt.r + Math.sin(slotAngle * 1.6) * 0.35;
      goalC = d.showcasePt.c + Math.cos(slotAngle * 1.6) * 0.35;
      goalZ = baseZ;
      d.dashTimer -= dt;
      if (d.dashTimer <= 0) d.showcasePt = null;
    } else {
      // 未追擊敵人（在角色周圍旋轉）時：等距圍繞角色做前後 360° 旋轉
      d.targetEnemy = null;
      d.showcasePt = null;
      goalR = op.r + Math.sin(slotAngle) * orbR * 0.82;
      goalC = op.c + Math.cos(slotAngle) * orbR;
      goalZ = baseZ + Math.sin(slotAngle * 2 + idx) * 0.10;
    }

    const lerp = Math.min(1, dt * (chasing ? 7.5 : 10.5));
    const prevC = d.c;
    d.r += (goalR - d.r) * lerp;
    d.c += (goalC - d.c) * lerp;
    d.z += (goalZ - d.z) * lerp;

    const dc = d.c - prevC;
    if (Math.abs(dc) > 0.001) d.facingLeft = dc < 0;
    else if (!chasing) d.facingLeft = Math.sin(slotAngle) > 0;

    d.trail.push({ r: d.r, c: d.c, z: d.z });
    if (d.trail.length > (skIdx >= 2 ? 15 : 10)) d.trail.shift();
  });
}

function spawnEnemy(waveItem) {
  const def = ENEMY_DEFS[waveItem.type];
  if (!def) return;
  const start = waveItem.route[0] || { r: 1, c: 1 };
  const spineInst = SpineEngine.createEnemyInstance(waveItem.type);
  enemies.push({
    uid: Math.random().toString(36).slice(2),
    waveId: waveItem.id, waveNum: waveItem.wave, type: waveItem.type,
    r: start.r, c: start.c, hp: def.hp, maxHp: def.hp,
    atk: def.atk, def: def.def, res: def.res, spd: def.spd,
    atkCd: def.atkCd, atkTimer: 0.4, atkAnimTimer: 0, range: def.range,
    blockReq: def.blockReq, dmgType: def.dmgType,
    route: waveItem.route, wpIdx: 1, waitTimer: 0, hidden: false,
    facingLeft: false, dying: false, dieTimer: 0, countedKill: false,
    phase: 1, livesLeft: def.boss ? 2 : 1, phase2MaxHp: 75000, phase2Atk: 1155,
    reviving: false, reviveTimer: 0, reviveSfxStep: 0, invincibleTimer: 0,
    evilFireTimer: 0, phase2DieDelay: 0,
    bsnakeS3Cd: 0, bsnakeS3Channel: 0, bsnakeS3SalvoTick: 0, bsnakeS3SalvosLeft: 0, bsnakeS3SalvoHits: null,
    spineInst,
    blockedBy: null, hitFlash: 0, tpFlash: 0, fearTimer: 0, fearColor: 'purple',
    coldTimer: 0, freezeTimer: 0, slowTimer: 0, fragileTimer: 0, antiInvisTimer: 0, burnAccum: 0, burnBurstTimer: 0
  });
  if (def.boss) {
    playTone(110, 0.45, 'sawtooth', 0.08, 55);
    showToast(`⚠ 領袖 ${def.name}（級別0）已登場！真傷普攻＋烈焚灼息＋不息惡火`);
  }
}

function finalizeEnemyKill(e, op) {
  if (!e || e.countedKill) return;
  e.countedKill = true;
  const def = ENEMY_DEFS[e.type];
  state.kills++;
  state.rawDebris++;
  if (def.boss || def.elite) state.alloy++;
  state.kgCollected += def.kgDrop;
  if (def.boss) {
    state.bossKilled = true;
    spawnCoinShower(e.r, e.c, 18, 2.2);
    showToast(`🎉 領袖 ${def.name} 已徹底擊破！`);
  }
  spawnBurst(e.r, e.c, '#a855f7', def.boss ? 32 : 12);
  spawnEnergyOrb(e.r, e.c, 3, 9, '#ffd166');
  if (op && op.type === 'TEXAS2' && !op.dying) {
    op.killedOne = true;
    if (!op.traditionTriggered) {
      op.traditionTriggered = true;
      recastTexas2Passive(op);
    }
  }
}

function triggerBlackSnakeFireRain(boss, phaseNum) {
  // PRTS Wiki 級別 0「釋放【不息惡火】」減半調整：每 2s 從場地左側召喚一列向右飛行的火球（每行 1 顆，共 10 波），對首個碰撞的我方造成 50% ATK 法術傷害
  const atkVal = Math.round(((boss && boss.atk) || (phaseNum === 2 ? 1155 : 770)) * 0.50);
  fireRainZoneTimer = 28.0;
  playBsnakeSfx('e_skill_bsnake1to2_screenattack_cast', 0.55);
  for (let k = 0; k < 10; k++) {
    fireRainSalvos.push({
      delay: k * 2.0,
      dmg: atkVal,
      phaseNum
    });
  }
  showToast(phaseNum === 1
    ? '🔥「不死的黑蛇」進入狂暴並釋放【不息惡火】！（每 2s 由左向右火球，共 10 波，28s 後現身）'
    : '🔥「不死的黑蛇」二階段破滅，釋放終末【不息惡火】！（共 10 波，28s 後退場）');
}

function updateFireRain(dt) {
  if (fireRainZoneTimer > 0) fireRainZoneTimer = Math.max(0, fireRainZoneTimer - dt);
  for (let i = fireRainSalvos.length - 1; i >= 0; i--) {
    const s = fireRainSalvos[i];
    s.delay -= dt;
    if (s.delay <= 0) {
      // 【不息惡火】每行 1 顆由場地左側向右飛行之火球（對首個碰撞之我方單位造成 50% 法傷後消散）
      const sc = PAD_C - 0.5;
      const ec = PAD_C + ORIG_COLS + 0.5;
      for (let rIdx = 0; rIdx < ORIG_ROWS - 1; rIdx++) {
        const rowPos = rIdx + PAD_R;
        fireRainMeteors.push({
          fr: rowPos, fc: sc, fz: 0.44,
          tr: rowPos, ec, tc: ec, tz: 0.44,
          t: 0, speed: 0.36,
          scale: 1.05,
          dmg: s.dmg,
          seed: rIdx * 7.3 + Math.random() * 5,
          consumed: false
        });
      }
      playBsnakeSfx('e_skill_bsnake1to2_screenattack_fire', 0.30);
      fireRainSalvos.splice(i, 1);
    }
  }
  const opsArr = Array.from(operators.values()).filter(o => !o.dying && !o.isSummon);
  for (let i = fireRainMeteors.length - 1; i >= 0; i--) {
    const m = fireRainMeteors[i];
    m.t += m.speed * dt;
    const curR = m.fr + (m.tr - m.fr) * m.t;
    const curC = m.fc + (m.tc - m.fc) * m.t;
    const curZ = m.fz + (m.tz - m.fz) * m.t;
    // 火球對「首個碰撞到的我方單位」造成減半後之 50% 法術傷害，碰撞後即引爆消散
    let hit = false;
    for (const op of opsArr) {
      if (Math.abs(curC - op.c) < 0.46 && Math.abs(curR - op.r) < 0.56) {
        op.fireBurnTimer = Math.max(op.fireBurnTimer || 0, 2.0);
        playBsnakeSfx('e_skill_bsnake1to2_screenattack_imp', 0.24);
        spawnBurst(op.r, op.c, '#fed7aa', 10);
        spawnFxSprite('fireImpactSheet', op.r, op.c, curZ + 0.14, 0.42, 0.72, 1.85, 'lighter', 0, { alpha: 0.96, instantPop: true });
        spawnFxSprite('smokeDark', op.r, op.c, curZ + 0.18, 0.45, 0.68, 1.35, 'source-over', Math.random() * 6, { alpha: 0.68 });
        dealDamageToOp(op, m.dmg ?? 578, 'ARTS', null);
        hit = true;
        break;
      }
    }
    if (hit || m.t >= 1) {
      fireRainMeteors.splice(i, 1);
    }
  }
}

function updateEnemies(dt) {
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    if (e.dying) {
      e.dieTimer -= dt;
      if (e.dieTimer <= 0) enemies.splice(i, 1);
      continue;
    }
    if (e.invincibleTimer > 0) e.invincibleTimer -= dt;
    if (e.hitFlash > 0) e.hitFlash -= dt;
    if (e.tpFlash > 0) e.tpFlash -= dt;
    if (e.atkAnimTimer > 0) e.atkAnimTimer -= dt;
    if (e.fearTimer > 0) e.fearTimer -= dt;
    if (e.coldTimer > 0) e.coldTimer -= dt;
    if (e.slowTimer > 0) e.slowTimer -= dt;
    if (e.chyueStopTimer > 0) e.chyueStopTimer -= dt;
    if (e.resDebuffTimer > 0) e.resDebuffTimer -= dt;
    if (e.burnBurstTimer > 0) e.burnBurstTimer -= dt;
    if (e.silenceTimer > 0) e.silenceTimer -= dt;

    // 級別 0 不死的黑蛇 5 項異常抗性（免疫沉默·暈眩·沉睡·凍結·浮空）
    if (e.type === 'enemy_1515_bsnake') {
      e.stunTimer = 0;
      e.freezeTimer = 0;
      e.levitateTimer = 0;
      e.silenceTimer = 0;
      e.sleepTimer = 0;
    }

    // Boss “不死的黑蛇” 第一條命歸零後：持續 5.0s 無敵重生（恢復 100% 生命並進入狂暴狀態）
    if (e.reviving) {
      e.blockedBy = null;
      e.reviveTimer -= dt;
      const prog = Math.max(0, Math.min(1, 1 - e.reviveTimer / 5.0));
      e.maxHp = e.phase2MaxHp;
      e.hp = Math.max(1, Math.round(e.phase2MaxHp * prog));
      if (e.reviveSfxStep === 0 && e.reviveTimer <= 3.4) {
        e.reviveSfxStep = 1;
        playBsnakeSfx('e_skill_bsnake1to2_evolution_2', 0.55);
      } else if (e.reviveSfxStep === 1 && e.reviveTimer <= 1.7) {
        e.reviveSfxStep = 2;
        playBsnakeSfx('e_skill_bsnake1to2_evolution_3', 0.55);
      }
      if (Math.random() < dt * 7.0) {
        spawnBurst(e.r + (Math.random() - 0.5) * 0.35, e.c + (Math.random() - 0.5) * 0.35, '#fb923c', 3);
      }
      if (e.reviveTimer <= 0) {
        e.reviving = false;
        e.phase = 2;
        e.livesLeft = 1;
        e.maxHp = e.phase2MaxHp;
        e.hp = e.phase2MaxHp;
        e.atk = e.phase2Atk;
        e.hidden = true;
        e.blockedBy = null;
        e.evilFireTimer = 28.0;
        e.invincibleTimer = 28.0;
        playBsnakeSfx('e_skill_bsnake1to2_finish', 0.60);
        spawnBurst(e.r, e.c, '#ff4d6d', 28);
        triggerBlackSnakeFireRain(e, 1);
        showToast('⚠ 「不死的黑蛇」進入狂暴狀態（HP 75,000 / ATK 1,155）！消失並釋放【不息惡火】28s！');
      }
      continue;
    }

    // Boss “不死的黑蛇” 第二條命歸零：短暫不撤退前搖後消失並釋放終末 28s【不息惡火】再撤退
    if (e.phase2DieDelay > 0) {
      e.blockedBy = null;
      e.phase2DieDelay -= dt;
      if (e.phase2DieDelay <= 0) {
        e.phase2DieDelay = 0;
        e.hidden = true;
        e.phase2Finalized = true;
        e.evilFireTimer = 28.0;
        e.invincibleTimer = 28.0;
        triggerBlackSnakeFireRain(e, 2);
        showToast('🔥 「不死的黑蛇」第 2 次生命歸零！消失並釋放終末【不息惡火】28s 後撤退！');
      }
      continue;
    }

    // Boss “不死的黑蛇” 釋放【不息惡火】期間（持續 28s，消失且無敵無法阻擋/移動/攻擊）
    if (e.evilFireTimer > 0) {
      e.hidden = true;
      e.blockedBy = null;
      e.evilFireTimer -= dt;
      e.invincibleTimer = Math.max(e.invincibleTimer || 0, e.evilFireTimer);
      if (e.evilFireTimer <= 0) {
        e.evilFireTimer = 0;
        if (!e.phase2Finalized) {
          e.hidden = false;
          e.tpFlash = 1.0;
          e.invincibleTimer = 15.0;
          spawnBurst(e.r, e.c, '#fb923c', 24);
          showToast('⚠ 「不死的黑蛇」結束【不息惡火】切換回黑蛇形態，獲得 15 秒無敵！');
        } else {
          finalizeEnemyKill(e, e.killedByOp || null);
          e.dying = true;
          e.dieTimer = 0.6;
          e.invincibleTimer = 999;
        }
      }
      continue;
    }

    if (e.dotTimer > 0) {
      e.dotTimer -= dt;
      e.dotAccum = (e.dotAccum || 0) + dt;
      if (e.dotAccum >= 1.0) {
        e.dotAccum -= 1.0;
        dealDamageToEnemy(e, e.dotDmg || 400, 'ARTS', null);
        if (!enemies.includes(e) || e.reviving || e.dying) continue;
      }
    }
    if (e.levitateTimer > 0) { e.levitateTimer -= dt; e.blockedBy = null; continue; }
    if (e.stunTimer > 0) { e.stunTimer -= dt; continue; }
    if (e.freezeTimer > 0) { e.freezeTimer -= dt; continue; }
    if (e.fragileTimer > 0) e.fragileTimer -= dt;
    if (e.antiInvisTimer > 0) e.antiInvisTimer -= dt;

    if (e.blockedBy) {
      const bOp = e.blockedBy;
      if (!operators.has(keyOf(bOp.r, bOp.c)) || bOp.dying || e.hidden || Math.hypot(e.r - bOp.r, e.c - bOp.c) > 0.65) {
        e.blockedBy = null;
      }
    }
    if (!e.blockedBy && !e.hidden) {
      for (const op of operators.values()) {
        const blockCap = (op.defObj.block || 0) + (op.type === 'YU' && op.activeSkill === 2 ? 2 : 0);
        if (op.dying || op.isSummon || op.type === 'KALTS2' || blockCap <= 0) continue;
        if (Math.hypot(e.r - op.r, e.c - op.c) <= 0.45) {
          let cnt = 0;
          enemies.forEach(o => { if (o.blockedBy === op) cnt++; });
          if (cnt < blockCap) { e.blockedBy = op; break; }
        }
      }
    }

    e.atkTimer -= dt;
    if (e.blockedBy) {
      if (Math.abs(e.blockedBy.c - e.c) > 0.02) e.facingLeft = e.blockedBy.c < e.c;
      if (e.atkTimer <= 0) {
        e.atkAnimTimer = 0.72;
        dealDamageToOp(e.blockedBy, e.atk, e.dmgType, e);
        e.atkTimer = e.atkCd;
      }
      continue;
    }

    if (!e.hidden && e.range > 0 && e.atkTimer <= 0) {
      let targetOp = null, bestPri = -999, bestD = e.range + 0.1;
      operators.forEach(op => {
        if (op.dying || op.isSummon || op.wdCamo) return;
        const d = Math.hypot(op.r - e.r, op.c - e.c);
        if (d <= e.range + 0.1) {
          const pri = (op.type === 'YU' && (op.equippedSkill === 1 || op.activeSkill === 1)) ? 1 : 0;
          if (pri > bestPri || (pri === bestPri && d < bestD)) {
            bestPri = pri; bestD = d; targetOp = op;
          }
        }
      });
      if (targetOp) {
        const atkEnemy = e;
        if (Math.abs(targetOp.c - e.c) > 0.02) e.facingLeft = targetOp.c < e.c;
        e.atkAnimTimer = 0.75;
        spawnProjectile(e.r, e.c, targetOp.r, targetOp.c, e.dmgType === 'ARTS' ? '#c77dff' : '#ff4d6d', () => {
          if (operators.has(keyOf(targetOp.r, targetOp.c)) && !targetOp.dying) {
            dealDamageToOp(targetOp, atkEnemy.atk, atkEnemy.dmgType, atkEnemy);
          }
        }, 'enemy', 0);
        e.atkTimer = e.atkCd;
      }
    }

    if (e.waitTimer > 0) {
      e.waitTimer -= dt;
      if (e.waitTimer <= 0) e.wpIdx++;
      continue;
    }

    // 依序處理官方路線節點 (MOVE / WAIT / DISAPPEAR / APPEAR)
    let stepsLeft = 4;
    while (stepsLeft-- > 0) {
      const targetWp = e.route[e.wpIdx];
      if (!targetWp) {
        const def = ENEMY_DEFS[e.type];
        state.coreHp = Math.max(0, state.coreHp - def.coreDmg);
        state.leaked++;
        spawnBurst(e.r, e.c, '#ff4d6d', 18);
        playTone(150, 0.25, 'sawtooth', 0.09, 80);
        showToast(`⚠ 目標點受創！-${def.coreDmg} HP（${def.name} 進入防禦點）`);
        enemies.splice(i, 1);
        break;
      }
      if (targetWp.kind === 'DISAPPEAR') {
        spawnBurst(e.r, e.c, '#00bbf9', 14);
        e.hidden = true;
        e.wpIdx++;
        continue;
      }
      if (targetWp.kind === 'APPEAR') {
        e.r = targetWp.r; e.c = targetWp.c;
        e.hidden = false;
        e.tpFlash = 0.85;
        spawnBurst(e.r, e.c, '#00f5d4', 16);
        playTone(520, 0.16, 'triangle', 0.045, 880);
        e.wpIdx++;
        continue;
      }
      if (targetWp.kind === 'WAIT') {
        e.waitTimer = targetWp.wait || 3.0;
        break;
      }

      // MOVE 節點（Arknights moveMultiplier = 0.5）
      const dr = targetWp.r - e.r, dc = targetWp.c - e.c;
      const dist = Math.hypot(dr, dc);
      const slowMult = (e.fearTimer > 0 ? 0.70 : 1.0) * (e.coldTimer > 0 ? 0.72 : 1.0) * (e.slowTimer > 0 ? 0.20 : 1.0);
      const moveStep = e.spd * (STAGE_OPTS.moveMultiplier || 0.5) * slowMult * dt;
      if (Math.abs(dc) > 0.002) e.facingLeft = dc < 0;
      if (dist <= moveStep) {
        e.r = targetWp.r; e.c = targetWp.c;
        e.wpIdx++;
        if (targetWp.wait && targetWp.wait > 0) {
          e.waitTimer = targetWp.wait;
          break;
        }
      } else {
        e.r += (dr / dist) * moveStep;
        e.c += (dc / dist) * moveStep;
        break;
      }
    }
  }
}

function dealDamageToOp(op, atk, dmgType, attackerEnemy = null) {
  if (!op || op.dying || op.isSummon) return;
  const yuDefMult = op.type === 'YU' ? (op.activeSkill === 1 ? 1.70 : op.activeSkill === 3 ? 2.10 : 1.0) : 1.0;
  const effDef = (op.defObj.def || 0) * yuDefMult + (op.inspireDef || 0);
  let dmg = dmgType === 'TRUE'
    ? atk
    : dmgType === 'ARTS'
      ? atk * (1 - op.defObj.res / 100)
      : Math.max(atk * 0.05, atk - effDef);
  if (dmgType !== 'TRUE') {
    // 天賦2 德克薩斯劍術：首殺前減傷 25%
    if (op.type === 'TEXAS2' && !op.killedOne) dmg *= 0.75;
    // 余天賦1【禮尚往來】：阻擋敵人時獲得 25% 庇護
    if (op.type === 'YU' && enemies.some(en => en.blockedBy === op && !en.hidden)) dmg *= 0.75;
  }
  dmg = Math.round(dmg);

  // 不死的黑蛇普通攻擊命中：附加/刷新 30.5s【烈焚灼息】（不可疊加，重置持續時間）
  if (attackerEnemy && attackerEnemy.type === 'enemy_1515_bsnake' && dmgType === 'TRUE') {
    const hadBreath = (op.breathTimer || 0) > 0;
    op.breathTimer = 30.5;
    if (!hadBreath) {
      op.breathElapsed = 0;
      op.breathTick = 0;
    }
  }

  // 余（願清曉）S1 受擊回復技力 & 開啟時反擊 50% 攻擊力灼燃損傷
  if (op.type === 'YU') {
    const eqSk = op.defObj.skills[op.equippedSkill || 3];
    if (!op.activeSkill && eqSk && eqSk.defensiveRecovery && state.phase === 'COMBAT') {
      op.sp = Math.min(eqSk.spCost, (op.sp || 0) + 1);
    }
    if (op.activeSkill === 1 && attackerEnemy && enemies.includes(attackerEnemy)) {
      applyBurnInjury(attackerEnemy, getOpEffectiveAtk(op) * 0.50, op, false);
    }
  }

  // 濁心斯卡蒂 S1【同歸殊途之吟】：範圍內所有我方單位受到傷害的 50% 直接轉移給濁心斯卡蒂承擔
  const skOp = getSkadi2Op();
  if (skOp && skOp.activeSkill === 1 && op !== skOp && getSkadi2ExtendedCells(skOp).some(c => c.r === op.r && c.c === op.c)) {
    const share = Math.round(dmg * 0.50);
    if (share > 0) {
      dmg -= share;
      skOp.hp -= share;
      skOp.hitFlash = 0.12;
      spawnFloatText(skOp.r, skOp.c, `分攤 -${share}`, '#f9a8d4');
      if (skOp.hp <= 0 && !skOp.dying) {
        skOp.hp = 0; skOp.dying = true; skOp.dieTimer = 0.9;
        if (skOp.spineInst && skOp.spineInst.animNames.includes('Die')) SpineEngine.setAnim(skOp.spineInst, 'Die', false, null);
        const curSb = getSeabornOp();
        if (curSb) operators.delete(keyOf(curSb.r, curSb.c));
        showToast(`${skOp.defObj.name} 分攤傷害耐久歸零撤離戰場！`);
      }
    }
  }
  if (op.shieldHp > 0) {
    const absorb = Math.min(op.shieldHp, dmg);
    op.shieldHp -= absorb;
    dmg -= absorb;
    if (absorb > 0) spawnFloatText(op.r, op.c, `🛡 -${absorb}`, '#7dd3fc');
    if (dmg <= 0) { op.hitFlash = 0.08; return; }
  }
  op.hp -= dmg;
  op.hitFlash = 0.16;
  spawnFloatText(op.r, op.c, `-${dmg}`, '#ff6b6b');
  if (op.hp <= 0 && !op.dying) {
    op.hp = 0; op.dying = true; op.dieTimer = 0.9;
    if (op.spineInst && op.spineInst.animNames.includes('Die')) {
      SpineEngine.setAnim(op.spineInst, 'Die', false, null);
    }
    spawnBurst(op.r, op.c, '#a855f7', 16);
    showToast(`${op.defObj.name} 耐久歸零已撤離戰場！`);
  }
}

function updateOperators(dt) {
  operators.forEach((op, k) => {
    if (op.dying) {
      op.dieTimer -= dt;
      if (op.dieTimer <= 0) {
        operators.delete(k);
        if (selectedTileKey === k) closeInspector();
      }
      return;
    }
    if (op.hitFlash > 0) op.hitFlash -= dt;
    if (op.fireBurnTimer > 0) op.fireBurnTimer = Math.max(0, op.fireBurnTimer - dt);
    // 【烈焚灼息】持續 30.5s，每秒真實傷害從 50 線性提升至 230（到期重置）
    if ((op.breathTimer || 0) > 0) {
      op.breathTimer = Math.max(0, op.breathTimer - dt);
      op.breathElapsed = (op.breathElapsed || 0) + dt;
      op.breathTick = (op.breathTick || 0) + dt;
      if (op.breathTick >= 1.0) {
        op.breathTick -= 1.0;
        const breathDps = Math.round(50 + 180 * Math.min(1, op.breathElapsed / 30));
        op.hp -= breathDps;
        op.hitFlash = 0.14;
        spawnBurst(op.r, op.c, '#fb923c', 3);
        if (op.hp <= 0 && !op.dying) {
          op.hp = 0; op.dying = true; op.dieTimer = 0.9;
          if (op.spineInst && op.spineInst.animNames.includes('Die')) {
            SpineEngine.setAnim(op.spineInst, 'Die', false, null);
          }
          spawnBurst(op.r, op.c, '#fb923c', 16);
          showToast(`${op.defObj.name} 受【烈焚灼息】真傷耐久歸零撤離戰場！`);
          return;
        }
      }
      if (op.breathTimer <= 0) {
        op.breathElapsed = 0;
        op.breathTick = 0;
      }
    }
    if (op.hp < op.maxHp) op.hp = Math.min(op.maxHp, op.hp + 20 * dt);

    const activeSk = op.activeSkill ? op.defObj.skills[op.activeSkill] : null;
    const talentSpd = (op.type === 'TEXAS2' && !op.killedOne) ? 1.08 : 1.0;
    const spdMult = (activeSk ? activeSk.spdMult : 1.0) * talentSpd;
    const isGlobal = activeSk ? activeSk.global : false;

    if (op.type === 'WISDEL') updateWisdelState(op, dt);
    op.atkTimer -= dt * spdMult;
    if (op.atkTimer <= 0) {
      if (op.type === 'SVASH2') {
        // 策士優先攻擊自身阻擋的敵人，其次攻擊範圍內敵人
        const blockedFirst = enemies.filter(e => e.blockedBy === op && !e.hidden);
        const inRange = enemies
          .filter(e => e.blockedBy !== op && !e.hidden && isEnemyInOpRange(e, op))
          .sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)));
        const candidates = [...blockedFirst, ...inRange];
        if (candidates.length > 0) {
          op.atkTimer = op.defObj.atkCd;
          fireSvash2Attack(op, candidates[0], false);
        }
      } else if (op.type === 'TEXAS2') {
        const blockedFirst = enemies.filter(e => e.blockedBy === op && !e.hidden);
        const inRange = enemies
          .filter(e => e.blockedBy !== op && !e.hidden && isEnemyInOpRange(e, op))
          .sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)));
        const candidates = [...blockedFirst, ...inRange];
        if (candidates.length > 0) {
          op.atkTimer = op.defObj.atkCd;
          fireTexas2Attack(op, candidates[0], false);
        }
      } else if (op.type === 'CHYUE') {
        const blockedFirst = enemies.filter(e => e.blockedBy === op && !e.hidden);
        const inRange = enemies
          .filter(e => e.blockedBy !== op && !e.hidden && isEnemyInOpRange(e, op))
          .sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)));
        const candidates = [...blockedFirst, ...inRange];
        if (candidates.length > 0) {
          op.atkTimer = op.defObj.atkCd;
          fireChyueAttack(op, candidates[0], false);
        }
      } else if (op.type === 'WISDEL') {
        const wdInRange = wdSortByProgress(wdEnemiesInRange(op));
        if (wdInRange.length > 0) {
          op.atkTimer = wdInterval(op);
          wdPerformAttack(op, wdInRange, false);
        }
      } else if (op.type === 'YU') {
        const blockedFirst = enemies.filter(e => e.blockedBy === op && !e.hidden);
        const inRange = enemies
          .filter(e => e.blockedBy !== op && !e.hidden && isEnemyInOpRange(e, op))
          .sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)));
        const candidates = [...blockedFirst, ...inRange];
        if (candidates.length > 0) {
          op.atkTimer = op.defObj.atkCd;
          fireYuAttack(op, candidates[0], false);
        }
      } else if (op.type === 'KALTS2') {
        applyKalts2MonumentTalent(op);
        if (op.activeSkill === 2) {
          const enemyCands = enemies
            .filter(e => !e.hidden && isEnemyInOpRange(e, op))
            .sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)));
          if (enemyCands.length > 0) {
            op.atkTimer = op.defObj.atkCd;
            fireKalts2Attack(op, enemyCands[0], false);
          } else {
            const injured = Array.from(operators.values())
              .filter(a => !a.dying && a.hp < a.maxHp && op.rangeCells.some(c => c.r === a.r && c.c === a.c))
              .sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp));
            if (injured.length > 0) {
              op.atkTimer = op.defObj.atkCd;
              fireKalts2Attack(op, injured[0], false);
            }
          }
        } else {
          const maxHealTargets = op.activeSkill === 3 ? 2 : 1;
          const injured = Array.from(operators.values())
            .filter(a => !a.dying && a.hp < a.maxHp && op.rangeCells.some(c => c.r === a.r && c.c === a.c))
            .sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp));
          if (injured.length > 0) {
            op.atkTimer = op.defObj.atkCd;
            injured.slice(0, maxHealTargets).forEach(tgt => fireKalts2Attack(op, tgt, false));
          }
        }
      } else {
        // S3 可同時鎖定至多 2 名目標（多狼群同時集火）
        const maxTargets = op.activeSkill === 3 ? 2 : 1;
        const candidates = enemies
          .filter(e => !e.hidden && (isGlobal || isEnemyInOpRange(e, op)))
          .sort((a, b) => (b.wpIdx / Math.max(1, b.route.length)) - (a.wpIdx / Math.max(1, a.route.length)));

        if (candidates.length > 0) {
          op.atkTimer = op.defObj.atkCd;
          const chosen = candidates.slice(0, maxTargets);
          chosen.forEach(tgt => fireLapplandAttack(op, tgt, false));
        }
      }
    }
  });
}

function isEnemyInOpRange(e, op) {
  if (!e || e.dying || e.reviving) return false;
  for (const cell of op.rangeCells) {
    if (Math.abs(e.r - cell.r) <= 0.58 && Math.abs(e.c - cell.c) <= 0.58) return true;
  }
  return false;
}

function dealDamageToEnemy(e, atk, dmgType, op) {
  if (!e || e.dying || e.reviving || e.hidden || e.phase2DieDelay > 0 || e.invincibleTimer > 0) return;
  const effRes = Math.max(0, e.res - (e.resDebuffTimer > 0 ? 30 : 0) - (e.burnBurstTimer > 0 ? 20 : 0));
  let dmg = (dmgType === 'TRUE' || dmgType === 'ELEMENTAL')
    ? atk
    : dmgType === 'ARTS'
      ? atk * (1 - effRes / 100)
      : Math.max(atk * 0.05, atk - e.def);
  if (e.fragileTimer > 0 && dmgType !== 'TRUE' && dmgType !== 'ELEMENTAL') dmg *= 1.30;
  if (op && op.type === 'CHYUE' && e.chyueStopTimer > 0) dmg *= 1.65;
  // 攜帶【烈焚灼息】的我方幹員攻擊「不死的黑蛇」造成的傷害降低 50%
  if (e.type === 'enemy_1515_bsnake' && op && (op.breathTimer || 0) > 0 && dmgType !== 'ELEMENTAL') dmg *= 0.50;
  dmg = Math.round(dmg);
  e.hp -= dmg;
  e.hitFlash = 0.14;
  // 余 S3【灶裡乾坤】：我方其他幹員的法術傷害跨過青翠火牆時，附加余 10% 攻擊力的灼燃損傷
  if (dmgType === 'ARTS' && op && op.type !== 'YU' && !op.dying && e.hp > 0) {
    const yuOp = getYuOp();
    if (yuOp && yuOp.activeSkill === 3 && segmentCrossesYuFirewall(yuOp, op.r, op.c, e.r, e.c)) {
      applyBurnInjury(e, getOpEffectiveAtk(yuOp) * 0.10, yuOp, true);
    }
  }
  if (dmg >= 220 || ENEMY_DEFS[e.type].boss || dmgType === 'TRUE' || dmgType === 'ELEMENTAL') {
    const txtCol = dmgType === 'ELEMENTAL'
      ? '#fb923c'
      : dmgType === 'TRUE'
      ? '#ff5a5f'
      : (op && op.type === 'YU')
        ? (op.activeSkill === 2 ? '#5eead4' : '#fde68a')
        : (op && op.type === 'CHYUE')
          ? (e.chyueStopTimer > 0 ? '#f59e0b' : '#fde68a')
          : (op && op.type === 'SVASH2')
          ? (op.activeSkill === 3 ? '#a5b4fc' : '#bae6fd')
          : (op && op.type === 'TEXAS2')
            ? (op.activeSkill >= 2 ? '#fde047' : '#c4b5fd')
            : (op && op.activeSkill === 3 ? '#ffd166' : '#e9d5ff');
    spawnFloatText(e.r, e.c, dmgType === 'TRUE' ? `${dmg} 真傷` : dmgType === 'ELEMENTAL' ? `${dmg} 元素` : `${dmg}`, txtCol);
  }
  if (e.hp <= 0) {
    if (e.type === 'enemy_1515_bsnake' && e.phase === 1) {
      // 級別 0 第一條命歸零：持續 5.0s 無敵重生恢復 100% 生命，結束後進入狂暴並釋放【不息惡火】
      e.hp = 1;
      e.reviving = true;
      e.reviveTimer = 5.0;
      e.reviveSfxStep = 0;
      e.invincibleTimer = 5.2;
      e.blockedBy = null;
      e.stunTimer = 0; e.freezeTimer = 0; e.levitateTimer = 0; e.coldTimer = 0; e.slowTimer = 0;
      playBsnakeSfx('e_skill_bsnake1to2_evolution_1', 0.60);
      spawnBurst(e.r, e.c, '#fb923c', 26);
      return;
    }
    if (e.type === 'enemy_1515_bsnake' && e.phase === 2) {
      // 級別 0 第二條命歸零：不立即撤退，播完退場前搖後消失並釋放 28s 終末【不息惡火】再撤退
      e.hp = 1;
      e.phase2DieDelay = 2.2;
      e.invincibleTimer = 999;
      e.blockedBy = null;
      e.killedByOp = op || null;
      playBsnakeSfx('e_skill_bsnake1to2_evolution_1', 0.50);
      spawnBurst(e.r, e.c, '#ff4d6d', 26);
      return;
    }
    e.hp = 0;
    e.dying = true;
    e.dieTimer = 0.45;
    e.blockedBy = null;
    finalizeEnemyKill(e, op);
  }
}

// =========================================================================
// 12. 投射物與粒子更新
// =========================================================================
function spawnProjectile(fr, fc, tr, tc, color, onHit, kind = 'coin', delay = 0) {
  projectiles.push({
    fr, fc, tr, tc, t: -delay * 4.5,
    speed: kind === 'wdBolt' ? 7.2 : kind === 'wdBeam' ? 5.4 : kind === 'texas2SwordRain' ? 3.4 : kind === 'kalts2S2Orb' ? 3.6 : kind === 's3Nova' ? 3.8 : kind === 'wolfSlash' ? 5.2 : 4.6,
    color, onHit, kind, spin: Math.random() * 6
  });
}

function updateProjectiles(dt) {
  const yuOp = getYuOp();
  const yuWallActive = !!(yuOp && yuOp.activeSkill === 3);
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.t += p.speed * dt;
    p.spin += 14 * dt;
    if (p.kind === 'bsnakeClusterFire' && p.t >= 0 && p.t < 1) {
      const curR = p.fr + (p.tr - p.fr) * p.t;
      const curC = p.fc + (p.tc - p.fc) * p.t;
      operators.forEach(op => {
        if (op.dying || op.isSummon || (p.hitOps && p.hitOps.has(op.id))) return;
        if (Math.hypot(curR - op.r, curC - op.c) <= 0.55) {
          if (p.hitOps) p.hitOps.add(op.id);
          const prevHits = p.salvoHits ? (p.salvoHits.get(op.id) || 0) : 0;
          if (p.salvoHits) p.salvoHits.set(op.id, prevHits + 1);
          const scaleDown = Math.pow(0.76, Math.min(4, prevHits));
          const wasBurning = (op.fireBurnTimer || 0) > 0.25;
          const rawDmg = (p.bossAtk || 770) * (p.bossPhase === 2 ? 0.78 : 0.62) * scaleDown;
          op.fireBurnTimer = Math.max(op.fireBurnTimer || 0, 2.2);
          spawnFxSprite('fireImpactSheet', op.r, op.c, 0.56, 0.42, 0.65, 1.45, 'lighter', 0, { alpha: 0.96, instantPop: true });
          spawnBurst(op.r, op.c, wasBurning ? '#fde047' : '#fb923c', 8);
          dealDamageToOp(op, rawDmg * (wasBurning ? 0.55 : 1.0), 'ARTS', null);
          if (wasBurning && operators.has(keyOf(op.r, op.c)) && !op.dying) {
            dealDamageToOp(op, rawDmg * 0.55, 'TRUE', null);
            spawnFloatText(op.r, op.c, '日冕熾爆！', '#fde047');
          }
        }
      });
    }
    if (yuWallActive && p.kind === 'enemy' && !p.yuWallChecked && p.t >= 0 && p.t < 1) {
      const curR = p.fr + (p.tr - p.fr) * p.t;
      const curC = p.fc + (p.tc - p.fc) * p.t;
      if (segmentCrossesYuFirewall(yuOp, p.fr, p.fc, curR, curC)) {
        p.yuWallChecked = true;
        if (Math.random() < 0.20) {
          spawnFxSprite('yuBlossom', curR, curC, 0.72, 0.55, 0.45, 0.95, 'lighter', Math.random() * 6, { alpha: 0.95, floatUp: 0.35 });
          spawnBurst(curR, curC, '#2dd4bf', 8);
          spawnFloatText(curR, curC, '🔥 火牆消彈', '#5eead4');
          projectiles.splice(i, 1);
          continue;
        }
      }
    }
    if (p.t >= 1) {
      p.onHit();
      projectiles.splice(i, 1);
    }
  }
}

function spawnBurst(r, c, color, count = 10) {
  for (let i = 0; i < count; i++) {
    if (fxParticles.length > 180) fxParticles.shift();
    const ang = Math.random() * Math.PI * 2;
    const spd = 0.6 + Math.random() * 2.2;
    fxParticles.push({
      r, c, z: 0.45,
      vr: Math.sin(ang) * spd, vc: Math.cos(ang) * spd, vz: 0.6 + Math.random() * 1.4,
      life: 0.45 + Math.random() * 0.35, maxLife: 0.8, color
    });
  }
}

function spawnFloatText(r, c, text, color) {
  if (floatTexts.length > 36) floatTexts.shift();
  floatTexts.push({ r, c, z: 0.85, text, color, life: 0.75, maxLife: 0.75 });
}

function spawnEnergyOrb(fr, fc, tr, tc, color) {
  if (energyOrbs.length > 35) return;
  energyOrbs.push({ fr, fc, tr, tc, t: 0, speed: 0.75 + Math.random() * 0.35, color });
}

function updateVFX(dt) {
  for (let i = fxParticles.length - 1; i >= 0; i--) {
    const p = fxParticles[i];
    p.life -= dt; p.r += p.vr * dt; p.c += p.vc * dt; p.z += p.vz * dt; p.vz -= 2.4 * dt;
    if (p.life <= 0) fxParticles.splice(i, 1);
  }
  for (let i = fxSprites.length - 1; i >= 0; i--) {
    const sp = fxSprites[i];
    sp.life -= dt;
    sp.rot += sp.rotSpeed * dt;
    if (sp.life <= 0) fxSprites.splice(i, 1);
  }
  for (let i = coinParticles.length - 1; i >= 0; i--) {
    const cp = coinParticles[i];
    cp.life -= dt;
    cp.r += cp.vr * dt; cp.c += cp.vc * dt; cp.z += cp.vz * dt;
    cp.vz -= 3.2 * dt;
    if (cp.z < 0.25) { cp.z = 0.25; cp.vz *= -0.35; cp.vr *= 0.6; cp.vc *= 0.6; }
    cp.spin += cp.spinSpd * dt;
    if (cp.life <= 0) coinParticles.splice(i, 1);
  }
  for (let i = floatTexts.length - 1; i >= 0; i--) {
    const f = floatTexts[i];
    f.life -= dt; f.z += 0.55 * dt;
    if (f.life <= 0) floatTexts.splice(i, 1);
  }
  for (let i = energyOrbs.length - 1; i >= 0; i--) {
    const o = energyOrbs[i];
    o.t += o.speed * dt;
    if (o.t >= 1) energyOrbs.splice(i, 1);
  }
}

// =========================================================================
// 13. 2.5D Canvas 繪製引擎（含官方 sale#15 技能特效層）
// =========================================================================
function fillPoly(pts, fillStyle, strokeStyle = null, lineWidth = 1) {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  if (fillStyle) { ctx.fillStyle = fillStyle; ctx.fill(); }
  if (strokeStyle) { ctx.strokeStyle = strokeStyle; ctx.lineWidth = lineWidth; ctx.stroke(); }
}

// 官方 JT8-3 (main_08-17.png) 格網→貼圖投影矩陣，使官方戰場實景與 2.5D 格網精準對齊
const MAP_UV_H = [29.158849, -9.767795, 39.368782, 0.210184, 35.448153, 32.690942, 0.000507, -0.0373];
const HIGH_UV_H = [28.692964, -10.48317, 42.605602, 0.07175, 33.544614, 30.257149, -0.000549, -0.039568];
function gridToMapUV(c, r) {
  const oc = c - PAD_C;
  const or = r - PAD_R;
  const den = MAP_UV_H[6] * oc + MAP_UV_H[7] * or + 1.0;
  const u = (MAP_UV_H[0] * oc + MAP_UV_H[1] * or + MAP_UV_H[2]) / den;
  const v = (MAP_UV_H[3] * oc + MAP_UV_H[4] * or + MAP_UV_H[5]) / den;
  return {
    u: Math.max(2, Math.min(509, u)),
    v: Math.max(2, Math.min(509, v))
  };
}

function drawTexturedTriangle(img, p0, p1, p2, uv0, uv1, uv2) {
  const du1 = uv1.u - uv0.u, dv1 = uv1.v - uv0.v;
  const du2 = uv2.u - uv0.u, dv2 = uv2.v - uv0.v;
  const det = du1 * dv2 - dv1 * du2;
  if (Math.abs(det) < 1e-4) return;
  const dx1 = p1.x - p0.x, dy1 = p1.y - p0.y;
  const dx2 = p2.x - p0.x, dy2 = p2.y - p0.y;
  const a = (dx1 * dv2 - dx2 * dv1) / det;
  const b = (dy1 * dv2 - dy2 * dv1) / det;
  const c = (dx2 * du1 - dx1 * du2) / det;
  const d = (dy2 * du1 - dy1 * du2) / det;
  const e = p0.x - a * uv0.u - c * uv0.v;
  const f = p0.y - b * uv0.u - d * uv0.v;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.lineTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.closePath();
  ctx.clip();
  ctx.transform(a, b, c, d, e, f);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
}

let _oceanTextures = null;
function getOceanTextures() {
  if (_oceanTextures) return _oceanTextures;
  const sz = 256;
  const mk = () => {
    const cv = document.createElement('canvas');
    cv.width = sz; cv.height = sz;
    return cv;
  };
  // 1. 有機海浪法線／深淺起伏貼圖（256x256 無縫週期干涉波）
  const swellCv = mk();
  const sCtx = swellCv.getContext('2d');
  const sImg = sCtx.createImageData(sz, sz);
  // 2. 自然水域日光焦散網紋（Voronoi 近似亮絲網格，去塑膠感）
  const causticCv = mk();
  const cCtx = causticCv.getContext('2d');
  const cImg = cCtx.createImageData(sz, sz);
  // 3. 重汙染混濁懸浮暗流層
  const turbidCv = mk();
  const tCtx = turbidCv.getContext('2d');
  const tImg = tCtx.createImageData(sz, sz);

  const tau = Math.PI * 2;
  for (let y = 0; y < sz; y++) {
    const v = (y / sz) * tau;
    for (let x = 0; x < sz; x++) {
      const u = (x / sz) * tau;
      const idx = (y * sz + x) * 4;

      // 有機湧浪明暗
      const w1 = Math.sin(u + 2 * v + 0.65 * Math.cos(u - v));
      const w2 = Math.cos(2 * u - v + 0.55 * Math.sin(u + 2 * v));
      const w3 = Math.sin(3 * u + v - 0.45 * Math.cos(2 * v));
      const swellVal = Math.max(0, Math.min(1, 0.5 + 0.24 * w1 + 0.17 * w2 + 0.09 * w3));
      sImg.data[idx] = Math.round(90 + swellVal * 120);
      sImg.data[idx + 1] = Math.round(165 + swellVal * 85);
      sImg.data[idx + 2] = Math.round(195 + swellVal * 60);
      sImg.data[idx + 3] = Math.round(Math.pow(swellVal, 1.55) * 48);

      // 日光水底焦散網（三組扭曲干涉波峰谷交會）
      const a = Math.sin(2 * u + v + 0.72 * Math.sin(u - v));
      const b = Math.cos(u - 2 * v + 0.68 * Math.cos(2 * u + v));
      const c = Math.sin(3 * u + 2 * v - 0.5 * Math.sin(2 * v));
      const web1 = 1 - Math.min(1, Math.abs(a + b * 0.85) * 1.15);
      const web2 = 1 - Math.min(1, Math.abs(b - c * 0.75) * 1.25);
      const caust = Math.pow(Math.max(web1, web2 * 0.82), 3.4);
      cImg.data[idx] = 175;
      cImg.data[idx + 1] = 242;
      cImg.data[idx + 2] = 255;
      cImg.data[idx + 3] = Math.round(caust * 210);

      // 混濁懸浮微粒雲絮
      const tb = 0.5 + 0.30 * Math.sin(u - v + 0.8 * Math.cos(2 * v)) + 0.20 * Math.cos(2 * u + 2 * v + 0.7 * Math.sin(u));
      const tAlpha = Math.pow(Math.max(0, Math.min(1, tb)), 1.6);
      tImg.data[idx] = 18;
      tImg.data[idx + 1] = 32;
      tImg.data[idx + 2] = 28;
      tImg.data[idx + 3] = Math.round(tAlpha * 145);
    }
  }
  sCtx.putImageData(sImg, 0, 0);
  cCtx.putImageData(cImg, 0, 0);
  tCtx.putImageData(tImg, 0, 0);
  _oceanTextures = {
    swellPat: ctx.createPattern(swellCv, 'repeat'),
    causticPat: ctx.createPattern(causticCv, 'repeat'),
    turbidPat: ctx.createPattern(turbidCv, 'repeat')
  };
  return _oceanTextures;
}

function lerpOceanRgb(cDark, cLight, t) {
  const m = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(cDark[0] + (cLight[0] - cDark[0]) * m)}, ${Math.round(cDark[1] + (cLight[1] - cDark[1]) * m)}, ${Math.round(cDark[2] + (cLight[2] - cDark[2]) * m)})`;
}

function drawOceanBackground(w, h) {
  ctx.save();
  const pollRatio = Math.max(0, Math.min(1, (state.pollution ?? 500) / Math.max(1, state.maxPollution || 500)));
  // 非線性平滑過渡：高汙染保持深沉幽暗，隨淨化逐步轉為清澈明亮淺海藍綠
  const cleanMix = Math.pow(1 - pollRatio, 0.88);
  const tex = getOceanTextures();

  // 1. 依海洋汙染度由深暗轉淺亮的多段水域基調漸層
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, lerpOceanRgb([4, 10, 16], [11, 74, 112], cleanMix));
  grad.addColorStop(0.36, lerpOceanRgb([8, 21, 27], [18, 122, 162], cleanMix));
  grad.addColorStop(0.68, lerpOceanRgb([12, 29, 36], [32, 158, 192], cleanMix));
  grad.addColorStop(1.0, lerpOceanRgb([5, 11, 17], [11, 80, 120], cleanMix));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // 2. 離岸平台周邊淺水架透亮漸層（等角壓扁符合 2.5D 海面透視）
  const rigMid = project3D(COLS * 0.5, ROWS * 0.5, 0.08);
  const shelfRx = Math.max(w, h) * 0.52;
  ctx.save();
  ctx.translate(rigMid.x, rigMid.y);
  ctx.scale(1.0, 0.58);
  const shelfG = ctx.createRadialGradient(0, 0, shelfRx * 0.06, 0, 0, shelfRx);
  shelfG.addColorStop(0.0, `rgba(${Math.round(24 + cleanMix * 48)}, ${Math.round(52 + cleanMix * 164)}, ${Math.round(58 + cleanMix * 172)}, ${0.14 + cleanMix * 0.34})`);
  shelfG.addColorStop(0.55, `rgba(${Math.round(14 + cleanMix * 24)}, ${Math.round(38 + cleanMix * 124)}, ${Math.round(46 + cleanMix * 144)}, ${0.08 + cleanMix * 0.18})`);
  shelfG.addColorStop(1.0, 'rgba(6, 20, 32, 0)');
  ctx.fillStyle = shelfG;
  ctx.beginPath(); ctx.arc(0, 0, shelfRx, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // 3. 未淨化海洋混濁暗流絮層（高汙染時濃重、淨化後消散）
  if (pollRatio > 0.02 && tex.turbidPat) {
    ctx.save();
    ctx.globalAlpha = 0.56 * Math.pow(pollRatio, 0.85);
    ctx.scale(1.48, 0.78);
    const ox = -(animTime * 11) % 256;
    const oy = (animTime * 5) % 256;
    ctx.translate(ox, oy);
    ctx.fillStyle = tex.turbidPat;
    ctx.fillRect(-ox, -oy, w / 1.48 + 256, h / 0.78 + 256);
    ctx.restore();
  }

  // 4. 雙層逆向漂移有機海浪湧面（取代原本塑膠感平行直線）
  if (tex.swellPat) {
    for (let layer = 0; layer < 2; layer++) {
      ctx.save();
      ctx.globalAlpha = (layer === 0 ? 0.55 : 0.42) * (0.45 + cleanMix * 0.55);
      const sx = layer === 0 ? 1.42 : 1.15;
      const sy = layer === 0 ? 0.74 : 0.62;
      ctx.scale(sx, sy);
      const ox = ((layer === 0 ? 1 : -0.7) * animTime * 16) % 256;
      const oy = ((layer === 0 ? 0.55 : 0.9) * animTime * 11) % 256;
      ctx.translate(ox, oy);
      ctx.fillStyle = tex.swellPat;
      ctx.fillRect(-ox - 256, -oy - 256, w / sx + 512, h / sy + 512);
      ctx.restore();
    }
  }

  // 5. 清澈水域日光焦散紋（隨海水轉淺而逐漸清晰透亮）
  if (tex.causticPat) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.035 + cleanMix * 0.19;
    ctx.scale(1.36, 0.72);
    const ox = (animTime * 13) % 256;
    const oy = (animTime * 8) % 256;
    ctx.translate(ox, oy);
    ctx.fillStyle = tex.causticPat;
    ctx.fillRect(-ox - 256, -oy - 256, w / 1.36 + 512, h / 0.72 + 512);
    ctx.restore();
  }

  // 6. 柔和有機日光碎波微光點（非幾何矩形條）
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const glintCount = 26;
  const glintGain = 0.18 + cleanMix * 0.82;
  for (let i = 0; i < glintCount; i++) {
    const sx = ((i * 211 + animTime * (10 + (i % 4) * 3)) % (w + 160)) - 80;
    const sy = ((i * 127 + Math.sin(animTime * 0.75 + i * 1.1) * 18) % h);
    const pulse = Math.max(0, Math.sin(animTime * 2.1 + i * 1.9));
    if (pulse < 0.18) continue;
    const gr = 12 + (i % 5) * 6;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(1.8, 0.55);
    const gg = ctx.createRadialGradient(0, 0, 0, 0, 0, gr);
    gg.addColorStop(0, `rgba(${Math.round(140 + cleanMix * 95)}, ${Math.round(220 + cleanMix * 35)}, 255, ${0.14 * pulse * glintGain})`);
    gg.addColorStop(1, 'rgba(120, 220, 255, 0)');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(0, 0, gr, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // 7. 通電水泵進水口周圍的同心抽水波紋
  buildings.forEach(b => {
    if (b.kind !== 'PUMP' || !b.powered) return;
    const pCtr = project3D(b.c + 0.5, b.r + 0.5, 0.08);
    for (let k = 0; k < 2; k++) {
      const ph = (animTime * 0.75 + k * 0.5) % 1;
      const rad = pCtr.scale * (0.45 + ph * 0.85);
      ctx.save();
      ctx.translate(pCtr.x, pCtr.y + pCtr.scale * 0.06);
      ctx.scale(1.0, 0.52);
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${Math.round(130 + cleanMix * 100)}, ${Math.round(220 + cleanMix * 35)}, 255, ${(1 - ph) * (0.24 + cleanMix * 0.18)})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }
  });

  ctx.restore();
}

let _cleanMapCanvas = null;
function getCleanJt83Map(mapImg) {
  if (_cleanMapCanvas) return _cleanMapCanvas;
  if (!mapImg || !mapImg.width) return mapImg;
  const cv = document.createElement('canvas');
  cv.width = mapImg.width;
  cv.height = mapImg.height;
  const c2 = cv.getContext('2d');
  c2.drawImage(mapImg, 0, 0);
  try {
    const imgData = c2.getImageData(0, 0, cv.width, cv.height);
    const d = imgData.data;
    // 遮除原圖藍門 (I10 / F10 / B13) 的青藍立體線框，保留地面以放置「協議核心」
    BLUE_CORES.forEach(([br, bc]) => {
      const obr = br - PAD_R;
      const obc = bc - PAD_C;
      const pts = [
        evalPlaneUV(MAP_UV_H, obc - 0.15, obr - 0.2),
        evalPlaneUV(MAP_UV_H, obc + 1.25, obr - 0.2),
        evalPlaneUV(MAP_UV_H, obc + 1.25, obr + 1.25),
        evalPlaneUV(MAP_UV_H, obc - 0.15, obr + 1.25),
        evalPlaneUV(HIGH_UV_H, obc - 0.15, obr - 0.6),
        evalPlaneUV(HIGH_UV_H, obc + 1.25, obr + 1.25)
      ];
      const minX = Math.max(0, Math.floor(Math.min(...pts.map(p => p.u)) - 14));
      const maxX = Math.min(cv.width - 1, Math.ceil(Math.max(...pts.map(p => p.u)) + 14));
      const minY = Math.max(0, Math.floor(Math.min(...pts.map(p => p.v)) - 42));
      const maxY = Math.min(cv.height - 1, Math.ceil(Math.max(...pts.map(p => p.v)) + 14));
      for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
          const i = (y * cv.width + x) * 4;
          const r = d[i], g = d[i + 1], b = d[i + 2];
          if (b > r + 28 && b > 105) {
            const mix = Math.min(1, (b - r) / 110);
            d[i] = Math.round(r * (1 - mix) + 46 * mix);
            d[i + 1] = Math.round(g * (1 - mix) + 52 * mix);
            d[i + 2] = Math.round(b * (1 - mix) + 60 * mix);
          }
        }
      }
    });
    c2.putImageData(imgData, 0, 0);
  } catch (_) {}
  _cleanMapCanvas = cv;
  return _cleanMapCanvas;
}

function drawInfraB11Deck() {
  const isRig = (r, c) => r >= 0 && r < ROWS && c >= 0 && c < COLS && grid[r][c] !== 'ocean';
  const colOrder = getColumnDrawOrder();
  ctx.save();

  // Pass 1：先於統一畫家深度順序繪製全部離岸平台下方之海水陰影、3D 外側鋼鐵護壁裙邊與海岸泡沫（z = 0.07..0.24）
  // 如此可確保 z = 0.24 的 B11 頂板（如 B5 / A6 / A18）絕不被相鄰格子的裙邊穿模蓋住
  for (let r = 0; r < ROWS; r++) {
    for (const c of colOrder) {
      if (!isRig(r, c)) continue;
      const isInfra = grid[r][c] === 'infra_land';
      const pad = isInfra ? 0.002 : 0.0;
      const t0 = project3D(c + pad, r + pad, 0.24);
      const t1 = project3D(c + 1 - pad, r + pad, 0.24);
      const t2 = project3D(c + 1 - pad, r + 1 - pad, 0.24);
      const t3 = project3D(c + pad, r + 1 - pad, 0.24);
      const w0 = project3D(c + pad, r + pad, 0.07);
      const w1 = project3D(c + 1 - pad, r + pad, 0.07);
      const w2 = project3D(c + 1 - pad, r + 1 - pad, 0.07);
      const w3 = project3D(c + pad, r + 1 - pad, 0.07);

      if (!isRig(r + 1, c)) {
        const cleanMixDeck = 1 - Math.max(0, Math.min(1, (state.pollution ?? 500) / Math.max(1, state.maxPollution || 500)));
        ctx.fillStyle = `rgba(2, 10, 18, ${0.46 - cleanMixDeck * 0.14})`;
        ctx.beginPath();
        ctx.moveTo(w3.x, w3.y + 3); ctx.lineTo(w2.x, w2.y + 3);
        ctx.lineTo(w2.x + 3, w2.y + 12); ctx.lineTo(w3.x + 3, w3.y + 12);
        ctx.closePath(); ctx.fill();

        fillPoly([t3, t2, w2, w3], isInfra ? '#161e29' : '#182433', 'rgba(0,0,0,0.45)', 0.8);
        ctx.strokeStyle = isInfra ? 'rgba(245, 158, 11, 0.35)' : 'rgba(245, 158, 11, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(t3.x, t3.y); ctx.lineTo(t2.x, t2.y); ctx.stroke();

        const foamA = (0.16 + cleanMixDeck * 0.24) + 0.10 * Math.sin(animTime * 2.5 + c * 0.9);
        ctx.save();
        ctx.setLineDash([7, 5, 3, 6]);
        ctx.lineDashOffset = -(animTime * 8 + c * 5);
        ctx.strokeStyle = `rgba(${Math.round(150 + cleanMixDeck * 90)}, ${Math.round(210 + cleanMixDeck * 45)}, 255, ${foamA})`;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(w3.x - 2, w3.y + 2 + Math.sin(animTime * 2.2 + c) * 1.4);
        ctx.lineTo(w2.x + 2, w2.y + 2 + Math.cos(animTime * 2.2 + c) * 1.4);
        ctx.stroke();
        ctx.restore();
      }
      if (!isRig(r, c - 1) && grid[r][c] !== 'red') {
        if (isInfra) fillPoly([t0, t3, w3, w0], '#1f2835', 'rgba(0,0,0,0.45)', 0.8);
        const cleanMixDeck = 1 - Math.max(0, Math.min(1, (state.pollution ?? 500) / Math.max(1, state.maxPollution || 500)));
        const foamA = (0.14 + cleanMixDeck * 0.18) + 0.08 * Math.sin(animTime * 2.2 + r);
        ctx.save();
        ctx.setLineDash([6, 6]);
        ctx.lineDashOffset = -(animTime * 6 + r * 4);
        ctx.strokeStyle = `rgba(${Math.round(150 + cleanMixDeck * 90)}, ${Math.round(210 + cleanMixDeck * 45)}, 255, ${foamA})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(t0.x - 2, t0.y); ctx.lineTo(t3.x - 2, t3.y); ctx.stroke();
        ctx.restore();
      }
      if (!isRig(r, c + 1)) {
        if (isInfra) fillPoly([t1, t2, w2, w1], '#1c232e', 'rgba(0,0,0,0.45)', 0.8);
        const cleanMixDeck = 1 - Math.max(0, Math.min(1, (state.pollution ?? 500) / Math.max(1, state.maxPollution || 500)));
        const foamA = (0.14 + cleanMixDeck * 0.18) + 0.08 * Math.cos(animTime * 2.2 + r);
        ctx.save();
        ctx.setLineDash([6, 6]);
        ctx.lineDashOffset = (animTime * 6 + r * 4);
        ctx.strokeStyle = `rgba(${Math.round(150 + cleanMixDeck * 90)}, ${Math.round(210 + cleanMixDeck * 45)}, 255, ${foamA})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(t1.x + 2, t1.y); ctx.lineTo(t2.x + 2, t2.y); ctx.stroke();
        ctx.restore();
      }
    }
  }

  // Pass 2：再統一繪製全部 z = 0.24 的 B11 暖灰混凝土地板頂面（pad = 0.002 無縫貼合）
  for (let r = 0; r < ROWS; r++) {
    for (const c of colOrder) {
      if (grid[r][c] !== 'infra_land') continue;
      const zTop = TILE_Z.infra_land;
      const pad = 0.002;
      const t0 = project3D(c + pad, r + pad, zTop);
      const t1 = project3D(c + 1 - pad, r + pad, zTop);
      const t2 = project3D(c + 1 - pad, r + 1 - pad, zTop);
      const t3 = project3D(c + pad, r + 1 - pad, zTop);

      fillPoly([t0, t1, t2, t3], '#686460', '#3d3f44', 1.1);
      const ip = 0.11;
      const i0 = project3D(c + ip, r + ip, zTop);
      const i1 = project3D(c + 1 - ip, r + ip, zTop);
      const i2 = project3D(c + 1 - ip, r + 1 - ip, zTop);
      const i3 = project3D(c + ip, r + 1 - ip, zTop);
      fillPoly([i0, i1, i2, i3], 'rgba(220,214,206,0.06)', 'rgba(42,45,50,0.52)', 0.8);

      const bolts = [[c + 0.17, r + 0.17], [c + 0.83, r + 0.17], [c + 0.83, r + 0.83], [c + 0.17, r + 0.83]];
      ctx.fillStyle = 'rgba(28, 30, 34, 0.58)';
      bolts.forEach(([bc, br]) => {
        const bp = project3D(bc, br, zTop);
        ctx.fillRect(bp.x - 1.2, bp.y - 1.0, 2.4, 2.0);
      });
    }
  }
  ctx.restore();
}

function drawOfficialMapFloor() {
  const rawMapImg = FxAssets.imgs.jt83Map;
  if (!viewOpts.scene || !rawMapImg) return;
  const mapImg = getCleanJt83Map(rawMapImg);
  const { mx, my, mw, mh } = getStageScreenRect();
  const isOrigRig = (r, c) => r >= 0 && r < ROWS && c >= 0 && c < COLS && grid[r][c] !== 'ocean' && grid[r][c] !== 'infra_land';

  ctx.save();
  // 僅在原 JT8-3 核心場地格子上裁剪並繪製官方地表貼圖（海岸裙邊與外圍兩圈 B11 平地已於 drawInfraB11Deck 完整深度分層繪製）
  ctx.beginPath();
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (!isOrigRig(r, c)) continue;
      const tType = grid[r][c];
      const topMargin = (r === PAD_R && tType !== 'blue') ? -0.14 : 0;
      const pad = 0.015;
      const q = [
        project3D(c - pad, r + topMargin - pad, 0.24),
        project3D(c + 1 + pad, r + topMargin - pad, 0.24),
        project3D(c + 1 + pad, r + 1 + pad, 0.24),
        project3D(c - pad, r + 1 + pad, 0.24)
      ];
      ctx.moveTo(q[0].x, q[0].y);
      ctx.lineTo(q[1].x, q[1].y);
      ctx.lineTo(q[2].x, q[2].y);
      ctx.lineTo(q[3].x, q[3].y);
      ctx.closePath();
      if (tType === 'high') {
        const qh = getTileTopQuad(r, c, TILE_Z.high);
        ctx.moveTo(qh[0].x - 1, qh[0].y - 1);
        ctx.lineTo(qh[1].x + 1, qh[1].y - 1);
        ctx.lineTo(qh[2].x + 1, qh[2].y + 1);
        ctx.lineTo(qh[3].x - 1, qh[3].y + 1);
        ctx.closePath();
      }
    }
  }
  ctx.clip('nonzero');
  ctx.drawImage(mapImg, mx, my, mw, mh);
  ctx.restore();

  // E5 / F5 / H5 紅門僅保留乾淨深灰底座與純紅色 3D 立體正方體線框
  RED_GATES.forEach(([rr, rc]) => {
    fillPoly(getTileTopQuad(rr, rc, TILE_Z.red), '#232832', 'rgba(255, 77, 109, 0.52)', 1.2);
  });
}

function drawTile3D(r, c) {
  const tType = grid[r][c];
  const zTop = TILE_Z[tType];
  const pad = 0.032;
  const hasScene = Boolean(viewOpts.scene && FxAssets.imgs.jt83Map);
  if (hasScene && (tType === 'land' || tType === 'infra_land') && !viewOpts.coords && !((viewOpts.power || currentTool === 'PYLON' || currentTool === 'PUMP') && powerCoverage[r][c])) return;

  const t0 = project3D(c + pad, r + pad, zTop);
  const t1 = project3D(c + 1 - pad, r + pad, zTop);
  const t2 = project3D(c + 1 - pad, r + 1 - pad, zTop);
  const t3 = project3D(c + pad, r + 1 - pad, zTop);
  const b0 = project3D(c + pad, r + pad, 0);
  const b1 = project3D(c + 1 - pad, r + pad, 0);
  const b2 = project3D(c + 1 - pad, r + 1 - pad, 0);
  const b3 = project3D(c + pad, r + 1 - pad, 0);

  let topCol, frontCol, sideCol, edgeCol;
  if (hasScene) {
    if (tType === 'high') { topCol = 'rgba(255,244,225,0.03)'; frontCol = 'rgba(0,0,0,0)'; sideCol = 'rgba(0,0,0,0)'; edgeCol = currentTool !== 'INSPECT' ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.10)'; }
    else if (tType === 'ground') { topCol = 'rgba(255,255,255,0.01)'; frontCol = 'rgba(0,0,0,0)'; sideCol = 'rgba(0,0,0,0)'; edgeCol = currentTool !== 'INSPECT' ? 'rgba(180,224,255,0.28)' : 'rgba(180,224,255,0.07)'; }
    else if (tType === 'path') { topCol = null; frontCol = null; sideCol = null; edgeCol = null; }
    else if (tType === 'red' || tType === 'blue' || tType === 'portal_in' || tType === 'portal_out') { topCol = null; frontCol = null; sideCol = null; edgeCol = null; }
    else if (tType === 'infra_land') { topCol = null; frontCol = null; sideCol = null; edgeCol = (currentTool === 'PYLON' || currentTool === 'PUMP') ? 'rgba(250,204,21,0.22)' : 'rgba(255,255,255,0.06)'; }
    else { topCol = 'rgba(8,16,28,0.12)'; frontCol = 'rgba(0,0,0,0)'; sideCol = 'rgba(0,0,0,0)'; edgeCol = 'rgba(0,245,212,0.08)'; }
  } else {
    if (tType === 'high') { topCol = '#d5e4f0'; frontCol = '#6c859e'; sideCol = '#4c647a'; edgeCol = 'rgba(255,255,255,0.72)'; }
    else if (tType === 'ground') { topCol = '#4b6178'; frontCol = '#2a3c4f'; sideCol = '#1e2c3b'; edgeCol = 'rgba(180,224,255,0.42)'; }
    else if (tType === 'infra_land') { topCol = '#686460'; frontCol = '#18212d'; sideCol = '#1c232e'; edgeCol = 'rgba(250,204,21,0.28)'; }
    else if (tType === 'path') { topCol = '#263547'; frontCol = '#162230'; sideCol = '#101a26'; edgeCol = 'rgba(100,150,195,0.28)'; }
    else if (tType === 'red') { topCol = '#3b1423'; frontCol = '#240b16'; sideCol = '#1c0811'; edgeCol = 'rgba(255,77,109,0.75)'; }
    else if (tType === 'blue') { topCol = '#0b344d'; frontCol = '#072236'; sideCol = '#051a2b'; edgeCol = 'rgba(0,245,212,0.8)'; }
    else if (tType === 'portal_in' || tType === 'portal_out') { topCol = '#071b30'; frontCol = '#041221'; sideCol = '#030d19'; edgeCol = 'rgba(0,187,249,0.65)'; }
    else { topCol = '#0b1829'; frontCol = '#060e1a'; sideCol = '#040a14'; edgeCol = 'rgba(0,245,212,0.14)'; }
  }

  if (!hasScene) {
    if (c < COLS / 2) fillPoly([t1, t2, b2, b1], sideCol);
    else fillPoly([t0, t3, b3, b0], sideCol);
    fillPoly([t3, t2, b2, b3], frontCol, 'rgba(0,0,0,0.28)', 0.8);
  }
  if (topCol || edgeCol) {
    fillPoly([t0, t1, t2, t3], topCol, edgeCol, (hasScene && currentTool === 'INSPECT') ? 0.7 : 1.1);
  }

  if (!hasScene && tType === 'high') {
    const ip = 0.14;
    fillPoly([
      project3D(c + ip, r + ip, zTop), project3D(c + 1 - ip, r + ip, zTop),
      project3D(c + 1 - ip, r + 1 - ip, zTop), project3D(c + ip, r + 1 - ip, zTop)
    ], 'rgba(255,255,255,0.22)', 'rgba(168,85,247,0.35)', 0.9);
  }

  if ((viewOpts.power || currentTool === 'PYLON' || currentTool === 'PUMP') && powerCoverage[r][c] && tType !== 'ocean') {
    fillPoly([t0, t1, t2, t3], 'rgba(250,204,21,0.13)', 'rgba(250,204,21,0.42)', 1.1);
  }

  if ((tType === 'portal_in' || tType === 'portal_out') && (!hasScene || viewOpts.routes || viewOpts.coords)) {
    const pInfo = portalMap.get(keyOf(r, c));
    const ctr = project3D(c + 0.5, r + 0.5, zTop + 0.02);
    const rad = ctr.scale * 0.28;
    const rot = animTime * (tType === 'portal_in' ? 2.6 : -2.6);
    ctx.save();
    ctx.translate(ctr.x, ctr.y); ctx.scale(1, 0.62); ctx.rotate(rot);
    ctx.strokeStyle = tType === 'portal_in' ? '#00bbf9' : '#00f5d4'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 1.4); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, rad * 0.58, Math.PI, Math.PI * 2.3); ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.font = `800 ${Math.max(8, ctr.scale * 0.17)}px monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = tType === 'portal_in' ? '#70e0ff' : '#00f5d4';
    ctx.fillText(`${pInfo.kind.toUpperCase()}${pInfo.id}`, ctr.x, ctr.y);
    ctx.restore();
  }

  if (viewOpts.coords && tType !== 'portal_in' && tType !== 'portal_out') {
    const ctr = project3D(c + 0.5, r + 0.5, zTop + 0.01);
    ctx.save();
    ctx.font = `700 ${Math.max(8, ctr.scale * 0.15)}px monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = tType === 'high' ? 'rgba(15,38,62,0.55)' : tType === 'land' ? 'rgba(138,180,214,0.24)' : 'rgba(235,248,255,0.52)';
    ctx.fillText(coordLabel(r, c), ctr.x, ctr.y);
    ctx.restore();
  }

  if (!hasScene && tType === 'red') drawGateWireframeCube(r, c, tType);
}

function drawGateWireframeCube(r, c, kind) {
  const z0 = TILE_Z[kind], p = 0.09;
  const bot = [project3D(c+p,r+p,z0), project3D(c+1-p,r+p,z0), project3D(c+1-p,r+1-p,z0), project3D(c+p,r+1-p,z0)];
  // 使用垂直等距高度生成端正立體正方體，避免 HIGH_UV_H 高倍率外推造成斜切歪斜
  const wTop = Math.hypot(bot[1].x - bot[0].x, bot[1].y - bot[0].y);
  const wBot = Math.hypot(bot[2].x - bot[3].x, bot[2].y - bot[3].y);
  const cubeH = (wTop + wBot) * 0.44;
  const top = bot.map(pt => ({ x: pt.x, y: pt.y - cubeH }));
  const col = kind === 'red' ? '#ff3b5c' : '#00f5d4';
  const fill = kind === 'red' ? 'rgba(255,59,92,0.14)' : 'rgba(0,187,249,0.16)';
  ctx.save();
  fillPoly([top[3], top[2], bot[2], bot[3]], fill);
  fillPoly([top[0], top[1], top[2], top[3]], fill);
  ctx.strokeStyle = col; ctx.lineWidth = kind === 'red' ? Math.max(1.6, 2.0 * cam.zoom) : 1.6;
  ctx.shadowBlur = 10; ctx.shadowColor = col;
  const drawLoop = (arr) => {
    ctx.beginPath(); ctx.moveTo(arr[0].x, arr[0].y);
    for (let i = 1; i < 4; i++) ctx.lineTo(arr[i].x, arr[i].y);
    ctx.closePath(); ctx.stroke();
  };
  drawLoop(bot); drawLoop(top);
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(bot[i].x, bot[i].y); ctx.lineTo(top[i].x, top[i].y); ctx.stroke(); }
  if (kind === 'blue') {
    const ctr = project3D(c + 0.5, r + 0.5, z0 + 0.52);
    const pulse = (Math.sin(animTime * 3.5 + c) + 1) * 0.5;
    ctx.beginPath(); ctx.arc(ctr.x, ctr.y, (4.5 + pulse * 2.5) * cam.zoom, 0, Math.PI * 2);
    ctx.fillStyle = '#00f5d4'; ctx.fill();
  }
  ctx.restore();
}

// 繪製荒蕪拉普蘭德「無序的謙卑」技能舞台背景（對齊 BV1EqsUzUENq 左側實戰畫面 & TT_whitw2 Prefab）
function drawOperatorSkillBackdrop(op, ctr, s) {
  const skIdx = op.activeSkill || 0;
  const pulse = (Math.sin(animTime * 4.8) + 1) * 0.5;
  const imgs = FxAssets.imgs;

  // 寒霜護盾穹頂 (任何擁有銀灰 S1 給予之 50% 護盾盾值的幹員皆顯示)
  if (op.shieldHp > 0 && imgs.svash2Shield) {
    ctx.save();
    if (imgs.svash2FrostRing) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.65 + pulse * 0.16;
      const rs = s * 1.44;
      ctx.drawImage(imgs.svash2FrostRing, ctr.x - rs * 0.5, ctr.y - rs * 0.25, rs, rs * 0.54);
    }
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.62 + pulse * 0.14;
    const ds = s * 1.38;
    ctx.drawImage(imgs.svash2Shield, ctr.x - ds * 0.5, ctr.y - ds * 0.80, ds, ds);
    ctx.restore();
  }

  const drawSvash2S3Aura = () => {
    // 腳下旋轉霜環 ＋ 雙層流動暴風雪渦霧 ＋ S3 手持發光湛藍長劍氣勁（銀灰本體與風雪之眼附身隊友皆顯示）
    if (imgs.svash2FrostRing) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.72 + pulse * 0.2;
      const rs = s * 1.72;
      ctx.drawImage(imgs.svash2FrostRing, ctr.x - rs * 0.5, ctr.y - rs * 0.26, rs, rs * 0.54);
      ctx.restore();
    }
    if (imgs.svash2S3Mist) {
      for (let layer = 0; layer < 2; layer++) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = layer === 0 ? (0.48 + pulse * 0.14) : (0.34 + pulse * 0.10);
        const mw = s * (layer === 0 ? 2.35 : 1.95);
        const mh = s * (layer === 0 ? 1.38 : 1.12);
        ctx.translate(ctr.x, ctr.y - s * (layer === 0 ? 0.34 : 0.48));
        ctx.rotate((layer === 0 ? 1 : -1) * Math.sin(animTime * 0.75 + layer) * 0.18);
        ctx.drawImage(imgs.svash2S3Mist, -mw * 0.5, -mh * 0.5, mw, mh);
        ctx.restore();
      }
    }
    if (imgs.svash2S3Blade) {
      const frame = Math.floor(animTime * 18) % 21;
      const col = frame % 7, row = Math.floor(frame / 7);
      const fw = imgs.svash2S3Blade.width / 7, fh = imgs.svash2S3Blade.height / 3;
      const bw = s * 0.68, bh = s * 1.50;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.88;
      ctx.drawImage(imgs.svash2S3Blade, col * fw, row * fh, fw, fh, ctr.x + (op.dir === 'LEFT' ? -s * 0.56 : s * 0.06), ctr.y - s * 1.36, bw, bh);
      ctx.restore();
    }
  };

  // 若此隊友正附著「風雪之眼」協同（銀灰 S3 期間），先在其周圍繪製雙層暴風雪渦霧＋湛藍劍氣
  if (!op.dying && op.hasEagleBuff) {
    drawSvash2S3Aura();
  }
  // 重岳【我無】5次變身後常駐淡金色武道菱印與花押氣場
  if (op.type === 'CHYUE' && op.s3Transformed && !op.dying) {
    if (imgs.chyueS3DiamondSeal) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.36 + pulse * 0.16;
      const ds = s * 1.95;
      ctx.drawImage(imgs.chyueS3DiamondSeal, ctr.x - ds * 0.5, ctr.y - ds * 0.30, ds, ds * 0.58);
      ctx.restore();
    }
  }

  // 濁心斯卡蒂【鼓舞】受惠隊友腳下星輝共鳴環
  if (!op.dying && op.inspireAtk > 0) {
    const skOp = getSkadi2Op();
    const isS3 = !!(skOp && skOp.activeSkill === 3);
    const auraImg = isS3 ? imgs.skadi2S3GoldenWave : imgs.skadi2S2PrismRing;
    if (auraImg) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.36 + pulse * 0.14;
      const asz = s * 1.38;
      ctx.drawImage(auraImg, ctr.x - asz * 0.5, ctr.y - asz * 0.25, asz, asz * 0.52);
      ctx.restore();
    }
  }

  // 濁心斯卡蒂（紅女爵 iteration#2）＆海嗣（遠古血親）專屬背後舞台特效
  if ((op.type === 'SKADI2' || op.type === 'SEABORN') && !op.dying) {
    const host = op.type === 'SKADI2' ? op : getSkadi2Op();
    const hSk = host ? (host.activeSkill || 0) : 0;
    const isSelf = op.type === 'SKADI2';
    const scaleBase = isSelf ? 1.0 : 0.82;

    // 常態／技能腳下星塵與柔霧
    if (imgs.skadi2StarField) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = hSk === 3 ? 0.52 : hSk === 2 ? 0.44 : 0.26;
      ctx.translate(ctr.x, ctr.y - s * 0.04);
      ctx.scale(1, 0.54);
      ctx.rotate(animTime * 0.25);
      const sf = s * 1.95 * scaleBase;
      ctx.drawImage(imgs.skadi2StarField, -sf * 0.5, -sf * 0.5, sf, sf);
      ctx.restore();
    }
    if (hSk === 0 || hSk === 1) {
      if (imgs.skadi2S1MistHalo) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = (hSk === 1 ? 0.72 : 0.32) + pulse * 0.12;
        const ms = s * (hSk === 1 ? 2.15 : 1.55) * scaleBase;
        ctx.drawImage(imgs.skadi2S1MistHalo, ctr.x - ms * 0.5, ctr.y - ms * 0.52, ms, ms * 0.85);
        ctx.restore();
      }
    } else if (hSk === 2) {
      // S2 同葬無光之願：擴散粉紫星環 ＋ 虹彩光弧 ＋ 背後綻放虹彩半透明蝶翼
      if (imgs.skadi2S2PrismRing) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.62 + pulse * 0.20;
        const rs = s * 2.25 * scaleBase;
        ctx.translate(ctr.x, ctr.y - s * 0.04);
        ctx.scale(1, 0.54);
        ctx.rotate(animTime * 0.55);
        ctx.drawImage(imgs.skadi2S2PrismRing, -rs * 0.5, -rs * 0.5, rs, rs);
        ctx.restore();
      }
      if (isSelf && imgs.skadi2RainbowArc) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.34 + pulse * 0.10;
        const arcSz = s * 2.15;
        ctx.translate(ctr.x, ctr.y - s * 0.52);
        ctx.rotate(animTime * 0.22);
        ctx.drawImage(imgs.skadi2RainbowArc, -arcSz * 0.5, -arcSz * 0.5, arcSz, arcSz);
        ctx.restore();
      }
      if (isSelf && imgs.skadi2Wings) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const wingPulse = 0.86 + 0.14 * Math.sin(animTime * 2.4);
        ctx.globalAlpha = 0.78 * wingPulse;
        const ww = s * 2.18;
        const wh = s * 1.98;
        const flap = 1.0 + Math.sin(animTime * 2.4) * 0.035;
        ctx.translate(ctr.x, ctr.y - s * 0.68);
        ctx.scale(flap, 1.0);
        ctx.drawImage(imgs.skadi2Wings, -ww * 0.5, -wh * 0.54, ww, wh);
        ctx.restore();
      }
    } else if (hSk === 3) {
      // S3 "潮涌，潮枯"：暖金珀色大範圍旋流波紋（與全域領域無縫銜接）
      if (imgs.skadi2S3GoldenWave) {
        for (let lyr = 0; lyr < 2; lyr++) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = lyr === 0 ? (0.58 + pulse * 0.14) : (0.42 + pulse * 0.12);
          const gs = s * (lyr === 0 ? 3.85 : 2.95) * scaleBase;
          ctx.translate(ctr.x, ctr.y - s * (lyr === 0 ? 0.04 : 0.24));
          ctx.scale(1, lyr === 0 ? 0.54 : 0.72);
          ctx.rotate((lyr === 0 ? 1 : -1.35) * animTime * 0.85);
          ctx.drawImage(imgs.skadi2S3GoldenWave, -gs * 0.5, -gs * 0.5, gs, gs);
          ctx.restore();
        }
      }
    }
    return;
  }

  if (!skIdx) return;

  ctx.save();
  if (op.type === 'WISDEL') {
    if (skIdx >= 2) {
      if (imgs.wdFlame) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.46 + pulse * 0.16;
        const back = op.dir === 'LEFT' ? 1 : -1;
        const fs = s * (skIdx === 3 ? 1.9 : 1.55);
        ctx.drawImage(imgs.wdFlame, ctr.x + back * s * 0.18 - fs * 0.5, ctr.y - fs * 0.92, fs, fs);
        ctx.restore();
      }
      if (imgs.wdSpeckles) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.55 + pulse * 0.2;
        const ps = s * 1.5;
        ctx.drawImage(imgs.wdSpeckles, ctr.x - ps * 0.5, ctr.y - ps * 0.95, ps, ps);
        ctx.restore();
      }
    }
    if (skIdx === 3 && imgs.wdStarWhite2) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.42 + pulse * 0.18;
      const ws = s * 1.35;
      ctx.translate(ctr.x, ctr.y - s * 0.7);
      ctx.rotate(animTime * 0.6);
      ctx.drawImage(imgs.wdStarWhite2, -ws * 0.5, -ws * 0.5, ws, ws);
      ctx.restore();
    }
    ctx.restore();
    return;
  }
  if (op.type === 'YU') {
    if (skIdx === 1) {
      if (imgs.yuS1InkFlame) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.42 + pulse * 0.14;
        const fs = s * 1.68;
        ctx.drawImage(imgs.yuS1InkFlame, ctr.x - fs * 0.5, ctr.y - fs * 0.42, fs, fs * 0.72);
        ctx.restore();
      }
      if (imgs.yuS1VermFlame) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.52 + pulse * 0.18;
        const vs = s * 1.48;
        ctx.translate(ctr.x, ctr.y - s * 0.25);
        ctx.rotate(Math.sin(animTime * 2.2) * 0.10);
        ctx.drawImage(imgs.yuS1VermFlame, -vs * 0.5, -vs * 0.5, vs, vs * 0.78);
        ctx.restore();
      }
    } else if (skIdx === 2) {
      if ((op.yuS2CastFxTimer || 0) > 0) {
        const s2Fade = Math.min(1, op.yuS2CastFxTimer / 0.45);
        if (imgs.yuS2JadeSwirl) {
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = (0.72 + pulse * 0.14) * s2Fade;
          const sw = s * 2.35;
          ctx.translate(ctr.x, ctr.y + s * 0.04);
          ctx.scale(1, 0.54);
          ctx.rotate(animTime * 1.65);
          ctx.drawImage(imgs.yuS2JadeSwirl, -sw * 0.5, -sw * 0.5, sw, sw);
          ctx.restore();
        }
        if (imgs.yuPlumWreath) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.55 * s2Fade;
          const pw = s * 2.05;
          ctx.translate(ctr.x, ctr.y + s * 0.02);
          ctx.scale(1, 0.54);
          ctx.rotate(-animTime * 1.15);
          ctx.drawImage(imgs.yuPlumWreath, -pw * 0.5, -pw * 0.5, pw, pw);
          ctx.restore();
        }
      }
    } else if (skIdx === 3) {
      const tInkFrame = getYuJadeSprite(imgs.yuInkFrame, 'yuInkFrame_jade', [13, 148, 136], [153, 246, 228]);
      const tMoonGate = getYuJadeSprite(imgs.yuMoonGate, 'yuMoonGate_jade', [6, 182, 212], [167, 243, 208]);
      const tCloudPuffs = getYuJadeSprite(imgs.yuCloudPuffs, 'yuCloudPuffs_jade', [45, 212, 191], [153, 246, 228]);
      if (tInkFrame) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.58 + pulse * 0.10;
        const fw = s * 2.05;
        ctx.drawImage(tInkFrame, ctr.x - fw * 0.5, ctr.y - fw * 0.88, fw, fw);
        ctx.restore();
      }
      if (tMoonGate) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.88 + pulse * 0.10;
        const mw = s * 2.15;
        const mh = mw * (tMoonGate.height / tMoonGate.width);
        ctx.drawImage(tMoonGate, ctr.x - mw * 0.5, ctr.y - mh * 0.78, mw, mh);
        ctx.restore();
      }
      if (tCloudPuffs) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.72 + pulse * 0.12;
        const cw = s * 1.80;
        const ch = cw * (tCloudPuffs.height / tCloudPuffs.width);
        ctx.drawImage(tCloudPuffs, ctr.x - cw * 0.5, ctr.y - ch * 0.25, cw, ch);
        ctx.restore();
      }
    }
    ctx.restore();
    return;
  }
  if (op.type === 'KALTS2') {
    if (skIdx === 2) {
      if (imgs.kalts2FlowRed) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.52 + pulse * 0.14;
        const rs = s * 1.55;
        ctx.drawImage(imgs.kalts2FlowRed, ctr.x - rs * 0.5, ctr.y - rs * 0.30, rs, rs * 0.62);
        ctx.restore();
      }
      if (imgs.kalts2VortexRed) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.72 + pulse * 0.16;
        const vs = s * 1.35;
        ctx.translate(ctr.x, ctr.y - s * 0.25);
        ctx.rotate(animTime * 2.2);
        ctx.drawImage(imgs.kalts2VortexRed, -vs * 0.5, -vs * 0.5, vs, vs);
        ctx.restore();
      }
    } else {
      // 凱爾希 S1 / S3：僅保留極簡地面微光，不畫任何荒蕪拉普蘭德背後特效
      const radScale = skIdx === 3 ? 0.44 : 0.64;
      const rg = ctx.createRadialGradient(ctr.x, ctr.y + s * 0.04, s * 0.04, ctr.x, ctr.y + s * 0.04, s * (skIdx === 3 ? 0.46 : 0.68));
      rg.addColorStop(0, skIdx === 3 ? 'rgba(110, 231, 183, 0.14)' : 'rgba(52, 211, 153, 0.24)');
      rg.addColorStop(0.6, skIdx === 3 ? 'rgba(16, 185, 129, 0.04)' : 'rgba(16, 185, 129, 0.12)');
      rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.ellipse(ctr.x, ctr.y + s * 0.04, s * radScale, s * radScale * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    return;
  } else if (op.type === 'SVASH2') {
    const glowCol = skIdx === 3 ? 'rgba(130, 185, 255, 0.58)' : skIdx === 1 ? 'rgba(95, 185, 255, 0.45)' : 'rgba(140, 210, 255, 0.48)';
    const grad = ctx.createRadialGradient(ctr.x, ctr.y + s * 0.04, s * 0.05, ctr.x, ctr.y + s * 0.04, s * (skIdx === 3 ? 1.25 : 0.85));
    grad.addColorStop(0, glowCol);
    grad.addColorStop(0.55, skIdx === 3 ? 'rgba(96, 165, 250, 0.30)' : 'rgba(56, 189, 248, 0.16)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(ctr.x, ctr.y + s * 0.04, s * 1.15, s * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    if (skIdx === 3) {
      drawSvash2S3Aura();
    }
    ctx.restore();
    return;
  }

  if (op.type === 'TEXAS2') {
    // 幽蘭秘辛：乾淨深靛地面暗霧＋S3 頭頂金彎月（移除過曝 lighter 地面光柱避免光汙染）
    if (imgs.texas3VioletMist) {
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.28 + pulse * 0.08;
      const mw = s * (skIdx >= 2 ? 1.55 : 1.32);
      const mh = mw * 0.52;
      ctx.translate(ctr.x, ctr.y - s * 0.05);
      ctx.rotate(Math.sin(animTime * 0.7) * 0.08);
      ctx.drawImage(imgs.texas3VioletMist, -mw * 0.5, -mh * 0.5, mw, mh);
      ctx.restore();
    }

    if (skIdx === 1) {
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.75;
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.85)';
      ctx.lineWidth = 1.8 * cam.zoom;
      ctx.beginPath();
      ctx.ellipse(ctr.x, ctr.y - s * 0.22, s * 0.74, s * 0.40, -0.12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // S3 劍雨滂沱：金色雙彎月懸浮頭頂後側（對應 BV1nKSZYfEDQ 00:58-01:22 右側幽蘭秘辛）
    if (skIdx === 3 && imgs.texas3Crescent) {
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      const cw = s * 0.92;
      const ch = cw * (imgs.texas3Crescent.height / imgs.texas3Crescent.width);
      const bob = Math.sin(animTime * 2.8) * s * 0.04;
      ctx.globalAlpha = 0.92 + pulse * 0.08;
      ctx.shadowBlur = 10; ctx.shadowColor = '#f59e0b';
      ctx.drawImage(imgs.texas3Crescent, ctr.x - cw * 0.5, ctr.y - s * 1.18 + bob - ch * 0.5, cw, ch);
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  // 1. 腳底溫暖香檳金光池
  ctx.globalCompositeOperation = 'lighter';
  const poolRad = skIdx === 3 ? 1.02 : skIdx === 2 ? 0.78 : 0.72;
  const grad = ctx.createRadialGradient(ctr.x, ctr.y + s * 0.04, s * 0.05, ctr.x, ctr.y + s * 0.04, s * poolRad);
  grad.addColorStop(0, skIdx === 3 ? 'rgba(255, 238, 188, 0.72)' : 'rgba(255, 224, 150, 0.45)');
  grad.addColorStop(0.5, skIdx === 3 ? 'rgba(255, 198, 102, 0.36)' : 'rgba(196, 150, 255, 0.18)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(ctr.x, ctr.y + s * 0.04, s * poolRad, s * poolRad * 0.52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  // S1 專屬：雙層金色軌道圓環光暈環繞角色 + 一枚小古銅金幣繞環旋轉 (BV1EqsUzUENq 00:39)
  if (skIdx === 1) {
    const ringR = s * 0.92;
    ctx.save();
    ctx.translate(ctr.x, ctr.y - s * 0.34);
    ctx.rotate(-0.18);
    ctx.strokeStyle = 'rgba(74, 58, 88, 0.72)';
    ctx.lineWidth = 4.2 * cam.zoom;
    ctx.beginPath();
    ctx.ellipse(0, 0, ringR, ringR * 0.72, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(255, 212, 130, 0.88)';
    ctx.lineWidth = 2.0 * cam.zoom;
    ctx.shadowBlur = 10; ctx.shadowColor = '#ffd166';
    ctx.beginPath();
    ctx.ellipse(0, 0, ringR * 0.96, ringR * 0.69, 0, animTime * 2.2, animTime * 2.2 + Math.PI * 1.45);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 240, 200, 0.75)';
    ctx.lineWidth = 1.4 * cam.zoom;
    ctx.beginPath();
    ctx.ellipse(0, 0, ringR * 1.05, ringR * 0.76, 0, -animTime * 1.8, -animTime * 1.8 + Math.PI * 1.15);
    ctx.stroke();

    // 環上小旋轉金幣（官方 coin_01 小比例）
    if (imgs.coin) {
      const ca = animTime * 2.6;
      const cx = Math.cos(ca) * ringR * 0.98;
      const cy = Math.sin(ca) * ringR * 0.71;
      const cs = s * 0.16;
      ctx.drawImage(imgs.coin, 0, imgs.coin.height * 0.48, imgs.coin.width * 0.5, imgs.coin.height * 0.52, cx - cs * 0.5, cy - cs * 0.5, cs, cs);
    }
    ctx.restore();
  }

  // 2. S3 終幕·浩劫專屬：金色／古銅立體結晶光柱 + 暖金舞台燈海 (BV1EqsUzUENq 01:13-01:33)
  if (skIdx === 3 && imgs.spires) {
    const spW = s * 2.45;
    const spH = s * 2.15;
    const spX = ctr.x - spW * 0.52;
    const spY = ctr.y - spH * 0.82;
    ctx.globalAlpha = 0.88;
    ctx.drawImage(imgs.spires, spX, spY, spW, spH);
    if (imgs.spireRim) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.72 + pulse * 0.25;
      ctx.drawImage(imgs.spireRim, spX, spY, spW, spH);
      ctx.globalCompositeOperation = 'source-over';
    }
    // S3 角色身邊兩枚緩慢旋轉小銅金圓環金幣 (01:25)
    if (imgs.coin) {
      ctx.globalCompositeOperation = 'lighter';
      for (let ci = 0; ci < 2; ci++) {
        const a = animTime * 1.9 + ci * Math.PI;
        const cs = s * 0.14;
        const cx = ctr.x + Math.cos(a) * s * 0.58;
        const cy = ctr.y - s * 0.55 + Math.sin(a * 1.3) * s * 0.16;
        ctx.drawImage(imgs.coin, 0, imgs.coin.height * 0.48, imgs.coin.width * 0.5, imgs.coin.height * 0.52, cx - cs * 0.5, cy - cs * 0.5, cs, cs);
      }
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  // 3. 官方金色舞台星光燈海（bokeh）
  if (imgs.bokeh) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = skIdx === 3 ? (0.70 + pulse * 0.22) : skIdx === 2 ? (0.50 + pulse * 0.18) : 0.35;
    const bSize = s * (skIdx === 3 ? 2.35 : skIdx === 2 ? 1.75 : 1.35);
    ctx.drawImage(imgs.bokeh, ctr.x - bSize * 0.5, ctr.y - bSize * 0.80, bSize, bSize);
    ctx.globalCompositeOperation = 'source-over';
  }

  // 4. S2 兩側白金翼狀光束 / S3 三束金色舞台光束
  if (skIdx >= 2 && imgs.beam) {
    ctx.globalCompositeOperation = 'lighter';
    const beamCount = skIdx === 3 ? 3 : 2;
    for (let i = 0; i < beamCount; i++) {
      const sway = skIdx === 2 ? (i === 0 ? -0.78 : 0.78) : ((i - 1) * 0.40 + Math.sin(animTime * (1.8 + i * 0.5) + i * 2.1) * 0.14);
      ctx.save();
      ctx.translate(ctr.x + (i - (beamCount - 1) / 2) * s * (skIdx === 2 ? 0.38 : 0.28), ctr.y - s * (skIdx === 2 ? 0.18 : -0.04));
      ctx.rotate(-Math.PI * 0.5 + sway);
      ctx.globalAlpha = skIdx === 3 ? 0.56 : 0.62;
      const bw = s * (skIdx === 3 ? 2.9 : 1.8);
      const bh = s * (skIdx === 3 ? 1.35 : 0.95);
      ctx.drawImage(imgs.beam, -s * 0.12, -bh * 0.5, bw, bh);
      ctx.restore();
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  ctx.restore();
}

// 繪製荒蕪拉普蘭德（Spine 3.8 正/背面 + 技能舞台背景）
// 魂靈之影（token_10035_wisdel_wward_sale#14）繪製
function drawWisdelShadow(sh) {
  const z0 = TILE_Z[grid[sh.r][sh.c]];
  const ctr = project3D(sh.c + 0.5, sh.r + 0.5, z0 + 0.04);
  const s = ctr.scale;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(ctr.x, ctr.y + s * 0.03, s * 0.30, s * 0.15, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fill();
  ctx.globalCompositeOperation = 'lighter';
  const gg = ctx.createRadialGradient(ctr.x, ctr.y, s * 0.03, ctr.x, ctr.y, s * 0.46);
  gg.addColorStop(0, 'rgba(251,113,133,0.40)');
  gg.addColorStop(1, 'rgba(251,113,133,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.ellipse(ctr.x, ctr.y, s * 0.46, s * 0.23, 0, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  if (SpineEngine.ready && sh.inst) {
    const off = SpineEngine.renderToOffscreen(sh.inst, sh.hitFlash || 0);
    if (off) {
      const ds = s * 2.25;
      ctx.drawImage(off, ctr.x - ds * 0.5, ctr.y - ds * (1 - 120 / 680) + s * 0.05, ds, ds);
    }
  }
  const bw = s * 0.36, bh = Math.max(2, s * 0.03);
  ctx.fillStyle = 'rgba(2, 6, 18, 0.85)';
  ctx.fillRect(ctr.x - bw / 2 - 1, ctr.y + s * 0.16 - 1, bw + 2, bh + 2);
  ctx.fillStyle = sh.sp >= 5 ? '#fde047' : '#fb7185';
  ctx.fillRect(ctr.x - bw / 2, ctr.y + s * 0.16, bw * Math.max(0, Math.min(1, sh.sp / 5)), bh);
  ctx.restore();
}

function drawOperator(op, alpha = 1.0) {
  const z0 = TILE_Z[grid[op.r][op.c]];
  const isKal = op.type === 'KALTS2';
  const hoverZ = isKal ? (z0 + 0.44 + Math.sin(animTime * 2.8) * 0.04) : (z0 + 0.04);
  const groundCtr = project3D(op.c + 0.5, op.r + 0.5, z0 + 0.04);
  const ctr = project3D(op.c + 0.5, op.r + 0.5, hoverZ);
  const s = ctr.scale;

  ctx.save();
  ctx.globalAlpha = alpha;

  // 凱爾希·思衡托【起飛】高台地面綠色晶紋菱形指示環 + 陰影
  if (isKal) {
    const imgs = FxAssets.imgs;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(groundCtr.x, groundCtr.y + groundCtr.scale * 0.03, groundCtr.scale * 0.30, groundCtr.scale * 0.15, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
    ctx.fill();
    if (imgs.kalts2Diamond && op.activeSkill !== 3) {
      ctx.translate(groundCtr.x, groundCtr.y + groundCtr.scale * 0.02);
      ctx.scale(1, 0.52);
      ctx.rotate(animTime * 0.85);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha * (0.76 + 0.16 * Math.sin(animTime * 3.5));
      const ds = groundCtr.scale * 0.96;
      ctx.drawImage(imgs.kalts2Diamond, -ds * 0.5, -ds * 0.5, ds, ds);
    }
    ctx.restore();
  }

  // 先畫背後技能舞台特效（尖刺皇冠、聚光燈、星光燈海 / 凱爾希翡翠晶光）
  if (alpha === 1.0) {
    drawOperatorSkillBackdrop(op, ctr, s);
  }

  // 腳底陰影
  if (!isKal) {
    ctx.beginPath();
    ctx.ellipse(ctr.x, ctr.y + s * 0.03, s * 0.28, s * 0.14, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fill();
  }

  // 朝向指示微光箭頭
  const dirVec = { UP:[0,-0.40], DOWN:[0,0.40], LEFT:[-0.40,0], RIGHT:[0.40,0] }[op.dir];
  const aimPt = project3D(op.c + 0.5 + dirVec[0], op.r + 0.5 + dirVec[1], z0 + 0.05);
  ctx.beginPath(); ctx.moveTo(ctr.x, ctr.y); ctx.lineTo(aimPt.x, aimPt.y);
  ctx.strokeStyle = op.dir === 'UP' ? '#00f5d4' : '#d8b4fe'; ctx.lineWidth = 2.0; ctx.stroke();

  // Spine 3.8 正/背面合成（依實機明日方舟人物/格子約 1:1 比例縮放）
  let drewSpine = false;
  if (SpineEngine.ready) {
    if (!op.spineInst) op.spineInst = SpineEngine.createInstance(op.dir, true, op.type);
    const offCanvas = SpineEngine.renderToOffscreen(op.spineInst, op.hitFlash || 0);
    if (offCanvas) {
      const drawSize = s * 2.02;
      const footRatioY = 1 - (120 / 680);
      ctx.drawImage(offCanvas, ctr.x - drawSize * 0.5, ctr.y - drawSize * footRatioY + s * 0.05, drawSize, drawSize);
      drewSpine = true;
    }
  }

  if (!drewSpine) {
    const top = project3D(op.c + 0.5, op.r + 0.5, z0 + 0.65);
    ctx.fillStyle = '#1b1033'; ctx.strokeStyle = '#d8b4fe'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(top.x - s * 0.24, top.y, s * 0.48, ctr.y - top.y, 6);
    ctx.fill(); ctx.stroke();
  }

  // 若此隊友身上附著銀灰 S3 的「風雪之眼」老鷹，繪製於肩側並附帶發光瞄準菱星
  if (alpha === 1.0 && !op.dying && op.hasEagleBuff) {
    const imgs = FxAssets.imgs;
    const bobY = Math.sin(animTime * 3.2) * s * 0.04;
    const ex = ctr.x + (op.dir === 'LEFT' ? s * 0.42 : -s * 0.42);
    const ey = ctr.y - s * 0.72 + bobY;
    ctx.save();
    if (imgs.svash2StarFlare) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.72 + 0.22 * Math.sin(animTime * 5);
      const fsz = s * 0.65;
      ctx.drawImage(imgs.svash2StarFlare, ex - fsz * 0.5, ey - fsz * 0.5, fsz, fsz);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1.0;
    }
    ctx.translate(ex, ey);
    if (op.dir === 'LEFT') ctx.scale(-1, 1);
    const isFlap = (op.eagleFlyTimer || 0) > 0;
    const eSz = s * (isFlap ? 1.05 : 0.88);
    if (isFlap && imgs.svash2EagleFly) {
      const frame = Math.floor(animTime * 16) % 15;
      const col = frame % 4, row = Math.floor(frame / 4);
      const fw = imgs.svash2EagleFly.width / 4, fh = imgs.svash2EagleFly.height / 4;
      ctx.drawImage(imgs.svash2EagleFly, col * fw, row * fh, fw, fh, -eSz * 0.5, -eSz * 0.5, eSz, eSz);
    } else if (imgs.svash2EagleSit) {
      const frame = Math.floor(animTime * 12) % 20;
      const col = frame % 4, row = Math.floor(frame / 4);
      const fw = imgs.svash2EagleSit.width / 4, fh = imgs.svash2EagleSit.height / 5;
      ctx.drawImage(imgs.svash2EagleSit, col * fw, row * fh, fw, fh, -eSz * 0.5, -eSz * 0.44, eSz, eSz * 0.86);
    }
    ctx.restore();
  }

  // 若幹員正在承受黑蛇火雨「灼燒」，疊加官方垂直橘紅烈焰光柱 (fire_13.png)
  if (alpha === 1.0 && !op.dying && (op.fireBurnTimer || 0) > 0) {
    const imgs = FxAssets.imgs;
    const bFade = Math.min(1, op.fireBurnTimer * 1.6);
    if (imgs.firePillarSheet) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.74 * bFade;
      const fIdx = Math.floor(animTime * 18 + (op.r * 5 + op.c * 3)) % 16;
      const col = fIdx % 4, row = Math.floor(fIdx / 4);
      const fw = imgs.firePillarSheet.width / 4, fh = imgs.firePillarSheet.height / 4;
      const pw = s * 0.92, ph = s * 1.35;
      ctx.drawImage(imgs.firePillarSheet, col * fw, row * fh, fw, fh, ctr.x - pw * 0.5, ctr.y - ph * 0.86, pw, ph);
      ctx.restore();
    }
  }

  // 腳底明日方舟雙層血條 (HP) + 技力條 (SP) + 護盾指示（召喚物海嗣顯示剩餘持續時間）
  if (alpha === 1.0 && !op.dying) {
    const bw = s * 0.62, bh = 4, spH = 2.6;
    const bx = ctr.x - bw / 2;
    const by = ctr.y + s * 0.16;
    if (op.isSummon) {
      const maxD = op.defObj.duration || 25;
      const ratio = Math.max(0, Math.min(1, (op.seabornTimer ?? maxD) / maxD));
      ctx.fillStyle = 'rgba(2, 6, 18, 0.88)';
      ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
      ctx.fillStyle = '#fb7185';
      ctx.fillRect(bx, by, bw * ratio, bh);
    } else {
    // HP 底框與條
    ctx.fillStyle = 'rgba(2, 6, 18, 0.88)';
    ctx.fillRect(bx - 1, by - 1, bw + 2, bh + spH + 3);
    ctx.fillStyle = op.hp / op.maxHp > 0.35 ? '#3b82f6' : '#ff4d6d';
    if (op.hp / op.maxHp > 0.35) ctx.fillStyle = '#06d6a0';
    ctx.fillRect(bx, by, bw * Math.max(0, Math.min(1, op.hp / op.maxHp)), bh);
    if (op.shieldHp > 0) {
      const sbw = bw * Math.min(1, op.shieldHp / op.maxHp);
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(bx, by, sbw, 2.2);
    }

    // 明日方舟風格 SP 技力條（位於 HP 條正下方：綠/青條充能，發動期間金色消耗）
    const eqSk = op.defObj.skills[op.equippedSkill || 3];
    const spy = by + bh + 1.5;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
    ctx.fillRect(bx, spy, bw, spH);
    if (op.activeSkill && op.defObj.skills[op.activeSkill] && op.defObj.skills[op.activeSkill].maxAmmo) {
      const maxA = op.defObj.skills[op.activeSkill].maxAmmo;
      const curA = Math.max(0, op.s2Ammo ?? maxA);
      ctx.fillStyle = '#fb7185';
      ctx.fillRect(bx, spy, bw * (curA / maxA), spH);
    } else if (op.activeSkill && op.defObj.skills[op.activeSkill] && op.defObj.skills[op.activeSkill].duration > 0) {
      const dur = op.defObj.skills[op.activeSkill].duration;
      const isInf = dur >= 10000;
      if (op.type === 'WISDEL' && op.activeSkill === 2) {
        const half = dur * 0.5;
        const over = !!op.wdOverload || op.skillTimer <= half;
        const ratio = over ? Math.max(0, Math.min(1, op.skillTimer / half)) : Math.max(0, Math.min(1, (op.skillTimer - half) / half));
        ctx.fillStyle = over ? '#ef4444' : '#fbbf24';
        ctx.fillRect(bx, spy, bw * ratio, spH);
      } else {
        const ratio = isInf ? 1 : Math.max(0, Math.min(1, op.skillTimer / dur));
        ctx.fillStyle = isInf ? '#e879f9' : '#fbbf24';
        ctx.fillRect(bx, spy, bw * ratio, spH);
      }
    } else if (eqSk) {
      const spCost = Math.max(1, eqSk.spCost || 30);
      const ratio = Math.max(0, Math.min(1, (op.sp || 0) / spCost));
      const isReady = (op.sp || 0) >= spCost;
      ctx.fillStyle = isReady ? '#fde047' : '#9ed92b';
      ctx.fillRect(bx, spy, bw * ratio, spH);
    }
    }
  }
  ctx.restore();
}

function drawSingleEagleDrone(op, d) {
  if (!op || op.dying) return;
  const imgs = FxAssets.imgs;
  const pt = project3D(d.c + 0.5, d.r + 0.5, d.z);
  const s = pt.scale;
  ctx.save();
  if (d.isFlying && d.trail.length > 2) {
    ctx.beginPath();
    for (let i = 0; i < d.trail.length; i++) {
      const tp = project3D(d.trail[i].c + 0.5, d.trail[i].r + 0.5, d.trail[i].z);
      if (i === 0) ctx.moveTo(tp.x, tp.y); else ctx.lineTo(tp.x, tp.y);
    }
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.72)';
    ctx.lineWidth = 4.5 * cam.zoom;
    ctx.lineCap = 'round';
    ctx.shadowBlur = 10; ctx.shadowColor = '#38bdf8';
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  const flyImg = imgs.svash2EagleFly;
  const sitImg = imgs.svash2EagleSit;
  const drawSz = s * (d.isFlying ? 1.15 : 0.92);
  ctx.translate(pt.x, pt.y);
  if (d.facingLeft) ctx.scale(-1, 1);
  if (d.isFlying && flyImg) {
    const frame = Math.floor(animTime * 16) % 15;
    const col = frame % 4, row = Math.floor(frame / 4);
    const fw = flyImg.width / 4, fh = flyImg.height / 4;
    ctx.drawImage(flyImg, col * fw, row * fh, fw, fh, -drawSz * 0.5, -drawSz * 0.5, drawSz, drawSz);
  } else if (sitImg) {
    const frame = Math.floor(animTime * 12) % 20;
    const col = frame % 4, row = Math.floor(frame / 4);
    const fw = sitImg.width / 4, fh = sitImg.height / 5;
    const hSz = drawSz * 0.85;
    ctx.drawImage(sitImg, col * fw, row * fh, fw, fh, -drawSz * 0.5, -hSz * 0.5, drawSz, hSz);
  }
  ctx.restore();
}

// 繪製單隻純 2D 黑金禮帽暗狼召喚物（與角色進行前後深度排序，實現真正繞身旋轉）
function drawSingleWolfDrone(op, d) {
  if (!op || op.dying) return;
  const skIdx = op.activeSkill || 0;
  const imgs = FxAssets.imgs;
  const pt = project3D(d.c + 0.5, d.r + 0.5, d.z);
  const s = pt.scale;

  ctx.save();
  // 1. 流星拖尾：出擊時玫瑰金／琥珀流光（BV1EqsUzUENq 01:29），平時暗紫×香檳金
  const isLunge = Boolean((d.targetEnemy && d.dashTimer > 0) || (d.showcasePt && d.dashTimer > 0));
  if (d.trail.length > 2) {
    ctx.beginPath();
    for (let i = 0; i < d.trail.length; i++) {
      const tp = project3D(d.trail[i].c + 0.5, d.trail[i].r + 0.5, d.trail[i].z);
      if (i === 0) ctx.moveTo(tp.x, tp.y); else ctx.lineTo(tp.x, tp.y);
    }
    ctx.strokeStyle = isLunge ? 'rgba(217, 119, 87, 0.72)' : 'rgba(99, 68, 168, 0.68)';
    ctx.lineWidth = (skIdx >= 2 ? 7.0 : 4.6) * cam.zoom;
    ctx.lineCap = 'round';
    ctx.shadowBlur = 12;
    ctx.shadowColor = isLunge ? '#f4a282' : '#7c3aed';
    ctx.stroke();

    ctx.strokeStyle = isLunge ? 'rgba(255, 224, 178, 0.94)' : 'rgba(255, 209, 102, 0.78)';
    ctx.lineWidth = (skIdx >= 2 ? 2.4 : 1.6) * cam.zoom;
    ctx.shadowBlur = 8;
    ctx.shadowColor = '#ffd166';
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  // 2. 暖金×星光結晶光暈
  const rad = s * (skIdx === 3 ? 0.34 : 0.28);
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(pt.x, pt.y, 2, pt.x, pt.y, rad * 1.9);
  g.addColorStop(0, isLunge ? 'rgba(255, 212, 165, 0.78)' : (skIdx >= 2 ? 'rgba(205, 238, 255, 0.55)' : 'rgba(255, 209, 102, 0.45)'));
  g.addColorStop(0.55, isLunge ? 'rgba(217, 119, 87, 0.35)' : 'rgba(139, 92, 246, 0.26)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(pt.x, pt.y, rad * 1.9, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  // 3. 純 2D 官方黑金禮帽暗狼側臉精靈圖（依繞行切線方向左右翻轉，不 3D 翻轉）
  if (imgs.wolf2d) {
    const depthScale = d.r >= op.r ? 1.04 : 0.92;
    const drawSz = s * (skIdx === 3 ? 0.94 : 0.82) * depthScale;
    const tilt = Math.sin(animTime * 4.2 + d.idx * 1.4) * 0.06;
    ctx.save();
    ctx.translate(pt.x, pt.y);
    if (d.facingLeft) ctx.scale(-1, 1);
    ctx.rotate(tilt);
    ctx.drawImage(imgs.wolf2d, -drawSz * 0.5, -drawSz * 0.5, drawSz, drawSz);
    ctx.restore();
  }

  ctx.restore();
}

function drawEnemy(e) {
  if (e.hidden) return;
  const rr = Math.min(ROWS - 1, Math.max(0, Math.round(e.r)));
  const cc = Math.min(COLS - 1, Math.max(0, Math.round(e.c)));
  const z0 = TILE_Z[grid[rr][cc]];
  const def = ENEMY_DEFS[e.type];
  const liftZ = (e.levitateTimer > 0 && !def.boss) ? 0.44 * Math.min(1, e.levitateTimer * 2) : 0;
  const ctr = project3D(e.c + 0.5, e.r + 0.5, z0 + 0.14 + liftZ);
  const rad = (def.radius / 66) * ctr.scale;
  const s = ctr.scale;
  const imgs = FxAssets.imgs;

  ctx.save();
  if (e.dying) ctx.globalAlpha = Math.max(0.15, Math.min(1, (e.dieTimer || 0) / (def.boss ? 1.0 : 0.42)));

  ctx.beginPath();
  ctx.ellipse(ctr.x, ctr.y + s * 0.04, s * (def.boss ? 0.44 : 0.28), s * (def.boss ? 0.20 : 0.13), 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.52)';
  ctx.fill();

  if (def.boss) {
    const p = (Math.sin(animTime * 4) + 1) * 0.5;
    const invincActive = !e.reviving && !e.dying && !(e.phase2DieDelay > 0) && (e.invincibleTimer || 0) > 0;
    ctx.beginPath();
    ctx.ellipse(ctr.x, ctr.y + s * 0.03, s * (0.54 + p * 0.08), s * (0.25 + p * 0.04), 0, 0, Math.PI * 2);
    ctx.strokeStyle = e.reviving ? 'rgba(251, 146, 60, 0.96)' : invincActive ? 'rgba(251, 191, 36, 0.95)' : (e.phase === 2 ? 'rgba(255, 68, 102, 0.92)' : 'rgba(255, 42, 95, 0.80)');
    ctx.lineWidth = (e.reviving || invincActive) ? 2.8 : 2.1;
    ctx.stroke();

    // 不死的黑蛇重生復活動畫或切換回黑蛇形態 15 秒無敵盾環
    if (e.reviving || invincActive) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      if (imgs.bsnakeRing) {
        const rs = s * ((e.reviving ? 1.85 : 1.65) + Math.sin(animTime * 6) * 0.14);
        ctx.save();
        ctx.translate(ctr.x, ctr.y);
        ctx.scale(1, 0.55);
        ctx.rotate(animTime * (e.reviving ? 2.2 : 1.6));
        ctx.globalAlpha = e.reviving ? 0.85 : 0.45;
        ctx.drawImage(imgs.bsnakeRing, -rs * 0.5, -rs * 0.5, rs, rs);
        ctx.restore();
      }
      if (e.reviving && imgs.bsnakeRebornAura) {
        const as = s * (2.52 + Math.sin(animTime * 8) * 0.12);
        ctx.globalAlpha = 0.65 + 0.22 * Math.sin(animTime * 10);
        ctx.drawImage(imgs.bsnakeRebornAura, ctr.x - as * 0.5, ctr.y - as * 0.82, as, as);
      }
      ctx.restore();
    }
  }

  // 優先渲染真實 Spine 3.8 敵軍骨骼動畫模型
  let drewSpine = false;
  if (SpineEngine.ready) {
    if (!e.spineInst) e.spineInst = SpineEngine.createEnemyInstance(e.type);
    const offCanvas = e.spineInst ? SpineEngine.renderToOffscreen(e.spineInst, e.hitFlash || 0) : null;
    if (offCanvas) {
      const mult = def.boss ? 2.48 : def.elite ? 1.98 : e.type === 'enemy_1110_uamord' ? 1.92 : 1.72;
      const drawSize = s * mult;
      const footRatioY = 1 - (120 / 680);
      ctx.drawImage(offCanvas, ctr.x - drawSize * 0.5, ctr.y - drawSize * footRatioY + s * 0.06, drawSize, drawSize);
      drewSpine = true;
    }
  }

  if (!drewSpine) {
    ctx.beginPath();
    ctx.arc(ctr.x, ctr.y - rad * 0.4, rad, 0, Math.PI * 2);
    ctx.fillStyle = e.hitFlash > 0 ? '#ff5268' : def.color;
    ctx.shadowBlur = def.boss ? 18 : 8; ctx.shadowColor = def.color;
    ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = '#020612'; ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.font = `900 ${Math.max(8, rad * 0.8)}px monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#020612';
    ctx.fillText(def.boss ? '蛇' : e.type === 'enemy_1111_ucommd' ? '突' : e.type === 'enemy_1110_uamord' ? '術' : '獸', ctr.x, ctr.y - rad * 0.4);
  }

  const barYBase = ctr.y - s * (def.boss ? 1.24 : 0.86);
  if (e.freezeTimer > 0 || e.coldTimer > 0) {
    ctx.beginPath();
    ctx.arc(ctr.x, ctr.y - s * 0.35, rad * 1.12, 0, Math.PI * 2);
    ctx.fillStyle = e.freezeTimer > 0 ? 'rgba(186, 230, 253, 0.42)' : 'rgba(125, 211, 252, 0.18)';
    ctx.fill();
    if (imgs.svash2ColdIcon) {
      const cs = s * 0.36;
      ctx.drawImage(imgs.svash2ColdIcon, ctr.x + s * 0.25, barYBase - s * 0.05, cs, cs);
    }
  }
  if (e.fragileTimer > 0) {
    ctx.font = `900 ${Math.max(9, s * 0.16)}px monospace`;
    ctx.textAlign = 'center'; ctx.fillStyle = '#bae6fd';
    ctx.fillText('脆', ctr.x, barYBase - 26);
  }
  if (e.stunTimer > 0) {
    ctx.font = `900 ${Math.max(9, s * 0.16)}px monospace`;
    ctx.textAlign = 'center'; ctx.fillStyle = '#fde047';
    ctx.fillText('💫暈', ctr.x, barYBase - 26);
  }
  if (e.silenceTimer > 0 || e.resDebuffTimer > 0 || e.burnBurstTimer > 0 || e.levitateTimer > 0 || e.chyueStopTimer > 0) {
    const badgesTxt = [
      e.levitateTimer > 0 ? '浮空' : '',
      e.chyueStopTimer > 0 ? '止戈' : '',
      e.silenceTimer > 0 ? '默' : '',
      e.resDebuffTimer > 0 ? '-30抗' : '',
      e.burnBurstTimer > 0 ? '🔥灼爆(-20抗)' : ''
    ].filter(Boolean).join('·');
    ctx.font = `900 ${Math.max(9, s * 0.15)}px monospace`;
    ctx.textAlign = 'center';
    ctx.fillStyle = e.burnBurstTimer > 0 ? '#fb923c' : (e.levitateTimer > 0 || e.chyueStopTimer > 0) ? '#fcd34d' : (e.resDebuffTimer > 0 ? '#fde68a' : '#c4b5fd');
    ctx.fillText(badgesTxt, ctr.x, barYBase - (e.stunTimer > 0 ? 40 : 28));
  }

  // 紫影恐懼印記懸浮於敵人頭頂
  if (e.fearTimer > 0 && imgs.markPurple) {
    const ms = s * 0.55;
    const bob = Math.sin(animTime * 8) * 3;
    ctx.drawImage(imgs.markPurple, ctr.x - ms * 0.5, barYBase - 42 + bob, ms, ms);
  }

  // 維什戴爾殘影印記與鎖定準星
  if (e.wdMark) {
    const ms = Math.max(9, s * 0.17);
    const mx = ctr.x + s * 0.34, my = ctr.y - s * 0.52 + Math.sin(animTime * 4) * 1.5;
    ctx.save();
    ctx.translate(mx, my);
    ctx.fillStyle = 'rgba(190,24,52,0.90)'; ctx.strokeStyle = '#fda4af'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(-ms * 0.5, -ms * 0.5, ms, ms, 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-ms * 0.28, -ms * 0.28); ctx.lineTo(ms * 0.28, ms * 0.28);
    ctx.moveTo(ms * 0.28, -ms * 0.28); ctx.lineTo(-ms * 0.28, ms * 0.28);
    ctx.stroke();
    ctx.restore();
  }
  const wdLockOp = getWisdelOp();
  if (wdLockOp && wdLockOp.activeSkill === 3 && wdLockOp.wdLockUid === e.uid) {
    const lr = s * (0.46 + Math.sin(animTime * 8) * 0.025);
    const lx = ctr.x, ly = ctr.y - s * 0.40;
    ctx.save();
    ctx.fillStyle = 'rgba(220,38,38,0.26)';
    ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(248,113,113,0.95)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5 + animTime * 0.9;
      ctx.moveTo(lx + Math.cos(a) * lr * 0.78, ly + Math.sin(a) * lr * 0.78);
      ctx.lineTo(lx + Math.cos(a) * lr * 1.18, ly + Math.sin(a) * lr * 1.18);
    }
    ctx.stroke();
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(lx, ly, Math.max(2.5, lr * 0.12), 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // 敵軍血條（頭像上不顯示秒數與名字）
  const bw = def.boss ? s * 1.15 : s * 0.62;
  const bh = def.boss ? 6 : 4;
  const bx = ctr.x - bw / 2, by = barYBase - bh;

  ctx.fillStyle = 'rgba(0,0,0,0.82)'; ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = e.reviving ? '#fb923c' : (def.boss ? (e.phase === 2 ? '#ff6b6b' : '#ff2a5f') : '#ff6b6b');
  ctx.fillRect(bx, by, bw * Math.max(0, Math.min(1, e.hp / Math.max(1, e.maxHp))), bh);
  // 灼燃元素損傷條／灼燃爆發倒數條 (位於 HP 條正下方)
  if ((e.burnAccum || 0) > 0 || (e.burnBurstTimer || 0) > 0) {
    const burnCap = def.boss ? 2000 : 1000;
    const bRatio = (e.burnBurstTimer || 0) > 0
      ? Math.max(0, Math.min(1, e.burnBurstTimer / 10))
      : Math.max(0, Math.min(1, (e.burnAccum || 0) / burnCap));
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.fillRect(bx, by + bh + 1, bw, 3);
    ctx.fillStyle = (e.burnBurstTimer || 0) > 0 ? '#fbbf24' : '#fb923c';
    ctx.fillRect(bx, by + bh + 1, bw * bRatio, 3);
  }
  ctx.restore();
}

// BV19YHK68Eur (1:50 / 3:38)「日冕重烈」怒火水平彗星彈幕：寬闊金橙雙弧火翼＋白熱核心＋長曳焦橙焰尾（無全螢幕紅邊遮擋）
function drawWrathfireComet(x, y, ang, sc, seed, tNorm) {
  const imgs = FxAssets.imgs;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.globalCompositeOperation = 'lighter';

  // 1. 水平拉長之燃橙尾流 (約 1.65 格長)
  const tailLen = sc * 1.68;
  const tailH = sc * 0.52;
  const tailG = ctx.createLinearGradient(-tailLen, 0, sc * 0.22, 0);
  tailG.addColorStop(0, 'rgba(234, 88, 12, 0)');
  tailG.addColorStop(0.45, 'rgba(249, 115, 22, 0.52)');
  tailG.addColorStop(0.82, 'rgba(253, 186, 116, 0.88)');
  tailG.addColorStop(1, 'rgba(255, 251, 235, 0.96)');
  ctx.fillStyle = tailG;
  ctx.beginPath();
  ctx.moveTo(sc * 0.28, 0);
  ctx.quadraticCurveTo(0, -tailH * 0.72, -tailLen, -tailH * 0.12);
  ctx.lineTo(-tailLen, tailH * 0.12);
  ctx.quadraticCurveTo(0, tailH * 0.72, sc * 0.28, 0);
  ctx.closePath();
  ctx.fill();

  // 2. 官方火球與火緣幀貼圖疊層增強質感
  if (imgs.fireEdgeSheet) {
    const f2 = Math.floor(animTime * 22 + seed) % 16;
    const fw2 = imgs.fireEdgeSheet.width / 4, fh2 = imgs.fireEdgeSheet.height / 4;
    ctx.globalAlpha = 0.68;
    ctx.drawImage(imgs.fireEdgeSheet, (f2 % 4) * fw2, Math.floor(f2 / 4) * fh2, fw2, fh2, -tailLen * 0.85, -sc * 0.42, tailLen * 0.95, sc * 0.84);
  }
  if (imgs.fireMeteorSheet) {
    ctx.save();
    ctx.rotate(-Math.PI * 0.5);
    const fIdx = Math.floor(animTime * 28 + tNorm * 16 + seed) % 128;
    const col = fIdx % 16, row = Math.floor(fIdx / 16);
    const fw = imgs.fireMeteorSheet.width / 16, fh = imgs.fireMeteorSheet.height / 8;
    const sw = sc * 0.82, sh = sc * 1.56;
    ctx.globalAlpha = 0.92;
    ctx.drawImage(imgs.fireMeteorSheet, col * fw, row * fh, fw, fh, -sw * 0.5, -sh * 0.78, sw, sh);
    ctx.restore();
  }

  // 3. 前緣向後反掠的金琥珀弧翼包殼 + 白金核心
  ctx.globalAlpha = 0.94;
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.92)';
  ctx.lineWidth = Math.max(2, sc * 0.08);
  ctx.beginPath();
  ctx.moveTo(-sc * 0.38, -sc * 0.42);
  ctx.quadraticCurveTo(sc * 0.25, -sc * 0.32, sc * 0.36, 0);
  ctx.quadraticCurveTo(sc * 0.25, sc * 0.32, -sc * 0.38, sc * 0.42);
  ctx.stroke();

  const coreG = ctx.createRadialGradient(sc * 0.12, 0, sc * 0.04, sc * 0.06, 0, sc * 0.38);
  coreG.addColorStop(0, 'rgba(255, 255, 255, 1)');
  coreG.addColorStop(0.35, 'rgba(254, 240, 138, 0.92)');
  coreG.addColorStop(1, 'rgba(249, 115, 22, 0)');
  ctx.fillStyle = coreG;
  ctx.beginPath(); ctx.ellipse(sc * 0.06, 0, sc * 0.38, sc * 0.24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawFireRain() {
  // 施放時僅保留幹員／地表局部灼熱餘燼，不遮蔽螢幕邊框（對齊 BV19YHK68Eur 1:50）
  if (!fireRainMeteors.length) return;
  fireRainMeteors.forEach(m => {
    const r = m.fr + (m.tr - m.fr) * m.t;
    const c = m.fc + (m.tc - m.fc) * m.t;
    const z = m.fz + (m.tz - m.fz) * m.t;
    const pCur = project3D(c + 0.5, r + 0.5, z);
    const pPrev = project3D(c + 0.5 - 0.65, r + 0.5, z);
    const ang = Math.atan2(pCur.y - pPrev.y, pCur.x - pPrev.x);
    const sc = pCur.scale * (m.scale || 1.0);
    drawWrathfireComet(pCur.x, pCur.y, ang, sc, m.seed, m.t);
  });
}

// 繪製全部投射物（金色狼徽硬幣、紫金斬擊拖尾、S3 狼群轟炸彈）
function drawProjectiles() {
  const imgs = FxAssets.imgs;
  projectiles.forEach(p => {
    if (p.t < 0) return;
    const p1 = project3D(p.fc + 0.5, p.fr + 0.5, 0.92);
    const p2 = project3D(p.tc + 0.5, p.tr + 0.5, 0.48);
    const arc = p.kind === 'coin' ? Math.sin(p.t * Math.PI) * 28 * cam.zoom : Math.sin(p.t * Math.PI) * 16 * cam.zoom;
    const x = p1.x + (p2.x - p1.x) * p.t;
    const y = p1.y + (p2.y - p1.y) * p.t - arc;
    const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);

    ctx.save();
    if (p.kind === 'coin' && imgs.coin) {
      // 官方 trail_92 紫×金雙層波形拖尾 + trail_313 光束頭
      ctx.save();
      ctx.translate(x, y); ctx.rotate(ang);
      if (imgs.trailWaveViolet) {
        ctx.globalAlpha = 0.68;
        ctx.drawImage(imgs.trailWaveViolet, -30 * cam.zoom, -6 * cam.zoom, 30 * cam.zoom, 12 * cam.zoom);
      }
      ctx.globalCompositeOperation = 'lighter';
      if (imgs.trailWaveGold) {
        ctx.globalAlpha = 0.88;
        ctx.drawImage(imgs.trailWaveGold, -28 * cam.zoom, -5.5 * cam.zoom, 28 * cam.zoom, 11 * cam.zoom);
      }
      ctx.restore();
      // 精緻小巧翻轉古銅金圓盤／金幣（官方 coin_01 小比例）
      const cs = 9.5 * cam.zoom;
      const flipScale = Math.cos(p.spin);
      const cw = imgs.coin.width, ch = imgs.coin.height;
      ctx.translate(x, y);
      ctx.scale(Math.max(0.22, Math.abs(flipScale)), 1);
      ctx.shadowBlur = 7; ctx.shadowColor = '#ffd166';
      if (flipScale >= 0) {
        ctx.drawImage(imgs.coin, 0, ch * 0.48, cw * 0.5, ch * 0.52, -cs * 0.5, -cs * 0.5, cs, cs);
      } else {
        ctx.drawImage(imgs.coin, cw * 0.5, ch * 0.48, cw * 0.5, ch * 0.52, -cs * 0.5, -cs * 0.5, cs, cs);
      }
    } else if (p.kind === 's1Beam') {
      // S1：官方 trail_92 + trail_313 銳利白金彗星光束彈
      ctx.translate(x, y); ctx.rotate(ang);
      if (imgs.trailWaveViolet) {
        ctx.globalAlpha = 0.65;
        ctx.drawImage(imgs.trailWaveViolet, -38 * cam.zoom, -7 * cam.zoom, 38 * cam.zoom, 14 * cam.zoom);
      }
      ctx.globalCompositeOperation = 'lighter';
      if (imgs.trailWaveGold) {
        ctx.globalAlpha = 0.92;
        ctx.drawImage(imgs.trailWaveGold, -34 * cam.zoom, -6 * cam.zoom, 34 * cam.zoom, 12 * cam.zoom);
      }
      if (imgs.trailTip) {
        ctx.drawImage(imgs.trailTip, -24 * cam.zoom, -9 * cam.zoom, 36 * cam.zoom, 18 * cam.zoom);
      }
      if (imgs.star) {
        const ss = 16 * cam.zoom;
        ctx.drawImage(imgs.star, 6 * cam.zoom - ss * 0.5, -ss * 0.5, ss, ss);
      }
    } else if (p.kind === 'wolfSlash' || p.kind === 's3Nova') {
      ctx.translate(x, y); ctx.rotate(ang);
      const scM = p.kind === 's3Nova' ? 1.25 : 1.0;
      if (imgs.trailWaveViolet) {
        ctx.globalAlpha = 0.72;
        ctx.drawImage(imgs.trailWaveViolet, -44 * scM * cam.zoom, -9 * scM * cam.zoom, 44 * scM * cam.zoom, 18 * scM * cam.zoom);
      }
      ctx.globalCompositeOperation = 'lighter';
      if (imgs.hitRibbon) {
        ctx.globalAlpha = 0.90;
        ctx.drawImage(imgs.hitRibbon, -42 * scM * cam.zoom, -10 * scM * cam.zoom, 42 * scM * cam.zoom, 20 * scM * cam.zoom);
      }
      if (imgs.trailTip) {
        ctx.drawImage(imgs.trailTip, -28 * scM * cam.zoom, -11 * scM * cam.zoom, 40 * scM * cam.zoom, 22 * scM * cam.zoom);
      }
      if (imgs.star) {
        const ss = 22 * scM * cam.zoom;
        ctx.drawImage(imgs.star, 4 * cam.zoom - ss * 0.5, -ss * 0.5, ss, ss);
      }
    } else if (p.kind === 'svash2Wave') {
      // 還原原本匯出的 S3 斬波特效，並依貼圖不透明占比放大至實際約 1 格地磚寬
      const tilePx = ((p1.scale + p2.scale) * 0.5) || (76 * cam.zoom);
      ctx.translate(x, y); ctx.rotate(ang);
      ctx.globalCompositeOperation = 'lighter';
      if (imgs.svash2S3Trail) {
        ctx.globalAlpha = 0.92;
        ctx.drawImage(imgs.svash2S3Trail, -tilePx * 1.85, -tilePx * 1.10, tilePx * 2.20, tilePx * 2.38);
      }
      if (imgs.svash2S3Cleave) {
        ctx.save();
        ctx.scale(-1, 1);
        ctx.globalAlpha = 0.98;
        const ww = tilePx * 1.96, wh = tilePx * 1.86;
        ctx.drawImage(imgs.svash2S3Cleave, -ww * 0.28, -wh * 0.50, ww, wh);
        ctx.restore();
      }
      if (imgs.svash2S3RayBurst) {
        ctx.globalAlpha = 0.88;
        const rs = tilePx * 1.30;
        ctx.drawImage(imgs.svash2S3RayBurst, -rs * 0.35, -rs * 0.5, rs, rs);
      }
      if (imgs.svash2StarFlare) {
        const ss = tilePx * 0.56;
        ctx.drawImage(imgs.svash2StarFlare, tilePx * 0.16 - ss * 0.5, -ss * 0.5, ss, ss);
      }
            } else if (p.kind === 'wdBolt' || p.kind === 'wdBeam') {
      // 維什戴爾「超新星」彈道：粉紅流光拖尾、白芯光球（wdBeam 為三技能巨型光束）
      const big = p.kind === 'wdBeam';
      ctx.translate(x, y); ctx.rotate(ang);
      ctx.globalCompositeOperation = 'lighter';
      const L = (big ? 190 : 96) * cam.zoom, H = (big ? 52 : 20) * cam.zoom;
      if (imgs.wdBoltTrail) { ctx.globalAlpha = 0.95; ctx.drawImage(imgs.wdBoltTrail, -L * 0.92, -H * 0.5, L, H); }
      if (big) {
        if (imgs.wdFeather) { ctx.globalAlpha = 0.85; ctx.drawImage(imgs.wdFeather, -L, -H * 0.62, L * 0.95, H * 1.24); }
        if (imgs.wdDiamond) { ctx.globalAlpha = 0.95; ctx.drawImage(imgs.wdDiamond, -L * 0.55, -H * 0.42, L * 0.7, H * 0.84); }
        if (imgs.wdLightning) { ctx.globalAlpha = 0.7; ctx.drawImage(imgs.wdLightning, -L * 0.8, -H * 0.9, L * 0.9, H * 1.4); }
      }
      const gR = (big ? 34 : 15) * cam.zoom;
      const gg = ctx.createRadialGradient(0, 0, gR * 0.1, 0, 0, gR);
      gg.addColorStop(0, 'rgba(255,255,255,0.98)');
      gg.addColorStop(0.4, 'rgba(255,140,165,0.85)');
      gg.addColorStop(1, 'rgba(220,40,80,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = gg;
      ctx.beginPath(); ctx.arc(0, 0, gR, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'kalts2S2Orb') {
      // 凱爾希 S2《保護性拒止》飛向敵人的紅色小球＋紅光尾跡（先飛行至目標再爆裂）
      ctx.translate(x, y); ctx.rotate(ang);
      ctx.globalCompositeOperation = 'lighter';
      if (imgs.kalts2BeamRed) {
        ctx.globalAlpha = 0.92;
        ctx.drawImage(imgs.kalts2BeamRed, -42 * cam.zoom, -8 * cam.zoom, 48 * cam.zoom, 16 * cam.zoom);
      }
      const glowR = 16 * cam.zoom;
      const rg = ctx.createRadialGradient(0, 0, glowR * 0.12, 0, 0, glowR);
      rg.addColorStop(0, 'rgba(255, 220, 220, 0.95)');
      rg.addColorStop(0.38, 'rgba(239, 68, 68, 0.85)');
      rg.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(0, 0, glowR, 0, Math.PI * 2); ctx.fill();
      if (imgs.kalts2RedOrbSmall) {
        const os = 25 * cam.zoom;
        ctx.globalAlpha = 1.0;
        ctx.drawImage(imgs.kalts2RedOrbSmall, -os * 0.5, -os * 0.5, os, os);
      }
    } else if (p.kind === 'kalts2HealBeam') {
      ctx.translate(x, y); ctx.rotate(ang);
      ctx.globalCompositeOperation = 'lighter';
      if (imgs.kalts2TrailWave) {
        ctx.globalAlpha = 0.88;
        ctx.drawImage(imgs.kalts2TrailWave, -64 * cam.zoom, -14 * cam.zoom, 74 * cam.zoom, 28 * cam.zoom);
      }
      if (imgs.kalts2BeamGreen) {
        ctx.globalAlpha = 0.96;
        ctx.drawImage(imgs.kalts2BeamGreen, -24 * cam.zoom, -15 * cam.zoom, 54 * cam.zoom, 30 * cam.zoom);
      }
      if (imgs.kalts2Orb) {
        const os = 24 * cam.zoom;
        ctx.drawImage(imgs.kalts2Orb, 4 * cam.zoom - os * 0.5, -os * 0.5, os, os);
      }
    } else if (p.kind === 'texas2SwordRain') {
      // 幽蘭秘辛 S3 劍雨滂沱：簡潔靛金引導細光束＋金狼首銀刃細劍劍尖朝下垂直落下
      const fallZ = Math.max(0.14, 2.05 * (1 - p.t) + 0.14);
      const fp = project3D(p.tc + 0.5, p.tr + 0.5, fallZ);
      ctx.translate(fp.x, fp.y);
      ctx.globalCompositeOperation = 'source-over';
      if (imgs.texas3TrailBlue) {
        const bw = 16 * cam.zoom, bh = 82 * cam.zoom;
        ctx.globalAlpha = 0.72;
        ctx.drawImage(imgs.texas3TrailBlue, -bw * 0.5, -bh * 0.86, bw, bh);
      }
      if (imgs.texas3TrailGold) {
        const gw = 10 * cam.zoom, gh = 66 * cam.zoom;
        ctx.globalAlpha = 0.85;
        ctx.drawImage(imgs.texas3TrailGold, -gw * 0.5, -gh * 0.82, gw, gh);
      }
      if (imgs.texas3Sword) {
        const sw = 54 * cam.zoom;
        const sh = sw * (imgs.texas3Sword.height / imgs.texas3Sword.width);
        ctx.save();
        ctx.rotate(-Math.PI * 0.5);
        ctx.shadowBlur = 8; ctx.shadowColor = '#f59e0b';
        ctx.drawImage(imgs.texas3Sword, -sw * 0.52, -sh * 0.5, sw, sh);
        ctx.restore();
      }
    } else if (p.kind === 'bsnakeClusterFire') {
      const tilePx = ((p1.scale + p2.scale) * 0.5) || (68 * cam.zoom);
      drawWrathfireComet(x, y, ang, tilePx, p.spin, p.t);
    } else {
      ctx.strokeStyle = p.color; ctx.lineWidth = 2.4; ctx.shadowBlur = 10; ctx.shadowColor = p.color;
      ctx.beginPath(); ctx.moveTo(x - (p2.x - p1.x) * 0.14, y - (p2.y - p1.y) * 0.14); ctx.lineTo(x, y); ctx.stroke();
    }
    ctx.restore();
  });
}

// 繪製官方貼圖爆發特效與漫天金幣雨
function drawFxSpritesAndCoins() {
  const imgs = FxAssets.imgs;

  // 1. 貼圖特效（煙霧、漩渦、衝擊波環、金星、印記）
  fxSprites.forEach(sp => {
    const prog = 1 - Math.max(0, sp.life / sp.maxLife);
    const pt = project3D(sp.c + 0.5, sp.r + 0.5, sp.z);
    const sc = sp.scaleStart + (sp.scaleEnd - sp.scaleStart) * prog;
    const fade = sp.instantPop
      ? Math.pow(Math.max(0, 1 - prog), 0.68)
      : (prog < 0.2 ? (prog / 0.2) : (1 - (prog - 0.2) / 0.8));

    ctx.save();
    ctx.globalAlpha = Math.max(0, fade * sp.alpha);
    ctx.globalCompositeOperation = sp.blend;
    ctx.translate(pt.x, pt.y);

    if (sp.kind === 'ring') {
      if (sp.flat !== false) ctx.scale(1, 0.58);
      const sz = pt.scale * sc * 1.15;
      if (imgs.ringOfficial) {
        ctx.rotate(sp.rot);
        ctx.drawImage(imgs.ringOfficial, -sz * 0.5, -sz * 0.5, sz, sz);
      } else {
        ctx.strokeStyle = sp.ringColor || '#ffe09e';
        ctx.lineWidth = Math.max(1.2, (1 - prog) * 4.0);
        ctx.beginPath(); ctx.arc(0, 0, sz * 0.45, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (sp.kind === 'slashArc') {
      const sz = pt.scale * sc * 1.18;
      ctx.rotate(sp.rot);
      if (imgs.slashArcOfficial) {
        ctx.drawImage(imgs.slashArcOfficial, -sz * 0.5, -sz * 0.5, sz, sz);
      }
    } else if (sp.kind === 'baociGold' || sp.kind === 'baociSpike') {
      const img = imgs[sp.kind];
      if (img) {
        const outDist = ((sp.outStart || 0) + ((sp.outEnd || 0) - (sp.outStart || 0)) * prog) * pt.scale;
        ctx.rotate(sp.rot);
        ctx.translate(outDist, 0);
        const w = pt.scale * sc;
        const h = w * (img.height / img.width);
        ctx.drawImage(img, -w * 0.45, -h * 0.5, w, h);
      }
    } else if (sp.kind === 'hitSplash') {
      if (imgs.hitSplash) {
        ctx.rotate(sp.rot);
        const sz = pt.scale * sc;
        ctx.drawImage(imgs.hitSplash, -sz * 0.5, -sz * 0.72, sz, sz);
      }
    } else if (sp.kind === 'crystalBurst') {
      if (imgs.hitSplash) {
        ctx.rotate(sp.rot * 0.25);
        const sz = pt.scale * sc * 1.15;
        ctx.drawImage(imgs.hitSplash, -sz * 0.5, -sz * 0.65, sz, sz);
      }
      if (imgs.baociGold) {
        for (let k = 0; k < 3; k++) {
          ctx.save();
          ctx.rotate(sp.rot + (Math.PI * 2 * k) / 3);
          ctx.translate(pt.scale * sc * 0.28, 0);
          const w = pt.scale * sc * 0.65;
          const h = w * (imgs.baociGold.height / imgs.baociGold.width);
          ctx.drawImage(imgs.baociGold, -w * 0.4, -h * 0.5, w, h);
          ctx.restore();
        }
      }
    } else if (sp.kind === 'svash2S2Sector') {
      // 凜御銀灰 S2《御敵的鋒銳》：使用官方素材庫筆觸貼圖（char_svash_06 風壓弧＋char_savsh2_18 冰霜波＋char_savsh2_16 冰刃弦＋char_savsh2_14 身周冰環）
      const c0 = project3D(sp.c + 0.5, sp.r + 0.5, sp.z);
      const fDr = sp.dir === 'DOWN' ? 3.35 : sp.dir === 'UP' ? -3.35 : 0;
      const fDc = sp.dir === 'RIGHT' ? 3.35 : sp.dir === 'LEFT' ? -3.35 : 0;
      const sDr = (sp.dir === 'DOWN' || sp.dir === 'UP') ? 0 : 2.85;
      const sDc = (sp.dir === 'DOWN' || sp.dir === 'UP') ? 2.85 : 0;
      const pFwd = project3D(sp.c + 0.5 + fDc, sp.r + 0.5 + fDr, sp.z);
      const pSide = project3D(sp.c + 0.5 + sDc, sp.r + 0.5 + sDr, sp.z);
      const reachX = pFwd.x - c0.x, reachY = pFwd.y - c0.y;
      const ang = Math.atan2(reachY, reachX);
      const sweep = Math.min(1, prog / 0.24);
      const R = Math.max(40, Math.hypot(reachX, reachY)) * (0.78 + 0.26 * sweep);
      const H = Math.max(40, Math.hypot(pSide.x - c0.x, pSide.y - c0.y)) * (0.86 + 0.16 * sweep);

      ctx.rotate(ang);
      // 1. 底層柔白冰霧月牙（char_savsh2_18）
      if (imgs.svash2S2FrostArc) {
        ctx.save();
        ctx.globalAlpha *= (1 - prog * 0.65) * 0.88;
        ctx.drawImage(imgs.svash2S2FrostArc, -R * 0.08, -H * 1.08, R * 1.18, H * 2.16);
        ctx.restore();
      }
      // 2. 官方水平風壓筆觸弧（char_svash_06）
      if (imgs.svash2S2Wind) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha *= (1 - prog * 0.58) * 0.96;
        ctx.drawImage(imgs.svash2S2Wind, -R * 0.12, -H * 1.14, R * 1.24, H * 2.28);
        ctx.restore();
      }
      // 3. 銳利冰晶斬波外刃（char_savsh2_16）
      if (imgs.svash2S2Cleave) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha *= (1 - prog * 0.52) * 0.92;
        ctx.drawImage(imgs.svash2S2Cleave, R * 0.34, -H * 1.06, R * 0.78, H * 2.12);
        ctx.restore();
      }
      // 4. 暴雪風絲拖尾（trail_309）
      if (imgs.svash2S3Trail) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha *= (1 - prog * 0.65) * 0.55;
        ctx.drawImage(imgs.svash2S3Trail, R * 0.05, -H * 0.76, R * 0.95, H * 1.52);
        ctx.restore();
      }
      // 5. 身周冰環（char_savsh2_14）
      if (imgs.svash2FrostRing) {
        const ir = R * 0.32;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha *= (1 - prog * 0.72) * 0.78;
        ctx.drawImage(imgs.svash2FrostRing, -ir * 0.78, -ir, ir * 2.0, ir * 2.0);
        ctx.restore();
      }
    } else if (sp.kind === 'kalts2S2SphereBlast') {
      // 凱爾希 S2《保護性拒止》命中大球爆裂轉變（圖二深紅黑球 -> 圖三鮮紅衝擊 -> 圖四翡翠治療綠球）
      const diam = pt.scale * (0.95 + 1.45 * Math.sin(Math.min(1, prog * 1.45) * Math.PI * 0.5));
      if (prog < 0.64 && imgs.kalts2SphereDarkRed) {
        ctx.save();
        const redFade = prog < 0.42 ? 1.0 : Math.max(0, 1 - (prog - 0.42) / 0.22);
        ctx.globalAlpha = redFade * 0.95;
        ctx.rotate(prog * 1.2);
        ctx.drawImage(imgs.kalts2SphereDarkRed, -diam * 0.5, -diam * 0.5, diam, diam);
        ctx.restore();
        // 圖二／圖三中心四角紅白十字星芒
        if (imgs.kalts2BeamRed) {
          const starScale = diam * (0.85 + 0.35 * prog);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = redFade * 0.95;
          ctx.rotate(-0.35);
          ctx.drawImage(imgs.kalts2BeamRed, -starScale * 0.62, -starScale * 0.22, starScale * 1.24, starScale * 0.44);
          ctx.rotate(Math.PI * 0.5);
          ctx.drawImage(imgs.kalts2BeamRed, -starScale * 0.62, -starScale * 0.22, starScale * 1.24, starScale * 0.44);
          ctx.restore();
        }
      }
      if (prog >= 0.44 && imgs.kalts2SphereGreen) {
        // 圖四：轉化為鮮明翡翠綠旋流治療大球
        const gp = (prog - 0.44) / 0.56;
        const gAlpha = gp < 0.28 ? (gp / 0.28) : Math.max(0, 1 - (gp - 0.28) / 0.72);
        const gd = diam * (0.96 + gp * 0.14);
        ctx.save();
        ctx.globalAlpha = gAlpha * 0.96;
        ctx.rotate(-prog * 2.1);
        ctx.drawImage(imgs.kalts2SphereGreen, -gd * 0.5, -gd * 0.5, gd, gd);
        ctx.restore();
      }
    } else if (sp.kind === 'texas2RoundSlash') {
      // 緘默德克薩斯 S2／S3：依實際 3×3 地磚投影範圍滿格包覆的圓形刀氣（對齊示意圖大小與包圍感）
      const cr = Math.max(0, Math.min(ROWS - 1, Math.round(sp.r)));
      const cc = Math.max(0, Math.min(COLS - 1, Math.round(sp.c)));
      const zG = TILE_Z[grid[cr][cc]] + 0.04;
      const pL = project3D(sp.c - 1.0, sp.r + 0.5, zG);
      const pR = project3D(sp.c + 2.0, sp.r + 0.5, zG);
      const pT = project3D(sp.c + 0.5, sp.r - 1.0, zG);
      const pB = project3D(sp.c + 0.5, sp.r + 2.0, zG);
      const gridW = Math.hypot(pR.x - pL.x, pR.y - pL.y);
      const gridH = Math.hypot(pB.x - pT.x, pB.y - pT.y);
      const grow = 0.96 + Math.min(0.22, prog * 0.24);
      const rw = gridW * 1.18 * grow;
      const rh = gridH * 1.18 * grow;
      const spinAng = -prog * 3.8;
      ctx.scale(1, Math.max(0.55, rh / Math.max(1, rw)));
      if (imgs.texas2CircularQi) {
        ctx.save();
        ctx.rotate(spinAng);
        ctx.globalAlpha *= (1 - prog * 0.36) * 0.98;
        ctx.drawImage(imgs.texas2CircularQi, -rw * 0.5, -rw * 0.5, rw, rw);
        ctx.restore();
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.rotate(spinAng * 1.4 + 0.65);
        ctx.globalAlpha *= (1 - prog * 0.52) * 0.48;
        ctx.drawImage(imgs.texas2CircularQi, -rw * 0.49, -rw * 0.49, rw * 0.98, rw * 0.98);
        ctx.restore();
      }
    } else if (sp.kind === 'texas2PlantedSword') {
      // 落地插入 3×3 四角的金狼首銀刃細劍（維持短暫插地視覺）
      if (imgs.texas3Sword) {
        const sw = pt.scale * 0.88;
        const sh = sw * (imgs.texas3Sword.height / imgs.texas3Sword.width);
        ctx.rotate(-Math.PI * 0.5);
        ctx.shadowBlur = 8; ctx.shadowColor = '#f59e0b';
        ctx.drawImage(imgs.texas3Sword, -sw * 0.25, -sh * 0.5, sw, sh);
      }
    } else if (sp.kind === 'texas3Ribbons' || sp.kind === 'texas3PetalBlue') {
      const img = imgs[sp.kind];
      if (img) {
        const frame = Math.min(15, Math.floor(prog * 16));
        const col = frame % 4, row = Math.floor(frame / 4);
        const fw = img.width / 4, fh = img.height / 4;
        const sz = pt.scale * sc;
        ctx.rotate(sp.rot);
        ctx.drawImage(img, col * fw, row * fh, fw, fh, -sz * 0.5, -sz * 0.5, sz, sz);
      }
            } else if (sp.kind === 'wdRing') {
      // 余震：深玫紅圓形衝擊波＋粉色放射尖刺
      const sz = pt.scale * sc;
      const k = 1 - prog;
      ctx.scale(1, 0.62);
      const rg = ctx.createRadialGradient(0, 0, sz * 0.1, 0, 0, sz * 0.5);
      rg.addColorStop(0, 'rgba(60,8,22,0)');
      rg.addColorStop(0.7, `rgba(120,22,52,${0.48 * k + 0.1})`);
      rg.addColorStop(1, 'rgba(251,113,133,0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(0, 0, sz * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(253,164,175,${0.92 * k + 0.08})`;
      ctx.lineWidth = Math.max(1.5, sz * 0.022);
      ctx.beginPath(); ctx.arc(0, 0, sz * 0.46, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = `rgba(255,190,200,${0.82 * k})`;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.2;
        const r0 = sz * 0.44, r1 = sz * (0.58 + 0.08 * (i % 3));
        ctx.beginPath();
        ctx.moveTo(Math.cos(a - 0.05) * r0, Math.sin(a - 0.05) * r0);
        ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.lineTo(Math.cos(a + 0.05) * r0, Math.sin(a + 0.05) * r0);
        ctx.closePath(); ctx.fill();
      }
    } else if (sp.kind === 'wdNova') {
      // 爆裂新星：白粉核心＋紅焰＋軌道環＋尖刺柱＋星爆（三技能 big 再加黑紅尖片＋藍紫網點）
      const sz = pt.scale * sc;
      const k = 1 - prog;
      const gr = ctx.createRadialGradient(0, 0, sz * 0.02, 0, 0, sz * 0.5);
      gr.addColorStop(0, `rgba(255,255,255,${0.95 * k + 0.05})`);
      gr.addColorStop(0.32, `rgba(255,150,170,${0.62 * k})`);
      gr.addColorStop(0.70, `rgba(235,40,80,${0.30 * k})`);
      gr.addColorStop(1, 'rgba(200,20,60,0)');
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(0, 0, sz * 0.5, 0, Math.PI * 2); ctx.fill();
      if (sp.big) {
        if (imgs.wdHalftone) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha *= 0.55;
          ctx.fillStyle = 'rgba(120,110,255,0.18)';
          ctx.drawImage(imgs.wdHalftone, -sz * 0.62, -sz * 0.50, sz * 1.24, sz * 0.82);
          ctx.restore();
        }
        if (imgs.wdSmokeWedge) {
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha *= 0.85 * k + 0.1;
          const ww = sz * 0.62, wh = ww * (imgs.wdSmokeWedge.height / imgs.wdSmokeWedge.width);
          ctx.save(); ctx.rotate(-0.55); ctx.drawImage(imgs.wdSmokeWedge, -sz * 0.05, -wh * 0.5 - sz * 0.22, ww, wh); ctx.restore();
          ctx.save(); ctx.scale(-1, 1); ctx.rotate(-0.55); ctx.drawImage(imgs.wdSmokeWedge, -sz * 0.05, -wh * 0.5 - sz * 0.22, ww, wh); ctx.restore();
          ctx.restore();
        }
      }
      if (imgs.wdFlame) {
        ctx.save();
        ctx.globalAlpha *= 0.85 * k + 0.1;
        ctx.drawImage(imgs.wdFlame, -sz * 0.46, -sz * 0.62, sz * 0.92, sz * 0.92);
        ctx.restore();
      }
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate(sp.rot * 0.3 + i * 1.05);
        ctx.scale(1, 0.40 + i * 0.07);
        ctx.strokeStyle = `rgba(255,${130 + i * 40},${150 + i * 20},${(0.85 - i * 0.12) * k})`;
        ctx.lineWidth = Math.max(1.2, sz * 0.014);
        ctx.beginPath(); ctx.arc(0, 0, sz * (0.26 + 0.22 * prog + i * 0.035), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      if (imgs.wdSpikes) {
        ctx.save();
        ctx.globalAlpha *= 0.9 * k + 0.1;
        ctx.drawImage(imgs.wdSpikes, -sz * 0.52, -sz * 0.92, sz * 1.04, sz * 1.04);
        ctx.restore();
      }
      if (imgs.wdHitBurst) {
        ctx.save();
        ctx.rotate(sp.rot * 0.1);
        const hw = sz * 0.98, hh = hw * (imgs.wdHitBurst.height / imgs.wdHitBurst.width);
        ctx.globalAlpha *= 0.9;
        ctx.drawImage(imgs.wdHitBurst, -hw * 0.5, -hh * 0.5, hw, hh);
        ctx.restore();
      }
      if (imgs.wdStarWhite) {
        const ss = sz * 0.42;
        ctx.drawImage(imgs.wdStarWhite, -ss * 0.5, -ss * 0.5, ss, ss);
      }
      if (imgs.wdStarRed && sp.big) {
        for (let i = 0; i < 4; i++) {
          const a = i * 1.57 + 0.6, d = sz * 0.34;
          const ss = sz * 0.2;
          ctx.drawImage(imgs.wdStarRed, Math.cos(a) * d - ss * 0.5, Math.sin(a) * d * 0.8 - ss * 0.5, ss, ss);
        }
      }
    } else if (sp.kind === 'yuFlipEmber') {
      const img = imgs.yuFlipEmber;
      if (img) {
        const frame = (Math.floor(prog * 4) + (sp.cellSeed || 0)) % 4;
        const col = frame % 2, row = Math.floor(frame / 2);
        const fw = img.width / 2, fh = img.height / 2;
        const sz = pt.scale * sc;
        ctx.rotate(sp.rot);
        ctx.drawImage(img, col * fw, row * fh, fw, fh, -sz * 0.5, -sz * 0.5, sz, sz);
      }
    } else if (sp.kind === 'texas3SlashWave') {
      if (imgs.texas3SlashWave) {
        const w = pt.scale * sc;
        const h = w * (imgs.texas3SlashWave.height / imgs.texas3SlashWave.width);
        ctx.rotate(sp.rot);
        if (sp.flipY) ctx.scale(1, -1);
        ctx.drawImage(imgs.texas3SlashWave, -w * 0.5, -h * 0.78, w, h);
      }
    } else if (imgs[sp.kind]) {
      const img = imgs[sp.kind];
      if (sp.kind === 'hitSwirlRing' || sp.flat) ctx.scale(1, 0.52);
      const w = pt.scale * sc;
      const h = w * (img.height / img.width);
      ctx.rotate(sp.rot);
      ctx.drawImage(img, -w * 0.5, -h * 0.5, w, h);
    }
    ctx.restore();
  });

  // 2. 翻轉金色狼徽硬幣雨（char_whitw2_skin_01_03.png）
  if (imgs.coin) {
    const cw = imgs.coin.width, ch = imgs.coin.height;
    coinParticles.forEach(cp => {
      const pt = project3D(cp.c + 0.5, cp.r + 0.5, cp.z);
      const sz = pt.scale * cp.size;
      const flip = Math.cos(cp.spin);
      ctx.save();
      ctx.globalAlpha = Math.min(1, cp.life / 0.35);
      ctx.translate(pt.x, pt.y);
      ctx.scale(Math.max(0.16, Math.abs(flip)), 1);
      ctx.shadowBlur = 8; ctx.shadowColor = '#ffd166';
      if (flip >= 0) {
        ctx.drawImage(imgs.coin, 0, ch * 0.48, cw * 0.5, ch * 0.52, -sz * 0.5, -sz * 0.5, sz, sz);
      } else {
        ctx.drawImage(imgs.coin, cw * 0.5, ch * 0.48, cw * 0.5, ch * 0.52, -sz * 0.5, -sz * 0.5, sz, sz);
      }
      ctx.restore();
    });
  }
}

function drawRouteOverlay() {
  if (!viewOpts.routes) return;
  const drawPathLine = (steps, color, dashed = false) => {
    if (!steps || !steps.length) return;
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = 2.2 * cam.zoom;
    if (dashed) ctx.setLineDash([7, 5]);
    ctx.beginPath();
    let started = false;
    let lastPt = null;
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      if (st.kind === 'DISAPPEAR' || st.kind === 'WAIT') continue;
      const p = project3D(st.c + 0.5, st.r + 0.5, TILE_Z[grid[st.r][st.c]] + 0.08);
      if (st.kind === 'APPEAR' && lastPt) {
        ctx.stroke();
        ctx.save();
        ctx.strokeStyle = 'rgba(0,187,249,0.52)'; ctx.setLineDash([4, 6]);
        ctx.beginPath(); ctx.moveTo(lastPt.x, lastPt.y);
        ctx.quadraticCurveTo((lastPt.x + p.x) * 0.5, Math.min(lastPt.y, p.y) - 38 * cam.zoom, p.x, p.y);
        ctx.stroke(); ctx.restore();
        ctx.beginPath(); ctx.moveTo(p.x, p.y);
      } else if (!started) {
        ctx.moveTo(p.x, p.y); started = true;
      } else {
        ctx.lineTo(p.x, p.y);
      }
      lastPt = p;
    }
    ctx.stroke(); ctx.restore();
  };
  drawPathLine(TOP_ROUTE, 'rgba(255,77,109,0.55)');
  drawPathLine(BOT_ROUTE, 'rgba(255,159,28,0.55)');
  drawPathLine(BOSS_ROUTE, 'rgba(255,42,95,0.72)', true);
}

// 銀灰二技能（御敵的鋒銳）16 格真銀斬扇形冰霜邊框
function drawSvash2S2Range(op) {
  if (!op || op.dying || !(op.activeSkill === 2 || op.s2RangeShowTimer > 0)) return;
  const s2Cells = getSvash2S2Cells(op);
  const cellSet = new Set(s2Cells.map(p => keyOf(p.r, p.c)));
  ctx.save();
  s2Cells.forEach(({ r, c }) => {
    fillPoly(getTileTopQuad(r, c), 'rgba(125, 211, 252, 0.08)', 'rgba(186, 230, 253, 0.24)', 0.7);
  });
  const dirs = [
    { dr: -1, dc: 0, edge: [0, 0, 1, 0] }, { dr: 1, dc: 0, edge: [0, 1, 1, 1] },
    { dr: 0, dc: -1, edge: [0, 0, 0, 1] }, { dr: 0, dc: 1, edge: [1, 0, 1, 1] }
  ];
  s2Cells.forEach(({ r, c }) => {
    const z = TILE_Z[grid[r][c]] + 0.025;
    dirs.forEach(({ dr, dc, edge }) => {
      if (cellSet.has(keyOf(r + dr, c + dc))) return;
      const p0 = project3D(c + edge[0], r + edge[1], z);
      const p1 = project3D(c + edge[2], r + edge[3], z);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.94)';
      ctx.lineWidth = 2.4 * cam.zoom;
      ctx.shadowBlur = 10; ctx.shadowColor = '#7dd3fc';
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
    });
  });
  ctx.restore();
}

// 銀灰三技能（變革已至）10 格冰雪領域地面與極寒冰牆 (svash2_skill_03_range_01；銀灰本體與風雪之眼附身隊友皆顯示)
function drawSvash2S3Field(op, overrideCells = null) {
  const isEagleAlly = !!(op && op.hasEagleBuff);
  if (!op || (!(op.type === 'SVASH2' && op.activeSkill === 3) && !isEagleAlly) || op.dying) return;
  const cells = overrideCells || op.rangeCells;
  const imgs = FxAssets.imgs;
  const cellSet = new Set(cells.map(p => keyOf(p.r, p.c)));
  ctx.save();
  cells.forEach(({ r, c }) => {
    const q = getTileTopQuad(r, c);
    if (imgs.svash2SnowGround) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(q[0].x, q[0].y);
      for (let i = 1; i < q.length; i++) ctx.lineTo(q[i].x, q[i].y);
      ctx.closePath();
      ctx.clip();
      const xs = q.map(p => p.x), ys = q.map(p => p.y);
      const minX = Math.min(...xs), maxX = Math.max(...xs);
      const minY = Math.min(...ys), maxY = Math.max(...ys);
      ctx.globalAlpha = 0.72;
      ctx.drawImage(imgs.svash2SnowGround, minX - 4, minY - 4, (maxX - minX) + 8, (maxY - minY) + 8);
      ctx.restore();
    }
    fillPoly(q, 'rgba(147, 197, 253, 0.16)', 'rgba(186, 230, 253, 0.45)', 1.0);
  });
  // 上下與左右邊緣冰晶尖牆 (SVASH2 S3 冰雪領域立體感強化)
  const dirs = [
    { dr: -1, dc: 0, edge: [0, 0, 1, 0], topBottom: true },
    { dr: 1, dc: 0, edge: [0, 1, 1, 1], topBottom: true },
    { dr: 0, dc: -1, edge: [0, 0, 0, 1], topBottom: false },
    { dr: 0, dc: 1, edge: [1, 0, 1, 1], topBottom: false }
  ];
  cells.forEach(({ r, c }) => {
    const z = TILE_Z[grid[r][c]] + 0.03;
    dirs.forEach(({ dr, dc, edge, topBottom }) => {
      if (cellSet.has(keyOf(r + dr, c + dc))) return;
      const p0 = project3D(c + edge[0], r + edge[1], z);
      const p1 = project3D(c + edge[2], r + edge[3], z);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.92)';
      ctx.lineWidth = 2.6 * cam.zoom;
      ctx.shadowBlur = 10; ctx.shadowColor = '#7dd3fc';
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      ctx.shadowBlur = 0;
      if (topBottom && imgs.svash2IceWall) {
        const mx = (p0.x + p1.x) * 0.5, my = (p0.y + p1.y) * 0.5;
        const ww = Math.hypot(p1.x - p0.x, p1.y - p0.y) * 1.12;
        const wh = 40 * cam.zoom;
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(Math.atan2(p1.y - p0.y, p1.x - p0.x));
        ctx.globalAlpha = 0.90;
        ctx.drawImage(imgs.svash2IceWall, -ww * 0.5, -wh * 0.86, ww, wh);
        ctx.restore();
      }
    });
  });
  ctx.restore();
}

// 二技能開啟時繪製官方「圖二 14 格階梯範圍」香檳金閃爍跑馬燈框線 (whitw2_skill_02_range_01_sale#15)
function drawS2RangeMarquee(op) {
  if (!op || op.activeSkill !== 2 || op.dying) return;
  const cellSet = new Set(op.rangeCells.map(p => keyOf(p.r, p.c)));
  const imgs = FxAssets.imgs;

  ctx.save();
  // 1. 淡淡香檳金底層光暈
  op.rangeCells.forEach(({ r, c }) => {
    fillPoly(getTileTopQuad(r, c), 'rgba(212, 160, 89, 0.14)', 'rgba(246, 211, 136, 0.28)', 0.8);
  });

  // 2. 僅沿著「射界最外圍輪廓」繪製發光金線與跑馬燈星點（對齊 BV1EqsUzUENq 01:02）
  const dirs = [
    { dr: -1, dc: 0, edge: [0, 0, 1, 0] },
    { dr: 1, dc: 0, edge: [0, 1, 1, 1] },
    { dr: 0, dc: -1, edge: [0, 0, 0, 1] },
    { dr: 0, dc: 1, edge: [1, 0, 1, 1] }
  ];

  ctx.lineCap = 'round';
  op.rangeCells.forEach(({ r, c }) => {
    const z = TILE_Z[grid[r][c]] + 0.025;
    dirs.forEach(({ dr, dc, edge }) => {
      if (cellSet.has(keyOf(r + dr, c + dc))) return;
      const p0 = project3D(c + edge[0], r + edge[1], z);
      const p1 = project3D(c + edge[2], r + edge[3], z);

      ctx.strokeStyle = 'rgba(255, 224, 150, 0.88)';
      ctx.lineWidth = 2.4 * cam.zoom;
      ctx.shadowBlur = 10; ctx.shadowColor = '#f6d388';
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();

      // 每條邊緣 4 顆交替閃爍跑馬燈光點
      for (let i = 0; i < 4; i++) {
        const t = (i + 0.5) / 4;
        const bx = p0.x + (p1.x - p0.x) * t;
        const by = p0.y + (p1.y - p0.y) * t;
        const blink = 0.45 + 0.55 * Math.sin(animTime * 6.5 + (r * 3 + c * 5 + i) * 1.1);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = blink;
        if (imgs.star) {
          const ss = 12 * cam.zoom;
          ctx.drawImage(imgs.star, bx - ss * 0.5, by - ss * 0.5, ss, ss);
        } else {
          ctx.fillStyle = '#fff5cc';
          ctx.beginPath(); ctx.arc(bx, by, 2.2 * cam.zoom, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    });
  });
  ctx.restore();
}

// Helper: 投影矩形範圍外框邊緣線段集
function getOuterPerimeterEdges(cells) {
  const cellSet = new Set(cells.map(p => keyOf(p.r, p.c)));
  const dirs = [
    { dr: -1, dc: 0, edge: [0, 0, 1, 0] },
    { dr: 1, dc: 0, edge: [0, 1, 1, 1] },
    { dr: 0, dc: -1, edge: [0, 0, 0, 1] },
    { dr: 0, dc: 1, edge: [1, 0, 1, 1] }
  ];
  const out = [];
  cells.forEach(({ r, c }) => {
    const z = TILE_Z[grid[r][c]] + 0.025;
    dirs.forEach(({ dr, dc, edge }) => {
      if (cellSet.has(keyOf(r + dr, c + dc))) return;
      out.push({ r, c, z, edge });
    });
  });
  return out;
}

// 濁心斯卡蒂（紅女爵 iteration#2）S2／S3 全擴展範圍＋海嗣共鳴地面領域（step_89_media_0.jpg / step_34.png）
function drawSkadi2SkillDomain(op) {
  if (!op || op.type !== 'SKADI2' || !op.activeSkill || op.activeSkill < 2 || op.dying) return;
  const isS3 = op.activeSkill === 3;
  const extCells = getSkadi2ExtendedCells(op);
  const imgs = FxAssets.imgs;
  const sb = getSeabornOp();
  const pulse = (Math.sin(animTime * 3.8) + 1) * 0.5;
  ctx.save();

  // 1. 全範圍柔和地表光暈與雙層極細外框（無厚重塑膠邊）
  extCells.forEach(({ r, c }) => {
    fillPoly(
      getTileTopQuad(r, c),
      isS3 ? 'rgba(251, 191, 36, 0.08)' : 'rgba(216, 180, 254, 0.07)',
      isS3 ? 'rgba(253, 224, 71, 0.16)' : 'rgba(233, 213, 255, 0.14)',
      0.6
    );
  });
  const edges = getOuterPerimeterEdges(extCells);
  edges.forEach(({ r, c, z, edge }) => {
    const p0 = project3D(c + edge[0], r + edge[1], z);
    const p1 = project3D(c + edge[2], r + edge[3], z);
    ctx.strokeStyle = isS3 ? `rgba(253, 224, 130, ${0.72 + pulse * 0.16})` : `rgba(216, 180, 254, ${0.65 + pulse * 0.14})`;
    ctx.lineWidth = 1.6 * cam.zoom;
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
  });

  // 2. 在斯卡蒂本體與「海嗣」座標展開跨 5×5 全範圍之鎏金湧浪／星穹粉霧
  const hubs = [{ r: op.r, c: op.c, scaleMul: 1.0 }];
  if (sb && !sb.dying) hubs.push({ r: sb.r, c: sb.c, scaleMul: 0.72 });

  hubs.forEach((hub, hi) => {
    const zr = TILE_Z[grid[Math.max(0, Math.min(ROWS - 1, hub.r))][Math.max(0, Math.min(COLS - 1, hub.c))]] + 0.03;
    const p = project3D(hub.c + 0.5, hub.r + 0.5, zr);
    const s = p.scale * hub.scaleMul;
    if (isS3) {
      if (imgs.skadi2Leviathan) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.18 + pulse * 0.05;
        const ls = s * 3.8;
        ctx.translate(p.x, p.y);
        ctx.scale(1, 0.54);
        ctx.rotate(animTime * 0.18 + hi * 1.4);
        ctx.drawImage(imgs.skadi2Leviathan, -ls * 0.5, -ls * 0.5, ls, ls);
        ctx.restore();
      }
      if (imgs.skadi2S3GoldenWave) {
        for (let lyr = 0; lyr < 2; lyr++) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = lyr === 0 ? (0.68 + pulse * 0.16) : (0.46 + pulse * 0.12);
          const gs = s * (lyr === 0 ? 5.35 : 4.25);
          ctx.translate(p.x, p.y);
          ctx.scale(1, 0.54);
          ctx.rotate((lyr === 0 ? 1 : -0.78) * animTime * 0.55 + hi);
          ctx.drawImage(imgs.skadi2S3GoldenWave, -gs * 0.5, -gs * 0.5, gs, gs);
          ctx.restore();
        }
      }
    } else {
      if (imgs.skadi2StarField) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.44 + pulse * 0.12;
        const fs = s * 4.85;
        ctx.translate(p.x, p.y);
        ctx.scale(1, 0.54);
        ctx.rotate(animTime * 0.22 + hi);
        ctx.drawImage(imgs.skadi2StarField, -fs * 0.5, -fs * 0.5, fs, fs);
        ctx.restore();
      }
      if (imgs.skadi2PrismRibbon) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.36 + pulse * 0.10;
        const rs = s * 4.40;
        ctx.translate(p.x, p.y);
        ctx.scale(1, 0.54);
        ctx.rotate(-animTime * 0.35 + hi);
        ctx.drawImage(imgs.skadi2PrismRibbon, -rs * 0.5, -rs * 0.5, rs, rs);
        ctx.restore();
      }
    }
  });

  // 3. 範圍邊緣閃耀星芒（S3 香檳金四芒星 / S2 柔粉星點）
  const starImg = isS3 ? imgs.skadi2Star184 : imgs.skadi2StarCross;
  if (starImg) {
    extCells.forEach(({ r, c }, idx) => {
      if (idx % 3 !== 0) return;
      const dist = Math.abs(r - op.r) + Math.abs(c - op.c);
      if (dist < 2) return;
      const p = project3D(c + 0.5, r + 0.5, TILE_Z[grid[r][c]] + 0.14);
      const tw = 0.42 + 0.58 * ((Math.sin(animTime * 3.8 + idx * 1.7) + 1) * 0.5);
      const sz = (p.scale || 64) * (isS3 ? 0.52 : 0.36) * (0.7 + 0.3 * tw);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = tw * (isS3 ? 0.78 : 0.56);
      ctx.drawImage(starImg, p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
      ctx.restore();
    });
  }
  ctx.restore();
}

// 重岳（「何處棲」nian#10）S2 3×3 金暉昇幕邊框 ＋ S3 雙線細金花押領域 (step_20_shot_5.png / step_43_shot_1.png)
function drawChyueSkillField(op) {
  if (!op || op.type !== 'CHYUE' || op.dying) return;
  const showS2 = (op.chyueS2FieldTimer || 0) > 0;
  const showS3 = (op.chyueS3FieldTimer || 0) > 0 || op.s3Transformed;
  if (!showS2 && !showS3) return;
  ctx.save();

  if (showS2) {
    const tNorm = Math.min(1, op.chyueS2FieldTimer / 0.45);
    const s2Cells = getRotatedRange(op.r, op.c, 'CHYUE', op.dir, 2);
    const edges = getOuterPerimeterEdges(s2Cells);
    s2Cells.forEach(({ r, c }) => {
      fillPoly(getTileTopQuad(r, c), `rgba(251, 191, 36, ${0.06 * tNorm})`, `rgba(253, 224, 130, ${0.14 * tNorm})`, 0.5);
    });
    edges.forEach(({ r, c, z, edge }) => {
      const b0 = project3D(c + edge[0], r + edge[1], z);
      const b1 = project3D(c + edge[2], r + edge[3], z);
      const t0 = project3D(c + edge[0], r + edge[1], z + 0.82 * tNorm);
      const t1 = project3D(c + edge[2], r + edge[3], z + 0.82 * tNorm);
      // 垂直上升半透明淡金色光幕
      const cg = ctx.createLinearGradient(t0.x, t0.y, b0.x, b0.y);
      cg.addColorStop(0, 'rgba(255, 245, 210, 0)');
      cg.addColorStop(0.65, `rgba(253, 224, 130, ${0.14 * tNorm})`);
      cg.addColorStop(1, `rgba(251, 191, 36, ${0.34 * tNorm})`);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.moveTo(b0.x, b0.y); ctx.lineTo(b1.x, b1.y);
      ctx.lineTo(t1.x, t1.y); ctx.lineTo(t0.x, t0.y);
      ctx.closePath(); ctx.fill();

      // 底部極細金屬香檳金邊線
      ctx.strokeStyle = `rgba(254, 240, 195, ${0.88 * tNorm})`;
      ctx.lineWidth = 1.6 * cam.zoom;
      ctx.beginPath(); ctx.moveTo(b0.x, b0.y); ctx.lineTo(b1.x, b1.y); ctx.stroke();
    });
  }

  if (showS3) {
    const alphaMul = (op.chyueS3FieldTimer || 0) > 0
      ? Math.min(1, op.chyueS3FieldTimer / 0.5)
      : 0.48;
    const s3Cells = getRotatedRange(op.r, op.c, 'CHYUE', op.dir, op.s3Transformed ? 'S3_EXPANDED' : 3);
    const edges = getOuterPerimeterEdges(s3Cells);
    edges.forEach(({ r, c, z, edge }) => {
      const p0 = project3D(c + edge[0], r + edge[1], z);
      const p1 = project3D(c + edge[2], r + edge[3], z);
      ctx.strokeStyle = `rgba(246, 216, 138, ${0.84 * alphaMul})`;
      ctx.lineWidth = 1.5 * cam.zoom;
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();

      // 內側細微暗金雙線襯托（step_43_shot_1.png）
      const i0 = project3D(c + edge[0] * 0.92 + 0.04, r + edge[1] * 0.92 + 0.04, z + 0.005);
      const i1 = project3D(c + edge[2] * 0.92 + 0.04, r + edge[3] * 0.92 + 0.04, z + 0.005);
      ctx.strokeStyle = `rgba(255, 244, 212, ${0.42 * alphaMul})`;
      ctx.lineWidth = 0.85 * cam.zoom;
      ctx.beginPath(); ctx.moveTo(i0.x, i0.y); ctx.lineTo(i1.x, i1.y); ctx.stroke();
    });
  }
  ctx.restore();
}

const _yuJadeCache = {};
function getYuJadeSprite(img, cacheKey, cDarkRgb, cBrightRgb) {
  if (!img || !img.width || !img.height) return img;
  if (_yuJadeCache[cacheKey]) return _yuJadeCache[cacheKey];
  const cv = document.createElement('canvas');
  cv.width = img.width;
  cv.height = img.height;
  const c2 = cv.getContext('2d');
  c2.drawImage(img, 0, 0);
  try {
    const idata = c2.getImageData(0, 0, cv.width, cv.height);
    const d = idata.data;
    for (let i = 0; i < d.length; i += 4) {
      const a = d[i + 3];
      if (a === 0) continue;
      const lum = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      const t = Math.pow(Math.min(1, Math.max(0, lum * 1.15)), 0.78);
      d[i] = Math.round(cDarkRgb[0] + (cBrightRgb[0] - cDarkRgb[0]) * t);
      d[i + 1] = Math.round(cDarkRgb[1] + (cBrightRgb[1] - cDarkRgb[1]) * t);
      d[i + 2] = Math.round(cDarkRgb[2] + (cBrightRgb[2] - cDarkRgb[2]) * t);
    }
    c2.putImageData(idata, 0, 0);
  } catch (_) {}
  _yuJadeCache[cacheKey] = cv;
  return cv;
}

// 余（「願清曉」nian#12）S2 瞬間大範圍爆裂 ＋ S3 上一版流動火簾（重調為青綠／藍綠／湖水綠／玉色）
function drawYuSkillField(op) {
  if (!op || op.type !== 'YU' || !op.activeSkill || op.activeSkill < 2 || op.dying) return;
  const imgs = FxAssets.imgs;
  if (op.activeSkill === 2) {
    if ((op.yuS2CastFxTimer || 0) <= 0) return;
    const tFade = Math.min(1, op.yuS2CastFxTimer / 0.45);
    const edges = getOuterPerimeterEdges(op.rangeCells);
    ctx.save();
    ctx.globalAlpha = tFade;
    op.rangeCells.forEach(({ r, c }) => {
      fillPoly(getTileTopQuad(r, c), 'rgba(94, 234, 212, 0.14)', 'rgba(153, 246, 228, 0.28)', 0.7);
    });
    edges.forEach(({ r, c, z, edge }) => {
      const p0 = project3D(c + edge[0], r + edge[1], z);
      const p1 = project3D(c + edge[2], r + edge[3], z);
      ctx.strokeStyle = 'rgba(218, 76, 72, 0.82)';
      ctx.lineWidth = 2.0 * cam.zoom;
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
    });
    ctx.restore();
    return;
  }

  // S3【灶裡乾坤】：垂直朝向之上一版波動火簾屏風，著色為青綠(#0d9488)、藍綠(#06b6d4)、湖水綠(#2dd4bf)、玉色(#99f6e4)
  const line = getYuFirewallLine(op);
  if (!line) return;
  const segs = line.axis === 'C' ? ROWS : COLS;
  const plumeJade = getYuJadeSprite(imgs.yuS3InkPlume, 's3_plume_teal_aqua', [13, 148, 136], [45, 212, 191]);      // 青綠 -> 湖水綠
  const flameJade = getYuJadeSprite(imgs.yuS3FlameRibbon, 's3_flame_cyan_jade', [6, 182, 212], [167, 243, 208]); // 藍綠 -> 玉色
  const cloudJade = getYuJadeSprite(imgs.yuCloudPuffs, 's3_cloud_lake_jade', [20, 184, 166], [153, 246, 228]);   // 湖水綠 -> 淺玉
  const beastL = getYuJadeSprite(imgs.yuBeastDarkL || imgs.yuBeastFaceL, 's3_beastL_jade', [15, 118, 110], [110, 231, 183]);
  const beastR = getYuJadeSprite(imgs.yuBeastDarkR || imgs.yuBeastFaceR, 's3_beastR_jade', [14, 116, 144], [153, 246, 228]);

  ctx.save();
  for (let i = 0; i < segs; i++) {
    const r0 = line.axis === 'C' ? i : line.coord;
    const c0 = line.axis === 'C' ? line.coord : i;
    const r1 = line.axis === 'C' ? i + 1 : line.coord;
    const c1 = line.axis === 'C' ? line.coord : i + 1;
    const b0 = project3D(c0, r0, 0.05);
    const b1 = project3D(c1, r1, 0.05);

    // 底層青綠×湖水綠×玉色餘燼光線
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.52)';
    ctx.lineWidth = 3.2 * cam.zoom;
    ctx.beginPath(); ctx.moveTo(b0.x, b0.y); ctx.lineTo(b1.x, b1.y); ctx.stroke();
    ctx.strokeStyle = 'rgba(153, 246, 228, 0.85)';
    ctx.lineWidth = 1.2 * cam.zoom;
    ctx.beginPath(); ctx.moveTo(b0.x, b0.y); ctx.lineTo(b1.x, b1.y); ctx.stroke();

    // 上一版波動火簾雙層煙羽＋翡翠雲浪＋瑞獸首（青綠／藍綠／湖水綠／玉色）
    const mx = (b0.x + b1.x) * 0.5;
    const my = (b0.y + b1.y) * 0.5;
    const segLen = Math.max(18, Math.hypot(b1.x - b0.x, b1.y - b0.y));
    const sway = Math.sin(animTime * 2.6 + i * 1.15);
    const hScale = 0.88 + 0.18 * Math.sin(animTime * 3.1 + i * 0.85);
    if (plumeJade) {
      const pw = segLen * 1.35;
      const ph = segLen * 1.15 * hScale;
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.drawImage(plumeJade, mx - pw * 0.5 + sway * 3, my - ph * 0.86, pw, ph);
      ctx.restore();
    }
    if (flameJade) {
      const fw = segLen * 1.18;
      const fh = segLen * 1.02 * hScale;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.70;
      ctx.drawImage(flameJade, mx - fw * 0.5 - sway * 2.5, my - fh * 0.84, fw, fh);
      ctx.restore();
    }
    if (cloudJade && i % 2 === 0) {
      const cw = segLen * 1.15;
      const ch = cw * (cloudJade.height / cloudJade.width);
      ctx.save();
      ctx.globalAlpha = 0.62;
      ctx.drawImage(cloudJade, mx - cw * 0.5, my - ch * 0.65, cw, ch);
      ctx.restore();
    }
    if ((i % 3 === 1) && (beastL || beastR)) {
      const bm = project3D((c0 + c1) * 0.5, (r0 + r1) * 0.5, 0.52 + sway * 0.06);
      const bs = (bm.scale || 64) * 0.42;
      const bImg = i % 2 === 0 ? (beastL || beastR) : (beastR || beastL);
      ctx.save();
      ctx.globalAlpha = 0.88;
      ctx.drawImage(bImg, bm.x - bs * 0.5, bm.y - bs * 0.5, bs, bs);
      ctx.restore();
    }
  }
  ctx.restore();
}

// 緘默德克薩斯「幽蘭秘辛 (epoque#36)」3×3 假面舞台領域＋S3 四角燈柱與節慶懸掛燈串 (step_65.png)
function drawTexas2SkillField(op) {
  if (!op || op.type !== 'TEXAS2' || !op.activeSkill || op.activeSkill < 2 || op.dying) return;
  const isS3 = op.activeSkill === 3;
  const imgs = FxAssets.imgs;
  const minR = Math.min(...op.rangeCells.map(p => p.r));
  const maxR = Math.max(...op.rangeCells.map(p => p.r)) + 1;
  const minC = Math.min(...op.rangeCells.map(p => p.c));
  const maxC = Math.max(...op.rangeCells.map(p => p.c)) + 1;
  const zFloor = TILE_Z[grid[op.r][op.c]] + 0.025;
  ctx.save();

  // 1. 連續深邃暗藍紫星點地板柔染（去除塑膠線框格）
  const q00 = project3D(minC, minR, zFloor);
  const q10 = project3D(maxC, minR, zFloor);
  const q11 = project3D(maxC, maxR, zFloor);
  const q01 = project3D(minC, maxR, zFloor);
  const ctr = project3D((minC + maxC) * 0.5, (minR + maxR) * 0.5, zFloor);
  ctx.beginPath();
  ctx.moveTo(q00.x, q00.y); ctx.lineTo(q10.x, q10.y);
  ctx.lineTo(q11.x, q11.y); ctx.lineTo(q01.x, q01.y);
  ctx.closePath();
  ctx.fillStyle = isS3 ? 'rgba(58, 66, 138, 0.24)' : 'rgba(92, 74, 158, 0.16)';
  ctx.fill();

  if (imgs.texas3VioletMist) {
    const spanW = Math.max(Math.hypot(q10.x - q00.x, q10.y - q00.y), Math.hypot(q11.x - q01.x, q11.y - q01.y)) * 1.06;
    const spanH = Math.max(Math.hypot(q01.x - q00.x, q01.y - q00.y), Math.hypot(q11.x - q10.x, q11.y - q10.y)) * 1.08;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(q00.x, q00.y); ctx.lineTo(q10.x, q10.y);
    ctx.lineTo(q11.x, q11.y); ctx.lineTo(q01.x, q01.y);
    ctx.closePath(); ctx.clip();
    ctx.globalAlpha = isS3 ? 0.52 : 0.36;
    ctx.drawImage(imgs.texas3VioletMist, ctr.x - spanW * 0.5, ctr.y - spanH * 0.5, spanW, spanH);
    ctx.restore();
  }

  // 極細舞台地面外框
  ctx.strokeStyle = isS3 ? 'rgba(186, 178, 245, 0.42)' : 'rgba(196, 181, 253, 0.52)';
  ctx.lineWidth = 1.25 * cam.zoom;
  ctx.beginPath();
  ctx.moveTo(q00.x, q00.y); ctx.lineTo(q10.x, q10.y);
  ctx.lineTo(q11.x, q11.y); ctx.lineTo(q01.x, q01.y);
  ctx.closePath(); ctx.stroke();

  // 2. S3 專屬：四角立柱 ＋ 雙股微垂節慶懸掛燈串與細緻燈泡（step_65.png）
  if (isS3) {
    const corners = [
      { r: minR, c: minC },
      { r: minR, c: maxC },
      { r: maxR, c: maxC },
      { r: maxR, c: minC }
    ];
    const postH = 0.60;
    const basePts = corners.map(pt => project3D(pt.c, pt.r, zFloor));
    const topPts = corners.map(pt => project3D(pt.c, pt.r, zFloor + postH));

    // 繪製四條邊的雙股下垂懸掛燈串（先畫後邊、再畫前邊）
    for (let e = 0; e < 4; e++) {
      const a = topPts[e];
      const b = topPts[(e + 1) % 4];
      const midA = { x: basePts[e].x + (a.x - basePts[e].x) * 0.72, y: basePts[e].y + (a.y - basePts[e].y) * 0.72 };
      const midB = { x: basePts[(e + 1) % 4].x + (b.x - basePts[(e + 1) % 4].x) * 0.72, y: basePts[(e + 1) % 4].y + (b.y - basePts[(e + 1) % 4].y) * 0.72 };
      const edgeLen = Math.hypot(b.x - a.x, b.y - a.y);
      const sag1 = Math.max(10, edgeLen * 0.14);
      const sag2 = Math.max(14, edgeLen * 0.18);

      const drawCatenary = (p0, p1, sag, bulbs, isUpper) => {
        const cx = (p0.x + p1.x) * 0.5;
        const cy = (p0.y + p1.y) * 0.5 + sag;
        ctx.strokeStyle = isUpper ? 'rgba(254, 243, 199, 0.72)' : 'rgba(216, 196, 255, 0.54)';
        ctx.lineWidth = (isUpper ? 1.15 : 0.9) * cam.zoom;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(cx, cy, p1.x, p1.y);
        ctx.stroke();

        for (let k = 1; k <= bulbs; k++) {
          const t = k / (bulbs + 1);
          const mt = 1 - t;
          const bx = mt * mt * p0.x + 2 * mt * t * cx + t * t * p1.x;
          const by = mt * mt * p0.y + 2 * mt * t * cy + t * t * p1.y + 1.5 * cam.zoom;
          const blink = 0.55 + 0.45 * Math.sin(animTime * 4.8 + e * 1.9 + k * 1.3);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = blink;
          if (imgs.texas3Lantern) {
            const ls = (isUpper ? 11 : 9) * cam.zoom;
            ctx.drawImage(imgs.texas3Lantern, bx - ls * 0.5, by - ls * 0.5, ls, ls);
          } else {
            ctx.fillStyle = k % 3 === 0 ? '#e9d5ff' : '#fef3c7';
            ctx.beginPath(); ctx.arc(bx, by, 1.8 * cam.zoom, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }
      };
      drawCatenary(a, b, sag1, 6, true);
      drawCatenary(midA, midB, sag2, 5, false);
    }

    // 四角修長象牙金燈柱 ＋ 頂端四芒星閃點
    for (let i = 0; i < 4; i++) {
      const bp = basePts[i], tp = topPts[i];
      const pg = ctx.createLinearGradient(tp.x, tp.y, bp.x, bp.y);
      pg.addColorStop(0, 'rgba(254, 249, 232, 0.92)');
      pg.addColorStop(0.55, 'rgba(226, 212, 255, 0.68)');
      pg.addColorStop(1, 'rgba(129, 140, 248, 0.25)');
      ctx.strokeStyle = pg;
      ctx.lineWidth = 2.1 * cam.zoom;
      ctx.beginPath(); ctx.moveTo(bp.x, bp.y); ctx.lineTo(tp.x, tp.y); ctx.stroke();

      if (imgs.texas3StarFlare) {
        const tw = 0.72 + 0.28 * Math.sin(animTime * 4.2 + i * 1.6);
        const ss = 16 * cam.zoom * tw;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.85 * tw;
        ctx.drawImage(imgs.texas3StarFlare, tp.x - ss * 0.5, tp.y - ss * 0.5, ss, ss);
        ctx.restore();
      }
    }
  }
  ctx.restore();
}

function drawPowerOverlay() {
  const showGrid = viewOpts.power || currentTool === 'PYLON' || currentTool === 'PUMP' || (selectedTileKey && (buildings.has(selectedTileKey) || BLUE_CORES.some(([br, bc]) => keyOf(br, bc) === selectedTileKey)));
  if (!showGrid) return;

  // 1. 供電覆蓋網格高亮（協議核心 1·3·5·7·5·3·1 + 供電樁 1·3·5·3·1）
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (!powerCoverage[r][c] || grid[r][c] === 'ocean') continue;
      const q = getTileTopQuad(r, c, TILE_Z[grid[r][c]] + 0.012);
      fillPoly(q, 'rgba(250, 204, 21, 0.14)', 'rgba(250, 204, 21, 0.45)', 1.0);
    }
  }

  // 2. 電力傳輸連線（協議核心 <-> 供電樁 <-> 水泵）
  if (powerLinks.length > 0) {
    ctx.save();
    ctx.setLineDash([7 * cam.zoom, 5 * cam.zoom]);
    ctx.lineDashOffset = -animTime * 28;
    powerLinks.forEach(lk => {
      const z1 = TILE_Z[grid[lk.fr][lk.fc]] + 0.48;
      const z2 = TILE_Z[grid[lk.tr][lk.tc]] + 0.42;
      const p1 = project3D(lk.fc + 0.5, lk.fr + 0.5, z1);
      const p2 = project3D(lk.tc + 0.5, lk.tr + 0.5, z2);
      ctx.strokeStyle = lk.kind === 'relay' ? 'rgba(250, 204, 21, 0.85)' : 'rgba(56, 189, 248, 0.85)';
      ctx.lineWidth = (lk.kind === 'relay' ? 2.4 : 2.0) * cam.zoom;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    });
    ctx.restore();
  }
}

function drawInteractionOverlay() {
  drawPowerOverlay();
  // 技能領域與跑馬燈外框特效
  operators.forEach(op => {
    if (op.type === 'WHITW2' && op.activeSkill === 2) drawS2RangeMarquee(op);
    if (op.type === 'SKADI2' && op.activeSkill >= 2) drawSkadi2SkillDomain(op);
    if (op.type === 'CHYUE') drawChyueSkillField(op);
    if (op.s2RangeShowTimer > 0 || (op.type === 'SVASH2' && op.activeSkill === 2)) drawSvash2S2Range(op);
    if ((op.type === 'SVASH2' && op.activeSkill === 3) || op.hasEagleBuff) {
      const cells = (op.type === 'SVASH2' && op.activeSkill === 3)
        ? op.rangeCells
        : getRotatedRange(op.r, op.c, 'SVASH2', op.dir, 3);
      drawSvash2S3Field(op, cells);
    }
    if (op.type === 'TEXAS2' && op.activeSkill >= 2) drawTexas2SkillField(op);
    if (op.type === 'YU' && op.activeSkill >= 2) drawYuSkillField(op);
  });

  if (pendingDeploy) {
    const isSv = pendingDeploy.type === 'SVASH2';
    const isTx = pendingDeploy.type === 'TEXAS2';
    const isCh = pendingDeploy.type === 'CHYUE';
    const isSk = pendingDeploy.type === 'SKADI2' || pendingDeploy.type === 'SEABORN';
    const isKal = pendingDeploy.type === 'KALTS2' || pendingDeploy.type === 'ANCHOR';
    const isYu = pendingDeploy.type === 'YU';
    const isWd = pendingDeploy.type === 'WISDEL';
    const rangeType = pendingDeploy.type === 'ANCHOR' ? 'KALTS2' : pendingDeploy.type;
    const range = getRotatedRange(pendingDeploy.r, pendingDeploy.c, rangeType, pendingDeploy.dir);
    range.forEach(({ r, c }) => fillPoly(getTileTopQuad(r, c), isWd ? 'rgba(251,113,133,0.24)' : isYu ? 'rgba(45,212,191,0.24)' : isSk ? 'rgba(244,114,182,0.22)' : isKal ? 'rgba(52,211,153,0.22)' : isSv ? 'rgba(56,189,248,0.22)' : isCh ? 'rgba(245,158,11,0.22)' : isTx ? 'rgba(129,140,248,0.24)' : 'rgba(168,85,247,0.25)', isWd ? '#fda4af' : isYu ? '#5eead4' : isSk ? '#f472b6' : isKal ? '#6ee7b7' : isSv ? '#7dd3fc' : isCh ? '#fcd34d' : isTx ? '#c4b5fd' : '#d8b4fe', 1.6));
    fillPoly(getTileTopQuad(pendingDeploy.r, pendingDeploy.c), 'rgba(255,209,102,0.35)', '#ffd166', 2.2);

    if (SpineEngine.ready) {
      const previewOpType = pendingDeploy.type === 'ANCHOR' ? 'KALTS2' : pendingDeploy.type;
      const desiredFace = SpineEngine.resolveFace(pendingDeploy.dir, previewOpType);
      if (!SpineEngine.previewInst ||
          SpineEngine.previewInst.modelKey !== desiredFace.modelKey ||
          SpineEngine.previewInst.flipX !== desiredFace.flipX) {
        SpineEngine.previewInst = SpineEngine.createInstance(pendingDeploy.dir, false, previewOpType);
      }
      drawOperator({
        r: pendingDeploy.r, c: pendingDeploy.c, dir: pendingDeploy.dir, type: previewOpType,
        spineInst: SpineEngine.previewInst, hp: 1, maxHp: 1, activeSkill: null, dying: false
      }, 0.78);
    }
    return;
  }

  if (currentTool === 'ANCHOR') {
    const kalOp = getKalts2Op();
    if (kalOp) {
      HIGH_TILES.forEach(([hr, hc]) => {
        const inRange = kalOp.rangeCells.some(c => c.r === hr && c.c === hc);
        if (!inRange && !operators.has(keyOf(hr, hc))) {
          fillPoly(getTileTopQuad(hr, hc), 'rgba(245,158,11,0.24)', '#fbbf24', 1.4);
        }
      });
    }
  }

  if (currentTool === 'PUMP') {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!isInfraFlatTile(grid[r][c]) || !isAdjacentToOcean(r, c)) continue;
        if (buildings.has(keyOf(r, c)) || operators.has(keyOf(r, c))) continue;
        const inPow = powerCoverage[r][c];
        fillPoly(getTileTopQuad(r, c, TILE_Z[grid[r][c]] + 0.015),
          inPow ? 'rgba(56, 189, 248, 0.24)' : 'rgba(251, 146, 60, 0.16)',
          inPow ? '#38bdf8' : '#fb923c', 1.4);
      }
    }
  }

  if (selectedTileKey && buildings.has(selectedTileKey)) {
    const b = buildings.get(selectedTileKey);
    if (b.kind === 'PYLON') {
      forEachPylonCell(b.r, b.c, (nr, nc) => {
        if (grid[nr][nc] !== 'ocean') {
          fillPoly(getTileTopQuad(nr, nc, TILE_Z[grid[nr][nc]] + 0.016), 'rgba(250,204,21,0.22)', '#facc15', 1.5);
        }
      });
    }
  }

  if (selectedTileKey && operators.has(selectedTileKey)) {
    const op = operators.get(selectedTileKey);
    const isSv = op.type === 'SVASH2';
    const isTx = op.type === 'TEXAS2';
    const isCh = op.type === 'CHYUE';
    const isKal = op.type === 'KALTS2';
    const isSk = op.type === 'SKADI2' || op.type === 'SEABORN';
    const isYu = op.type === 'YU';
    const isWd = op.type === 'WISDEL';
    const showCells = op.type === 'SKADI2' ? getSkadi2ExtendedCells(op) : op.rangeCells;
    showCells.forEach(({ r, c }) => {
      fillPoly(getTileTopQuad(r, c), isWd ? 'rgba(251,113,133,0.20)' : isYu ? 'rgba(45,212,191,0.20)' : isSk ? 'rgba(244,114,182,0.18)' : isKal ? 'rgba(52,211,153,0.18)' : isSv ? 'rgba(56,189,248,0.16)' : isCh ? 'rgba(245,158,11,0.18)' : isTx ? 'rgba(129,140,248,0.18)' : 'rgba(168,85,247,0.18)', isWd ? 'rgba(253,164,175,0.84)' : isYu ? 'rgba(94,234,212,0.82)' : isSk ? 'rgba(249,168,212,0.78)' : isKal ? 'rgba(110,231,183,0.78)' : isSv ? 'rgba(125,211,252,0.75)' : isCh ? 'rgba(252,211,77,0.78)' : isTx ? 'rgba(253,224,71,0.72)' : 'rgba(216,180,254,0.7)', 1.2);
    });
  }

  if (!hoveredTile) return;
  const { r, c } = hoveredTile;
  const q = getTileTopQuad(r, c);
  if (currentTool === 'INSPECT') fillPoly(q, 'rgba(0,245,212,0.12)', '#00f5d4', 2);
  else {
    const check = validatePlacement(r, c, currentTool);
    if (currentTool === 'PYLON' && check.ok) {
      forEachPylonCell(r, c, (nr, nc) => {
        if (grid[nr][nc] !== 'ocean') {
          fillPoly(getTileTopQuad(nr, nc, TILE_Z[grid[nr][nc]] + 0.018), 'rgba(250,204,21,0.20)', '#fde047', 1.3);
        }
      });
    }
    const okCol = currentTool === 'PYLON' ? '#fde047' : currentTool === 'PUMP' ? '#38bdf8' : currentTool === 'WISDEL' ? '#fda4af' : currentTool === 'YU' ? '#5eead4' : (currentTool === 'SKADI2' || currentTool === 'SEABORN') ? '#f472b6' : currentTool === 'KALTS2' || currentTool === 'ANCHOR' ? '#6ee7b7' : currentTool === 'EAGLE' || currentTool === 'SVASH2' ? '#7dd3fc' : currentTool === 'CHYUE' ? '#fcd34d' : currentTool === 'TEXAS2' ? '#c4b5fd' : '#d8b4fe';
    const okFill = currentTool === 'PYLON' ? 'rgba(250,204,21,0.34)' : currentTool === 'PUMP' ? 'rgba(56,189,248,0.32)' : currentTool === 'WISDEL' ? 'rgba(251,113,133,0.32)' : currentTool === 'YU' ? 'rgba(45,212,191,0.32)' : (currentTool === 'SKADI2' || currentTool === 'SEABORN') ? 'rgba(244,114,182,0.30)' : currentTool === 'KALTS2' || currentTool === 'ANCHOR' ? 'rgba(52,211,153,0.30)' : currentTool === 'EAGLE' || currentTool === 'SVASH2' ? 'rgba(56,189,248,0.30)' : currentTool === 'CHYUE' ? 'rgba(245,158,11,0.30)' : currentTool === 'TEXAS2' ? 'rgba(129,140,248,0.32)' : 'rgba(168,85,247,0.32)';
    fillPoly(q, check.ok ? okFill : 'rgba(255,77,109,0.22)', check.ok ? okCol : '#ff4d6d', 2.2);
  }
}

// 主繪製迴圈
let lastFrameTs = 0;
function frameLoop(ts) {
  if (!lastFrameTs) lastFrameTs = ts;
  const rawDt = Math.min(0.1, (ts - lastFrameTs) / 1000);
  lastFrameTs = ts;
  animTime += rawDt;

  const totalSimDt = rawDt * state.speed;
  let rem = totalSimDt;
  while (rem > 0) {
    const step = Math.min(rem, 0.04);
    updateSimulation(step);
    rem -= step;
  }

  const dpr = window.devicePixelRatio || 1;
  const w = canvas.width / dpr;
  const h = canvas.height / dpr;
  ctx.clearRect(0, 0, w, h);
  drawOceanBackground(w, h);

  // 檢查是否有幹員正開啟三技能（拉普蘭德：劇院紫金暗角；凜御銀灰：極寒雪域深藍暗角；德克薩斯：幽蘭夜宴靛金暗角）
  let hasWhitw2S3 = false, hasSvash2S3 = false, hasTexas2S3 = false, hasKalts2S3 = false;
  operators.forEach(op => {
    if (op.activeSkill === 3) {
      if (op.type === 'SVASH2') hasSvash2S3 = true;
      else if (op.type === 'TEXAS2') hasTexas2S3 = true;
      else if (op.type === 'KALTS2') hasKalts2S3 = true;
      else hasWhitw2S3 = true;
    }
  });

  seaPlankton.forEach(p => {
    p.x = (p.x + p.vx + 1) % 1;
    p.y = (p.y + p.vy + 1) % 1;
    const a = 0.16 + Math.sin(animTime * 2 + p.phase) * 0.12;
    ctx.fillStyle = hasWhitw2S3 ? `rgba(255, 209, 102, ${a * 1.4})` : hasTexas2S3 ? `rgba(196, 181, 253, ${a * 1.5})` : hasKalts2S3 ? `rgba(110, 231, 183, ${a * 1.5})` : hasSvash2S3 ? `rgba(165, 225, 255, ${a * 1.5})` : `rgba(0, 245, 212, ${a})`;
    ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2); ctx.fill();
  });

  drawInfraB11Deck();
  drawOfficialMapFloor();

  const colOrder = getColumnDrawOrder();
  for (let r = 0; r < ROWS; r++) {
    for (const c of colOrder) {
      if (grid[r][c] !== 'ocean') drawTile3D(r, c);
    }
  }

  // JT8-3 場景火焰裝置視覺提示（predefines trap_021_flame，僅環境視覺裝飾）
  if (FLAME_TRAPS && FLAME_TRAPS.length) {
    FLAME_TRAPS.forEach(ft => {
      const pt = project3D(ft.c + 0.5, ft.r + 0.5, TILE_Z[grid[ft.r][ft.c]] + 0.03);
      const pulse = 0.35 + Math.sin(animTime * 5 + ft.r + ft.c) * 0.15;
      ctx.save();
      ctx.fillStyle = `rgba(255, 130, 35, ${pulse})`;
      ctx.beginPath();
      ctx.ellipse(pt.x, pt.y, pt.scale * 0.16, pt.scale * 0.10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  // S3 氛圍暗幕（凸顯聚光燈、皇冠、極寒雪域或幽蘭假面舞會）
  if (hasWhitw2S3 || hasSvash2S3 || hasTexas2S3) {
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.18, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    if (hasWhitw2S3) {
      vig.addColorStop(0, 'rgba(60, 18, 95, 0.10)');
      vig.addColorStop(1, 'rgba(12, 4, 28, 0.42)');
    } else if (hasTexas2S3) {
      vig.addColorStop(0, 'rgba(42, 30, 88, 0.10)');
      vig.addColorStop(1, 'rgba(14, 10, 36, 0.38)');
    } else {
      vig.addColorStop(0, 'rgba(20, 48, 96, 0.10)');
      vig.addColorStop(1, 'rgba(8, 22, 52, 0.36)');
    }
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }

  drawRouteOverlay();
  drawInteractionOverlay();

  const drawables = [];
  operators.forEach(op => {
    drawables.push({ sortR: op.r, kind: 'op', obj: op });
    if (op.drones && !op.dying) {
      op.drones.forEach(d => drawables.push({ sortR: d.r, kind: 'drone', op, drone: d }));
    }
  });
  enemies.forEach(e => drawables.push({ sortR: e.r, kind: 'enemy', obj: e }));
  wdShadows.forEach(sh => drawables.push({ sortR: sh.r, kind: 'wdshadow', obj: sh }));
  BLUE_CORES.forEach(([br, bc]) => drawables.push({ sortR: br - 0.02, kind: 'pac', r: br, c: bc }));
  RED_GATES.forEach(([rr, rc]) => drawables.push({ sortR: rr - 0.02, kind: 'redgate', r: rr, c: rc }));
  buildings.forEach(b => drawables.push({ sortR: b.r - 0.01, kind: 'building', obj: b }));
  drawables.sort((a, b) => a.sortR - b.sortR);
  drawables.forEach(d => {
    if (d.kind === 'op') drawOperator(d.obj, 1.0);
    else if (d.kind === 'redgate') {
      drawGateWireframeCube(d.r, d.c, 'red');
    }
    else if (d.kind === 'pac') {
      if (window.EndfieldModels && window.EndfieldModels.drawProtocolCore) {
        const pCtr = project3D(d.c + 0.5, d.r + 0.5, TILE_Z.blue + 0.02);
        window.EndfieldModels.drawProtocolCore(ctx, pCtr.x, pCtr.y, pCtr.scale, animTime, true);
      }
    } else if (d.kind === 'building') {
      const b = d.obj;
      const bCtr = project3D(b.c + 0.5, b.r + 0.5, TILE_Z[grid[b.r][b.c]] + 0.02);
      if (window.EndfieldModels) {
        if (b.kind === 'PYLON' && window.EndfieldModels.drawElectricPylon) {
          window.EndfieldModels.drawElectricPylon(ctx, bCtr.x, bCtr.y, bCtr.scale, animTime, b.powered);
        } else if (b.kind === 'PUMP' && window.EndfieldModels.drawWaterPumpFilter) {
          window.EndfieldModels.drawWaterPumpFilter(ctx, bCtr.x, bCtr.y, bCtr.scale, animTime, b.powered);
        }
        if (!b.powered && window.EndfieldModels.drawNoPowerBadge) {
          window.EndfieldModels.drawNoPowerBadge(ctx, bCtr.x, bCtr.y, bCtr.scale, animTime);
        }
      }
    }
    else if (d.kind === 'drone') {
      if (d.drone && d.drone.kind === 'eagle') drawSingleEagleDrone(d.op, d.drone);
      else drawSingleWolfDrone(d.op, d.drone);
    }
    else if (d.kind === 'wdshadow') drawWisdelShadow(d.obj);
    else drawEnemy(d.obj);
  });

  // 繪製官方貼圖技能特效、金幣雨、投射物、火雨與粒子
  drawFxSpritesAndCoins();
  drawProjectiles();
  drawFireRain();

  energyOrbs.forEach(o => {
    const p1 = project3D(o.fc + 0.5, o.fr + 0.5, 0.65);
    const p2 = project3D(o.tc + 0.5, o.tr + 0.5, 0.85);
    const mx = (p1.x + p2.x) * 0.5, my = Math.min(p1.y, p2.y) - 32 * cam.zoom;
    const t = o.t;
    const x = (1-t)*(1-t)*p1.x + 2*(1-t)*t*mx + t*t*p2.x;
    const y = (1-t)*(1-t)*p1.y + 2*(1-t)*t*my + t*t*p2.y;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, 3.6 * cam.zoom, 0, Math.PI * 2);
    ctx.fillStyle = o.color; ctx.shadowBlur = 10; ctx.shadowColor = o.color; ctx.fill();
    ctx.restore();
  });

  fxParticles.forEach(p => {
    const pt = project3D(p.c + 0.5, p.r + 0.5, Math.max(0.1, p.z));
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(pt.x, pt.y, 2.8 * cam.zoom, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });

  floatTexts.forEach(f => {
    const pt = project3D(f.c + 0.5, f.r + 0.5, f.z);
    ctx.save();
    ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
    ctx.font = `900 ${Math.max(10, 12 * cam.zoom)}px monospace`;
    ctx.textAlign = 'center'; ctx.fillStyle = f.color;
    ctx.fillText(f.text, pt.x, pt.y);
    ctx.restore();
  });

  if (pendingDeploy) {
    const pt = project3D(pendingDeploy.c + 0.5, pendingDeploy.r + 0.5, TILE_Z[grid[pendingDeploy.r][pendingDeploy.c]] + 0.35);
    const hudEl = document.querySelector('.top-hud');
    const minTop = (hudEl ? hudEl.getBoundingClientRect().bottom : 52) + 78;
    const ov = document.getElementById('dir-overlay');
    ov.style.left = `${pt.x}px`; ov.style.top = `${Math.max(minTop, pt.y)}px`;
  }

  requestAnimationFrame(frameLoop);
}

// =========================================================================
// 14. UI 與控制事件
// =========================================================================
function updateHUD() {
  document.getElementById('hud-hp').textContent = `${state.coreHp} / ${state.maxCoreHp}`;
  document.getElementById('hud-kills').textContent = `${state.kills} / ${state.totalEnemies}`;
  document.getElementById('hud-kg').textContent = `${state.kgCollected} pts`;
  document.getElementById('hud-raw').textContent = Math.floor(state.rawDebris);
  document.getElementById('hud-alloy').textContent = Math.floor(state.alloy);
  document.getElementById('hud-dp').textContent = Math.floor(state.dp);
  const hudP = document.getElementById('hud-p');
  if (hudP) hudP.textContent = `${Math.floor(state.pPoints ?? 300)} P`;
  const hudPol = document.getElementById('hud-pollution');
  if (hudPol) {
    const maxPol = state.maxPollution || 500;
    const polInt = Math.ceil(state.pollution ?? maxPol);
    hudPol.textContent = `${polInt} / ${maxPol}`;
    hudPol.style.color = polInt <= 0 ? '#00f5d4' : '#38bdf8';
  }
  document.getElementById('hud-power').textContent = `${operators.size} / ${state.maxOperators}`;
  document.getElementById('deploy-cap').textContent = tr('deploy_cap', operators.size, state.maxOperators);

  const mins = String(Math.floor(state.combatTime / 60)).padStart(2, '0');
  const secs = String(Math.floor(state.combatTime % 60)).padStart(2, '0');
  if (state.phase === 'PREP') {
    document.getElementById('hud-time').textContent = tr('time_prep');
  } else {
    const curWave = state.combatTime < 195 ? '#1' : state.combatTime < 238 ? '#2' : state.combatTime < 267 ? '#3' : '#4';
    document.getElementById('hud-time').textContent = `W${curWave} ${mins}:${secs}`;
    document.getElementById('wave-label').textContent = tr('wave_combat', curWave, enemies.length);
  }
}

function startCombat() {
  if (state.phase !== 'PREP') return;
  state.phase = 'COMBAT';
  const btn = document.getElementById('btn-phase');
  btn.textContent = tr('btn_running');
  btn.classList.add('running');
  document.getElementById('phase-dot').classList.add('combat');
  playTone(440, 0.22, 'triangle', 0.08, 660);
  showToast(tr('toast_start'));
}

function cycleSpeed() {
  const speeds = [1, 2, 4];
  state.speed = speeds[(speeds.indexOf(state.speed) + 1) % speeds.length];
  document.getElementById('btn-speed').textContent = `${state.speed}x`;
}

function togglePause() {
  state.paused = !state.paused;
  const btn = document.getElementById('btn-pause');
  btn.textContent = state.paused ? tr('btn_resume') : tr('btn_pause');
  btn.classList.toggle('active', state.paused);
}

function toggleOpt(key) {
  viewOpts[key] = !viewOpts[key];
  document.getElementById(`tog-${key}`).classList.toggle('active', viewOpts[key]);
}

function toggleSfx() {
  sfxEnabled = !sfxEnabled;
  document.getElementById('tog-sfx').textContent = sfxEnabled ? tr('tog_sfx_on') : tr('tog_sfx_off');
}

function toggleGuide() {
  const body = document.getElementById('guide-body');
  body.classList.toggle('collapsed');
  document.getElementById('guide-icon').textContent = body.classList.contains('collapsed') ? '▶' : '▼';
}

function resetCamera() {
  cam.panX = 0; cam.panY = 26;
  cam.zoom = 0.67;
}

function placeBuilding(r, c, kind) {
  const res = validatePlacement(r, c, kind);
  if (!res.ok) {
    if (res.msg) showToast(res.msg);
    return false;
  }
  const def = INFRA_DEFS[kind];
  state.pPoints = Math.max(0, (state.pPoints || 0) - def.costP);
  const b = { r, c, kind, costP: def.costP, powered: Boolean(powerCoverage[r][c]) };
  buildings.set(keyOf(r, c), b);
  recalculatePowerGrid();
  playTone(kind === 'PYLON' ? 680 : 480, 0.14, 'triangle', 0.06, kind === 'PYLON' ? 1040 : 720);
  spawnBurst(r, c, kind === 'PYLON' ? '#facc15' : '#38bdf8', 14);
  const bName = trOpName(kind);
  if (kind === 'PUMP' && !b.powered) {
    spawnFloatText(r, c, tr('insp_pwr_off'), '#fb923c');
    showToast(tr('toast_pump_unpowered', bName, def.costP));
  } else {
    spawnFloatText(r, c, `${bName} (-${def.costP} P)`, kind === 'PYLON' ? '#fde047' : '#7dd3fc');
    showToast(tr('toast_built', bName, coordLabel(r, c), def.costP));
  }
  renderDeploymentBar();
  updateHUD();
  openInspectorAt(r, c);
  return true;
}

function selectTool(tool) {
  cancelDeploy();
  if (tool === currentTool && tool !== 'INSPECT') {
    currentTool = 'INSPECT';
  } else {
    currentTool = tool;
    if (OP_TYPE_TO_VOICE_KEY[tool]) playOperatorVoice(tool, 'select', false);
  }
  renderDeploymentBar();
  canvas.classList.toggle('crosshair', currentTool !== 'INSPECT');
}

function openDeployCompass(r, c, type) {
  pendingDeploy = { r, c, type, dir: 'LEFT' };
  SpineEngine.previewInst = SpineEngine.createInstance('LEFT', false, type);
  document.getElementById('dir-overlay').style.display = 'block';
  updateHoverTooltip();
}
function previewDir(dir) {
  if (pendingDeploy) {
    pendingDeploy.dir = dir;
    SpineEngine.previewInst = SpineEngine.createInstance(dir, false, pendingDeploy.type);
  }
}

function confirmDeploy(dir) {
  if (!pendingDeploy) return;
  const { r, c, type } = pendingDeploy;
  if (type === 'ANCHOR') {
    const kalOp = getKalts2Op();
    if (!kalOp || kalOp.activeSkill !== 3) {
      showToast('凱爾希三技能已結束'); cancelDeploy(); selectTool('INSPECT'); return;
    }
    if (Math.floor(state.dp) < 3) {
      showToast('DP 不足（需 3）'); cancelDeploy(); selectTool('INSPECT'); return;
    }
    state.dp -= 3;
    launchKalts2ToAnchor(kalOp, r, c, dir);
    cancelDeploy();
    selectTool('INSPECT');
    openInspectorAt(r, c);
    renderDeploymentBar();
    updateHUD();
    return;
  }
  const def = OP_DEFS[type];
  const curDp = getOpCurrentDp(type);
  if (Math.floor(state.dp) < curDp) {
    showToast(`DP 不足（需 ${curDp}）`); cancelDeploy(); selectTool('INSPECT'); return;
  }
  state.dp -= curDp;
  const st = rosterState[type] || { dpMod: 0, barrierRatio: 0, deploySlashStacks: 0 };
  const grantShield = st.barrierRatio > 0 ? Math.round(def.hp * st.barrierRatio) : 0;
  const slashStacks = st.deploySlashStacks || 0;
  if (rosterState[type]) {
    rosterState[type].dpMod = 0;
    rosterState[type].barrierRatio = 0;
    rosterState[type].deploySlashStacks = 0;
  }

  const spineInst = SpineEngine.createInstance(dir, type !== 'SEABORN', type);
  const isTx = type === 'TEXAS2';
  const isSv = type === 'SVASH2';
  const isKal = type === 'KALTS2';
  const isCh = type === 'CHYUE';
  const isSk = type === 'SKADI2';
  const isSb = type === 'SEABORN';
  const isYu = type === 'YU';
  const isWd = type === 'WISDEL';
  const eqSk = (isSv || isKal || isCh || isSk || isYu) ? 3 : isTx ? texas2DefaultSkill : 3;
  const initSp = (def.skills && def.skills[eqSk]) ? def.skills[eqSk].spInit : 0;
  const op = {
    r, c, type, dir, defObj: def, isSummon: !!def.isSummon,
    hp: def.hp, maxHp: def.hp, shieldHp: grantShield, atkTimer: 0.25,
    inspireAtk: 0, inspireDef: 0, skadi2InRange: false,
    seabornTimer: isSb ? (def.duration || 25) : 0, skadi2TickTimer: 0.35, yuTalent1Timer: 0.6,
    blocked: [], hitFlash: 0, dying: false, dieTimer: 0,
    activeSkill: null, skillTimer: 0, skillFxTimer: 0,
    equippedSkill: eqSk, sp: initSp, s2Charges: 2, s2Ammo: 10,
    s3Casts: 0, s3Transformed: false,
    s1CastFxTimer: 0, s2RangeShowTimer: 0,
    hasEagleBuff: false, eagleFlyTimer: 0,
    killedOne: false, traditionTriggered: false, s3InitDelay: 0, s3RainTick: 0,
    pendingDeploySlash: slashStacks, deploySlashTimer: slashStacks > 0 ? 0.35 : 0,
    lockedTargetUid: null, lockStacks: 0, droneCycle: 0, atkStep: 0,
    spineInst, drones: [],
    rangeCells: getRotatedRange(r, c, type, dir)
  };
  op.drones = (isSv || isTx || isKal || isCh || isSk || isSb || isYu || isWd) ? [] : createWolfDrones(op, 1);
  if (isWd) op.wdSpawnTimer = 1.2;
  operators.set(keyOf(r, c), op);
  if (isKal) {
    spawnFxSprite('kalts2Diamond', r, c, 0.44, 0.55, 0.35, 1.45, 'lighter', 0, { flat: true, alpha: 0.92 });
    spawnFxSprite('kalts2Vortex', r, c, 0.85, 0.55, 0.45, 1.45, 'lighter', 0, { flat: true, alpha: 0.90, rotVel: 3.5 });
    spawnBurst(r, c, '#6ee7b7', 12);
    playTone(690, 0.14, 'triangle', 0.05, 1020);
    applyKalts2MonumentTalent(op);
  } else {
    const curKal = getKalts2Op();
    if (curKal) applyKalts2MonumentTalent(curKal);
  }

  // 若銀灰正開啟 S3「變革已至」且場上尚無其他附著風雪之眼的隊友，自動為新部署的非銀灰隊友掛上風雪之眼
  const svOp = getSvash2Op();
  if (svOp && svOp.activeSkill === 3 && !isSv) {
    let anyoneHasEagle = false;
    operators.forEach(o => { if (o.hasEagleBuff) anyoneHasEagle = true; });
    if (!anyoneHasEagle) op.hasEagleBuff = true;
  }

  if (isSv) {
    spawnFxSprite('svash2FrostRing', r, c, 0.55, 0.58, 0.35, 1.45, 'lighter', 0, { flat: true, alpha: 0.92 });
    spawnFxSprite('svash2StarFlare', r, c, 0.72, 0.45, 0.45, 1.35, 'lighter', 0, { flat: false, alpha: 0.95 });
    spawnBurst(r, c, '#7dd3fc', 14);
    playTone(740, 0.14, 'triangle', 0.06, 1120);
  } else if (isTx) {
    spawnFxSprite('texas3VioletMist', r, c, 0.38, 0.45, 0.55, 1.25, 'source-over', 0, { flat: true, alpha: 0.55 });
    spawnFxSprite('texas3StarFlare', r, c, 0.72, 0.34, 0.42, 0.95, 'source-over', 0, { flat: false, alpha: 0.85, instantPop: true });
    spawnBurst(r, c, '#c4b5fd', 8);
    playTone(660, 0.14, 'triangle', 0.05, 990);
  } else if (isCh) {
    spawnFxSprite('chyueEightPetal', r, c, 0.46, 0.55, 0.45, 1.55, 'lighter', 0.8, { flat: true, alpha: 0.90 });
    spawnFxSprite('chyueInkShards', r, c, 0.62, 0.45, 0.45, 1.35, 'source-over', 0.4, { flat: false, alpha: 0.90 });
    spawnBurst(r, c, '#f59e0b', 12);
    playTone(460, 0.14, 'triangle', 0.05, 780);
  } else if (isSk) {
    // 濁心斯卡蒂紅女爵部署特效：銀白螺旋銀河＋粉紫蝶舞星塵 (BV1nz421S777 00:45)
    spawnFxSprite('skadi2DeployVortex', r, c, 0.85, 0.62, 0.55, 1.85, 'lighter', 3.4, { flat: true, alpha: 0.94, instantPop: true });
    spawnFxSprite('skadi2Butterfly', r, c, 0.95, 0.85, 0.42, 0.65, 'lighter', 0, { flat: false, alpha: 0.96, floatUp: 0.55 });
    spawnBurst(r, c, '#f472b6', 14);
    playTone(580, 0.16, 'sine', 0.05, 920);
    applySkadi2BuffsAll();
  } else if (isSb) {
    spawnFxSprite('skadi2S1MistHalo', r, c, 0.54, 0.60, 0.55, 1.45, 'lighter', 0, { flat: true, alpha: 0.88, instantPop: true });
    spawnBurst(r, c, '#fb7185', 12);
    playTone(380, 0.14, 'triangle', 0.045, 580);
    applySkadi2BuffsAll();
        } else if (isWd) {
    spawnFxSprite('wdRing', r, c, 0.12, 0.8, 0.8, 2.4, 'source-over', 0, { flat: true, alpha: 0.9 });
    spawnFxSprite('wdStarBurst', r, c, 0.80, 0.55, 0.50, 1.5, 'lighter', 0, { flat: false, alpha: 0.95, instantPop: true });
    spawnBurst(r, c, '#fb7185', 14);
    playTone(420, 0.16, 'triangle', 0.05, 760);
  } else if (isYu) {
    spawnFxSprite('yuCloudWave', r, c, 0.52, 0.65, 0.65, 1.75, 'lighter', 0, { flat: true, alpha: 0.88, instantPop: true });
    spawnFxSprite('yuBlossom', r, c, 0.72, 0.70, 0.40, 0.85, 'source-over', 0.3, { alpha: 0.92, floatUp: 0.45, rotVel: 2.4 });
    spawnBurst(r, c, '#2dd4bf', 14);
    playTone(500, 0.14, 'triangle', 0.05, 820);
  } else {
    spawnFxSprite('ring', r, c, 0.68, 0.55, 0.25, 1.35, 'lighter', 0, { ringColor: '#ffe09e' });
    spawnFxSprite('star', r, c, 0.95, 0.45, 0.5, 1.4, 'lighter', 0);
    spawnBurst(r, c, '#ffd166', 14);
    spawnCoinShower(r, c, 3, 0.8);
    playTone(620, 0.12, 'triangle', 0.06, 880);
  }

  // 緘默德克薩斯：全部 3 個技能皆為「部署後立即自動觸發」被動技能 (PRTS Wiki)
  if (isTx) {
    triggerOpSkill(r, c, texas2DefaultSkill, true);
  }
  if (OP_TYPE_TO_VOICE_KEY[type]) playOperatorVoice(type, 'deploy', true);

  const faceTxt = dir === 'UP' ? '戰鬥背面 BattleBack' : '戰鬥正面 BattleFront';
  const bonusTxt = grantShield > 0 ? ' · 已套用 50% 寒霜護盾' : (slashStacks > 0 ? ' · 即將發動風雪銳斬' : '');
  showToast(`已部署 ${def.name} 於 ${coordLabel(r, c)}（${faceTxt}${bonusTxt}）`);
  cancelDeploy();
  selectTool('INSPECT');
  openInspectorAt(r, c);
  renderDeploymentBar();
  updateHUD();
}

function cancelDeploy() {
  pendingDeploy = null;
  SpineEngine.previewInst = null;
  document.getElementById('dir-overlay').style.display = 'none';
}

function changeOpDirection(r, c, newDir) {
  const op = operators.get(keyOf(r, c));
  if (!op || op.dying) return;
  op.dir = newDir;
  op.rangeCells = getRotatedRange(r, c, op.type, newDir, (op.type === 'CHYUE' && op.s3Transformed) ? 'S3_EXPANDED' : op.activeSkill);
  op.spineInst = SpineEngine.createInstance(newDir, false, op.type);
  if (op.type === 'CHYUE' && op.s3Transformed && op.spineInst) {
    SpineEngine.setAnim(op.spineInst, 'Skill_3_Idle', true, 'Skill_3_Idle');
  } else if (op.activeSkill && op.spineInst) {
    SpineEngine.playSkillSequence(op.spineInst, op.defObj.skills[op.activeSkill].prefix);
  }
  playTone(540, 0.07, 'sine', 0.04, 700);
  refreshInspector();
}

function testOpAttack(r, c) {
  const op = operators.get(keyOf(r, c));
  if (!op || op.dying) return;
  const target = enemies.find(e => !e.hidden && isEnemyInOpRange(e, op)) ||
    (op.rangeCells.length ? op.rangeCells[Math.floor(op.rangeCells.length * 0.65)] : { r: op.r, c: op.c });
  if (op.type === 'SVASH2') fireSvash2Attack(op, target, !target.uid);
  else if (op.type === 'TEXAS2') fireTexas2Attack(op, target, !target.uid);
  else if (op.type === 'KALTS2') fireKalts2Attack(op, target, !target.uid);
  else if (op.type === 'CHYUE') fireChyueAttack(op, target, !target.uid);
  else if (op.type === 'SKADI2') testSkadi2Pulse(op, true);
  else if (op.type === 'YU') fireYuAttack(op, target, !target.uid);
  else if (op.type === 'WISDEL') wdPerformAttack(op, [target], !target.uid);
  else if (op.type === 'SEABORN') { const sk = getSkadi2Op(); if (sk) testSkadi2Pulse(sk, true); }
  else fireLapplandAttack(op, target, !target.uid);
  refreshInspector();
}

function triggerOpSkill(r, c, skillIdx, isAutoPassive = false) {
  const op = operators.get(keyOf(r, c));
  if (!op || op.dying) return;
  const sk = op.defObj.skills && op.defObj.skills[skillIdx];
  if (!sk) return;

  op.equippedSkill = skillIdx;
  playSkillChord(skillIdx);
  if (OP_TYPE_TO_VOICE_KEY[op.type]) playOperatorVoice(op.type, 'skill', !isAutoPassive, false);

  if (op.type === 'SKADI2') {
    triggerSkadi2Skill(op, skillIdx, state.phase === 'PREP');
    renderDeploymentBar();
    refreshInspector();
    updateHUD();
    return;
  }

  if (op.type === 'WISDEL') {
    triggerWisdelSkill(op, skillIdx, state.phase === 'PREP');
    renderDeploymentBar();
    refreshInspector();
    updateHUD();
    return;
  }

  if (op.type === 'YU') {
    triggerYuSkill(op, skillIdx, state.phase === 'PREP');
    renderDeploymentBar();
    refreshInspector();
    updateHUD();
    return;
  }

  if (op.type === 'CHYUE') {
    const isAutoCombatTrigger = (isAutoPassive === true);
    triggerChyueSkill(op, skillIdx, !isAutoCombatTrigger && state.phase === 'PREP');
    renderDeploymentBar();
    refreshInspector();
    updateHUD();
    return;
  }

  if (op.type === 'KALTS2') {
    if (skillIdx === 2 && op.activeSkill === 2) {
      // 保護性拒止可隨時手動停止技能
      op.activeSkill = null;
      op.skillTimer = 0;
      op.sp = 0;
      op.rangeCells = getRotatedRange(op.r, op.c, op.type, op.dir, null);
      if (op.spineInst) SpineEngine.endSkillSequence(op.spineInst, sk.prefix);
      renderDeploymentBar();
      refreshInspector();
      updateHUD();
      return;
    }
    op.activeSkill = skillIdx;
    op.skillTimer = sk.duration || 0;
    op.skillFxTimer = 0.45;
    op.rangeCells = getRotatedRange(op.r, op.c, op.type, op.dir, skillIdx);
    if (skillIdx === 2) op.s2Ammo = sk.maxAmmo || 10;
    if (op.spineInst) SpineEngine.playSkillSequence(op.spineInst, sk.prefix);
    applyKalts2MonumentTalent(op);
    if (skillIdx === 1) {
      spawnFxSprite('kalts2Orb', r, c, 0.95, 0.48, 0.45, 1.45, 'lighter', 0, { alpha: 0.95 });
      spawnFloatText(r, c, '應急肅正防線 · 攻速+50', '#6ee7b7');
    } else if (skillIdx === 2) {
      spawnFxSprite('kalts2VortexRed', r, c, 0.85, 0.60, 0.55, 1.65, 'lighter', 0, { flat: true, alpha: 0.92, rotVel: 4.0 });
      spawnFxSprite('kalts2FlowRed', r, c, 0.55, 0.60, 0.55, 1.75, 'source-over', 0, { flat: true, alpha: 0.90 });
      spawnFloatText(r, c, '保護性拒止 · 10發真傷爆裂！', '#fb7185');
    } else if (skillIdx === 3) {
      spawnFloatText(r, c, '破梏重生 · 獲得「戰術錨點」', '#6ee7b7');
    }
    renderDeploymentBar();
    refreshInspector();
    updateHUD();
    return;
  }

  if (op.type === 'SVASH2') {
    rosterState.eagleCost = sk.eagleCost || rosterState.eagleCost;

    if (skillIdx === 1) {
      // 一技能：周旋的謀略（瞬發 +10 DP、飛散稜晶與[C]菱片，待機欄最近幹員 -5 DP 並賦予 50% 護盾）
      op.activeSkill = null;
      op.skillTimer = 0;
      op.sp = 0;
      if (op.spineInst) SpineEngine.setAnim(op.spineInst, 'Skill_1_A', false, 'Idle');
      state.dp = Math.min(99, state.dp + 10);
      spawnFxSprite('svash2FrostRing', r, c, 0.45, 0.68, 0.4, 1.85, 'lighter', 0, { flat: true, alpha: 0.95 });
      spawnFxSprite('svash2StarFlare', r, c, 0.72, 0.48, 0.5, 1.55, 'lighter', 0, { flat: false, alpha: 0.95 });
      spawnSvash2DpShards(r, c, 5);
      spawnBurst(r, c, '#93c5fd', 14);
      const nearKey = findNearestWaitingToEagle();
      if (nearKey && rosterState[nearKey]) {
        rosterState[nearKey].dpMod -= 5;
        rosterState[nearKey].barrierRatio = 0.50;
        spawnFloatText(r, c, `+10 DP · ${OP_DEFS[nearKey].name} -5費/盾`, '#7dd3fc');
      } else {
        op.shieldHp = Math.round(op.maxHp * 0.50);
        spawnFloatText(r, c, '+10 DP · 寒霜護盾', '#7dd3fc');
      }
    } else if (skillIdx === 2) {
      // 二技能：御敵的鋒銳（瞬發 16 格真銀斬＋6s寒冷；最近幹員 -11 費[優先右側近衛/術師/狙擊]；左側幹員部署觸發範圍效果最多2層）
      op.activeSkill = null;
      op.skillTimer = 0;
      op.sp = Math.max(0, (op.sp || 0) - sk.spCost);
      performSvash2S2Slash(op, state.phase === 'PREP');
      const leftKeys = getOpsLeftOfEagle();
      leftKeys.forEach(lk => {
        if (rosterState[lk]) rosterState[lk].deploySlashStacks = Math.min(2, (rosterState[lk].deploySlashStacks || 0) + 1);
      });
      const nearKey = findNearestWaitingToEagle(true);
      let dpMsg = '';
      if (nearKey && rosterState[nearKey]) {
        const oldDp = getOpCurrentDp(nearKey);
        if (oldDp > 0) {
          rosterState[nearKey].dpMod -= 11;
          const newDp = getOpCurrentDp(nearKey);
          dpMsg = `${OP_DEFS[nearKey].name} ${oldDp}→${newDp} DP (-11)`;
        }
      }
      spawnFloatText(r, c, dpMsg ? `御敵的鋒銳 · ${dpMsg}` : '御敵的鋒銳！', '#bae6fd');
    } else if (skillIdx === 3) {
      // 三技能：變革已至（48s 極寒領域、暴風雪渦霧、冰牆、調換最高最低初始費，可附身風雪之眼予隊友）
      op.activeSkill = 3;
      op.skillTimer = sk.duration;
      op.skillFxTimer = 0.55;
      op.rangeCells = getRotatedRange(op.r, op.c, op.type, op.dir, 3);
      if (op.spineInst) SpineEngine.playSkillSequence(op.spineInst, sk.prefix);
      state.dp = Math.min(99, state.dp + 9);
      if (!rosterState.s3Swapped) {
        const swapKeys = ['WHITW2', 'SVASH2', 'TEXAS2', 'KALTS2', 'CHYUE'];
        let maxK = swapKeys[0], minK = swapKeys[0];
        swapKeys.forEach(skK => {
          if (rosterState[skK].baseDp > rosterState[maxK].baseDp) maxK = skK;
          if (rosterState[skK].baseDp < rosterState[minK].baseDp) minK = skK;
        });
        if (maxK !== minK) {
          const tmp = rosterState[maxK].baseDp;
          rosterState[maxK].baseDp = rosterState[minK].baseDp;
          rosterState[minK].baseDp = tmp;
          rosterState.s3Swapped = true;
        }
      }
      // 若場上已部署其他隊友且尚無風雪之眼附身，自動將風雪之眼附著至第一位隊友身上！
      let hasBuffedAlly = false;
      operators.forEach(ally => { if (ally.hasEagleBuff && !ally.dying) hasBuffedAlly = true; });
      if (!hasBuffedAlly) {
        for (const ally of operators.values()) {
          if (ally !== op && !ally.dying) {
            ally.hasEagleBuff = true;
            spawnFxSprite('svash2StarFlare', ally.r, ally.c, 0.85, 0.65, 0.55, 1.55, 'lighter', 0, { flat: false, alpha: 0.98 });
            spawnFloatText(ally.r, ally.c, '風雪之眼 協同！', '#7dd3fc');
            break;
          }
        }
      }
      spawnFxSprite('svash2FrostRing', r, c, 0.48, 0.85, 0.45, 2.45, 'lighter', 0, { flat: true, alpha: 0.96 });
      spawnFxSprite('svash2StarFlare', r, c, 0.85, 0.70, 0.6, 2.25, 'lighter', 0, { flat: false, alpha: 1.0 });
      spawnSvash2DpShards(r, c, 6);
      spawnBurst(r, c, '#a5b4fc', 18);
      spawnFloatText(r, c, '+9 DP · 變革已至', '#bae6fd');
    }
    renderDeploymentBar();
    refreshInspector();
    updateHUD();
    return;
  }

  if (op.type === 'TEXAS2') {
    texas2DefaultSkill = skillIdx;
    op.activeSkill = skillIdx;
    op.skillTimer = sk.duration;
    op.skillFxTimer = 0.25;
    op.s3InitDelay = 0;
    op.s3RainTick = 0;
    op.rangeCells = getRotatedRange(op.r, op.c, op.type, op.dir, skillIdx);

    if (op.spineInst) {
      if (skillIdx === 3) {
        SpineEngine.playSkillSequence(op.spineInst, sk.prefix);
      } else if (skillIdx === 2) {
        SpineEngine.playSkillSequence(op.spineInst, sk.prefix);
      } else {
        SpineEngine.setAnim(op.spineInst, 'Attack', false, 'Idle');
      }
    }

    if (skillIdx === 1) {
      spawnFxSprite('texas3VioletMist', r, c, 0.42, 0.55, 0.65, 1.35, 'source-over', 0, { flat: true, alpha: 0.62 });
      spawnTexas2ImpactVfx(r, c, 1, false);
      spawnFloatText(r, c, '細雨無聲 · 沉默/法傷', '#c4b5fd');
    } else if (skillIdx === 2) {
      // 二技能：陣雨連綿（部署立刻施放 3×3 官方筆觸圓刃斬造成 240% 法傷 + 10s -30% 法抗，並散落幽蘭花瓣與彩帶粒子）
      const hitDmg = op.defObj.atk * sk.aoeMult;
      spawnFxSprite('texas2RoundSlash', r, c, 0.52, 0.68, 1.38, 2.28, 'source-over', 0, { flat: true, alpha: 0.96, instantPop: true });
      spawnFxSprite('texas3Balloons', r - 0.15, c + 0.15, 1.05, 1.05, 0.58, 0.94, 'source-over', 0, { flat: false, alpha: 0.82 });
      for (let p = 0; p < 8; p++) {
        const ang = (p / 8) * Math.PI * 2 + 0.25;
        const dist = 0.72 + (p % 3) * 0.34;
        spawnFxSprite(p % 2 === 0 ? 'texas3PetalBlue' : 'texas3Ribbons', r + Math.sin(ang) * dist, c + Math.cos(ang) * dist, 0.58 + (p % 3) * 0.12, 0.55 + (p % 2) * 0.12, 0.42, 0.68, 'source-over', ang, {
          flat: false, alpha: 0.88, rotVel: p % 2 === 0 ? 2.8 : -2.6, floatUp: 0.32
        });
      }
      enemies.filter(e => isEnemyInOpRange(e, op)).forEach(e => {
        e.resDebuffTimer = Math.max(e.resDebuffTimer || 0, sk.resDebuffDur);
        spawnTexas2ImpactVfx(e.r, e.c, 2, false);
        dealDamageToEnemy(e, hitDmg, 'ARTS', op);
      });
      spawnFloatText(r, c, '陣雨連綿 · 圓刃斬(-30%法抗)', '#fde68a');
    } else if (skillIdx === 3) {
      // 三技能：劍雨滂沱（部署後於 3×3 四角降下細劍並爆發 2× 165% 法傷 + 2s 暈眩，隨後每秒召喚多把黃金狼首細劍）
      op.s3InitDelay = isAutoPassive ? 0.14 : 0.05;
      op.s3RainTick = 0.95;
      spawnFxSprite('texas3VioletMist', r, c, 0.38, 0.55, 0.72, 1.55, 'source-over', 0, { flat: true, alpha: 0.65 });
      spawnFxSprite('texas3StarFlare', r, c, 0.72, 0.36, 0.48, 0.98, 'source-over', 0, { flat: false, alpha: 0.85, instantPop: true });
      spawnFloatText(r, c, '劍雨滂沱 · 幽蘭夜宴', '#fde047');
    }

    renderDeploymentBar();
    refreshInspector();
    updateHUD();
    return;
  }

  // 荒蕪拉普蘭德技能啟動
  op.activeSkill = skillIdx;
  op.skillTimer = sk.duration;
  op.skillFxTimer = 0.35;
  op.rangeCells = getRotatedRange(op.r, op.c, op.type, op.dir, skillIdx);
  ensureDroneCount(op, sk.drones);
  if (op.spineInst) SpineEngine.playSkillSequence(op.spineInst, sk.prefix);

  if (skillIdx === 1) {
    spawnCoinShower(r, c, 3, 0.85);
    spawnFxSprite('ring', r, c, 0.72, 0.45, 0.3, 1.5, 'lighter', 0, { ringColor: '#ffe09e' });
    spawnBurst(r, c, '#ffd166', 10);
  } else if (skillIdx === 2) {
    spawnCoinShower(r, c, 4, 1.0);
    spawnFxSprite('crystalBurst', r, c, 0.82, 0.55, 0.45, 1.9, 'lighter', 1.4);
    spawnFxSprite('ring', r, c, 0.72, 0.5, 0.3, 1.9, 'lighter', 0, { ringColor: '#ffe09e' });
  } else if (skillIdx === 3) {
    spawnCoinShower(r, c, 6, 1.15);
    spawnFxSprite('crystalBurst', r, c, 0.86, 0.75, 0.5, 2.4, 'lighter', 1.8);
    spawnFxSprite('smoke', r, c, 0.90, 0.75, 0.6, 2.3, 'screen', 1.9);
    spawnFxSprite('ring', r, c, 0.74, 0.6, 0.3, 2.6, 'lighter', 0, { ringColor: '#ffe09e' });
    spawnFxSprite('ring', r, c, 0.78, 0.5, 0.2, 2.0, 'lighter', 0, { ringColor: '#9f7aea' });
    spawnFxSprite('star', r, c, 1.1, 0.42, 0.55, 2.1, 'lighter', 0);
  }

  refreshInspector();
}

function openInspectorAt(r, c) {
  const k = keyOf(r, c);
  selectedTileKey = k;
  const op = operators.get(k);
  const bld = buildings.get(k);
  const tType = grid[r][c];
  const lbl = coordLabel(r, c);

  const badges = document.getElementById('insp-badges');
  const stats = document.getElementById('insp-stats');
  const extra = document.getElementById('insp-extra');
  const actBtn = document.getElementById('insp-action-btn');
  badges.innerHTML = ''; stats.innerHTML = ''; extra.innerHTML = '';

  if (bld && !op) {
    const d = INFRA_DEFS[bld.kind];
    document.getElementById('insp-title').textContent = trOpName(bld.kind);
    document.getElementById('insp-sub').textContent = `GRID ${lbl} // ${d.en}`;
    badges.innerHTML = bld.powered
      ? `<span class="status-badge b-online">${tr('insp_pwr_ok')}</span>`
      : `<span class="status-badge" style="color:#fb923c;border-color:#fb923c;background:rgba(251,146,60,0.12);">${tr('insp_pwr_warn')}</span>`;
    if (bld.kind === 'PYLON') {
      stats.innerHTML = `
        <div class="insp-cell"><span>${tr('insp_cost')}</span><strong>${d.costP} P</strong></div>
        <div class="insp-cell"><span>${tr('insp_range')}</span><strong>${tr('insp_range_val')}</strong></div>
        <div class="insp-cell"><span>${tr('insp_pwr_stat')}</span><strong>${bld.powered ? tr('insp_pwr_on') : tr('insp_pwr_off')}</strong></div>
        <div class="insp-cell"><span>${tr('insp_conn')}</span><strong>${tr('insp_conn_val')}</strong></div>
      `;
    } else {
      const maxPol = state.maxPollution || 500;
      stats.innerHTML = `
        <div class="insp-cell"><span>${tr('insp_cost')}</span><strong>${d.costP} P</strong></div>
        <div class="insp-cell"><span>${tr('insp_eff')}</span><strong>${bld.powered ? `${PUMP_POLLUTION_RATE}/s` : '0/s'}</strong></div>
        <div class="insp-cell"><span>${tr('insp_fb')}</span><strong>${tr('insp_fb_val')}</strong></div>
        <div class="insp-cell"><span>${tr('insp_rem_pol')}</span><strong>${Math.ceil(state.pollution ?? maxPol)} / ${maxPol}</strong></div>
      `;
    }
    document.getElementById('insp-desc').textContent = bld.kind === 'PYLON' ? tr('dock_tip_pylon') : tr('dock_tip_pump');
    actBtn.style.display = 'block';
    actBtn.textContent = tr('insp_dismantle', bld.costP);
    document.getElementById('inspector').classList.add('open');
    syncHudLayout();
    return;
  }

  if (op) {
    const d = op.defObj;
    const isSv = op.type === 'SVASH2';
    const isTx = op.type === 'TEXAS2';
    const isKal = op.type === 'KALTS2';
    const isCh = op.type === 'CHYUE';
    const isSk = op.type === 'SKADI2';
    const isSb = op.type === 'SEABORN';
    const isYu = op.type === 'YU';
    const isWd = op.type === 'WISDEL';
    const face = SpineEngine.resolveFace(op.dir, op.type);
    const activeSk = op.activeSkill ? d.skills[op.activeSkill] : null;
    document.getElementById('insp-title').textContent = trOpName(op.type);
    document.getElementById('insp-sub').textContent = `GRID ${lbl} // ${d.en}`;
    const eqSk = d.skills ? d.skills[op.equippedSkill || 3] : null;
    const yuBlkCap = isYu ? (d.block + (op.activeSkill === 2 ? 2 : 0)) : d.block;
    badges.innerHTML =
      `<span class="status-badge b-purple">${face.viewLabel}</span>` +
      (isYu ? `<span class="status-badge b-online">🔥 本源鐵衛 · 阻擋 ${yuBlkCap}</span>` : '') +
      (isWd ? `<span class="status-badge b-online">💥 投擲手 · 余震 · 阻擋 ${d.block}</span>` : '') +
      (isWd && op.wdCamo ? `<span class="status-badge b-buff">👻 迷彩（魂靈之影周圍）</span>` : '') +
      (isWd ? `<span class="status-badge b-buff">👀 魂靈之影 ×${wdShadows.length}/3</span>` : '') +
      (isWd && op.wdOverload ? `<span class="status-badge b-buff">🔥 過載 80%×4連發</span>` : '') +
      (isWd && op.activeSkill === 3 && op.wdLockUid ? `<span class="status-badge b-buff">🎯 爆裂鎖定</span>` : '') +
      (isYu && op.activeSkill === 3 ? `<span class="status-badge b-buff">🏮 青翠防禦火牆展開</span>` : '') +
      (isKal ? `<span class="status-badge b-online">☁ 高空起飛</span>` : '') +
      (isSk ? `<span class="status-badge b-online">🌊 遠古血親（海嗣延伸）</span>` : '') +
      (isSb ? `<span class="status-badge b-buff">🐚 無敵共鳴裝置（${Math.ceil(op.seabornTimer || 0)}s）</span>` : '') +
      (op.inspireAtk > 0 ? `<span class="status-badge b-buff">✦ 鼓舞 +${op.inspireAtk}攻${op.inspireDef ? '/+' + op.inspireDef + '防' : ''}</span>` : '') +
      (isCh && op.s3Transformed ? `<span class="status-badge b-buff">🐉 我無變身（二連擊＋自動釋放）</span>` : (isCh && (op.equippedSkill || 3) === 3 ? `<span class="status-badge b-online">我無蓄勢 ${op.s3Casts || 0}/5</span>` : '')) +
      (op.hasEagleBuff ? `<span class="status-badge b-buff">🦅 風雪之眼協同中</span>` : '') +
      (isTx && !op.killedOne ? `<span class="status-badge b-buff">⚔ 劍術未擊殺(+8攻速/-25%傷)</span>` : '') +
      (isTx && op.traditionTriggered ? `<span class="status-badge b-online">✦ 傳統滿血再啟完成</span>` : '') +
      (op.breathTimer > 0 ? `<span class="status-badge" style="color:#fb923c;border-color:#fb923c;background:rgba(251,146,60,0.14);">🔥 烈焚灼息 ${Math.ceil(op.breathTimer)}s (-50%對黑蛇傷)</span>` : '') +
      (activeSk ? `<span class="status-badge b-buff">⚡ ${activeSk.name}</span>` : `<span class="status-badge b-online">● ${isSv ? '戰術先鋒 · 阻擋 ' + d.block : isTx ? '處決者 · 阻擋 ' + d.block : isKal ? '守望者醫療 · 阻擋 ' + d.block : isCh ? '鬥士近衛 · 阻擋 ' + d.block : isSk ? '吟游者 · 阻擋 ' + d.block : isWd ? '投擲手 · 阻擋 ' + d.block : isYu ? '禮尚往來 25%庇護' : isSb ? '海嗣裝置 · 無敵' : '浮游暗狼 ×' + op.drones.length}</span>`);

    const realAtk = Math.round(getOpEffectiveAtk(op) * (activeSk ? activeSk.atkMult : 1));
    const dmgLbl = isWd ? (op.activeSkill === 3 ? '物理爆裂＋殘影' : '物理溅射＋余震') : isYu ? (op.activeSkill === 2 ? '群體法術＋灼燃' : '近戰＋灼燃損傷') : isSk ? (op.activeSkill === 3 ? '真實傷害＋鼓舞' : '吟游治療/鼓舞') : isSb ? '共鳴延伸' : isKal ? (op.activeSkill === 2 ? '真實傷害' : '治療') : (isTx && op.activeSkill >= 2) ? '法術' : (d.dmgType === 'PHYS' ? '物理' : '法術');
    const compLabel = isWd ? '技力 SP / 彈藥' : isYu ? '防禦力 / 技力 SP' : isKal ? '彈藥 / 技力 SP' : isSv ? '寒霜盾 / 技力 SP' : isTx ? '處決被動 / 天賦' : isCh ? '技力 SP / 我無層數' : isSk ? '技力 SP / 鼓舞' : isSb ? '剩餘持續 / 無敵' : '技力 SP / 暗狼';
    const spStr = eqSk ? `${Math.floor(op.sp || 0)}/${eqSk.spCost}` : '0';
    const yuDefShow = isYu ? Math.round((d.def || 0) * (op.activeSkill === 1 ? 1.70 : op.activeSkill === 3 ? 2.10 : 1.0) + (op.inspireDef || 0)) : d.def;
    const compVal = isWd
      ? (op.activeSkill === 3 ? `彈藥 ${op.s2Ammo ?? 6}/6` : op.activeSkill ? `${Math.ceil(op.skillTimer)}s${op.wdOverload ? ' 過載' : ''}` : `SP ${spStr}${(op.equippedSkill || 3) === 1 && (op.sp || 0) >= 2 ? ' 強化就緒' : ''}`)
      : isYu
      ? `🛡${yuDefShow} · ${activeSk ? Math.ceil(op.skillTimer) + 's' : 'SP ' + spStr}`
      : isKal
      ? (op.activeSkill === 2 ? `彈藥 ${op.s2Ammo}/10` : op.activeSkill === 3 ? '戰術錨點就緒' : `SP ${spStr}`)
      : isSk
      ? (activeSk ? (op.activeSkill === 2 ? '永續啟動中' : Math.ceil(op.skillTimer) + 's') : `SP ${spStr}`)
      : isSb
      ? `${Math.ceil(op.seabornTimer || 0)}s / 25s`
      : isSv
      ? `${op.shieldHp > 0 ? '🛡' + Math.ceil(op.shieldHp) : '0盾'} · SP ${spStr}`
      : isCh
      ? `SP ${spStr}${eqSk && eqSk.maxCharges ? ' (' + Math.floor((op.sp || 0) / eqSk.spCost) + '/' + eqSk.maxCharges + '充)' : ''} · ${op.s3Transformed ? '已變身' : (op.s3Casts || 0) + '/5'}`
      : isTx
        ? `${activeSk ? Math.ceil(op.skillTimer) + 's' : '平A期'} · ${op.traditionTriggered ? '傳統已發' : '傳統就緒'}`
        : `SP ${spStr} · ×${op.drones.length}`;
    stats.innerHTML = `
      <div class="insp-cell"><span>${tr('insp_hp')}</span><strong id="insp-hp-val">${Math.ceil(op.hp)} / ${op.maxHp}</strong></div>
      <div class="insp-cell"><span>${tr('insp_atk_attr')}</span><strong>${realAtk} (${dmgLbl})</strong></div>
      <div class="insp-cell"><span>${compLabel}</span><strong id="insp-comp-val">${compVal}</strong></div>
      <div class="insp-cell"><span>${tr('insp_cur_anim')}</span><strong id="insp-cur-anim">${(() => {
        const tr2 = op.spineInst && op.spineInst.animState && op.spineInst.animState.getCurrent && op.spineInst.animState.getCurrent(0);
        return (tr2 && tr2.animation && tr2.animation.name) || (op.spineInst ? op.spineInst.currentAnim : 'Idle');
      })()}</strong></div>
    `;
    document.getElementById('insp-desc').textContent = activeSk ? activeSk.desc : d.desc;

    const dirLabels = [['UP',`▲ ${tr('dir_back')}`],['DOWN',`▼ ${tr('dir_front')}`],['LEFT',`◀ ${tr('dir_front')}`],['RIGHT',`▶ ${tr('dir_front')}`]];
    let dirHtml = `<div class="insp-section-lbl">${tr('insp_dir_lbl')}</div><div class="dir-mini-row">`;
    dirLabels.forEach(([dk, dl]) => {
      dirHtml += `<button class="btn-tac ${op.dir === dk ? 'active' : ''}" style="padding:5px 4px;font-size:10px;" onclick="changeOpDirection(${r},${c},'${dk}')">${dl}</button>`;
    });
    dirHtml += `</div>`;

    let skillHtml = `<div class="insp-section-lbl">${tr('insp_sk_lbl')}</div><div class="skill-btn-col">`;
    const testLabel = tr('insp_test_btn');
    skillHtml += `<button class="btn-skill atk-test" onclick="testOpAttack(${r},${c})"><span>${testLabel}</span><span>TEST</span></button>`;
    if (!isSb) {
    [1, 2, 3].forEach(idx => {
      const sk = d.skills[idx];
      const isAct = isCh ? (op.equippedSkill === idx && idx === 3 && op.s3Transformed) : (op.activeSkill === idx);
      const tagTxt = isAct
        ? (sk.maxAmmo ? (`停 ${op.s2Ammo}/${sk.maxAmmo}`) : isCh ? '變身自動' : (isSk && idx === 2 ? '永續' : Math.ceil(op.skillTimer) + 's'))
        : isWd ? (sk.maxAmmo ? `${sk.maxAmmo}發彈藥` : sk.offensiveRecovery ? `攻回 ${sk.spCost}SP` : `${sk.duration}s · ${sk.spCost}SP`) : isYu ? (sk.defensiveRecovery ? `受擊 ${sk.spCost}SP` : `${sk.duration}s · ${sk.spCost}SP`) : isSk ? (sk.duration >= 10000 ? `自動 ${sk.spCost}SP` : `${sk.duration}s · ${sk.spCost}SP`) : isCh ? (sk.offensiveRecovery ? `攻回 ${sk.spCost}SP` : `自回 ${sk.spCost}SP`) : isKal ? (sk.maxAmmo ? '10發彈藥' : sk.duration + 's') : isSv ? (sk.duration > 0 ? sk.duration + 's' : '瞬發') : isTx ? ('被動 ' + sk.duration + 's') : (sk.drones + '狼 · ' + sk.duration + 's');
      skillHtml += `<button class="btn-skill ${isAct ? 'active' : ''}" onclick="triggerOpSkill(${r},${c},${idx})">
        <span>[${idx}] ${sk.name}</span>
        <span>${tagTxt}</span>
      </button>`;
    });
    }
    skillHtml += `</div>`;

    extra.innerHTML = dirHtml + skillHtml;
    actBtn.style.display = 'block';
    actBtn.textContent = tr('insp_retreat', Math.floor(d.dp * 0.5));
  } else {
    const tPack = tr('terrains');
    const [title, desc] = tPack[tType] || ['Tile', ''];
    document.getElementById('insp-title').textContent = title;
    document.getElementById('insp-sub').textContent = `GRID ${lbl} (${r}, ${c})`;
    badges.innerHTML = `<span class="status-badge b-online">${tr('insp_badge_tile')}</span>`;
    document.getElementById('insp-desc').textContent = desc;
    actBtn.style.display = 'none';
  }
  document.getElementById('inspector').classList.add('open');
  syncHudLayout();
}

function refreshInspector() {
  if (!selectedTileKey) return;
  const [r, c] = selectedTileKey.split(',').map(Number);
  openInspectorAt(r, c);
}
function closeInspector() {
  selectedTileKey = null;
  document.getElementById('inspector').classList.remove('open');
}

function removeAt(r, c) {
  const k = keyOf(r, c);
  if (buildings.has(k)) {
    const b = buildings.get(k);
    buildings.delete(k);
    state.pPoints = (state.pPoints || 0) + (b.costP || 0);
    if (selectedTileKey === k) closeInspector();
    recalculatePowerGrid();
    playTone(240, 0.1, 'sine', 0.05, 160);
    showToast(tr('toast_dismantled', trOpName(b.kind), b.costP));
    renderDeploymentBar();
    updateHUD();
    return;
  }
  if (operators.has(k)) {
    const op = operators.get(k);
    const refund = op.isSummon ? 0 : Math.floor(op.defObj.dp * 0.5);
    operators.delete(k);
    state.dp = Math.min(99, state.dp + refund);
    if (selectedTileKey === k) closeInspector();
    if (op.type === 'WISDEL') {
      wdShadows = [];
    }
    if (op.type === 'SVASH2') {
      operators.forEach(ally => { ally.hasEagleBuff = false; });
    }
    if (op.type === 'SKADI2') {
      const sb = getSeabornOp();
      if (sb) operators.delete(keyOf(sb.r, sb.c));
      applySkadi2BuffsAll();
    }
    if (op.type === 'SEABORN') {
      rosterState.seabornCd = 30;
      applySkadi2BuffsAll();
    }
    playTone(260, 0.1, 'sine', 0.05, 180);
    showToast(op.isSummon ? `已撤退 ${op.defObj.name}（再部署冷卻 30s）` : `已撤退 ${op.defObj.name}，返還 +${refund} DP`);
    renderDeploymentBar();
    updateHUD();
  }
}

function executeInspectorAction() {
  if (!selectedTileKey) return;
  const [r, c] = selectedTileKey.split(',').map(Number);
  removeAt(r, c);
}

function triggerEndModal(victory) {
  state.phase = victory ? 'VICTORY' : 'DEFEAT';
  if (victory) {
    const winOps = Array.from(operators.values()).filter(o => OP_TYPE_TO_VOICE_KEY[o.type]);
    if (winOps.length) playOperatorVoice(winOps[Math.floor(Math.random() * winOps.length)].type, 'win', true);
  }
  document.getElementById('result-card').classList.toggle('defeat', !victory);
  const maxPol = state.maxPollution || 500;
  const remPol = Math.max(0, Math.ceil(state.pollution ?? maxPol));
  const polDone = remPol <= 0;
  document.getElementById('res-title').textContent = victory ? (polDone ? tr('res_win_full') : tr('res_win')) : tr('res_loss');
  document.getElementById('res-sub').textContent = victory
    ? (polDone ? tr('res_sub_full') : tr('res_sub_win', remPol))
    : tr('res_sub_loss');
  const hpPct = Math.round((state.coreHp / state.maxCoreHp) * 100);
  const rank = !victory ? 'C' : (state.coreHp === state.maxCoreHp && state.bossKilled && polDone ? 'S+' : (state.coreHp === state.maxCoreHp && state.bossKilled ? 'S' : state.coreHp >= 2 ? 'A' : 'B'));
  document.getElementById('rep-kg').textContent = `${state.kgCollected} pts · ${tr('res_purified', Math.round(maxPol - (state.pollution ?? maxPol)), maxPol)}`;
  document.getElementById('rep-boss').textContent = state.bossKilled ? tr('res_boss_yes') : tr('res_boss_no');
  document.getElementById('rep-hp').textContent = `${hpPct}% (${state.coreHp}/${state.maxCoreHp})`;
  document.getElementById('rep-rank').textContent = rank;
  document.getElementById('result-modal').classList.add('open');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function updateHoverTooltip() {
  const tip = document.getElementById('hover-tip');
  if (!hoveredTile || isDragging || pendingDeploy) { tip.style.display = 'none'; return; }
  const { r, c } = hoveredTile;
  const lbl = coordLabel(r, c);
  let text = '', isErr = false;
  if (currentTool === 'INSPECT') {
    const k = keyOf(r, c);
    if (operators.has(k)) text = tr('tip_op', trOpName(operators.get(k).type), lbl);
    else if (buildings.has(k)) {
      const b = buildings.get(k);
      text = tr('tip_bld', trOpName(b.kind), lbl, b.powered);
    } else {
      text = (grid[r][c] === 'blue' ? tr('tip_pac', lbl) : grid[r][c] === 'infra_land' ? tr('tip_infra', lbl) : `${lbl} · ${grid[r][c].toUpperCase()}`);
    }
  } else {
    const res = validatePlacement(r, c, currentTool);
    text = res.ok ? `[${lbl}] ${res.msg}` : `[${lbl}] ${res.msg || '點擊空白處取消選取'}`;
    isErr = !res.ok;
  }
  tip.textContent = text;
  tip.classList.toggle('err', isErr);
  tip.style.display = 'block';
  tip.style.left = `${Math.min(window.innerWidth - 280, pointerPos.x + 16)}px`;
  tip.style.top = `${Math.max(70, pointerPos.y - 34)}px`;
}

// =========================================================================
// 15. 輸入事件
// =========================================================================
function syncHudLayout() {
  const hud = document.querySelector('.top-hud');
  const dock = document.querySelector('.left-dock');
  const insp = document.getElementById('inspector');
  const bot = document.querySelector('.bottom-dock');
  if (!hud) return;
  const hudBot = Math.ceil(hud.getBoundingClientRect().bottom);
  const botTop = bot ? Math.floor(bot.getBoundingClientRect().top) : window.innerHeight - 98;
  if (dock) dock.style.top = `${hudBot + 5}px`;
  if (insp && window.innerWidth > 860) {
    insp.style.top = `${hudBot + 6}px`;
    insp.style.maxHeight = `${Math.max(180, botTop - hudBot - 14)}px`;
  }
}

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  syncHudLayout();
}
window.addEventListener('resize', resizeCanvas);
canvas.addEventListener('contextmenu', e => e.preventDefault());

canvas.addEventListener('pointerdown', e => {
  pointerPos = { x: e.clientX, y: e.clientY };
  if (e.button === 2 && pendingDeploy) { cancelDeploy(); return; }
  if (e.button === 2 || spacePressed || (e.button === 0 && currentTool === 'INSPECT')) {
    isDragging = true;
    dragInfo = { x: e.clientX, y: e.clientY, panX: cam.panX, panY: cam.panY, moved: false };
    canvas.classList.add('grabbing');
  } else if (e.button === 0) {
    handleBoardClick(e.clientX, e.clientY);
  }
});

window.addEventListener('pointermove', e => {
  pointerPos = { x: e.clientX, y: e.clientY };
  if (isDragging) {
    const dx = e.clientX - dragInfo.x, dy = e.clientY - dragInfo.y;
    if (Math.hypot(dx, dy) > 4) dragInfo.moved = true;
    cam.panX = dragInfo.panX + dx; cam.panY = dragInfo.panY + dy;
  }
  hoveredTile = (e.target === canvas) ? pickTile(e.clientX, e.clientY) : null;
  updateHoverTooltip();
});

window.addEventListener('pointerup', e => {
  if (isDragging) {
    isDragging = false;
    canvas.classList.remove('grabbing');
    if (e.button === 0 && currentTool === 'INSPECT' && !dragInfo.moved && !spacePressed && e.target === canvas) {
      handleBoardClick(e.clientX, e.clientY);
    }
  }
});

canvas.addEventListener('wheel', e => {
  e.preventDefault();
  cam.zoom = Math.min(1.85, Math.max(0.58, cam.zoom + (e.deltaY < 0 ? 0.09 : -0.09)));
}, { passive: false });

function handleBoardClick(mx, my) {
  if (pendingDeploy) {
    cancelDeploy();
    selectTool('INSPECT');
    return;
  }
  const hit = pickTile(mx, my);
  if (!hit) {
    selectTool('INSPECT');
    closeInspector();
    return;
  }
  const { r, c } = hit;
  const k = keyOf(r, c);
  if (currentTool === 'INSPECT') {
    if (operators.has(k) || buildings.has(k) || grid[r][c] === 'blue' || grid[r][c] === 'infra_land') openInspectorAt(r, c);
    else closeInspector();
    return;
  }
  if (currentTool === 'PYLON' || currentTool === 'PUMP') {
    const res = validatePlacement(r, c, currentTool);
    if (res.ok) {
      placeBuilding(r, c, currentTool);
    } else {
      if (res.msg) showToast(res.msg);
      selectTool('INSPECT');
      if (buildings.has(k) || operators.has(k)) openInspectorAt(r, c);
      else closeInspector();
    }
    return;
  }
  if (currentTool === 'EAGLE') {
    const res = validatePlacement(r, c, 'EAGLE');
    if (res.ok && operators.has(k)) {
      operators.forEach(o => { o.hasEagleBuff = false; });
      const target = operators.get(k);
      target.hasEagleBuff = true;
      spawnFxSprite('svash2StarFlare', r, c, 0.85, 0.65, 0.55, 1.55, 'lighter', 0, { flat: false, alpha: 0.98 });
      spawnFloatText(r, c, '風雪之眼 附身協同！', '#7dd3fc');
      showToast(`已將「風雪之眼」部署於 ${target.defObj.name}！`);
      selectTool('INSPECT');
      openInspectorAt(r, c);
      return;
    }
    // 點擊空白處／無效目標即取消選取
    selectTool('INSPECT');
    if (operators.has(k)) openInspectorAt(r, c);
    return;
  }
  if (currentTool === 'ANCHOR') {
    const res = validatePlacement(r, c, 'ANCHOR');
    if (!res.ok) {
      if (res.msg) showToast(res.msg);
      selectTool('INSPECT');
      if (operators.has(k)) openInspectorAt(r, c);
      else closeInspector();
      return;
    }
    openDeployCompass(r, c, 'ANCHOR');
    return;
  }
  if (OP_DEFS[currentTool]) {
    const res = validatePlacement(r, c, currentTool);
    if (!res.ok) {
      if (res.msg && res.msg.includes('DP 不足')) showToast(res.msg);
      selectTool('INSPECT');
      if (operators.has(k)) openInspectorAt(r, c);
      else closeInspector();
      return;
    }
    openDeployCompass(r, c, currentTool);
  }
}

window.addEventListener('keydown', e => {
  if (e.code === 'Space') { spacePressed = true; canvas.classList.add('grabbing'); }
  if (e.key === 'Escape') { cancelDeploy(); selectTool('INSPECT'); closeInspector(); }
  if (pendingDeploy) {
    if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') confirmDeploy('UP');
    if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') confirmDeploy('DOWN');
    if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') confirmDeploy('LEFT');
    if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') confirmDeploy('RIGHT');
    return;
  }
  if (selectedTileKey && operators.has(selectedTileKey) && ['1','2','3'].includes(e.key)) {
    const [r, c] = selectedTileKey.split(',').map(Number);
    triggerOpSkill(r, c, Number(e.key));
  }
});
window.addEventListener('keyup', e => {
  if (e.code === 'Space') { spacePressed = false; if (!isDragging) canvas.classList.remove('grabbing'); }
});

window.onload = function () {
  resizeCanvas();
  initPlankton();
  FxAssets.init();
  SpineEngine.init();
  resetGame();
  setStageLanguage(detectInitialStageLang());
  try { if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'stageReady' }, '*'); } catch (_) {}
  requestAnimationFrame(frameLoop);
};
