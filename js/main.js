document.addEventListener('DOMContentLoaded', () => {

    /* ======================================================================
       MULTI-LANGUAGE LOCALIZATION DICTIONARY (EN Default, ZH-TW, JA)
       ====================================================================== */
    let currentLang = 'en';

    const i18nData = {
        en: {
            htmlLang: 'en',
            pageTitle: 'SDG 14 Life Below Water | Deep-Sea Exploration & Biosphere Terminal',
            preloader_kicker: 'UN SUSTAINABLE GOAL 14',
            logo_w1: 'DEEP', logo_w2: 'BLUE', logo_w3: 'OCEAN',
            badge_c1: 'SD', badge_c2: 'G', badge_c3: 'UN',
            nav_brand_title: 'SDG 14 Ocean',
            nav_hero: 'Surface Overview',
            nav_lore: '3D Sonar Archives',
            nav_depth: 'Vertical Ocean Zones',
            nav_targets: '10 Global Targets',
            nav_sim: '2050 Biosphere Sim',
            nav_quiz: 'Guardian Challenge',
            nav_stage: 'JT8-3 Ocean Defense',
            stage_kicker: 'FINAL MISSION • TACTICAL OCEAN PURIFICATION',
            stage_heading: 'JT8-3 Tactical Ocean Defense & Purification',
            stage_sub: 'Command operators to hold off the Immortal Black Snake while deploying Endfield Power Pylons and Water Pumps along the coast to purify all 1,000 ocean pollution points.',
            stage_fullscreen: 'Fullscreen',
            stage_standalone: 'Open Standalone',
            util_replay: 'Replay Intro',
            sound_on: 'Audio: On',
            sound_off: 'Audio: Off',
            pin_on: 'Unpin Sidebar',
            pin_off: 'Pin Sidebar',
            cta_compact: 'JOIN<br>ACT',
            cta_full: 'JOIN OCEAN ACTION',
            hud_depth_label: 'Current Dive Depth',
            hud_atm_label: 'PRESSURE ATM',
            hud_temp_label: 'TEMP °C',
            hud_zone_epi: 'Sunlit Epipelagic',
            hud_zone_meso: 'Mesopelagic Twilight',
            hud_zone_bathy: 'Bathypelagic Midnight',
            hud_zone_abyss: 'Abyssopelagic Trench',
            hero_pill: 'Conserve and sustainably use the oceans, seas and marine resources',
            hero_title_1: 'Dive Into the Abyss',
            hero_title_2: "Protect Earth's Blue Heart",
            hero_lead: "Oceans cover over 70% of Earth's surface, nurturing extraordinary marine biodiversity while regulating climate and generating oxygen. Yet plastic pollution, ocean acidification, and overfishing are pushing our blue planet toward critical tipping points. Scroll down to launch the deep-sea submersible from sunlit reefs to the 4,000-meter abyssal plain.",
            hero_btn_lore: 'Inspect 3D Sonar Archives',
            hero_btn_dive: 'Explore Vertical Ocean Zones',
            hero_lockup_kicker: 'UN SUSTAINABLE GOAL',
            vitals_title: 'Global Ocean Key Metrics',
            vital_1_title: 'Earth Surface Covered',
            vital_1_sub: '97% of global water',
            vital_2_title: 'Human CO₂ Absorbed',
            vital_2_sub: 'Buffers climate warming',
            vital_3_unit: 'B+',
            vital_3_title: 'People Rely on Oceans',
            vital_3_sub: 'Primary protein & livelihoods',
            vital_4_unit: 'M',
            vital_4_title: 'Tons of Plastic / Year',
            vital_4_sub: '1 garbage truck per minute',
            vitals_source: 'Source: UN DESA / UNEP 2025',
            scroll_hint: 'SCROLL TO DIVE • DESCEND INTO 3D SONAR ARCHIVES',
            lore_heading: 'Ocean Biosphere Lore',
            lore_sub: 'Drag the central 3D point-cloud hologram or cycle through six core marine conservation systems and deep-sea habitats.',
            lore_drag_hint: 'DRAG TO ROTATE 3D HOLOGRAM 360°',
            depth_heading: 'Vertical Ocean Profile Explorer',
            depth_sub: 'As depth increases, sunlight fades and hydrostatic pressure surges. Switch between pelagic layers to inspect deep-sea adaptations and anthropogenic threats reaching the ocean floor.',
            zone_tab_epi: 'Epipelagic Zone',
            zone_sub_epi: 'Sunlight Zone',
            zone_tab_meso: 'Mesopelagic Zone',
            zone_sub_meso: 'Twilight Zone',
            zone_tab_bathy: 'Bathypelagic Zone',
            zone_sub_bathy: 'Midnight Zone',
            zone_tab_abyss: 'Abyssopelagic Zone',
            zone_sub_abyss: 'The Abyss',
            zone_pressure_lbl: 'Ambient Pressure',
            zone_species_heading: 'Keystone Species & Ecological Roles',
            zone_stat_light: 'Sunlight Penetration',
            zone_stat_temp: 'Avg. Water Temp',
            zone_stat_bio: 'Biodiversity Index',
            zone_threat_header: 'Critical Threats to This Layer',
            zone_risk_lbl: 'Ecosystem Vulnerability Score',
            zone_solution_lbl: 'SDG 14 CONSERVATION ACTION',
            targets_heading: 'SDG 14 Global Targets Matrix',
            targets_sub: 'The UN established 7 outcome targets and 3 implementation targets for SDG 14. Click any target card to inspect global metrics and Taiwan local conservation case studies.',
            filter_all: 'All Targets (10)',
            filter_pollution: 'Pollution & Acidification',
            filter_ecosystem: 'Ecosystems & MPAs',
            filter_fishery: 'Sustainable Fisheries',
            filter_science: 'Science & Ocean Law',
            card_local_tag: 'Includes Taiwan Case Study',
            card_explore: 'Deep Dive',
            modal_official_lbl: 'UN OFFICIAL TARGET DEFINITION',
            modal_global_lbl: 'Global Status & Challenges',
            modal_taiwan_lbl: 'Taiwan Local Implementation',
            modal_progress_lbl: 'Global Progress Assessment (2026 Baseline)',
            sim_heading: '2050 Marine Biosphere Simulator',
            sim_sub: 'Powered by a real-time underwater Digital Twin and system dynamics model. Adjust four policy levers, deploy conservation interventions directly onto the reef, or trigger marine heatwaves to observe ecological shifts through 2050.',
            sim_play_start: 'Start Timeline',
            sim_play_pause: 'Pause Simulation',
            sim_play_resume: 'Resume Timeline',
            sim_play_replay: 'Replay Timeline',
            sim_reset: 'Reset 2026',
            preset_bau: 'High Emissions (BAU)',
            preset_bal: 'Gradual Transition',
            preset_3030: '30x30 Net-Zero',
            regime_thriving: 'Coral Reef: Thriving Biodiversity',
            regime_watch: 'Coral Reef: Localized Bleaching Stress',
            regime_collapse: 'Coral Reef: Severe Bleaching & Algal Shift',
            twin_temp_lbl: 'SST Anomaly',
            twin_ph_lbl: 'Ocean pH',
            twin_o2_lbl: 'Dissolved O₂',
            twin_fish_lbl: 'Fish',
            twin_trash_lbl: 'Plastics',
            heatwave_title: 'Extreme Marine Heatwave Erupted!',
            heatwave_desc: 'Sea surface temperature surged +0.9°C; thermally sensitive corals are bleaching!',
            tool_coral: 'Plant Coral',
            tool_cleanup: 'Sonar Cleanup',
            tool_feed: 'Seed Plankton',
            tool_heatwave: 'Trigger Heatwave',
            hint_coral: 'Click viewport: Plant heat-resilient coral nursery on the seabed to boost thermal resilience',
            hint_cleanup: 'Click viewport: Activate sonar grid sweep to clear floating plastics & ghost nets',
            hint_feed: 'Click viewport: Release planktonic nutrients to attract schooling fish & boost biological carbon pump',
            ripple_coral: '+ Heat-Resilient Coral Nursery',
            ripple_clean_hit: (n) => `Cleared ${n} marine debris items!`,
            ripple_clean_scan: 'Sonar debris sweep completed',
            ripple_feed: '+ Plankton Nutrients Attracting Fish',
            kpi_health_lbl: 'Biosphere Index',
            kpi_coral_lbl: 'Coral Reef Cover',
            kpi_coral_target: 'Target ≥ 65%',
            kpi_fish_lbl: 'Fish Stock Biomass',
            kpi_fish_target: 'vs. Sustainable Base',
            health_thriving: 'Thriving Recovery Path',
            health_watch: 'Moderate Vulnerability',
            health_collapse: 'Critical Collapse Alert',
            slider_1: '1. Global Plastic Reduction & Circularity',
            slider_2: '2. Marine Protected Area (MPA) Coverage',
            slider_3: '3. Sustainable Quotas & IUU Enforcement',
            slider_4: '4. Decarbonization & Blue Carbon Restoration',
            legend_fish: 'Fish Biomass',
            legend_coral: 'Coral Health',
            legend_sink: 'Carbon Sink',
            quiz_sec_heading: 'Ocean Science Challenge & Action Pledge',
            quiz_sec_sub: 'Test your understanding of marine science and SDG 14, and check off daily ocean-friendly pledges to calculate how much plastic waste and carbon emissions you prevent each year.',
            quiz_box_title: 'Marine Sustainability Knowledge Quiz',
            quiz_q_prefix: 'Q',
            quiz_correct: 'Correct!',
            quiz_wrong: 'Keep Learning!',
            quiz_next: 'Next Question',
            quiz_view_result: 'View Guardian Rank',
            quiz_final_lbl: 'Your Final Score:',
            quiz_restart: 'Retake Quiz',
            rank_master_t: 'Abyssal Master Guardian',
            rank_master_d: 'Perfect score! You possess deep mastery of ocean carbon sinks, 30x30 conservation goals, and global marine governance. Turn this knowledge into daily action!',
            rank_explorer_t: 'Ocean Explorer Vanguard',
            rank_explorer_d: 'Great job! You have mastered key marine sustainability concepts. Keep using the daily action checklist on the right to cut plastic and carbon footprints.',
            rank_cadet_t: 'Coastal Cadet Observer',
            rank_cadet_d: 'Your deep-sea journey has just begun! Revisit the Vertical Ocean Profile and 10 Global Targets above to uncover more marine science insights.',
            act_title: 'Daily Ocean Protection Checklist',
            act_sub: 'Check the habits you commit to practicing for real-time annual impact:',
            act_1_t: 'Bring reusable bottles & cutlery; refuse single-use plastics',
            act_1_s: 'Saves 4.5 kg plastic waste • Cuts 18 kg CO₂e / yr',
            act_2_t: 'Choose MSC / ASC certified sustainable seafood',
            act_2_s: 'Supports responsible fisheries & avoids bottom-trawled stocks',
            act_3_t: 'Use reef-safe mineral sunscreen (oxybenzone-free)',
            act_3_s: 'Prevents chemical toxicity to coral larvae & zooxanthellae',
            act_4_t: 'Install a washing machine microfiber filter',
            act_4_s: 'Traps over 700,000 synthetic microfibers annually',
            act_5_t: 'Join coastal cleanups or support blue-carbon mangroves',
            act_5_s: 'Removes shoreline debris & strengthens coastal carbon sinks',
            calc_plastic_lbl: 'Plastic Diverted / Year',
            calc_co2_lbl: 'Carbon Footprint Cut / Year',
            footer_title: 'UN Sustainable Development Goal 14 (SDG 14) Interactive Terminal',
            footer_sub: 'Deep-Sea Dive Visual Architecture • 3D Point-Cloud Hologram & System Dynamics Engine'
        },
        zh: {
            htmlLang: 'zh-Hant',
            pageTitle: 'SDG 14 保育及永續利用海洋與海洋資源 | 深海潛航探險',
            preloader_kicker: '聯合國永續發展目標 14',
            logo_w1: '海洋', logo_w2: '永續', logo_w3: '蔚藍',
            badge_c1: '海', badge_c2: '洋', badge_c3: '永',
            nav_brand_title: 'SDG 14 海洋永續',
            nav_hero: '首頁總覽',
            nav_lore: '深海探測檔案',
            nav_depth: '垂直剖面探險',
            nav_targets: '十大細項目標',
            nav_sim: '2050 生態模擬器',
            nav_quiz: '海洋守護者測驗',
            nav_stage: 'JT8-3 護海實戰關卡',
            stage_kicker: 'FINAL MISSION • 戰術防衛與海洋淨化作戰',
            stage_heading: 'JT8-3 離岸海洋淨化防衛戰',
            stage_sub: '指揮幹員抵禦「不死的黑蛇」，並於岸邊建置終末地供電樁與水泵過濾陣列，將 1,000 點海洋汙染度徹底清零、還原清澈淺海！',
            stage_fullscreen: '全螢幕遊玩',
            stage_standalone: '獨立分頁開啟',
            util_replay: '重播開場動畫',
            sound_on: '聲音：開啟',
            sound_off: '聲音：關閉',
            pin_on: '取消釘選',
            pin_off: '釘選側邊欄',
            cta_compact: '加入<br>行動',
            cta_full: '加入護海行動',
            hud_depth_label: '當前下潛深度',
            hud_atm_label: '水壓 ATM',
            hud_temp_label: '水溫 °C',
            hud_zone_epi: '陽光透射表層帶',
            hud_zone_meso: '中層暮光帶',
            hud_zone_bathy: '深層午夜帶',
            hud_zone_abyss: '深淵無光帶',
            hero_pill: '保育及永續利用海洋與海洋資源，以促進永續發展',
            hero_title_1: '潛入蔚藍深淵',
            hero_title_2: '守護地球的藍色心臟',
            hero_lead: '海洋覆蓋了地球超過七成的表面，孕育了無數神秘的生命，並為人類調節氣候與提供氧氣。然而，塑膠污染、海洋酸化與過度捕撈正將這片蔚藍推向臨界點。向下捲動，啟動深海潛航器，探索從海面到 4,000 公尺深淵的生態奧秘與永續解方。',
            hero_btn_lore: '檢視 3D 深海探測檔案',
            hero_btn_dive: '啟動垂直剖面探險',
            hero_lockup_kicker: '聯合國永續發展目標',
            vitals_title: '全球海洋關鍵脈動',
            vital_1_title: '覆蓋地球表面積',
            vital_1_sub: '佔地球總水量 97%',
            vital_2_title: '吸收人為二氧化碳',
            vital_2_sub: '緩衝全球暖化衝擊',
            vital_3_unit: '0億+',
            vital_3_title: '人口依賴海洋維生',
            vital_3_sub: '主要蛋白質與生計來源',
            vital_4_unit: '00萬',
            vital_4_title: '公噸塑膠年入海洋',
            vital_4_sub: '相當於每分鐘一輛垃圾車',
            vitals_source: '資料來源：UN DESA / UNEP 2025 報告',
            scroll_hint: 'SCROLL TO DIVE • 向下捲動啟動 3D 聲納掃描',
            lore_heading: '海洋世界觀資料',
            lore_sub: '拖曳中央 3D 粒子點陣全息影像，或切換檔案檢視六大海洋核心設施與生態系統。',
            lore_drag_hint: '按住滑鼠左右拖曳可 360° 旋轉點陣模型',
            depth_heading: '深海垂直剖面探險',
            depth_sub: '隨著下潛深度增加，陽光逐漸消失、水壓急劇攀升。切換不同海洋水層，探索獨特的深海生物演化奇蹟，以及人類活動如何悄然滲透至最深的海溝。',
            zone_tab_epi: '表層透光帶',
            zone_sub_epi: 'Epipelagic Zone',
            zone_tab_meso: '中層暮光帶',
            zone_sub_meso: 'Mesopelagic Zone',
            zone_tab_bathy: '深層午夜帶',
            zone_sub_bathy: 'Bathypelagic Zone',
            zone_tab_abyss: '深淵無光帶',
            zone_sub_abyss: 'Abyssopelagic Zone',
            zone_pressure_lbl: '環境壓力範圍',
            zone_species_heading: '關鍵指標物種與生態角色',
            zone_stat_light: '陽光穿透率',
            zone_stat_temp: '平均水溫',
            zone_stat_bio: '生物多樣性',
            zone_threat_header: '該水層面臨的嚴峻威脅',
            zone_risk_lbl: '生態系受損風險指數',
            zone_solution_lbl: 'SDG 14 關鍵保育對策',
            targets_heading: 'SDG 14 十大細項目標矩陣',
            targets_sub: '聯合國為 SDG 14 制定了 7 項核心結果目標與 3 項執行手段目標。點擊任一目標卡片，檢視全球最新進展指標與台灣在地實踐案例。',
            filter_all: '全部目標 (10)',
            filter_pollution: '污染與酸化防治',
            filter_ecosystem: '生態系與保護區',
            filter_fishery: '永續漁業與經濟',
            filter_science: '科學與國際法規',
            card_local_tag: '含台灣實踐案例',
            card_explore: '深度解析',
            modal_official_lbl: '聯合國官方目標定義',
            modal_global_lbl: '全球現況與挑戰',
            modal_taiwan_lbl: '台灣在地實踐亮點',
            modal_progress_lbl: '全球達成進度評估 (2026 基準)',
            sim_heading: '2050 海洋生態系統即時互動模擬器',
            sim_sub: '結合即時水下生態數位孿生（Digital Twin）與系統動力學模型。調整四大治理槓桿、投放海上保育設施或觸發隨機氣候事件，親眼見證海洋生物群落、珊瑚白化與水體光學的真實演變。',
            sim_play_start: '啟動時間推進',
            sim_play_pause: '暫停模擬推進',
            sim_play_resume: '繼續時間推進',
            sim_play_replay: '重新播放推進',
            sim_reset: '重置 2026',
            preset_bau: '慣性高排 (BAU)',
            preset_bal: '漸進轉型',
            preset_3030: '30x30 淨零復育',
            regime_thriving: '珊瑚礁生態系：生物多樣性繁盛',
            regime_watch: '珊瑚礁生態系：局部白化壓力',
            regime_collapse: '珊瑚礁生態系：大規模白化與藻化',
            twin_temp_lbl: '表層水溫',
            twin_ph_lbl: '海水 pH',
            twin_o2_lbl: '溶氧飽和度',
            twin_fish_lbl: '魚群',
            twin_trash_lbl: '塑膠微粒',
            heatwave_title: '極端海洋熱浪（Marine Heatwave）爆發！',
            heatwave_desc: '表層水溫異常飆升 +0.9°C，耐受度不足的珊瑚正發生白化現象！',
            tool_coral: '種植耐熱珊瑚',
            tool_cleanup: '聲納打撈海廢',
            tool_feed: '投放浮游營養',
            tool_heatwave: '模擬熱浪衝擊',
            hint_coral: '點擊畫面：於海床種植「耐熱基因珊瑚復育苗圃」，提升珊瑚抗白化韌性',
            hint_cleanup: '點擊畫面：啟動「聲納網格打撈」清除周邊漂浮塑膠垃圾與幽靈漁網',
            hint_feed: '點擊畫面：投放「浮游生物營養鹽」，吸引魚群洄游並促進生物碳幫浦',
            ripple_coral: '+ 耐熱珊瑚復育苗圃',
            ripple_clean_hit: (n) => `打撈清除 ${n} 件海廢！`,
            ripple_clean_scan: '聲納掃描清理區域',
            ripple_feed: '+ 浮游營養鹽吸引魚群',
            kpi_health_lbl: '生態健康總指數',
            kpi_coral_lbl: '珊瑚礁健康覆蓋',
            kpi_coral_target: '目標 ≥ 65%',
            kpi_fish_lbl: '經濟魚群生物量',
            kpi_fish_target: '相較永續基準',
            health_thriving: '生態繁榮復甦路徑',
            health_watch: '中度脆弱過渡狀態',
            health_collapse: '生態系臨界崩潰警報',
            slider_1: '1. 全球塑膠減量與循環率',
            slider_2: '2. 海洋保護區覆蓋率 (MPA)',
            slider_3: '3. 永續漁業配額與 IUU 執法',
            slider_4: '4. 全球減碳與藍碳生態復育',
            legend_fish: '經濟魚群',
            legend_coral: '珊瑚健康',
            legend_sink: '海洋碳匯',
            quiz_sec_heading: '海洋科學挑戰與個人行動清單',
            quiz_sec_sub: '測試你對海洋科學與 SDG 14 的理解程度，並勾選日常生活中可實踐的護海承諾，即時計算你一年能為海洋減少多少塑膠微粒與碳排放。',
            quiz_box_title: '海洋永續深度知識測驗',
            quiz_q_prefix: '題目',
            quiz_correct: '回答正確！',
            quiz_wrong: '再接再厲！',
            quiz_next: '下一題',
            quiz_view_result: '查看守護者認證結果',
            quiz_final_lbl: '你的最終得分：',
            quiz_restart: '重新挑戰測驗',
            rank_master_t: '深淵領航首席守護者 (Abyssal Master)',
            rank_master_d: '滿分表現！你對海洋碳匯、30x30 保育目標與全球海洋治理擁有極深厚的認識，請將這份知識化為日常行動並影響身邊更多人！',
            rank_explorer_t: '蔚藍海域探索先鋒 (Ocean Explorer)',
            rank_explorer_d: '表現優異！你已掌握海洋永續的核心概念，繼續透過右側的日常護海行動清單，為減塑與減碳貢獻實質力量。',
            rank_cadet_t: '海岸見習觀察員 (Coastal Cadet)',
            rank_cadet_d: '海洋的奧秘才剛展開！歡迎再次瀏覽上方的深海垂直剖面與十大細項目標，發掘更多守護藍色星球的科學知識。',
            act_title: '我的日常護海行動清單',
            act_sub: '勾選你願意實踐的行動，即時計算年度環境效益：',
            act_1_t: '自備環保杯與餐具，拒絕一次性塑膠',
            act_1_s: '年減 4.5 kg 塑膠垃圾 • 減少 18 kg CO₂e',
            act_2_t: '選購具備 MSC / ASC 永續標章水產品',
            act_2_s: '支持責任漁業，避免底拖網與過漁物種',
            act_3_t: '使用海洋友善防曬乳（無氧苯酮/桂皮酸鹽）',
            act_3_s: '防止化學物質毒害珊瑚幼生與共生藻',
            act_4_t: '加裝洗衣機微纖維濾網，減少人造纖維排入',
            act_4_s: '年攔截超過 70 萬根微塑膠纖維流入海洋',
            act_5_t: '參與淨灘活動或支持藍碳紅樹林復育計畫',
            act_5_s: '直接移除海岸廢棄物並強化海岸碳匯',
            calc_plastic_lbl: '每年減少入海塑膠',
            calc_co2_lbl: '每年減少碳足跡',
            footer_title: '聯合國永續發展目標 14 (SDG 14) 互動探索平台',
            footer_sub: '採用深海潛航視覺設計語言 • 3D 粒子點陣雷射建構引擎與動態系統模擬'
        },
        ja: {
            htmlLang: 'ja',
            pageTitle: 'SDG 14 海の豊かさを守ろう | 深海探査・海洋バイオスフィア端末',
            preloader_kicker: '国連持続可能な開発目標 14',
            logo_w1: '深海', logo_w2: '探査', logo_w3: '蔚藍',
            badge_c1: '海', badge_c2: '洋', badge_c3: '14',
            nav_brand_title: 'SDG 14 海洋保全',
            nav_hero: 'サーフェス概要',
            nav_lore: '3D 音波アーカイブ',
            nav_depth: '垂直海洋プロファイル',
            nav_targets: '10のターゲット',
            nav_sim: '2050 生態系シミュレータ',
            nav_quiz: '海洋ガーディアン検定',
            nav_stage: 'JT8-3 海洋防衛ミッション',
            stage_kicker: 'FINAL MISSION • 戦術防衛＆海洋浄化作戦',
            stage_heading: 'JT8-3 洋上防衛・海洋浄化ステージ',
            stage_sub: 'オペレーターを指揮して「不死の黒蛇」を迎撃しつつ、沿岸に配電塔と排水ポンプを展開して1,000ポイントの海洋汚染を完全に浄化しよう。',
            stage_fullscreen: 'フルスクリーン',
            stage_standalone: '別タブで開く',
            util_replay: 'イントロ再生',
            sound_on: 'サウンド：オン',
            sound_off: 'サウンド：オフ',
            pin_on: '固定解除',
            pin_off: 'サイドバー固定',
            cta_compact: '行動<br>参加',
            cta_full: '海洋保全に参加',
            hud_depth_label: '現在の潜航深度',
            hud_atm_label: '水圧 ATM',
            hud_temp_label: '水温 °C',
            hud_zone_epi: '表層有光層',
            hud_zone_meso: '中層トワイライトゾーン',
            hud_zone_bathy: '深層ミッドナイトゾーン',
            hud_zone_abyss: '深淵無光層',
            hero_pill: '海洋と海洋資源を保全し、持続可能な形で利用する',
            hero_title_1: '碧き深淵へ潜航し',
            hero_title_2: '地球の青い心臓を守ろう',
            hero_lead: '海洋は地球表面の70%以上を覆い、多様な生命を育みながら気候を調節し酸素を供給しています。しかしプラスチック汚染や海洋酸性化、乱獲が限界点へと迫っています。スクロールして潜水艇を起動し、陽光あふれる浅瀬から水深4,000mの深淵まで探索しましょう。',
            hero_btn_lore: '3D 音波アーカイブを見る',
            hero_btn_dive: '垂直海洋プロファイルへ',
            hero_lockup_kicker: '国連持続可能な開発目標',
            vitals_title: '世界の海洋バイタルデータ',
            vital_1_title: '地球表面の被覆率',
            vital_1_sub: '地球の全水量の97%を保有',
            vital_2_title: '人為的CO₂の吸収率',
            vital_2_sub: '地球温暖化の衝撃を緩和',
            vital_3_unit: '0億+',
            vital_3_title: '海洋に依存する人口',
            vital_3_sub: '主要なタンパク源と生計',
            vital_4_unit: '00万',
            vital_4_title: '年間海洋プラスチック流入量(t)',
            vital_4_sub: '毎分ゴミ収集車1台分に相当',
            vitals_source: '出典：UN DESA / UNEP 2025 報告書',
            scroll_hint: 'SCROLL TO DIVE • スクロールして3Dソナーを起動',
            lore_heading: '海洋ワールドアーカイブ',
            lore_sub: '中央の3Dポイントクラウド・ホログラムをドラッグして回転、または6つの主要海洋保全システムを切り替えて閲覧できます。',
            lore_drag_hint: 'ドラッグで3Dホログラムを360°回転',
            depth_heading: '深海垂直プロファイル探査',
            depth_sub: '深度が増すにつれて太陽光は消え、水圧が急上昇します。各海洋層を切り替えて、深海生物の進化の奇跡と人間活動の影響を探りましょう。',
            zone_tab_epi: '表層（有光層）',
            zone_sub_epi: 'Epipelagic Zone',
            zone_tab_meso: '中層（漸深層）',
            zone_sub_meso: 'Mesopelagic Zone',
            zone_tab_bathy: '深層（無光層）',
            zone_sub_bathy: 'Bathypelagic Zone',
            zone_tab_abyss: '深淵層（アビサル）',
            zone_sub_abyss: 'Abyssopelagic Zone',
            zone_pressure_lbl: '環境水圧レンジ',
            zone_species_heading: '指標生物と生態学的役割',
            zone_stat_light: '太陽光透過率',
            zone_stat_temp: '平均水温',
            zone_stat_bio: '生物多様性',
            zone_threat_header: 'この水層が直面する深刻な脅威',
            zone_risk_lbl: '生態系脆弱性スコア',
            zone_solution_lbl: 'SDG 14 重要保全対策',
            targets_heading: 'SDG 14 10のターゲット・マトリクス',
            targets_sub: '国連はSDG 14に7つの成果ターゲットと3つの実施手段ターゲットを設定しました。カードをクリックして世界動向と台湾の現地事例を確認できます。',
            filter_all: 'すべて (10)',
            filter_pollution: '汚染・酸性化対策',
            filter_ecosystem: '生態系・保護区',
            filter_fishery: '持続可能な漁業',
            filter_science: '海洋科学・国際法',
            card_local_tag: '台湾の現地事例あり',
            card_explore: '詳細分析',
            modal_official_lbl: '国連公式ターゲット定義',
            modal_global_lbl: '世界の現状と課題',
            modal_taiwan_lbl: '台湾における実践事例',
            modal_progress_lbl: '世界達成度評価（2026年基準）',
            sim_heading: '2050 海洋生態系リアルタイム・シミュレータ',
            sim_sub: 'リアルタイム水中デジタルツインとシステムダイナミクスモデルを統合。4つの政策レバーを調整し、サンゴ植樹や海洋熱波を発生させて2050年までの変化を体感しましょう。',
            sim_play_start: 'タイムライン開始',
            sim_play_pause: 'シミュレーション一時停止',
            sim_play_resume: 'タイムライン再開',
            sim_play_replay: 'タイムライン再再生',
            sim_reset: '2026年にリセット',
            preset_bau: '高排出シナリオ (BAU)',
            preset_bal: '段階的移行',
            preset_3030: '30x30 ネットゼロ',
            regime_thriving: 'サンゴ礁生態系：生物多様性が繁栄',
            regime_watch: 'サンゴ礁生態系：局所的な白化ストレス',
            regime_collapse: 'サンゴ礁生態系：大規模白化と藻類化',
            twin_temp_lbl: '海面水温差',
            twin_ph_lbl: '海水 pH',
            twin_o2_lbl: '溶存酸素',
            twin_fish_lbl: '魚群',
            twin_trash_lbl: '海洋プラ',
            heatwave_title: '極端な海洋熱波（Marine Heatwave）発生！',
            heatwave_desc: '海面水温が+0.9°C急上昇し、耐性の低いサンゴで白化現象が進行しています！',
            tool_coral: '耐熱サンゴ植樹',
            tool_cleanup: 'ソナー海ごみ回収',
            tool_feed: 'プランクトン散布',
            tool_heatwave: '熱波イベント発生',
            hint_coral: '画面をクリック：海底に「耐熱サンゴ苗床」を植え、白化耐性を高めます',
            hint_cleanup: '画面をクリック：「ソナー回収網」を起動し周辺の浮遊プラスチックや幽霊網を除去',
            hint_feed: '画面をクリック：「プランクトン栄養塩」を散布し魚群と生物炭素ポンプを促進',
            ripple_coral: '+ 耐熱サンゴ苗床を設置',
            ripple_clean_hit: (n) => `海洋ごみを ${n} 個回収しました！`,
            ripple_clean_scan: 'ソナー清掃スキャン完了',
            ripple_feed: '+ 栄養塩で魚群が回遊',
            kpi_health_lbl: '生態系健全度指数',
            kpi_coral_lbl: 'サンゴ礁被覆率',
            kpi_coral_target: '目標 ≥ 65%',
            kpi_fish_lbl: '水産資源バイオマス',
            kpi_fish_target: '持続可能基準比',
            health_thriving: '健全な回復軌道',
            health_watch: '中程度の脆弱状態',
            health_collapse: '生態系崩壊の危機警報',
            slider_1: '1. プラスチック削減・循環率',
            slider_2: '2. 海洋保護区（MPA）カバー率',
            slider_3: '3. 持続可能な漁獲枠とIUU取締り',
            slider_4: '4. 脱炭素化とブルーカーボン再生',
            legend_fish: '魚類資源',
            legend_coral: 'サンゴ健全度',
            legend_sink: '海洋炭素吸収',
            quiz_sec_heading: '海洋科学チャレンジ＆個人アクションリスト',
            quiz_sec_sub: '海洋科学とSDG 14の知識をテストし、日々の海洋保全アクションをチェックして年間のプラスチック削減量とCO₂削減量を計算しましょう。',
            quiz_box_title: '海洋サステナビリティ知識クイズ',
            quiz_q_prefix: '第',
            quiz_correct: '正解です！',
            quiz_wrong: '惜しい！解説を確認しよう',
            quiz_next: '次の問題へ',
            quiz_view_result: '認定ランクを見る',
            quiz_final_lbl: '最終スコア：',
            quiz_restart: 'もう一度挑戦する',
            rank_master_t: '深淵ナビゲーター・マスター (Abyssal Master)',
            rank_master_d: '満点達成！海洋炭素吸収源、30x30保全目標、国際海洋ガバナンスへの深い理解をお持ちです。ぜひ日々の行動へと繋げてください！',
            rank_explorer_t: 'ブルーオーシャン・エクスプローラー (Ocean Explorer)',
            rank_explorer_d: '素晴らしい成績です！海洋保全の核心を理解しています。右側のアクションリストでさらなる削減に貢献しましょう。',
            rank_cadet_t: 'コースタル・オブザーバー (Coastal Cadet)',
            rank_cadet_d: '深海への旅はまだ始まったばかり！上の垂直海洋プロファイルや10のターゲットをもう一度探索してみましょう。',
            act_title: 'マイ・オーシャンアクション・リスト',
            act_sub: '実践する行動にチェックを入れて年間環境効果を計算：',
            act_1_t: 'マイボトル・マイ箸を持参し使い捨てプラを断つ',
            act_1_s: '年間 4.5 kg のプラごみ削減 • CO₂e 18 kg 削減',
            act_2_t: 'MSC / ASC 認証のサステナブル・シーフードを選ぶ',
            act_2_s: '責任ある漁業を支援し底引き網や乱獲魚種を回避',
            act_3_t: 'サンゴに優しい日焼け止め（オキシベンゾン不使用）を使う',
            act_3_s: '化学物質によるサンゴ幼生と褐虫藻への毒性を防止',
            act_4_t: '洗濯機にマイクロファイバーフィルターを装着する',
            act_4_s: '年間70万本以上の合成マイクロ繊維の海洋流出を阻止',
            act_5_t: 'ビーチクリーン活動やマングローブ植林に参加・支援',
            act_5_s: '海岸ごみを直接回収し沿岸ブルーカーボン吸収源を強化',
            calc_plastic_lbl: '年間海洋プラ削減量',
            calc_co2_lbl: '年間CO₂削減量',
            footer_title: '国連持続可能な開発目標 14（SDG 14）インタラクティブ端末',
            footer_sub: '深海潜航ビジュアルデザイン • 3Dポイントクラウドホログラム＆システムダイナミクスエンジン'
        }
    };

    /* Localized Lore Archives with Depth Telemetry */
    const loreArchivesByLang = {
        en: [
            {
                enTitle: 'NEW OCEAN', zhTitle: 'Ocean Research Fleet', tag: 'TARGET LINK: SDG 14.a // MARINE SCIENCE',
                depthLabel: 'DEPTH: 0M SURFACE',
                icon: 'fa-ship', coord: 'LAT 22.6°N / LON 120.3°E', beamMode: 'diagonal', beamLabel: 'BEAM: DIAGONAL MATRIX',
                desc: 'Equipped with multibeam deep-sea sonar and remotely operated vehicles (ROVs), modern research vessels continuously monitor Kuroshio Current energy transport, ocean acidification indices, and abyssal biodiversity.'
            },
            {
                enTitle: 'CORAL REEF', zhTitle: 'Heat-Resilient Coral Reefs', tag: 'TARGET LINK: SDG 14.2 // REEF RESTORATION',
                depthLabel: 'DEPTH: 15M SUNLIT REEF',
                icon: 'fa-bahai', coord: 'LAT 21.9°N / LON 120.7°E', beamMode: 'hybrid', beamLabel: 'BEAM: VERTICAL + DIAGONAL',
                desc: 'Known as the rainforests of the sea, coral reefs cover less than 0.1% of the ocean floor yet support over 25% of all marine species. Selective breeding and reef nurseries help corals survive warming heatwaves.'
            },
            {
                enTitle: 'HYDRO VENT', zhTitle: 'Abyssal Hydrothermal Vents', tag: 'TARGET LINK: SDG 14.5 // DEEP BIODIVERSITY',
                depthLabel: 'DEPTH: 3,850M ABYSSAL',
                icon: 'fa-fire-flame-curved', coord: 'DEPTH 3,850M // ABYSSAL ZONE', beamMode: 'vertical', beamLabel: 'BEAM: VERTICAL PLUME',
                desc: 'Located along tectonic plate boundaries, deep-sea hydrothermal vents superheat mineral-rich fluids up to 350°C. Chemosynthetic bacteria sustain giant tube worms and blind shrimp in total darkness without sunlight.'
            },
            {
                enTitle: 'BLUE CARBON', zhTitle: 'Coastal Mangrove Array', tag: 'TARGET LINK: SDG 14.3 // OCEAN ACIDIFICATION',
                depthLabel: 'DEPTH: 5M COASTAL ZONE',
                icon: 'fa-tree', coord: 'LAT 23.0°N / LON 120.1°E', beamMode: 'hybrid', beamLabel: 'BEAM: VERTICAL + DIAGONAL',
                desc: 'Interlocking prop roots dissipate storm surge energy while sequestering atmospheric carbon up to four times faster per unit area than terrestrial tropical rainforests, forming a vital living coastal shield.'
            },
            {
                enTitle: 'INTERCEPTOR', zhTitle: 'Estuary Plastic Interceptor', tag: 'TARGET LINK: SDG 14.1 // MARINE POLLUTION',
                depthLabel: 'DEPTH: 0M ESTUARY',
                icon: 'fa-recycle', coord: 'RIVER MOUTH // ZERO PLASTIC', beamMode: 'diagonal', beamLabel: 'BEAM: DIAGONAL MATRIX',
                desc: 'Solar-powered autonomous barriers deployed at river mouths and harbors guide and extract floating plastic debris using natural river currents, preventing millions of tons of land-based waste from reaching open gyres.'
            },
            {
                enTitle: 'ARGO BUOY', zhTitle: 'Global Argo Profiling Float', tag: 'TARGET LINK: SDG 14.c // GLOBAL OBSERVATION',
                depthLabel: 'DEPTH: 2,000M PELAGIC',
                icon: 'fa-satellite-dish', coord: 'GLOBAL OCEAN // 4,000 UNITS', beamMode: 'vertical', beamLabel: 'BEAM: VERTICAL ARRAY',
                desc: 'An international array of 4,000 autonomous profiling floats diving to 2,000 meters every ten days to measure temperature, salinity, and dissolved oxygen, transmitting real-time diagnostics via satellite.'
            }
        ],
        zh: [
            {
                enTitle: 'NEW OCEAN', zhTitle: '新海研探測母艦', tag: 'TARGET LINK: SDG 14.a // 海洋科學研究',
                depthLabel: '部署水深：0M 表層海域',
                icon: 'fa-ship', coord: 'LAT 22.6°N / LON 120.3°E', beamMode: 'diagonal', beamLabel: 'BEAM: DIAGONAL MATRIX',
                desc: '搭載多音束深海聲納與水下無人載具（ROV）的現代化海洋研究船隊，全天候監測黑潮能量傳輸、海洋酸化指數與深海生物多樣性，是人類探索未知蔚藍疆域的移動科學基地。'
            },
            {
                enTitle: 'CORAL REEF', zhTitle: '耐熱造礁珊瑚群落', tag: 'TARGET LINK: SDG 14.2 // 海洋生態系復育',
                depthLabel: '部署水深：15M 淺海礁區',
                icon: 'fa-bahai', coord: 'LAT 21.9°N / LON 120.7°E', beamMode: 'hybrid', beamLabel: 'BEAM: VERTICAL + DIAGONAL',
                desc: '被譽為「海洋中的熱帶雨林」，僅佔海底面積不到 0.1%，卻為全球 25% 以上的海洋物種提供棲息與育幼家園。透過基因篩選與人工復育基地，協助珊瑚抵禦全球暖化熱浪。'
            },
            {
                enTitle: 'HYDRO VENT', zhTitle: '深淵海底熱泉煙囪', tag: 'TARGET LINK: SDG 14.5 // 深海生物多樣性',
                depthLabel: '部署水深：3,850M 深淵海床',
                icon: 'fa-fire-flame-curved', coord: 'DEPTH 3,850M // ABYSSAL ZONE', beamMode: 'vertical', beamLabel: 'BEAM: VERTICAL PLUME',
                desc: '位於板塊交界處的極端深海地熱噴口，噴出高達 350°C 的富含硫化物熱液。此處不依賴陽光，而是由化學合成細菌支撐起巨型管蟲與盲蝦群落，是地球生命起源的重要線索。'
            },
            {
                enTitle: 'BLUE CARBON', zhTitle: '海岸紅樹林藍碳陣列', tag: 'TARGET LINK: SDG 14.3 // 減緩海洋酸化',
                depthLabel: '部署水深：5M 潮間海岸帶',
                icon: 'fa-tree', coord: 'LAT 23.0°N / LON 120.1°E', beamMode: 'hybrid', beamLabel: 'BEAM: VERTICAL + DIAGONAL',
                desc: '交錯盤結的支柱根系能有效消減颱風暴潮能量，其單位面積封存大氣二氧化碳的速率高達陸地熱帶雨林的 4 倍，是對抗氣候變遷與海岸侵蝕的天然綠色長城。'
            },
            {
                enTitle: 'INTERCEPTOR', zhTitle: '河口塑膠攔截浮柵', tag: 'TARGET LINK: SDG 14.1 // 減少海洋污染',
                depthLabel: '部署水深：0M 入海河口',
                icon: 'fa-recycle', coord: 'RIVER MOUTH // ZERO PLASTIC', beamMode: 'diagonal', beamLabel: 'BEAM: DIAGONAL MATRIX',
                desc: '部署於入海河口與港灣的太陽能自動化海廢攔截系統，順應水流導引並打撈漂浮塑膠垃圾，從源頭阻斷每年上千萬公噸陸源廢棄物進入遠洋形成垃圾帶。'
            },
            {
                enTitle: 'ARGO BUOY', zhTitle: '全球深海聲納觀測浮標', tag: 'TARGET LINK: SDG 14.c // 國際海洋觀測網',
                depthLabel: '部署水深：2,000M 中深水層',
                icon: 'fa-satellite-dish', coord: 'GLOBAL OCEAN // 4,000 UNITS', beamMode: 'vertical', beamLabel: 'BEAM: VERTICAL ARRAY',
                desc: '遍布全球大洋的自主式剖面觀測浮標，每隔十天自動下潛至 2,000 公尺深海收集溫度、鹽度與溶氧數據，並透過衛星即時回傳，建構人類守護藍色星球的預警神經網。'
            }
        ],
        ja: [
            {
                enTitle: 'NEW OCEAN', zhTitle: '新海研海洋調査船団', tag: 'TARGET LINK: SDG 14.a // 海洋科学研究',
                depthLabel: '展開深度：0M 海面表層',
                icon: 'fa-ship', coord: 'LAT 22.6°N / LON 120.3°E', beamMode: 'diagonal', beamLabel: 'BEAM: DIAGONAL MATRIX',
                desc: 'マルチビーム深海ソナーと無人探査機（ROV）を搭載した最新鋭の海洋調査船団。黒潮のエネルギー輸送、海洋酸性化指数、深海生物多様性を24時間体制で観測する移動科学基地です。'
            },
            {
                enTitle: 'CORAL REEF', zhTitle: '耐熱性造礁サンゴ群落', tag: 'TARGET LINK: SDG 14.2 // 海洋生態系再生',
                depthLabel: '展開深度：15M 浅海サンゴ礁',
                icon: 'fa-bahai', coord: 'LAT 21.9°N / LON 120.7°E', beamMode: 'hybrid', beamLabel: 'BEAM: VERTICAL + DIAGONAL',
                desc: '「海の熱帯雨林」と呼ばれ、海底面積の0.1%未満でありながら全海洋生物の25%以上を育みます。遺伝子選抜と人工サンゴ苗床により、地球温暖化の熱波に対する耐性を強化しています。'
            },
            {
                enTitle: 'HYDRO VENT', zhTitle: '深淵熱水噴出孔チムニー', tag: 'TARGET LINK: SDG 14.5 // 深海生物多様性',
                depthLabel: '展開深度：3,850M 深淵海底',
                icon: 'fa-fire-flame-curved', coord: 'DEPTH 3,850M // ABYSSAL ZONE', beamMode: 'vertical', beamLabel: 'BEAM: VERTICAL PLUME',
                desc: 'プレート境界に位置する極限の深海地熱噴出口。350°Cに達する硫化水素を含む熱水を噴出し、太陽光ではなく化学合成細菌がチューブワームや盲目エビの生態系を支えています。'
            },
            {
                enTitle: 'BLUE CARBON', zhTitle: '沿岸マングローブ・ブルーカーボン', tag: 'TARGET LINK: SDG 14.3 // 海洋酸性化緩和',
                depthLabel: '展開深度：5M 沿岸潮間帯',
                icon: 'fa-tree', coord: 'LAT 23.0°N / LON 120.1°E', beamMode: 'hybrid', beamLabel: 'BEAM: VERTICAL + DIAGONAL',
                desc: '複雑に絡み合う支柱根が高潮のエネルギーを吸収し、単位面積あたり熱帯雨林の最大4倍の速度で大気中のCO₂を隔離する、気候変動と沿岸侵食に立ち向かう天然の防波堤です。'
            },
            {
                enTitle: 'INTERCEPTOR', zhTitle: '河口プラスチック回収バリア', tag: 'TARGET LINK: SDG 14.1 // 海洋汚染削減',
                depthLabel: '展開深度：0M 河口域表層',
                icon: 'fa-recycle', coord: 'RIVER MOUTH // ZERO PLASTIC', beamMode: 'diagonal', beamLabel: 'BEAM: DIAGONAL MATRIX',
                desc: '河口や港湾に配備された太陽光発電式の自律型海洋ごみ回収システム。水流を利用して浮遊プラスチックを誘導・回収し、毎年数百万トンの陸源ごみが外洋へ流出するのを防ぎます。'
            },
            {
                enTitle: 'ARGO BUOY', zhTitle: 'グローバル深海アルゴフロート', tag: 'TARGET LINK: SDG 14.c // 国際海洋観測網',
                depthLabel: '展開深度：2,000M 深層海域',
                icon: 'fa-satellite-dish', coord: 'GLOBAL OCEAN // 4,000 UNITS', beamMode: 'vertical', beamLabel: 'BEAM: VERTICAL ARRAY',
                desc: '世界中の大洋に展開された4,000基の自律型プロファイリングブイ。10日ごとに水深2,000mまで潜航して水温・塩分・溶存酸素を観測し、衛星経由でリアルタイムに地球の健康状態を送信します。'
            }
        ]
    };

    /* Localized Vertical Ocean Zones */
    const oceanZonesByLang = {
        en: {
            epipelagic: {
                badge: 'Sunlit • Photosynthesis Core',
                title: 'Epipelagic Zone (0m - 200m)',
                pressure: '1 - 21 ATM',
                desc: 'The uppermost sunlit ocean layer accounts for less than 5% of total ocean volume yet harbors over 90% of known marine life. Phytoplankton perform photosynthesis here, generating over half of Earth’s oxygen and anchoring marine food webs.',
                light: '100% → 1%', temp: '12°C - 28°C', biodiv: 'Very High (90%)',
                species: [
                    { name: 'Reef-Building Corals', role: 'Rainforests of the sea; <0.1% of seabed supporting 25% of marine species', icon: 'fa-bahai' },
                    { name: 'Prochlorococcus', role: 'Most abundant photosynthetic organism on Earth, producing 20% of global O₂', icon: 'fa-seedling' },
                    { name: 'Green Sea Turtles & Mantas', role: 'Keystone migratory grazers keeping seagrass beds & plankton balanced', icon: 'fa-fish' },
                    { name: 'Bluefin Tuna & Pelagic Schools', role: 'Apex predators & vital human protein source threatened by overfishing', icon: 'fa-water' }
                ],
                threatTitle: 'Coral Bleaching, Marine Heatwaves & Surface Plastic Soup',
                threatDesc: 'Oceans absorb over 90% of excess greenhouse heat, driving record surface temperatures and mass coral bleaching. Meanwhile, buoyant plastics accumulate in ocean gyres, entangling sea turtles, seabirds, and cetaceans.',
                riskScore: 88,
                note: '“If global warming exceeds 1.5°C, 70% to 90% of tropical coral reefs face disappearance.” — IPCC Special Report',
                solution: 'Expand Marine Protected Areas (30x30 target), scale heat-resilient coral nurseries, and eliminate single-use plastics at the source.'
            },
            mesopelagic: {
                badge: 'Fading Blue Light • Largest Vertical Migration',
                title: 'Mesopelagic Zone (200m - 1,000m)',
                pressure: '21 - 101 ATM',
                desc: 'Sunlight becomes too faint for photosynthesis as temperatures plunge across the thermocline. Home to Earth’s largest fish biomass (such as lanternfish), billions of organisms migrate upward every night to feed, driving the biological carbon pump.',
                light: '1% → 0.001%', temp: '4°C - 12°C', biodiv: 'Immense Biomass',
                species: [
                    { name: 'Lanternfish (Myctophids)', role: '65% of deep-sea fish biomass; drives carbon export via diel migration', icon: 'fa-lightbulb' },
                    { name: 'Giant Squid (Architeuthis)', role: 'Dinner-plate-sized eyes detect faint blue photons; prey of sperm whales', icon: 'fa-eye' },
                    { name: 'Siphonophores', role: 'Colonial organisms emitting mesmerizing cyan-green bioluminescence', icon: 'fa-wand-magic-sparkles' },
                    { name: 'Marine Hatchetfish', role: 'Ventral photophores provide counter-illumination camouflage against predators', icon: 'fa-shield' }
                ],
                threatTitle: 'Twilight Zone Industrial Fishing & Microplastic Sinking',
                threatDesc: 'As coastal fish stocks decline, proposals to harvest mesopelagic fish for aquaculture meal threaten to disrupt the biological carbon pump that sequesters billions of tons of CO₂ into the deep ocean.',
                riskScore: 68,
                note: '“Twilight zone fishes sequester billions of tons of carbon annually—far exceeding their commercial catch value.” — WHOI',
                solution: 'Enact a precautionary moratorium on high-seas mesopelagic trawling until ecological carbon-pump impacts are fully assessed.'
            },
            bathypelagic: {
                badge: 'Perpetual Darkness • Bioluminescent Realm',
                title: 'Bathypelagic Zone (1,000m - 3,000m)',
                pressure: '101 - 301 ATM',
                desc: 'Pitch-black midnight waters chilled to a constant 2°C–4°C. Over 75% of inhabitants produce their own chemical light (bioluminescence) to lure prey, signal mates, or startle predators in a food-scarce expanse.',
                light: '0% (Bioluminescent)', temp: '2°C - 4°C', biodiv: 'Highly Specialized',
                species: [
                    { name: 'Deep-Sea Anglerfish', role: 'Symbiotic glowing lure attracts scarce prey in pitch darkness', icon: 'fa-fire-flame-curved' },
                    { name: 'Vampire Squid', role: 'Detritivore feeding on falling “marine snow” rather than live prey', icon: 'fa-ghost' },
                    { name: 'Sperm Whale', role: 'Dives past 2,000m for 90 minutes, recycling deep nutrients to surface waters', icon: 'fa-water' },
                    { name: 'Cold-Water Deep Corals', role: 'Grow millimeters per year without sunlight; colonies live for millennia', icon: 'fa-snowflake' }
                ],
                threatTitle: 'Destructive Deep-Sea Bottom Trawling & Deoxygenation',
                threatDesc: 'Heavy bottom-trawling gear dragged across seamounts can obliterate thousand-year-old cold-water coral gardens in hours, while deep warming and deoxygenation compress viable habitats.',
                riskScore: 74,
                note: '“A single deep bottom-trawl pass over a seamount can require over 1,000 years for natural recovery.” — UN Deep-Sea Assessment',
                solution: 'Ban bottom trawling on Vulnerable Marine Ecosystems (VMEs) and seamounts under the UN High Seas Treaty (BBNJ).'
            },
            abyssopelagic: {
                badge: 'Extreme Pressure • Earth’s Final Frontier',
                title: 'Abyssopelagic Zone (3,000m - 4,000m+)',
                pressure: '301 - 400+ ATM',
                desc: 'Covering over half of Earth’s surface, abyssal plains and trenches endure crushing pressures exceeding 400 atmospheres. Around hydrothermal vents and cold seeps, microbes power chemosynthetic ecosystems completely independent of solar energy.',
                light: '0% (Total Darkness)', temp: '1°C - 2°C', biodiv: 'Chemosynthetic Life',
                species: [
                    { name: 'Giant Tube Worms (Riftia)', role: 'Lack digestive tracts; host chemosynthetic bacteria converting H₂S to energy', icon: 'fa-dna' },
                    { name: 'Abyssal Sea Cucumbers', role: 'Dominant benthic deposit feeders recycling abyssal sediment nutrients', icon: 'fa-spa' },
                    { name: 'Dumbo Octopus', role: 'Deepest-living octopod gliding gracefully with ear-like mantle fins', icon: 'fa-feather' },
                    { name: 'Polymetallic Nodule Fauna', role: 'Endemic deep-sea species anchored to million-year-old manganese nodules', icon: 'fa-gem' }
                ],
                threatTitle: 'Deep-Sea Mining & Microplastics in the Deepest Trenches',
                threatDesc: 'Commercial mining for cobalt, nickel, and manganese nodules threatens to unleash suffocating sediment plumes across fragile abyssal plains. Microplastics and persistent pollutants have already been detected inside Mariana Trench amphipods.',
                riskScore: 82,
                note: '“Humanity knows more about the surface of Mars than our own abyssal seafloor.” — Ocean Exploration Consensus',
                solution: 'Support the global coalition of 30+ nations calling for a precautionary pause (moratorium) on commercial deep-seabed mining.'
            }
        },
        zh: {
            epipelagic: {
                badge: '光照充足 • 光合作用核心',
                title: '表層透光帶 (0m - 200m)',
                pressure: '1 - 21 ATM',
                desc: '陽光能夠穿透的最上層海水，占全球海洋總體積不到 5%，卻孕育了超過 90% 的已知海洋物種。浮游植物在此進行光合作用，產生地球超過一半的氧氣，並構成海洋食物網的基石。',
                light: '100% → 1%', temp: '12°C - 28°C', biodiv: '極高 (90%)',
                species: [
                    { name: '造礁珊瑚與共生藻', role: '海洋熱帶雨林，僅佔海底 0.1% 卻養活 25% 海洋物種', icon: 'fa-bahai' },
                    { name: '原綠球藻 (Prochlorococcus)', role: '地球上數量最多的光合作用生物，貢獻全球 20% 氧氣', icon: 'fa-seedling' },
                    { name: '綠蠵龜與鬼蝠魟', role: '指標性洄游物種，維持海草床與浮游生物生態平衡', icon: 'fa-fish' },
                    { name: '黑鮪魚與鯖鰺魚群', role: '高階掠食者與人類重要糧食來源，受過度捕撈嚴重影響', icon: 'fa-water' }
                ],
                threatTitle: '珊瑚白化、海洋熱浪與表層塑膠濃湯',
                threatDesc: '海洋吸收了超過 90% 的溫室氣體多餘熱量，導致表層水溫屢創新高，引發大規模珊瑚白化死亡；同時漂浮性塑膠垃圾在洋流匯聚區形成「垃圾帶」，嚴重危害海龜、海鳥與鯨豚。',
                riskScore: 88,
                note: '「若全球升溫超過 1.5°C，全球 70% 至 90% 的熱帶珊瑚礁將面臨消失風險。」— IPCC 特別報告',
                solution: '擴大海洋保護區（30x30 目標）、推動耐熱珊瑚礁人工復育、並從源頭削減一次性塑膠製品。'
            },
            mesopelagic: {
                badge: '微光漸逝 • 地球最大規模垂直遷徙',
                title: '中層暮光帶 (200m - 1,000m)',
                pressure: '21 - 101 ATM',
                desc: '陽光在此微弱到無法支持光合作用，溫度隨深度急劇下降（斜溫層）。這裡居住著地球上生物量最龐大的魚群（如燈籠魚），每晚牠們會集體上浮至表層覓食，完成地球上最大規模的動物遷徙，並將碳封存至深海。',
                light: '1% → 0.001%', temp: '4°C - 12°C', biodiv: '極豐 (生物量最大)',
                species: [
                    { name: '燈籠魚 (Lanternfish)', role: '佔深海魚類總生物量 65%，透過晝夜垂直遷徙驅動「生物碳幫浦」', icon: 'fa-lightbulb' },
                    { name: '大王烏賊 (Giant Squid)', role: '演化出如餐盤大的眼睛以捕捉微弱藍光，抹香鯨的主要獵物', icon: 'fa-eye' },
                    { name: '管水母 (Siphonophore)', role: '由數千個個蟲組成的群體生物，能發出迷幻的藍綠色生物螢光', icon: 'fa-wand-magic-sparkles' },
                    { name: '斧頭魚 (Hatchetfish)', role: '腹部具備發光器進行「反照明偽裝」，消除上方投射的剪影', icon: 'fa-shield' }
                ],
                threatTitle: '暮光帶商業開發威脅與微塑膠沉降',
                threatDesc: '隨著近海漁業資源枯竭，部分國家開始評估捕撈中層帶魚類作為養殖飼料，這將嚴重破壞海洋將二氧化碳輸送至深海的「生物幫浦」功能；此外，塑膠微粒正大量沉降並累積於此水層。',
                riskScore: 68,
                note: '「暮光帶魚類每年協助將數十億公噸的碳封存於深海，其氣候價值遠超商業捕撈價值。」— Woods Hole 海洋研究所',
                solution: '在科學評估完成前，對公海中層帶實施預防性禁漁令，保護全球生物碳匯機制。'
            },
            bathypelagic: {
                badge: '永恆黑夜 • 生物發光主宰的世界',
                title: '深層午夜帶 (1,000m - 3,000m)',
                pressure: '101 - 301 ATM',
                desc: '完全沒有太陽光的永恆黑夜，水溫終年維持在冰冷的 2°C 至 4°C。這裡唯一的視覺光源來自生物體內的化學發光（Bioluminescence），超過 75% 的深海生物能自行發光，用於誘捕獵物、求偶或防禦天敵。',
                light: '0% (僅生物發光)', temp: '2°C - 4°C', biodiv: '高度特化演化',
                species: [
                    { name: '深海鮟鱇魚 (Anglerfish)', role: '頭頂發光釣竿共生發光細菌，在食物匱乏的深海精準誘捕獵物', icon: 'fa-fire-flame-curved' },
                    { name: '吸血鬼烏賊 (Vampire Squid)', role: '不捕食活體，專吃飄落的「海洋雪」有機碎屑，是深海清道夫', icon: 'fa-ghost' },
                    { name: '抹香鯨 (Sperm Whale)', role: '可潛水超過 2,000 公尺閉氣 90 分鐘，將深海營養鹽帶回表層', icon: 'fa-water' },
                    { name: '深海冷水珊瑚', role: '不依賴陽光與共生藻，生長極度緩慢（年增數公釐），壽命可達數千年', icon: 'fa-snowflake' }
                ],
                threatTitle: '破壞性深海底拖網與深海暖化',
                threatDesc: '重型深海底拖網漁船將巨網拖過海山，只需數小時就能摧毀生長了數千年的冷水珊瑚礁；同時，深海升溫與溶氧量下降（海洋去氧作用）正壓縮深海生物的棲息空間。',
                riskScore: 74,
                note: '「一次深海底拖網作業對海山生態系的破壞，可能需要超過 1,000 年才能自然恢復。」— 聯合國深海生態評估',
                solution: '全面禁止脆弱海洋生態系（VMEs）與海山區域的底拖網捕撈，落實公海生物多樣性協定（BBNJ）。'
            },
            abyssopelagic: {
                badge: '極端高壓 • 地球最後的未知疆域',
                title: '深淵無光帶 (3,000m - 4,000m+)',
                pressure: '301 - 400+ ATM',
                desc: '覆蓋地球超過一半表面的深海平原與海溝，水壓高達海平面的 400 倍以上。在海底熱泉（Hydrothermal Vents）與冷泉區，微生物不靠陽光，而是利用硫化氫與甲烷進行「化學合成作用」，支撐起獨立於太陽之外的奇異生態系。',
                light: '0% (絕對黑暗)', temp: '1°C - 2°C', biodiv: '獨特化學合成生態',
                species: [
                    { name: '巨型管蟲 (Riftia)', role: '無口無消化道，體內共生化學合成細菌，將有毒硫化氫轉化為養分', icon: 'fa-dna' },
                    { name: '深海海參與海百合', role: '深淵平原的主要底棲生物，翻動沉積物並循環海底有機質', icon: 'fa-spa' },
                    { name: '小飛象章魚 (Dumbo Octopus)', role: '棲息於最深處的章魚物種，揮動耳狀鰭在極端高壓下優雅游動', icon: 'fa-feather' },
                    { name: '多金屬結核微生物群', role: '在數百萬年形成的錳結核表面孕育高度獨特的深海特有種', icon: 'fa-gem' }
                ],
                threatTitle: '深海採礦威脅與最深海溝的塑膠足跡',
                threatDesc: '為開採電動車電池所需的鈷、鎳、錳等金屬，商業深海採礦正瞄準深淵多金屬結核區，恐掀起巨量沉積物羽流窒息深海生物；科學家甚至在馬里亞納海溝的深海端足類體內發現了塑膠微粒與持久性有機污染物。',
                riskScore: 82,
                note: '「人類對火星表面的了解，甚至比對自家深淵海床的了解還要多。」— 海洋探險科學共識',
                solution: '全球超過 30 國呼籲對商業深海採礦實施「暫停令（Moratorium）」，優先發展陸地電池回收與替代材料。'
            }
        },
        ja: {
            epipelagic: {
                badge: '太陽光十分 • 光合成の核心部',
                title: '表層（有光層）(0m - 200m)',
                pressure: '1 - 21 ATM',
                desc: '太陽光が十分に届く最上層の海水。全海洋体積の5%未満でありながら、既知の海洋生物の90%以上が生息します。植物プランクトンが光合成を行い、地球の酸素の半分以上を生み出しています。',
                light: '100% → 1%', temp: '12°C - 28°C', biodiv: '極めて高い (90%)',
                species: [
                    { name: '造礁サンゴと褐虫藻', role: '海の熱帯雨林。海底の0.1%未満で海洋生物の25%を育む', icon: 'fa-bahai' },
                    { name: 'プロクロロコッカス', role: '地球上で最も多い光合成生物。世界の酸素の20%を供給', icon: 'fa-seedling' },
                    { name: 'アオウミガメとオニイトマキエイ', role: '海草藻場とプランクトンの生態バランスを保つ回遊種', icon: 'fa-fish' },
                    { name: 'クロマグロ・回遊魚群', role: '高次捕食者であり重要な食料資源だが乱獲の影響が深刻', icon: 'fa-water' }
                ],
                threatTitle: 'サンゴ白化、海洋熱波、表層プラスチック汚染',
                threatDesc: '海洋は温室効果による余剰熱の90%以上を吸収しており、記録的な海面水温の上昇が大規模なサンゴ白化を引き起こしています。また浮遊プラスチックが海流に集積し海洋生物を脅かしています。',
                riskScore: 88,
                note: '「地球の気温上昇が1.5°Cを超えると、熱帯サンゴ礁の70%〜90%が消失する危機に直面する。」— IPCC特別報告書',
                solution: '海洋保護区（30x30目標）の拡大、耐熱性サンゴの人工再生、使い捨てプラスチックの発生源削減を推進。'
            },
            mesopelagic: {
                badge: '微かな青い光 • 地球最大規模の垂直回遊',
                title: '中層（トワイライトゾーン）(200m - 1,000m)',
                pressure: '21 - 101 ATM',
                desc: '光合成には光が弱すぎ、水温躍層に沿って水温が急低下する層。ハダカイワシなど地球最大の魚類バイオマスが生息し、毎晩表層へ浮上して採餌することで深海へ炭素を運ぶ「生物炭素ポンプ」を駆動します。',
                light: '1% → 0.001%', temp: '4°C - 12°C', biodiv: '極めて豊富 (最大生物量)',
                species: [
                    { name: 'ハダカイワシ類', role: '深海魚バイオマスの65%を占め、日周鉛直移動で炭素を深海へ隔離', icon: 'fa-lightbulb' },
                    { name: 'ダイオウイカ', role: '微弱な青い光を捉える巨大な眼を持ち、マッコウクジラの主要餌となる', icon: 'fa-eye' },
                    { name: 'クダクラゲ類', role: '数千の個虫からなる群体生物で、幻想的な青緑色の生物発光を放つ', icon: 'fa-wand-magic-sparkles' },
                    { name: 'ムネエソ類', role: '腹部の発光器によるカウンターイルミネーションで下からのシルエットを消す', icon: 'fa-shield' }
                ],
                threatTitle: '中層魚類の商業開発リスクとマイクロプラスチック沈降',
                threatDesc: '沿岸漁業資源の減少に伴い、中層魚類を養殖飼料として商業漁獲する動きがあり、海洋の炭素隔離機能を損なう恐れがあります。またマイクロプラスチックが大量に沈降・蓄積しています。',
                riskScore: 68,
                note: '「中層魚類が毎年深海に隔離する炭素の気候的価値は、商業漁獲価値をはるかに上回る。」— ウッズホール海洋研究所',
                solution: '科学的評価が完了するまで公海中層域での商業トロール漁に予防的モラトリアム（一時停止）を実施。'
            },
            bathypelagic: {
                badge: '永遠の暗闇 • 生物発光が支配する世界',
                title: '深層（ミッドナイトゾーン）(1,000m - 3,000m)',
                pressure: '101 - 301 ATM',
                desc: '太陽光が一切届かない完全な暗黒の世界で、水温は年間を通じ2°C〜4°Cに保たれます。生物の75%以上が自ら化学発光（生物発光）を行い、餌の誘引や求愛、捕食者からの防御に利用しています。',
                light: '0% (生物発光のみ)', temp: '2°C - 4°C', biodiv: '高度な特殊化進化',
                species: [
                    { name: 'チョウチンアンコウ', role: '共生する発光バクテリアの疑似餌で暗闇の獲物を誘い込む', icon: 'fa-fire-flame-curved' },
                    { name: 'コウモリダコ', role: '生きた獲物を襲わず、上から降り注ぐ「海洋雪」を食べる掃除屋', icon: 'fa-ghost' },
                    { name: 'マッコウクジラ', role: '水深2,000m超へ90分間潜水し、深海の栄養塩を表層へ循環させる', icon: 'fa-water' },
                    { name: '深海冷水サンゴ', role: '太陽光に頼らず年数ミリずつ成長し、数千年の寿命を持つ群落を形成', icon: 'fa-snowflake' }
                ],
                threatTitle: '破壊的な深海底引き網漁と深海温暖化・貧酸素化',
                threatDesc: '大型の深海底引き網漁船が海山を曳網すると、数千年かけて育った冷水サンゴ礁がわずか数時間で破壊されます。また深海の水温上昇と溶存酸素の低下が生息域を圧迫しています。',
                riskScore: 74,
                note: '「海山へのたった一度の深海底引き網漁による破壊は、自然回復に1,000年以上を要する。」— 国連深海生態評価',
                solution: '脆弱な海洋生態系（VME）や海山海域での底引き網漁を全面禁止し、公海生物多様性協定（BBNJ）を履行。'
            },
            abyssopelagic: {
                badge: '極限の高水圧 • 地球最後のフロンティア',
                title: '深淵層（アビサルゾーン）(3,000m - 4,000m+)',
                pressure: '301 - 400+ ATM',
                desc: '地球表面の半分以上を占める深海平原と海溝は、400気圧を超える極限の水圧下に置かれています。熱水噴出孔や冷湧水域では、太陽光ではなく硫化水素やメタンを用いた「化学合成生態系」が独自の生命圏を築いています。',
                light: '0% (完全な暗黒)', temp: '1°C - 2°C', biodiv: '化学合成生態系',
                species: [
                    { name: 'ジャイアントチューブワーム', role: '消化管を持たず、体内の化学合成細菌が硫化水素から栄養を生成', icon: 'fa-dna' },
                    { name: '深海ナマコ・ウミユリ類', role: '深海平原の主要な底生生物として堆積物を撹拌し有機物を循環', icon: 'fa-spa' },
                    { name: 'ジュウモンジダコ（ダンボオクトパス）', role: '最深部に生息するタコで、耳状のヒレを優雅に動かして泳ぐ', icon: 'fa-feather' },
                    { name: 'マンガン団塊固有微生物群', role: '数百万年かけて形成された多金属団塊の表面に固有の深海生物が定着', icon: 'fa-gem' }
                ],
                threatTitle: '商業深海採掘の脅威と最深海溝のマイクロプラスチック',
                threatDesc: 'EV電池用のコバルトやマンガン採掘を目的とした商業深海採掘が計画されており、大規模な堆積物プルームによる生態系窒息が懸念されています。マリアナ海溝の端脚類からも既にプラスチックが検出されています。',
                riskScore: 82,
                note: '「人類は自らの深淵海底よりも、火星の表面についてより多くのことを知っている。」— 海洋探査科学コンセンサス',
                solution: '商業深海採掘に対する予防的モラトリアム（一時停止）を求める30カ国以上の国際連合を支援し、陸上リサイクルを推進。'
            }
        }
    };

    /* Localized 10 SDG 14 Targets */
    const sdg14TargetsByLang = {
        en: [
            { code: '14.1', category: 'pollution', catLabel: 'Pollution & Acidification', title: 'Reduce Marine Pollution', shortDesc: 'Prevent and significantly reduce marine pollution of all kinds, particularly from land-based activities, including marine debris and nutrient pollution.', officialDesc: 'By 2025, prevent and significantly reduce marine pollution of all kinds, in particular from land-based activities, including marine debris (plastics) and nutrient pollution (eutrophication).', globalStatus: 'Roughly 11 million metric tons of plastic enter the oceans annually, infiltrating global food webs. Negotiations on a legally binding UN Global Plastics Treaty are accelerating.', taiwanCase: 'Taiwan established the Marine Debris Recycling Alliance and Eco-Fleet, partnering with fishers to upcycle ghost nets into technical apparel and eyewear while banning single-use plastic straws and cups.', progress: 42 },
            { code: '14.2', category: 'ecosystem', catLabel: 'Ecosystems & MPAs', title: 'Protect & Restore Marine Ecosystems', shortDesc: 'Sustainably manage and protect marine and coastal ecosystems to avoid significant adverse impacts and strengthen resilience.', officialDesc: 'Sustainably manage and protect marine and coastal ecosystems to avoid significant adverse impacts, including by strengthening their resilience, and take action for their restoration in order to achieve healthy and productive oceans.', globalStatus: 'Over one-third of global mangroves and seagrass meadows have been lost in the past 50 years—blue-carbon ecosystems that store carbon 3–5× faster than tropical forests.', taiwanCase: 'Taiwan launched national Blue Carbon Restoration initiatives across Taijiang (Tainan), Penghu, and Kinmen, restoring seagrass beds and establishing national blue-carbon accounting methodologies.', progress: 48 },
            { code: '14.3', category: 'pollution', catLabel: 'Pollution & Acidification', title: 'Minimize Ocean Acidification', shortDesc: 'Minimize and address the impacts of ocean acidification, including through enhanced scientific cooperation at all levels.', officialDesc: 'Minimize and address the impacts of ocean acidification, including through enhanced scientific cooperation at all levels.', globalStatus: 'Ocean surface acidity has increased by ~30% since the Industrial Revolution, impairing the ability of corals, shellfish, and calcifying plankton to build calcium carbonate shells.', taiwanCase: 'Academia Sinica and the Ocean Affairs Council operate long-term carbonate chemistry and pH monitoring stations at Dongsha Atoll, Kenting, and Green Island along the Kuroshio Current.', progress: 35 },
            { code: '14.4', category: 'fishery', catLabel: 'Sustainable Fisheries', title: 'End Overfishing & IUU Fishing', shortDesc: 'Effectively regulate harvesting and end overfishing, illegal, unreported and unregulated (IUU) fishing and destructive practices.', officialDesc: 'Effectively regulate harvesting and end overfishing, illegal, unreported and unregulated (IUU) fishing and destructive fishing practices and implement science-based management plans to restore fish stocks.', globalStatus: 'According to the FAO, over 37.7% of global commercial fish stocks are fished at biologically unsustainable levels.', taiwanCase: 'Taiwan operates a 24/7 Fisheries Monitoring Center (FMC) enforcing Electronic Logbooks (E-Logbook) and satellite VMS tracking across over 1,000 distant-water vessels, successfully lifting the EU IUU yellow card.', progress: 51 },
            { code: '14.5', category: 'ecosystem', catLabel: 'Ecosystems & MPAs', title: 'Conserve 10% to 30% of Coastal & Marine Areas', shortDesc: 'Conserve coastal and marine areas based on the best available scientific information, aligned with the global 30x30 target.', officialDesc: 'Conserve at least 10 per cent of coastal and marine areas, consistent with national and international law and based on the best available scientific information (upgraded to 30% by 2030 under the Kunming-Montreal Global Biodiversity Framework).', globalStatus: 'Global Marine Protected Area (MPA) coverage stands near 8.4%, requiring rapid expansion and High Seas Treaty ratification to reach 30% by 2030.', taiwanCase: 'Taiwan has designated over 40 MPAs (including Dongsha Atoll and South Penghu Marine National Parks) and enacted the Marine Conservation Act to establish strict marine sanctuaries.', progress: 44 },
            { code: '14.6', category: 'fishery', catLabel: 'Sustainable Fisheries', title: 'Eliminate Harmful Fisheries Subsidies', shortDesc: 'Prohibit certain forms of fisheries subsidies which contribute to overcapacity and overfishing, and eliminate subsidies contributing to IUU fishing.', officialDesc: 'Prohibit certain forms of fisheries subsidies which contribute to overcapacity and overfishing, eliminate subsidies that contribute to illegal, unreported and unregulated fishing and refrain from introducing new such subsidies.', globalStatus: 'The WTO reached a landmark Agreement on Fisheries Subsidies prohibiting public funding for IUU fishing and overfished stocks, now undergoing member ratification.', taiwanCase: 'Taiwan is transitioning traditional fuel subsidies toward seasonal fishing moratorium incentives, vessel buyback programs, and eco-friendly fishing gear grants.', progress: 46 },
            { code: '14.7', category: 'fishery', catLabel: 'Sustainable Fisheries', title: 'Increase Blue Economy Benefits for SIDS & LDCs', shortDesc: 'Increase economic benefits to Small Island Developing States and least developed countries from sustainable use of marine resources.', officialDesc: 'By 2030, increase the economic benefits to Small Island Developing States and least developed countries from the sustainable use of marine resources, including through sustainable management of fisheries, aquaculture and tourism.', globalStatus: 'The global Blue Economy generates over $2.5 trillion annually, requiring equitable benefit-sharing with frontline coastal and island communities.', taiwanCase: 'Through TaiwanICDF, Taiwan partners with Pacific island nations (Palau, Tuvalu, Marshall Islands) to develop sustainable aquaculture, solar cold-chains, and marine ecotourism.', progress: 55 },
            { code: '14.a', category: 'science', catLabel: 'Science & Ocean Law', title: 'Increase Marine Scientific Knowledge & Tech Transfer', shortDesc: 'Increase scientific knowledge, develop research capacity and transfer marine technology to improve ocean health.', officialDesc: 'Increase scientific knowledge, develop research capacity and transfer marine technology, taking into account IOC Criteria and Guidelines, in order to improve ocean health and enhance marine biodiversity.', globalStatus: 'During the UN Ocean Decade (2021–2030), nations are linking Argo float networks, ROVs, and open ocean databases to accelerate global marine science.', taiwanCase: 'Taiwan’s modern research fleet (New Ocean Researcher 1, 2, 3 & Legend) conducts Western Pacific typhoon and Kuroshio research, sharing open data via the Taiwan Ocean Database.', progress: 62 },
            { code: '14.b', category: 'fishery', catLabel: 'Sustainable Fisheries', title: 'Support Small-Scale Artisanal Fishers', shortDesc: 'Provide access for small-scale artisanal fishers to marine resources and markets.', officialDesc: 'Provide access for small-scale artisanal fishers to marine resources and markets.', globalStatus: 'Small-scale fishers represent 90% of global capture fisheries workers yet face climate disruption, industrial fleet competition, and market barriers.', taiwanCase: 'Taiwan assists coastal set-net and pole-and-line fishers with Traceable Agricultural Product (TAP) certification and Responsible Fisheries Index (RFI) direct-to-consumer platforms.', progress: 53 },
            { code: '14.c', category: 'science', catLabel: 'Science & Ocean Law', title: 'Implement UNCLOS International Ocean Law', shortDesc: 'Enhance the conservation and sustainable use of oceans and their resources by implementing international law as reflected in UNCLOS.', officialDesc: 'Enhance the conservation and sustainable use of oceans and their resources by implementing international law as reflected in the United Nations Convention on the Law of the Sea (UNCLOS).', globalStatus: 'The historic UN High Seas Treaty (BBNJ Agreement) establishes the first legal framework to create MPAs and environmental impact assessments across two-thirds of the global ocean.', taiwanCase: 'Taiwan enacted the Ocean Basic Act, Marine Pollution Control Act, and Marine Conservation Act to align domestic marine governance with international ocean conventions.', progress: 58 }
        ],
        zh: [
            { code: '14.1', category: 'pollution', catLabel: '污染與酸化防治', title: '減少各類海洋污染', shortDesc: '預防並大幅減少各類海洋污染，尤其是陸源活動造成的海洋廢棄物與營養鹽污染。', officialDesc: '在 2025 年前，預防並大幅減少各類海洋污染，尤其是來自陸上活動的污染，包括海洋廢棄物（塑膠垃圾）與營養鹽污染（優養化）。', globalStatus: '每年約有 1,100 萬公噸塑膠流入海洋，微塑膠已進入全球海洋食物鏈；聯合國《全球塑膠公約》正加速推動具法律約束力的減塑規範。', taiwanCase: '台灣成立「海廢再生聯盟」與「環保艦隊」，結合漁民回收廢棄漁網並透過化學回收技術再製為機能服飾與電子產品外殼；全面限用一次性塑膠吸管與飲料杯。', progress: 42 },
            { code: '14.2', category: 'ecosystem', catLabel: '生態系與保護區', title: '永續管理與保護海洋生態系', shortDesc: '永續管理並保護海洋與沿海生態系，強化其韌性並採取復育行動以恢復健康與生產力。', officialDesc: '永續管理及保護海洋與沿海生態系，避免造成重大負面影響，包括強化其韌性並採取復育行動，以實現健康且具生產力的海洋。', globalStatus: '全球紅樹林與海草床過去半世紀已流失逾三分之一，這些「藍碳」生態系的儲碳效率是熱帶雨林的 3 至 5 倍。', taiwanCase: '台灣推動「藍碳生態系復育計畫」，於台南台江、澎湖與金門進行海草床移植與紅樹林科學化經營，並建立台灣首份國家級海洋藍碳方法學。', progress: 48 },
            { code: '14.3', category: 'pollution', catLabel: '污染與酸化防治', title: '減緩海洋酸化衝擊', shortDesc: '透過各層級強化科學合作，將海洋酸化的衝擊降至最低並加以因應。', officialDesc: '透過各層級強化科學合作，將海洋酸化（Ocean Acidification）對海洋生態系與鈣化生物的衝擊降至最低並加以因應。', globalStatus: '自工業革命以來，海洋表層酸度已增加約 30%，嚴重削弱珊瑚、貝類與浮游有孔蟲形成碳酸鈣骨骼的能力。', taiwanCase: '中央研究院與海委會於東沙環礁、墾丁及綠島建置長期海洋碳化學與 pH 觀測站，追蹤黑潮與南海交匯處的酸化趨勢。', progress: 35 },
            { code: '14.4', category: 'fishery', catLabel: '永續漁業與經濟', title: '規範捕撈並終止過度捕撈與 IUU', shortDesc: '有效規範捕撈行為，終止過度捕撈、非法、未報告及不受規範（IUU）的漁業行為。', officialDesc: '有效規範捕撈行為，終止過度捕撈、非法、未報告及不受規範（IUU）的漁業以及破壞性捕魚做法，並實施科學管理計畫，在最短時間內恢復魚群數量。', globalStatus: '根據 FAO 統計，全球超過 37.7% 的商業魚類種群正處於生物學上不可持續的過度捕撈狀態。', taiwanCase: '台灣建置 24 小時「漁業監控中心（FMC）」，透過電子漁獲回報系統（E-Logbook）與衛星船位監控（VMS）嚴格管理上千艘遠洋漁船，成功解除歐盟 IUU 黃牌警告。', progress: 51 },
            { code: '14.5', category: 'ecosystem', catLabel: '生態系與保護區', title: '保育至少 10% 至 30% 沿海與海洋區域', shortDesc: '依據國家與國際法及最佳科學資訊，保育沿海與海洋區域（對標 30x30 目標）。', officialDesc: '保育至少 10% 的沿海與海洋區域（並於昆明-蒙特婁全球生物多樣性框架升級為 2030 年前保護 30% 海洋的 30x30 目標）。', globalStatus: '截至 2026 年，全球海洋保護區（MPA）覆蓋率約為 8.4%，距離 2030 年 30% 目標仍有顯著差距，亟需《公海條約》生效加速推動。', taiwanCase: '台灣劃設超過 40 處海洋保護區（含東沙環礁國家公園、澎湖南方四島國家公園），並推動《海洋保育法》賦予劃設「海洋庇護區」的完整法源。', progress: 44 },
            { code: '14.6', category: 'fishery', catLabel: '永續漁業與經濟', title: '禁止助長過度捕撈的有害漁業補貼', shortDesc: '禁止助長過剩產能與過度捕撈的漁業補貼，並取消助長 IUU 漁業的補貼。', officialDesc: '禁止某些助長過剩產能與過度捕撈的漁業補貼，取消助長非法、未報告及不受規範捕撈的補貼，並避免推出新的此類補貼。', globalStatus: '世界貿易組織（WTO）已達成《漁業補貼協定》歷史性共識，禁止對非法捕撈與過漁魚種提供政府補貼，目前正由各國批准生效。', taiwanCase: '台灣逐步將傳統漁業用油補貼轉型為「休漁獎勵」、「漁船轉型與汰建補助」及「生態友善漁具推廣獎勵」。', progress: 46 },
            { code: '14.7', category: 'fishery', catLabel: '永續漁業與經濟', title: '提升小島嶼與開發中國家永續海洋經濟收益', shortDesc: '透過永續管理漁業、水產養殖與生態旅遊，增加開發中國家之經濟收益。', officialDesc: '在 2030 年前，透過永續管理漁業、水產養殖及生態旅遊業，增加小島嶼開發中國家與最低度開發國家永續利用海洋資源所獲得的經濟收益。', globalStatus: '藍色經濟（Blue Economy）年產值估計超過 2.5 兆美元，但必須確保收益公平回饋給第一線沿海社群與小規模漁民。', taiwanCase: '台灣透過國際合作發展基金會（ICDF）協助太平洋友邦（如帛琉、吐瓦魯、馬紹爾群島）發展永續箱網養殖、太陽能冷鏈與海洋生態旅遊。', progress: 55 },
            { code: '14.a', category: 'science', catLabel: '科學與國際法規', title: '增進海洋科學知識、研究能量與技術轉移', shortDesc: '增加科學知識、發展研究能力並轉移海洋技術，以改善海洋健康並促進生物多樣性。', officialDesc: '增加科學知識、發展研究能力並轉移海洋技術，同時參考政府間海洋學委員會（IOC）標準，以改善海洋健康並增強海洋生物多樣性對開發中國家的貢獻。', globalStatus: '2021-2030 為「聯合國海洋科學促進永續發展十年（UN Ocean Decade）」，全球正串聯 Argo 浮標陣列與深海觀測網共享數據。', taiwanCase: '台灣擁有「新海研 1、2、3 號」與「勵進研究船」現代化研究船隊，參與西北太平洋颱風與黑潮觀測，並開放「台灣海洋資料庫」供全球研究。', progress: 62 },
            { code: '14.b', category: 'fishery', catLabel: '永續漁業與經濟', title: '保障小規模手工漁民獲取海洋資源與市場', shortDesc: '提供小規模手工漁民獲取海洋資源及進入市場的機會。', officialDesc: '確保小規模手工漁民（Small-scale Artisanal Fishers）能夠公平獲取海洋資源及進入永續供應鏈市場。', globalStatus: '小規模漁民佔全球捕撈漁業從業人口的 90%，卻常面臨氣候變遷、大型工業漁船競爭與市場議價弱勢。', taiwanCase: '台灣輔導沿近海定置漁場與一支釣漁民導入「產銷履歷（TAP）」與「責任漁業指標（RFI）」，建立直接對接餐廳與消費者的永續海鮮平台。', progress: 53 },
            { code: '14.c', category: 'science', catLabel: '科學與國際法規', title: '落實聯合國海洋法公約 (UNCLOS)', shortDesc: '透過落實《聯合國海洋法公約》所反映的國際法，加強海洋及其資源的保育與永續利用。', officialDesc: '透過落實《聯合國海洋法公約》（UNCLOS）所反映的國際法，加強海洋及其資源的保育與永續利用，為公海保育提供法律框架。', globalStatus: '聯合國通過具有歷史意義的《公海條約》（BBNJ 協定），首次為佔全球海洋三分之二的國家管轄範圍外海域建立生物多樣性保育機制。', taiwanCase: '台灣將國際海洋法規範內國法化，制定《海洋基本法》、《海洋污染防治法》與《海洋保育法》，建立完整的海洋治理法制體系。', progress: 58 }
        ],
        ja: [
            { code: '14.1', category: 'pollution', catLabel: '汚染・酸性化対策', title: 'あらゆる海洋汚染の防止・削減', shortDesc: '陸上活動による海洋堆積物や富栄養化を含む、あらゆる種類の海洋汚染を防止し大幅に削減する。', officialDesc: '2025年までに、海洋堆積物（プラスチックごみ）や富栄養化を含む、特に陸上活動による汚染など、あらゆる種類の海洋汚染を防止し大幅に削減する。', globalStatus: '毎年約1,100万トンのプラスチックが海洋に流入し食物連鎖に入り込んでいます。法的拘束力を持つ「国際プラスチック条約」の策定が急がれています。', taiwanCase: '台湾は「海洋ごみ再生アライアンス」と「エコ艦隊」を設立し、廃棄漁網を機能性ウェアや眼鏡フレームへ再生。使い捨てプラ製ストローやカップの規制も推進しています。', progress: 42 },
            { code: '14.2', category: 'ecosystem', catLabel: '生態系・保護区', title: '海洋・沿岸生態系の持続的管理と再生', shortDesc: '海洋および沿岸の生態系を持続可能に管理・保護し、強靭性を高めて健全性と生産性を回復する。', officialDesc: '重大な悪影響を回避するため、強靭性（レジリエンス）の強化などにより海洋および沿岸の生態系を持続可能に管理・保護し、健全で生産的な海洋を実現するため再生に取り組む。', globalStatus: '過去半世紀で世界のマングローブと海草藻場の3分の1以上が失われました。これら「ブルーカーボン」生態系は熱帯雨林の3〜5倍の速度で炭素を貯留します。', taiwanCase: '台湾は台南台江、澎湖、金門で「ブルーカーボン生態系再生計画」を推進し、海草藻場の移植と国家レベルの海洋ブルーカーボン算定手法を確立しました。', progress: 48 },
            { code: '14.3', category: 'pollution', catLabel: '汚染・酸性化対策', title: '海洋酸性化の影響の最小化', shortDesc: 'あらゆるレベルでの科学的協力の強化などを通じて、海洋酸性化の影響を最小限に抑え対処する。', officialDesc: 'あらゆるレベルでの科学的協力の強化などを通じて、海洋酸性化（Ocean Acidification）が海洋生態系や石灰化生物に与える影響を最小限に抑え対処する。', globalStatus: '産業革命以降、海洋表層の酸性度は約30%上昇し、サンゴや貝類、有孔虫が炭酸カルシウムの骨格や殻を形成する能力を著しく阻害しています。', taiwanCase: '中央研究院と海洋委員会は東沙環礁、墾丁、緑島に長期海洋炭素化学・pH観測ステーションを設置し、黒潮と南シナ海合流域の酸性化を監視しています。', progress: 35 },
            { code: '14.4', category: 'fishery', catLabel: '持続可能な漁業', title: '乱獲およびIUU漁業の根絶', shortDesc: '漁獲を効果的に規制し、過剰漁獲や違法・無報告・無規制（IUU）漁業および破壊的漁法を終了させる。', officialDesc: '漁獲を効果的に規制し、過剰漁獲、違法・無報告・無規制（IUU）漁業および破壊的な漁業慣行を終了させ、最短期間で魚類資源を回復させる科学的計画を実施する。', globalStatus: 'FAOの統計によると、世界の商業魚類資源の37.7%以上が生物学的に持続不可能な過剰漁獲状態にあります。', taiwanCase: '台湾は24時間体制の「漁業監視センター（FMC）」を構築し、電子漁獲報告（E-Logbook）と衛星船位監視（VMS）で遠洋漁船1,000隻以上を厳格管理し、EUのIUUイエローカードを解除しました。', progress: 51 },
            { code: '14.5', category: 'ecosystem', catLabel: '生態系・保護区', title: '沿岸・海域の10%〜30%以上の保全', shortDesc: '最良の科学的情報に基づき沿岸および海域を保全する（国際目標30x30に対応）。', officialDesc: '国内法および国際法に則り、最良の科学的情報に基づいて沿岸および海域の少なくとも10%を保全する（昆明・モントリオール生物多様性枠組では2030年までに30%保全へ拡大）。', globalStatus: '世界の海洋保護区（MPA）カバー率は約8.4%にとどまっており、2030年の30%目標達成には公海条約の発効と急速な拡大が不可欠です。', taiwanCase: '台湾は東沙環礁国家公園や澎湖南方四島国家公園など40カ所以上の海洋保護区を指定し、「海洋保全法」を制定して厳格な海洋聖域の法的基盤を整えました。', progress: 44 },
            { code: '14.6', category: 'fishery', catLabel: '持続可能な漁業', title: '過剰漁獲を助長する有害な漁業補助金の禁止', shortDesc: '過剰漁獲能力や乱獲につながる漁業補助金を禁止し、IUU漁業を助長する補助金を撤廃する。', officialDesc: '過剰漁獲能力および過剰漁獲につながる特定の漁業補助金を禁止し、違法・無報告・無規制（IUU）漁業につながる補助金を撤廃するとともに、新たな類似補助金の導入を控える。', globalStatus: 'WTO（世界貿易機関）はIUU漁業や乱獲資源への公的補助金を禁止する歴史的な「漁業補助金協定」に合意し、現在各国で批准が進められています。', taiwanCase: '台湾は従来の燃油補助金を「休漁奨励金」「漁船減船・転換補助」「環境配慮型漁具の普及支援」へと段階的に転換しています。', progress: 46 },
            { code: '14.7', category: 'fishery', catLabel: '持続可能な漁業', title: '小島嶼開発途上国等のブルーエコノミー収益向上', shortDesc: '漁業、水産養殖、エコツーリズムの持続的管理を通じて開発途上国の経済的利益を増大させる。', officialDesc: '2030年までに、漁業、水産養殖および観光の持続可能な管理などを通じて、小島嶼開発途上国および後発開発途上国が海洋資源の持続的利用から得る経済的利益を増大させる。', globalStatus: '世界のブルーエコノミーは年間2.5兆ドル以上の規模を持ちますが、最前線の沿岸コミュニティや小規模漁業者への公正な利益還元が課題です。', taiwanCase: '台湾は国際合作発展基金会（ICDF）を通じ、パラオやツバル、マーシャル諸島など太平洋島嶼国で持続可能な養殖、太陽光コールドチェーン、海洋エコツーリズムを支援しています。', progress: 55 },
            { code: '14.a', category: 'science', catLabel: '海洋科学・国際法', title: '海洋科学的知識の増進と技術移転', shortDesc: '海洋の健全性を改善し生物多様性の貢献を高めるため、科学的知識を増進し研究能力と技術移転を推進する。', officialDesc: '海洋の健全性を改善し、開発途上国における海洋生物多様性の開発への貢献を高めるため、政府間海洋学委員会（IOC）の基準等を考慮しつつ科学的知識を増進し、研究能力の向上と海洋技術の移転を行う。', globalStatus: '2021-2030年は「国連海洋科学の10年」であり、アルゴフロート網やROV、オープン海洋データベースを世界規模で連携させています。', taiwanCase: '台湾は最新鋭の海洋調査船団（「新海研1・2・3号」「励進」）を運用して西太平洋の台風や黒潮を観測し、「台湾海洋データベース」で国際研究にデータを無償公開しています。', progress: 62 },
            { code: '14.b', category: 'fishery', catLabel: '持続可能な漁業', title: '小規模・零細漁業者の資源・市場アクセス確保', shortDesc: '小規模・零細漁業者に海洋資源および市場へのアクセスを提供する。', officialDesc: '小規模・零細漁業者（Small-scale Artisanal Fishers）に対し、海洋資源および持続可能なサプライチェーン市場への公平なアクセスを提供する。', globalStatus: '小規模漁業者は世界の漁業従事者の90%を占めますが、気候変動や大型商業漁船との競争、市場での価格交渉力の弱さに直面しています。', taiwanCase: '台湾は沿岸の定置網漁業や一本釣り漁業者に「産銷履歴（TAP）」認証と「責任ある漁業指標（RFI）」を導入し、消費者やレストランと直接つながるプラットフォームを構築しています。', progress: 53 },
            { code: '14.c', category: 'science', catLabel: '海洋科学・国際法', title: '国連海洋法条約（UNCLOS）の完全実施', shortDesc: '国連海洋法条約に反映された国際法を実施することにより、海洋とその資源の保全および持続的利用を強化する。', officialDesc: '海洋およびその資源の保全と持続可能な利用のための法的枠組みを規定する国連海洋法条約（UNCLOS）に反映された国際法を実施することにより、保全と持続的利用を強化する。', globalStatus: '歴史的な「国連公海条約（BBNJ協定）」が採択され、地球の海洋の3分の2を占める公海において初めて海洋保護区設定や環境影響評価を行う法的枠組みが誕生しました。', taiwanCase: '台湾は国際海洋法規範を国内法化し、「海洋基本法」「海洋汚染防止法」「海洋保全法」を制定して包括的な海洋ガバナンス法体系を整備しました。', progress: 58 }
        ]
    };

    /* Localized Quiz Questions */
    const quizQuestionsByLang = {
        en: [
            { q: 'Over half of Earth’s oxygen is produced by the ocean. Which organisms are the primary contributors?', options: ['A. Giant tube worms around deep-sea hydrothermal vents', 'B. Surface phytoplankton & Prochlorococcus cyanobacteria', 'C. Coral polyps & baleen whales', 'D. Piezophilic bacteria in abyssal trenches'], answer: 1, explanation: 'Correct! Surface phytoplankton and Prochlorococcus (0–200m) generate 50% to 70% of Earth’s oxygen through photosynthesis.' },
            { q: 'What is the core objective of the global “30x30 Target” aligned with SDG 14.5?', options: ['A. Increase global fish catch by 30% before 2030', 'B. Conserve at least 30% of Earth’s oceans and lands by 2030', 'C. Mine 30% of abyssal polymetallic nodules annually', 'D. Lower sea surface temperatures by 3.0°C within 30 years'], answer: 1, explanation: 'Correct! Under the Kunming-Montreal Global Biodiversity Framework, 30x30 commits nations to effectively protect at least 30% of marine and terrestrial ecosystems by 2030.' },
            { q: 'What causes “Ocean Acidification”?', options: ['A. Industrial factories dumping sulfuric acid directly into the high seas', 'B. Oceans absorbing excess anthropogenic CO₂, forming carbonic acid and lowering pH', 'C. Submarine volcanic eruptions releasing hydrogen sulfide', 'D. Glacial meltwater diluting ocean salinity'], answer: 1, explanation: 'Correct! Oceans absorb roughly 30% of human CO₂ emissions, forming carbonic acid that reduces seawater pH and hinders shell/skeleton formation in corals and shellfish.' },
            { q: 'Which three coastal ecosystems are known as “Blue Carbon” powerhouses?', options: ['A. Mangroves, seagrass meadows, and salt marshes', 'B. Abyssal trenches, hydrothermal vents, and cold seeps', 'C. Sandy beaches, rocky cliffs, and tidal pools', 'D. Pelagic seamounts, continental shelves, and icebergs'], answer: 0, explanation: 'Correct! Mangroves, seagrass beds, and salt marshes sequester carbon per unit area several times faster than terrestrial forests.' },
            { q: 'What does “IUU Fishing” stand for in global fisheries governance?', options: ['A. International Underwater Aquaculture Union', 'B. Illegal, Unreported, and Unregulated Fishing', 'C. Intelligent Unmanned Underwater Vehicles', 'D. Indian-Pacific Pelagic Migration Initiative'], answer: 1, explanation: 'Correct! Illegal, Unreported, and Unregulated (IUU) fishing depletes marine stocks and undermines coastal livelihoods, making it a primary target of SDG 14.4.' }
        ],
        zh: [
            { q: '地球上超過一半的氧氣是由海洋產生的，請問主要貢獻者是哪一類生物？', options: ['A. 深海熱泉周圍的巨型管蟲', 'B. 海洋表層的浮游植物與原綠球藻', 'C. 珊瑚礁與大型鯨豚類', 'D. 深淵海溝的嗜壓細菌'], answer: 1, explanation: '正確！海洋表層（0-200m）的浮游植物與原綠球藻（Prochlorococcus）透過光合作用，貢獻了地球約 50% 至 70% 的氧氣產生量。' },
            { q: '國際保育界倡議的「30x30 目標」對應 SDG 14.5，其核心內容為何？', options: ['A. 在 2030 年前將全球漁獲量增加 30%', 'B. 在 2030 年前保護全球至少 30% 的海洋與陸地生態系', 'C. 每年清除 30% 的深海多金屬結核', 'D. 在 30 年內將海水溫度降低 3.0°C'], answer: 1, explanation: '正確！昆明-蒙特婁全球生物多樣性框架確立了「30x30 目標」，呼籲各國在 2030 年前將至少 30% 的海洋與沿海區域納入有效保護區管理。' },
            { q: '什麼是「海洋酸化（Ocean Acidification）」，其主要成因為何？', options: ['A. 工廠直接將強酸廢水排入公海', 'B. 海洋吸收過量人為排放的二氧化碳，與海水反應生成碳酸', 'C. 海底火山爆發釋放大量硫化物', 'D. 淡水冰川融化導致海水鹽度下降'], answer: 1, explanation: '正確！海洋吸收了約 30% 的人為二氧化碳排放，形成碳酸並釋放氫離子，導致海水 pH 值下降，嚴重阻礙珊瑚與貝類形成碳酸鈣外殼。' },
            { q: '所謂「藍碳（Blue Carbon）」生態系，主要是指哪三種高效固碳的沿海生態系？', options: ['A. 紅樹林、海草床與鹽沼濕地', 'B. 深海海溝、熱泉與冷泉', 'C. 沙灘、岩岸與潮間帶礁石', 'D. 遠洋海山、大陸棚與冰山'], answer: 0, explanation: '正確！紅樹林、海草床與濱海鹽沼單位面積的固碳速率與封存時間遠高於陸地森林，是應對氣候變遷的關鍵自然解方。' },
            { q: '漁業管理中常提到的「IUU 漁業」是指什麼？', options: ['A. 國際聯合水產養殖認證標準', 'B. 非法、未報告及不受規範的捕撈行為', 'C. 智慧型無人水下探測器技術', 'D. 印度洋與太平洋跨區魚群洄游計畫'], answer: 1, explanation: '正確！IUU（Illegal, Unreported and Unregulated）漁業嚴重破壞海洋魚類資源永續性並損害合法漁民權益，是 SDG 14.4 首要打擊目標。' }
        ],
        ja: [
            { q: '地球の酸素の半分以上は海で作られていますが、主な生産者はどの生物ですか？', options: ['A. 深海熱水噴出孔のジャイアントチューブワーム', 'B. 海洋表層の植物プランクトンとプロクロロコッカス', 'C. サンゴ礁と大型のクジラ類', 'D. 深淵海溝の好圧性バクテリア'], answer: 1, explanation: '正解！海洋表層（0〜200m）の植物プランクトンや原核緑藻（プロクロロコッカス）が光合成によって地球の酸素の50%〜70%を生み出しています。' },
            { q: 'SDG 14.5に対応する国際目標「30x30（サーティ・バイ・サーティ）」の核心は何ですか？', options: ['A. 2030年までに世界の漁獲量を30%増やす', 'B. 2030年までに地球の陸と海の少なくとも30%を保全する', 'C. 毎年深海のマンガン団塊を30%採掘する', 'D. 30年以内に海面水温を3.0°C下げる'], answer: 1, explanation: '正解！昆明・モントリオール生物多様性枠組で採択された30x30目標は、2030年までに海洋と陸域の少なくとも30%を保護区として有効管理することを目指しています。' },
            { q: '「海洋酸性化（Ocean Acidification）」の主な原因は何ですか？', options: ['A. 工場が公海に強酸性の廃水を直接排出しているから', 'B. 海洋が過剰な人為的CO₂を吸収し、海水と反応して炭酸が生じるから', 'C. 海底火山の噴火で大量の硫化物が放出されるから', 'D. 氷河の融解水で海水の塩分濃度が下がるから'], answer: 1, explanation: '正解！海洋は人為的CO₂排出量の約30%を吸収しており、炭酸が生じて水素イオンが増えることで海水のpHが低下し、サンゴや貝類の骨格形成を阻害します。' },
            { q: '「ブルーカーボン（Blue Carbon）」生態系とは、主にどの3つの沿岸生態系を指しますか？', options: ['A. マングローブ林、海草藻場、塩性湿地', 'B. 深海海溝、熱水噴出孔、冷湧水域', 'C. 砂浜、岩礁海岸、潮間帯', 'D. 外洋の海山、大陸棚、氷山'], answer: 0, explanation: '正解！マングローブ林、海草藻場、塩性湿地は単位面積あたりの炭素隔離速度と貯留期間が陸上の森林を大きく上回り、気候変動対策の鍵となります。' },
            { q: '水産資源管理で問題視される「IUU漁業」とは何の略称ですか？', options: ['A. 国際連合水産養殖認証基準', 'B. 違法・無報告・無規制（Illegal, Unreported and Unregulated）漁業', 'C. 知能型無人水中探査機技術', 'D. インド太平洋回遊魚保護プロジェクト'], answer: 1, explanation: '正解！IUU（違法・無報告・無規制）漁業は海洋水産資源の持続可能性を破壊し、合法的な漁業者の生計を脅かすため、SDG 14.4の最重要対策対象です。' }
        ]
    };

    function t(key) {
        return (i18nData[currentLang] && i18nData[currentLang][key]) || i18nData.en[key] || key;
    }

    /* ======================================================================
       Module 0: Left Expandable Sidebar, Pinning, Mobile Drawer & ScrollSpy
       ====================================================================== */
    const sideNav = document.getElementById('side-nav');
    const sideNavItems = document.querySelectorAll('.side-nav-item');
    const mobileToggleBtn = document.getElementById('mobile-nav-toggle');
    const mobileNavIcon = document.getElementById('mobile-nav-icon');
    const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
    const sidePinBtn = document.getElementById('side-pin-btn');
    const pinIcon = document.getElementById('pin-icon');
    const pinLabel = document.getElementById('pin-label');
    const mainContent = document.getElementById('main-content');
    const depthHudEl = document.getElementById('depth-hud');
    const stageSectionEl = document.getElementById('jt83-defense-stage');
    const stageShellEl = document.getElementById('jt83-stage-shell');
    const stageFullscreenBtn = document.getElementById('jt83-fullscreen-btn');

    if (stageFullscreenBtn && stageShellEl) {
        stageFullscreenBtn.addEventListener('click', () => {
            if (document.fullscreenElement === stageShellEl) {
                document.exitFullscreen().catch(() => {});
            } else if (stageShellEl.requestFullscreen) {
                stageShellEl.requestFullscreen().catch(() => {});
            }
        });
    }

    function closeMobileNav() {
        sideNav.classList.remove('mobile-open');
        mobileBackdrop.classList.add('hidden');
        mobileNavIcon.className = 'fa-solid fa-bars text-lg';
    }

    mobileToggleBtn.addEventListener('click', () => {
        const isOpen = sideNav.classList.toggle('mobile-open');
        mobileBackdrop.classList.toggle('hidden', !isOpen);
        mobileNavIcon.className = isOpen ? 'fa-solid fa-xmark text-lg' : 'fa-solid fa-bars text-lg';
    });

    mobileBackdrop.addEventListener('click', closeMobileNav);

    sideNavItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth < 768) closeMobileNav();
        });
    });

    if (sidePinBtn) {
        sidePinBtn.addEventListener('click', () => {
            const isPinned = sideNav.classList.toggle('pinned');
            if (isPinned) {
                pinIcon.className = 'fa-solid fa-thumbtack text-teal-300';
                pinLabel.textContent = t('pin_on');
                mainContent.classList.remove('md:pl-[76px]');
                mainContent.classList.add('md:pl-[268px]');
            } else {
                pinIcon.className = 'fa-solid fa-thumbtack text-slate-400';
                pinLabel.textContent = t('pin_off');
                mainContent.classList.remove('md:pl-[268px]');
                mainContent.classList.add('md:pl-[76px]');
            }
            setTimeout(() => window.dispatchEvent(new Event('resize')), 350);
        });
    }

    const trackedSections = Array.from(sideNavItems)
        .map(link => document.getElementById(link.getAttribute('data-section')))
        .filter(Boolean);

    function updateSideNavActive() {
        const scrollPos = window.scrollY + window.innerHeight * 0.35;
        let activeId = 'hero';
        trackedSections.forEach(sec => {
            if (sec.offsetTop <= scrollPos) {
                activeId = sec.id;
            }
        });
        sideNavItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-section') === activeId);
        });

        // Automatically hide floating right-side Sonar HUD while JT8-3 stage is on screen so controls are unobstructed
        if (depthHudEl && stageSectionEl) {
            const rect = stageSectionEl.getBoundingClientRect();
            const inStage = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.25;
            depthHudEl.classList.toggle('hud-hidden-in-stage', inStage);
        }
    }
    window.addEventListener('scroll', updateSideNavActive, { passive: true });
    updateSideNavActive();


    /* ======================================================================
       Module 1: Endfield-Style Intro Preloader & Topographic Canvas
       ====================================================================== */
    const preloader = document.getElementById('endfield-preloader');
    const preloaderBar = document.getElementById('preloader-bar-fill');
    const preloaderPercent = document.getElementById('preloader-percent');
    const preloaderStatus = document.getElementById('preloader-status-text');
    const skipBtn = document.getElementById('skip-preloader-btn');
    const replayIntroBtn = document.getElementById('replay-intro-btn');
    const topoCanvas = document.getElementById('preloader-topo-canvas');
    const topoCtx = topoCanvas.getContext('2d');

    function drawPreloaderTopo() {
        if (!topoCanvas) return;
        const w = topoCanvas.width = window.innerWidth;
        const h = topoCanvas.height = window.innerHeight;
        topoCtx.clearRect(0, 0, w, h);
        topoCtx.strokeStyle = 'rgba(0, 245, 212, 0.14)';
        topoCtx.lineWidth = 1;

        const cx = w * 0.52;
        const cy = h * 0.58;
        for (let ring = 1; ring <= 9; ring++) {
            topoCtx.beginPath();
            const baseR = ring * 55;
            for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.1) {
                const deform = Math.sin(a * 3 + ring * 0.7) * 28 + Math.cos(a * 2 - ring) * 18;
                const r = baseR + deform;
                const px = cx + Math.cos(a) * r * 1.25;
                const py = cy + Math.sin(a) * r * 0.85;
                if (a === 0) topoCtx.moveTo(px, py);
                else topoCtx.lineTo(px, py);
            }
            topoCtx.closePath();
            topoCtx.stroke();
        }
    }
    drawPreloaderTopo();

    let loadProgress = 0;
    let preloaderDone = false;
    let loadTimer = null;
    const statusMessages = [
        'CALIBRATING SONAR SENSORS...',
        'LOADING 3D POINT-CLOUD ARCHIVES...',
        'SYNCING UN SDG 14 BIOSPHERE DATA...',
        'PRESSURIZING DEEP SEA HULL...',
        'SYSTEM READY // WELCOME DIVER'
    ];

    function finishPreloader() {
        if (preloaderDone) return;
        preloaderDone = true;
        if (loadTimer) clearInterval(loadTimer);
        preloaderBar.style.height = '100%';
        preloaderPercent.textContent = '100';
        preloaderStatus.textContent = statusMessages[4];
        setTimeout(() => {
            preloader.classList.add('loaded');
        }, 320);
    }

    function startPreloader() {
        if (loadTimer) clearInterval(loadTimer);
        loadProgress = 0;
        preloaderDone = false;
        preloader.classList.remove('loaded');
        preloaderBar.style.height = '0%';
        preloaderPercent.textContent = '0';
        drawPreloaderTopo();

        loadTimer = setInterval(() => {
            if (preloaderDone) {
                clearInterval(loadTimer);
                return;
            }
            const step = loadProgress < 75 ? Math.random() * 8 + 4 : (loadProgress < 92 ? Math.random() * 3 + 1 : 6);
            loadProgress = Math.min(100, loadProgress + step);
            const intPct = Math.floor(loadProgress);

            preloaderBar.style.height = `${intPct}%`;
            preloaderPercent.textContent = intPct;

            const msgIdx = Math.min(3, Math.floor((intPct / 100) * 4));
            preloaderStatus.textContent = statusMessages[msgIdx];

            if (loadProgress >= 100) {
                clearInterval(loadTimer);
                finishPreloader();
            }
        }, 65);
    }

    startPreloader();
    skipBtn.addEventListener('click', finishPreloader);
    replayIntroBtn.addEventListener('click', () => {
        closeMobileNav();
        startPreloader();
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !preloaderDone) finishPreloader();
    });


    /* ======================================================================
       Module 2: Endfield #lore 3,200-Particle 3D Point-Cloud Hologram Engine
       ====================================================================== */
    const pcCanvas = document.getElementById('lore-pointcloud-canvas');
    const pcCtx = pcCanvas.getContext('2d');
    const PARTICLE_COUNT = 3200;

    const particleMeta = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        tone: i % 11 === 0 ? 'amber' : (i % 4 === 0 ? 'cyan' : 'white'),
        sizeScale: 0.72 + Math.random() * 0.85,
        jitter: (Math.random() - 0.5) * 0.16,
        rayGroup: i % 3,
        hasBeam: (i % 13 === 0)
    }));

    const shapeGenerators = [
        // 0: Research Vessel
        (i) => {
            const t = i / PARTICLE_COUNT;
            if (t < 0.72) {
                const z = (Math.random() - 0.5) * 2.15;
                const progress = (z + 1.075) / 2.15;
                const radiusX = Math.pow(progress, 0.84) * 0.43;
                const radiusY = Math.pow(progress, 0.9) * 0.25;
                const angle = Math.random() * Math.PI * 2;
                const shell = 0.72 + Math.random() * 0.28;
                return { x: Math.cos(angle) * radiusX * shell, y: Math.sin(angle) * radiusY * shell + 0.06, z };
            } else if (t < 0.9) {
                const u = Math.random() * Math.PI * 2;
                const v = Math.random() * Math.PI * 0.5;
                const r = 0.27;
                return { x: Math.cos(u) * Math.sin(v) * r, y: -Math.cos(v) * r * 0.86 - 0.08, z: Math.sin(u) * Math.sin(v) * r + 0.15 };
            } else {
                const tailT = Math.random();
                return { x: (Math.random() - 0.5) * 0.36 * (1 + tailT), y: (Math.random() - 0.5) * 0.22 + 0.06, z: 1.05 + tailT * 0.78 };
            }
        },
        // 1: Coral Reef Colony
        (i) => {
            const t = i / PARTICLE_COUNT;
            if (t < 0.24) {
                const a = Math.random() * Math.PI * 2;
                const r = Math.sqrt(Math.random()) * 0.8;
                return { x: Math.cos(a) * r, y: 0.48 + (Math.random() - 0.5) * 0.08, z: Math.sin(a) * r };
            } else {
                const branch = i % 11;
                const bAngle = (branch / 11) * Math.PI * 2;
                const h = Math.random();
                const spread = 0.14 + h * 0.58;
                const subAngle = bAngle + Math.sin(h * 5.2) * 0.35;
                return {
                    x: Math.cos(subAngle) * spread + (Math.random() - 0.5) * 0.11,
                    y: 0.48 - h * 1.02,
                    z: Math.sin(subAngle) * spread + (Math.random() - 0.5) * 0.11
                };
            }
        },
        // 2: Hydrothermal Vent Chimney
        (i) => {
            const t = i / PARTICLE_COUNT;
            if (t < 0.62) {
                const h = Math.random();
                const r = (1 - h * 0.68) * 0.48 + Math.sin(h * 18) * 0.04;
                const a = Math.random() * Math.PI * 2;
                return { x: Math.cos(a) * r, y: 0.65 - h * 0.9, z: Math.sin(a) * r };
            } else {
                const plume = Math.random();
                const r = 0.11 + plume * 0.48;
                const a = Math.random() * Math.PI * 2;
                return { x: Math.cos(a) * r, y: -0.25 - plume * 0.72, z: Math.sin(a) * r };
            }
        },
        // 3: Blue Carbon Mangrove
        (i) => {
            const t = i / PARTICLE_COUNT;
            if (t < 0.46) {
                const u = Math.random() * Math.PI * 2;
                const v = Math.acos(2 * Math.random() - 1);
                const r = Math.cbrt(Math.random()) * 0.66;
                return { x: Math.sin(v) * Math.cos(u) * r * 1.22, y: -0.36 + Math.cos(v) * r * 0.55, z: Math.sin(v) * Math.sin(u) * r * 1.22 };
            } else {
                const rootIdx = i % 16;
                const angle = (rootIdx / 16) * Math.PI * 2;
                const rt = Math.random();
                const r = 0.08 + Math.pow(rt, 0.72) * 0.7;
                return { x: Math.cos(angle) * r + (Math.random() - 0.5) * 0.045, y: -0.15 + rt * 0.78, z: Math.sin(angle) * r + (Math.random() - 0.5) * 0.045 };
            }
        },
        // 4: Plastic Interceptor Barrier
        (i) => {
            const t = i / PARTICLE_COUNT;
            if (t < 0.6) {
                const side = i % 2 === 0 ? 1 : -1;
                const arm = Math.random();
                return { x: side * (0.18 + arm * 0.78), y: (Math.random() - 0.5) * 0.14, z: -0.22 + arm * 0.88 };
            } else {
                return { x: (Math.random() - 0.5) * 0.44, y: (Math.random() - 0.5) * 0.38, z: -0.36 + (Math.random() - 0.5) * 0.56 };
            }
        },
        // 5: Argo Profiling Float
        (i) => {
            const t = i / PARTICLE_COUNT;
            if (t < 0.44) {
                const u = Math.random() * Math.PI * 2;
                const v = Math.acos(2 * Math.random() - 1);
                const r = 0.36;
                return { x: Math.sin(v) * Math.cos(u) * r, y: Math.cos(v) * r - 0.16, z: Math.sin(v) * Math.sin(u) * r };
            } else if (t < 0.68) {
                const h = Math.random();
                return { x: (Math.random() - 0.5) * 0.05, y: -0.52 - h * 0.44, z: (Math.random() - 0.5) * 0.05 };
            } else {
                const h = Math.random();
                const ring = Math.floor(h * 4);
                const r = (h * 4 - ring < 0.16) ? 0.2 : 0.03;
                const a = Math.random() * Math.PI * 2;
                return { x: Math.cos(a) * r, y: 0.2 + h * 0.76, z: Math.sin(a) * r };
            }
        }
    ];

    const pointCloudShapes = shapeGenerators.map(gen =>
        Array.from({ length: PARTICLE_COUNT }, (_, i) => gen(i))
    );

    let activeLoreIndex = 0;
    let outgoingIndex = null;
    let incomingIndex = 0;
    let isTransitioning = true;
    let transitionElapsed = 0;

    const OUT_DURATION = 1150;
    const IN_DELAY = 220;
    const IN_DURATION = 1800;
    let currentInDelay = 0;
    let totalDuration = IN_DURATION;
    let lastFrameTime = performance.now();

    let rotY = -0.62;
    let rotX = 0.22;
    let isDraggingPC = false;
    let lastDragX = 0;
    let lastDragY = 0;
    let compassAngle = 0;

    const pcWrapper = document.getElementById('lore-canvas-wrapper');
    pcWrapper.addEventListener('mousedown', (e) => {
        isDraggingPC = true;
        lastDragX = e.clientX;
        lastDragY = e.clientY;
    });
    window.addEventListener('mouseup', () => { isDraggingPC = false; });
    window.addEventListener('mousemove', (e) => {
        if (!isDraggingPC) return;
        const dx = e.clientX - lastDragX;
        const dy = e.clientY - lastDragY;
        rotY += dx * 0.007;
        rotX = Math.max(-0.8, Math.min(0.8, rotX + dy * 0.0055));
        lastDragX = e.clientX;
        lastDragY = e.clientY;
    });

    pcWrapper.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
            isDraggingPC = true;
            lastDragX = e.touches[0].clientX;
            lastDragY = e.touches[0].clientY;
        }
    }, { passive: true });
    pcWrapper.addEventListener('touchmove', (e) => {
        if (!isDraggingPC || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - lastDragX;
        const dy = e.touches[0].clientY - lastDragY;
        rotY += dx * 0.009;
        rotX = Math.max(-0.8, Math.min(0.8, rotX + dy * 0.007));
        lastDragX = e.touches[0].clientX;
        lastDragY = e.touches[0].clientY;
    }, { passive: true });
    pcWrapper.addEventListener('touchend', () => { isDraggingPC = false; });

    function drawConstructionBeam(ctx, sx, sy, w, h, beamMode, rayGroup, alpha) {
        if (alpha <= 0.01) return;
        ctx.beginPath();
        if (beamMode === 'vertical') {
            const lean = (rayGroup - 1) * 0.032;
            const startX = sx - sy * lean;
            ctx.moveTo(startX, 0);
            ctx.lineTo(sx, sy);
        } else if (beamMode === 'hybrid') {
            if (rayGroup === 0 || rayGroup === 1) {
                ctx.moveTo(sx, 0);
                ctx.lineTo(sx, sy);
            } else {
                const angle = -Math.PI * 0.28;
                const len = Math.max(w, h) * 1.15;
                ctx.moveTo(sx + Math.cos(angle) * len, sy + Math.sin(angle) * len);
                ctx.lineTo(sx, sy);
            }
        } else {
            const upperAngles = [-Math.PI * 0.78, -Math.PI * 0.22, -Math.PI * 0.36];
            const angle = upperAngles[rayGroup % 3];
            const len = Math.max(w, h) * 1.15;
            ctx.moveTo(sx + Math.cos(angle) * len, sy + Math.sin(angle) * len);
            ctx.lineTo(sx, sy);
        }

        ctx.strokeStyle = rayGroup === 1
            ? `rgba(0, 245, 212, ${alpha * 0.56})`
            : `rgba(226, 232, 240, ${alpha * 0.46})`;
        ctx.lineWidth = 0.65;
        ctx.stroke();
    }

    function renderPointCloud(now) {
        const dt = Math.min(50, now - lastFrameTime);
        lastFrameTime = now;

        const dpr = window.devicePixelRatio || 1;
        const rect = pcWrapper.getBoundingClientRect();
        if (rect.width === 0) {
            requestAnimationFrame(renderPointCloud);
            return;
        }
        if (pcCanvas.width !== Math.round(rect.width * dpr) || pcCanvas.height !== Math.round(rect.height * dpr)) {
            pcCanvas.width = Math.round(rect.width * dpr);
            pcCanvas.height = Math.round(rect.height * dpr);
        }
        pcCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const w = rect.width;
        const h = rect.height;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const baseRadius = Math.min(w, h) * 0.355;

        pcCtx.clearRect(0, 0, w, h);

        const speedFactor = dt / 16.67;
        const easeInOut = (x) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

        if (isTransitioning) {
            transitionElapsed += dt;
            if (transitionElapsed >= totalDuration) {
                isTransitioning = false;
                outgoingIndex = null;
            }
        }

        const rawInProgress = isTransitioning
            ? Math.max(0, Math.min(1, (transitionElapsed - currentInDelay) / IN_DURATION))
            : 1;
        const inEase = easeInOut(rawInProgress);

        if (!isDraggingPC) {
            if (isTransitioning && rawInProgress > 0 && rawInProgress < 1) {
                const spinBoost = 0.003 + (1 - inEase) * 0.022;
                rotY += spinBoost * speedFactor;
            } else {
                rotY += 0.003 * speedFactor;
            }
        }
        compassAngle += (isTransitioning ? 0.0045 : 0.002) * speedFactor;

        // Compass Rings
        pcCtx.save();
        pcCtx.translate(cx, cy);

        pcCtx.beginPath();
        pcCtx.arc(0, 0, baseRadius * 0.92, 0, Math.PI * 2);
        pcCtx.strokeStyle = 'rgba(224, 242, 254, 0.32)';
        pcCtx.lineWidth = 1;
        pcCtx.stroke();

        pcCtx.save();
        pcCtx.rotate(compassAngle);
        pcCtx.strokeStyle = 'rgba(0, 245, 212, 0.58)';
        pcCtx.lineWidth = 3.2;
        for (let s = 0; s < 3; s++) {
            const startA = s * (Math.PI * 2 / 3);
            pcCtx.beginPath();
            pcCtx.arc(0, 0, baseRadius * 1.07, startA, startA + 0.65);
            pcCtx.stroke();
        }
        pcCtx.restore();

        pcCtx.save();
        pcCtx.rotate(-compassAngle * 0.6);
        pcCtx.strokeStyle = 'rgba(241, 245, 249, 0.45)';
        pcCtx.lineWidth = 1.1;
        const ticks = 72;
        for (let t = 0; t < ticks; t++) {
            const ang = (t / ticks) * Math.PI * 2;
            const r1 = baseRadius * 1.01;
            const r2 = baseRadius * (t % 6 === 0 ? 1.065 : 1.038);
            pcCtx.beginPath();
            pcCtx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
            pcCtx.lineTo(Math.cos(ang) * r2, Math.sin(ang) * r2);
            pcCtx.stroke();
        }
        pcCtx.restore();
        pcCtx.restore();

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const fov = 2.65;

        // Outgoing shape sweep
        if (isTransitioning && outgoingIndex !== null) {
            const outProgress = Math.min(1, transitionElapsed / OUT_DURATION);
            if (outProgress < 1) {
                const outSweepY = 1.12 - easeInOut(outProgress) * 1.26;
                const outShape = pointCloudShapes[outgoingIndex];

                for (let i = 0; i < PARTICLE_COUNT; i++) {
                    const pt = outShape[i];
                    const meta = particleMeta[i];

                    const x1 = pt.x * cosY - pt.z * sinY;
                    const z1 = pt.z * cosY + pt.x * sinY;
                    const y2 = pt.y * cosX - z1 * sinX;
                    const z2 = z1 * cosX + pt.y * sinX;

                    const scale = fov / (fov + z2 + 1.2);
                    const screenX = cx + x1 * baseRadius * 1.18 * scale;
                    let screenY = cy + y2 * baseRadius * 1.18 * scale;

                    const normY = (screenY / h) + meta.jitter * 0.16;
                    let visibility = 1;
                    if (normY > outSweepY) {
                        const passed = (normY - outSweepY) / 0.22;
                        visibility = Math.max(0, 1 - passed);
                        screenY -= Math.min(1, passed) * 26;
                    }

                    if (visibility <= 0.01) continue;

                    const depthAlpha = Math.max(0.22, Math.min(0.98, (1.22 - z2) * 0.6)) * visibility;
                    const dotSize = Math.max(0.9, 2.0 * scale * meta.sizeScale);

                    if (meta.tone === 'cyan') {
                        pcCtx.fillStyle = `rgba(0, 245, 212, ${depthAlpha})`;
                    } else if (meta.tone === 'amber') {
                        pcCtx.fillStyle = `rgba(253, 224, 71, ${depthAlpha * 0.95})`;
                    } else {
                        pcCtx.fillStyle = `rgba(248, 250, 252, ${depthAlpha * 0.95})`;
                    }
                    pcCtx.fillRect(screenX - dotSize * 0.5, screenY - dotSize * 0.5, dotSize, dotSize);
                }
            }
        }

        // Incoming shape sweep with laser beams
        const loreList = loreArchivesByLang[currentLang];
        if (!isTransitioning || rawInProgress > 0) {
            const inShape = pointCloudShapes[incomingIndex];
            const beamMode = loreList[incomingIndex].beamMode;
            const inSweepY = 1.12 - inEase * 1.24;
            const beamEndFade = isTransitioning
                ? (rawInProgress > 0.78 ? Math.max(0, 1 - (rawInProgress - 0.78) / 0.22) : 1)
                : 0;

            for (let i = 0; i < PARTICLE_COUNT; i++) {
                const pt = inShape[i];
                const meta = particleMeta[i];

                const x1 = pt.x * cosY - pt.z * sinY;
                const z1 = pt.z * cosY + pt.x * sinY;
                const y2 = pt.y * cosX - z1 * sinX;
                const z2 = z1 * cosX + pt.y * sinX;

                const scale = fov / (fov + z2 + 1.2);
                const screenX = cx + x1 * baseRadius * 1.18 * scale;
                let screenY = cy + y2 * baseRadius * 1.18 * scale;

                const normY = (screenY / h) + meta.jitter * 0.16;
                let visibility = 1;
                let beamIntensity = 0;

                if (isTransitioning) {
                    if (normY < inSweepY) {
                        visibility = 0;
                        beamIntensity = 0;
                    } else {
                        const formed = (normY - inSweepY) / 0.22;
                        visibility = Math.min(1, formed);
                        screenY += (1 - visibility) * 18;
                        const edgeBand = Math.max(0, 1 - Math.abs(normY - (inSweepY + 0.09)) / 0.30);
                        beamIntensity = edgeBand * beamEndFade;
                    }
                }

                if (visibility <= 0.01 && beamIntensity <= 0.01) continue;

                if (meta.hasBeam && beamIntensity > 0.02) {
                    drawConstructionBeam(pcCtx, screenX, screenY, w, h, beamMode, meta.rayGroup, beamIntensity);
                }

                if (visibility <= 0.01) continue;

                const depthAlpha = Math.max(0.22, Math.min(0.98, (1.22 - z2) * 0.6)) * visibility;
                const dotSize = Math.max(0.9, 2.0 * scale * meta.sizeScale);

                if (meta.tone === 'cyan') {
                    pcCtx.fillStyle = `rgba(0, 245, 212, ${depthAlpha})`;
                } else if (meta.tone === 'amber') {
                    pcCtx.fillStyle = `rgba(253, 224, 71, ${depthAlpha * 0.95})`;
                } else {
                    pcCtx.fillStyle = `rgba(248, 250, 252, ${depthAlpha * 0.95})`;
                }
                pcCtx.fillRect(screenX - dotSize * 0.5, screenY - dotSize * 0.5, dotSize, dotSize);
            }
        }

        requestAnimationFrame(renderPointCloud);
    }
    requestAnimationFrame(renderPointCloud);

    const loreQuickDots = document.getElementById('lore-quick-dots');
    const loreSegmentBars = document.getElementById('lore-segment-bars').children;
    const loreTitleBlock = document.getElementById('lore-title-block');
    const loreDescCard = document.getElementById('lore-desc-card');
    let textSwapTimer = null;

    for (let idx = 0; idx < 6; idx++) {
        const btn = document.createElement('button');
        btn.className = `px-2.5 py-1 rounded font-mono text-[11px] border transition-all ${
            idx === 0
                ? 'bg-teal-400 text-slate-950 font-bold border-teal-300 shadow'
                : 'bg-slate-950/75 text-slate-200 border-sky-300/30 hover:border-teal-400/70'
        }`;
        btn.textContent = `0${idx + 1}`;
        btn.addEventListener('click', () => setActiveLore(idx));
        loreQuickDots.appendChild(btn);
    }

    function updateLoreUIImmediate(idx) {
        const list = loreArchivesByLang[currentLang];
        const data = list[idx];
        document.getElementById('lore-en-title').textContent = data.enTitle;
        document.getElementById('lore-zh-title').textContent = data.zhTitle;
        document.getElementById('lore-depth-badge').textContent = data.depthLabel;
        document.getElementById('lore-index-badge').textContent = `${idx + 1}/${list.length}`;
        document.getElementById('lore-tag-code').textContent = data.tag;
        document.getElementById('lore-coord-readout').textContent = data.coord;
        document.getElementById('lore-beam-mode').textContent = data.beamLabel;
        document.getElementById('lore-description').textContent = data.desc;
        document.getElementById('lore-emblem-icon').className = `fa-solid ${data.icon} text-2xl text-teal-300`;
    }

    function setActiveLore(index) {
        const len = loreArchivesByLang[currentLang].length;
        const nextIdx = (index + len) % len;
        if (nextIdx === activeLoreIndex && !isTransitioning) return;

        outgoingIndex = incomingIndex;
        incomingIndex = nextIdx;
        activeLoreIndex = nextIdx;

        currentInDelay = IN_DELAY;
        totalDuration = currentInDelay + IN_DURATION;
        transitionElapsed = 0;
        isTransitioning = true;

        Array.from(loreSegmentBars).forEach((bar, i) => {
            bar.className = i === activeLoreIndex
                ? 'h-1 bg-teal-400 shadow-[0_0_8px_#00f5d4] transition-all'
                : 'h-1 bg-slate-950/60 transition-all';
        });
        Array.from(loreQuickDots.children).forEach((btn, i) => {
            btn.className = `px-2.5 py-1 rounded font-mono text-[11px] border transition-all ${
                i === activeLoreIndex
                    ? 'bg-teal-400 text-slate-950 font-bold border-teal-300 shadow'
                    : 'bg-slate-950/75 text-slate-200 border-sky-300/30 hover:border-teal-400/70'
            }`;
        });

        if (textSwapTimer) clearTimeout(textSwapTimer);
        loreTitleBlock.classList.add('lore-text-exit');
        loreDescCard.classList.add('lore-text-exit');

        textSwapTimer = setTimeout(() => {
            updateLoreUIImmediate(activeLoreIndex);
            loreTitleBlock.classList.remove('lore-text-exit');
            loreDescCard.classList.remove('lore-text-exit');
            loreTitleBlock.classList.add('lore-text-enter-prep');
            loreDescCard.classList.add('lore-text-enter-prep');

            void loreTitleBlock.offsetWidth;
            loreTitleBlock.classList.remove('lore-text-enter-prep');
            loreDescCard.classList.remove('lore-text-enter-prep');
        }, 480);
    }

    document.getElementById('lore-prev-btn').addEventListener('click', () => setActiveLore(activeLoreIndex - 1));
    document.getElementById('lore-next-btn').addEventListener('click', () => setActiveLore(activeLoreIndex + 1));
    document.getElementById('lore-cycle-emblem').addEventListener('click', () => setActiveLore(activeLoreIndex + 1));


    /* ======================================================================
       Module 3: HTML5 Canvas Sunlit-to-Bioluminescent Particle Engine
       ====================================================================== */
    const canvas = document.getElementById('abyss-canvas');
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let scrollRatio = 0;
    let mouse = { x: width / 2, y: height / 2, active: false };

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        drawPreloaderTopo();
    });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
        const glow = document.getElementById('cursor-glow');
        if (glow) {
            glow.style.left = `${e.clientX}px`;
            glow.style.top = `${e.clientY}px`;
        }
    });

    class MarineParticle {
        constructor() { this.reset(true); }
        reset(initial = false) {
            this.x = Math.random() * width;
            this.y = initial ? Math.random() * height : height + 20;
            this.size = Math.random() * 3.2 + 0.8;
            this.speedY = -(Math.random() * 0.6 + 0.15);
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.phase = Math.random() * Math.PI * 2;
            this.isBiolum = Math.random() > 0.45;
        }
        update() {
            this.phase += 0.02;
            const direction = scrollRatio > 0.55 ? 0.35 : -1;
            this.y += Math.abs(this.speedY) * direction;
            this.x += this.speedX + Math.sin(this.phase) * 0.3;

            if (mouse.active) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 140) {
                    const force = (140 - dist) / 140;
                    this.x += (dx / dist) * force * 1.2;
                    this.y += (dy / dist) * force * 1.2;
                }
            }

            if (this.y < -20) { this.y = height + 20; this.x = Math.random() * width; }
            else if (this.y > height + 20) { this.y = -20; this.x = Math.random() * width; }
        }
        draw() {
            ctx.beginPath();
            const pulse = (Math.sin(this.phase * 1.5) + 1) * 0.5;
            if (scrollRatio > 0.35 && this.isBiolum) {
                const alpha = (0.3 + pulse * 0.7) * Math.min(1, scrollRatio * 1.5);
                ctx.fillStyle = `rgba(0, 245, 212, ${alpha})`;
                ctx.shadowBlur = 12;
                ctx.shadowColor = '#00f5d4';
            } else {
                ctx.fillStyle = `rgba(224, 242, 254, ${0.24 + pulse * 0.3})`;
                ctx.shadowBlur = 0;
            }
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    const particleCount = window.innerWidth < 768 ? 55 : 110;
    const particles = Array.from({ length: particleCount }, () => new MarineParticle());

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        if (scrollRatio < 0.45) {
            const rayAlpha = (1 - scrollRatio / 0.45) * 0.14;
            const grad = ctx.createLinearGradient(width * 0.3, 0, width * 0.7, height * 0.85);
            grad.addColorStop(0, `rgba(224, 242, 254, ${rayAlpha})`);
            grad.addColorStop(1, 'rgba(125, 211, 252, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(width * 0.1, 0);
            ctx.lineTo(width * 0.55, 0);
            ctx.lineTo(width * 0.85, height);
            ctx.lineTo(width * 0.25, height);
            ctx.closePath();
            ctx.fill();
        }
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();


    /* ======================================================================
       Module 4: Light-to-Deep Smooth Color Interpolation & Depth Gauge HUD
       ====================================================================== */
    const backdrop = document.getElementById('ocean-backdrop');
    const sunOverlay = document.getElementById('surface-sunlight-overlay');
    const hudDepth = document.getElementById('hud-depth');
    const hudPressure = document.getElementById('hud-pressure');
    const hudTemp = document.getElementById('hud-temp');
    const hudZoneName = document.getElementById('hud-zone-name');
    const hudZoneCode = document.getElementById('hud-zone-code');
    const hudPercent = document.getElementById('hud-percent');
    const hudProgressBar = document.getElementById('hud-progress-bar');

    function lerpColor(hex1, hex2, t) {
        const c1 = parseInt(hex1.slice(1), 16);
        const c2 = parseInt(hex2.slice(1), 16);
        const r = Math.round(((c1 >> 16) & 255) + (((c2 >> 16) & 255) - ((c1 >> 16) & 255)) * t);
        const g = Math.round(((c1 >> 8) & 255) + (((c2 >> 8) & 255) - ((c1 >> 8) & 255)) * t);
        const b = Math.round((c1 & 255) + ((c2 & 255) - (c1 & 255)) * t);
        return `rgb(${r}, ${g}, ${b})`;
    }

    // Multi-stop smooth gradient progression from bright sunlit shallow lagoon to pitch-black abyss
    const depthColorStops = [
        { stop: 0.00, top: '#38bdf8', mid: '#0ea5e9', bot: '#0284c7' }, // Bright sunlit shallow lagoon
        { stop: 0.16, top: '#0ea5e9', mid: '#0284c7', bot: '#0369a1' }, // Upper photic reef water
        { stop: 0.35, top: '#0284c7', mid: '#075985', bot: '#1e3a8a' }, // Lower photic -> upper twilight
        { stop: 0.58, top: '#1e3a8a', mid: '#172554', bot: '#0f172a' }, // Mesopelagic twilight indigo
        { stop: 0.80, top: '#0f172a', mid: '#090d16', bot: '#04060c' }, // Bathypelagic midnight navy
        { stop: 1.00, top: '#050811', mid: '#020408', bot: '#010204' }  // Abyssopelagic pitch black
    ];

    function updateScrollDepth() {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        scrollRatio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;

        const depthMeters = Math.round(scrollRatio * 4000);
        const pressureAtm = (1 + depthMeters / 10).toFixed(1);
        const tempC = (26.5 - Math.pow(scrollRatio, 0.7) * 24.7).toFixed(1);

        hudDepth.textContent = depthMeters.toLocaleString();
        hudPressure.textContent = pressureAtm;
        hudTemp.textContent = `${tempC}°`;
        hudPercent.textContent = `${Math.round(scrollRatio * 100)}%`;
        hudProgressBar.style.width = `${scrollRatio * 100}%`;

        // Smoothly fade sunlit surface glow between 0% and 38% depth
        if (sunOverlay) {
            sunOverlay.style.opacity = Math.max(0, 1 - scrollRatio / 0.38).toFixed(3);
        }

        // Interpolate 3-stop vertical gradient across depthColorStops
        let segIdx = 0;
        for (let i = 0; i < depthColorStops.length - 1; i++) {
            if (scrollRatio >= depthColorStops[i].stop && scrollRatio <= depthColorStops[i + 1].stop) {
                segIdx = i;
                break;
            }
        }
        const s0 = depthColorStops[segIdx];
        const s1 = depthColorStops[segIdx + 1];
        const localT = (scrollRatio - s0.stop) / Math.max(0.0001, s1.stop - s0.stop);

        const topCol = lerpColor(s0.top, s1.top, localT);
        const midCol = lerpColor(s0.mid, s1.mid, localT);
        const botCol = lerpColor(s0.bot, s1.bot, localT);
        backdrop.style.background = `linear-gradient(180deg, ${topCol} 0%, ${midCol} 50%, ${botCol} 100%)`;

        if (depthMeters < 200) {
            hudZoneName.textContent = t('hud_zone_epi');
            hudZoneCode.textContent = 'EPIPELAGIC';
        } else if (depthMeters < 1000) {
            hudZoneName.textContent = t('hud_zone_meso');
            hudZoneCode.textContent = 'MESOPELAGIC';
        } else if (depthMeters < 3000) {
            hudZoneName.textContent = t('hud_zone_bathy');
            hudZoneCode.textContent = 'BATHYPELAGIC';
        } else {
            hudZoneName.textContent = t('hud_zone_abyss');
            hudZoneCode.textContent = 'ABYSSOPELAGIC';
        }
    }

    window.addEventListener('scroll', updateScrollDepth, { passive: true });
    updateScrollDepth();


    /* ======================================================================
       Module 4.5: Hero Number Counters & Scroll Reveal
       ====================================================================== */
    document.querySelectorAll('.counter').forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 1800;
        const startTime = performance.now();
        function updateCounter(currentTime) {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(easeOut * target).toLocaleString();
            if (progress < 1) requestAnimationFrame(updateCounter);
            else counter.textContent = target.toLocaleString();
        }
        requestAnimationFrame(updateCounter);
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


    /* ======================================================================
       Module 5: Interactive Vertical Ocean Profile Explorer
       ====================================================================== */
    let activeZoneKey = 'epipelagic';
    const tabBtns = document.querySelectorAll('.depth-tab-btn');

    function renderZone(zoneKey) {
        activeZoneKey = zoneKey;
        const data = oceanZonesByLang[currentLang][zoneKey];
        if (!data) return;
        document.getElementById('zone-badge').textContent = data.badge;
        document.getElementById('zone-title').textContent = data.title;
        document.getElementById('zone-pressure-range').textContent = data.pressure;
        document.getElementById('zone-desc').textContent = data.desc;
        document.getElementById('zone-light').textContent = data.light;
        document.getElementById('zone-temp').textContent = data.temp;
        document.getElementById('zone-biodiv').textContent = data.biodiv;
        document.getElementById('zone-threat-title').textContent = data.threatTitle;
        document.getElementById('zone-threat-desc').textContent = data.threatDesc;
        document.getElementById('zone-risk-score').textContent = `${data.riskScore} / 100`;
        document.getElementById('zone-risk-bar').style.width = `${data.riskScore}%`;
        document.getElementById('zone-scientific-note').textContent = data.note;
        document.getElementById('zone-solution').textContent = data.solution;

        document.getElementById('zone-species-list').innerHTML = data.species.map(sp => `
            <div class="bg-slate-900/85 border border-slate-800 rounded-xl p-3 flex items-start gap-3">
                <div class="w-8 h-8 rounded-lg bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-300 shrink-0 mt-0.5">
                    <i class="fa-solid ${sp.icon} text-xs"></i>
                </div>
                <div>
                    <div class="font-bold text-white text-xs md:text-sm">${sp.name}</div>
                    <div class="text-[11px] text-slate-400 leading-snug mt-0.5">${sp.role}</div>
                </div>
            </div>
        `).join('');
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => {
                b.classList.remove('active', 'bg-sky-500/25', 'border-teal-400', 'shadow-lg', 'shadow-teal-500/10');
                b.classList.add('border-slate-700/80', 'bg-slate-900/50');
            });
            btn.classList.add('active', 'bg-sky-500/25', 'border-teal-400', 'shadow-lg', 'shadow-teal-500/10');
            btn.classList.remove('border-slate-700/80', 'bg-slate-900/50');
            renderZone(btn.getAttribute('data-zone'));
        });
    });
    renderZone('epipelagic');


    /* ======================================================================
       Module 6: SDG 14 Global Targets Matrix & Modal
       ====================================================================== */
    let activeTargetFilter = 'all';
    let activeModalCode = null;
    const targetsGrid = document.getElementById('targets-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderTargets(filter = activeTargetFilter) {
        activeTargetFilter = filter;
        const list = sdg14TargetsByLang[currentLang];
        const filtered = filter === 'all' ? list : list.filter(item => item.category === filter);
        targetsGrid.innerHTML = filtered.map(target => `
            <div class="glass-card rounded-2xl p-6 flex flex-col justify-between cursor-pointer group hover:-translate-y-1.5 transition-all" onclick="openTargetModal('${target.code}')">
                <div>
                    <div class="flex items-center justify-between mb-3">
                        <span class="px-3 py-1 rounded-lg bg-gradient-to-r from-teal-400 to-sky-400 text-slate-950 font-mono font-black text-sm">
                            TARGET ${target.code}
                        </span>
                        <span class="text-[11px] font-mono text-sky-300 bg-sky-950/75 px-2.5 py-0.5 rounded-full border border-sky-400/25">
                            ${target.catLabel}
                        </span>
                    </div>
                    <h3 class="text-lg md:text-xl font-bold text-white group-hover:text-teal-300 transition-colors">
                        ${target.title}
                    </h3>
                    <p class="text-slate-300 text-xs md:text-sm leading-relaxed mt-2.5">
                        ${target.shortDesc}
                    </p>
                </div>

                <div class="mt-5 pt-4 border-t border-slate-700/60 flex items-center justify-between text-xs">
                    <span class="text-teal-300 font-medium flex items-center gap-1.5">
                        <i class="fa-solid fa-location-dot"></i> ${t('card_local_tag')}
                    </span>
                    <span class="text-slate-300 group-hover:translate-x-1 transition-transform font-mono">
                        ${t('card_explore')} <i class="fa-solid fa-arrow-right ml-1 text-teal-300"></i>
                    </span>
                </div>
            </div>
        `).join('');
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active', 'bg-teal-400', 'text-slate-950', 'font-bold');
                b.classList.add('glass-card', 'text-slate-200', 'font-medium');
            });
            btn.classList.add('active', 'bg-teal-400', 'text-slate-950', 'font-bold');
            btn.classList.remove('glass-card', 'text-slate-200', 'font-medium');
            renderTargets(btn.getAttribute('data-filter'));
        });
    });
    renderTargets('all');

    const modal = document.getElementById('target-modal');
    window.openTargetModal = function(code) {
        activeModalCode = code;
        const item = sdg14TargetsByLang[currentLang].find(entry => entry.code === code);
        if (!item) return;
        document.getElementById('modal-code').textContent = `TARGET ${item.code}`;
        document.getElementById('modal-category').textContent = item.catLabel;
        document.getElementById('modal-title').textContent = item.title;
        document.getElementById('modal-official-desc').textContent = item.officialDesc;
        document.getElementById('modal-global-status').textContent = item.globalStatus;
        document.getElementById('modal-taiwan-case').textContent = item.taiwanCase;
        document.getElementById('modal-progress-text').textContent = `${item.progress}%`;
        document.getElementById('modal-progress-bar').style.width = `${item.progress}%`;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    };

    document.getElementById('close-modal-btn').addEventListener('click', () => {
        activeModalCode = null;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    });
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            activeModalCode = null;
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    });


    /* ======================================================================
       Module 7: 2050 Marine Biosphere Real-Time Digital Twin Sandbox
       ====================================================================== */
    const simPlastic = document.getElementById('sim-plastic');
    const simMpa = document.getElementById('sim-mpa');
    const simFishery = document.getElementById('sim-fishery');
    const simCarbon = document.getElementById('sim-carbon');
    const simYearSlider = document.getElementById('sim-year-slider');
    const simCurrentYearEl = document.getElementById('sim-current-year');
    const simPlayBtn = document.getElementById('sim-play-btn');
    const simPlayIcon = document.getElementById('sim-play-icon');
    const simPlayText = document.getElementById('sim-play-text');

    const ecoWrapper = document.getElementById('eco-viewport-wrapper');
    const ecoCanvas = document.getElementById('eco-scene-canvas');
    const ecoCtx = ecoCanvas.getContext('2d');
    const chartCanvas = document.getElementById('sim-chart-canvas');
    const chartCtx = chartCanvas.getContext('2d');

    let currentSimYear = 2026.0;
    let isSimPlaying = false;
    let simPlayState = 'start'; // 'start' | 'pause' | 'resume' | 'replay'
    let activeEcoTool = 'coral';
    let heatwaveTimer = 0;
    let manualCoralBoost = 0;
    let manualPlasticCleaned = 0;
    let manualFishBoost = 0;

    let simState = {
        years: [],
        fishSeries: [],
        coralSeries: [],
        sinkSeries: [],
        currentFish: 62,
        currentCoral: 62,
        currentSink: 70,
        healthIndex: 64,
        ph: 8.06,
        tempAnomaly: 1.2,
        oxygen: 94
    };

    const ecoCorals = [];
    const ecoFishes = [];
    const ecoPlastics = [];
    const ecoRipples = [];
    const ecoPlankton = [];
    const ecoRays = [];

    function initCorals() {
        ecoCorals.length = 0;
        const coralTypes = ['staghorn', 'brain', 'fan', 'tube'];
        const baseColors = [
            { r: 251, g: 113, b: 133 },
            { r: 245, g: 158, b: 11 },
            { r: 45, g: 212, b: 191 },
            { r: 168, g: 85, b: 247 },
            { r: 56, g: 189, b: 248 }
        ];
        for (let i = 0; i < 24; i++) {
            const xNorm = 0.04 + (i / 23) * 0.92 + (Math.random() - 0.5) * 0.025;
            ecoCorals.push({
                xNorm,
                scale: 0.65 + Math.random() * 0.65,
                type: coralTypes[i % coralTypes.length],
                color: baseColors[i % baseColors.length],
                swayPhase: Math.random() * Math.PI * 2,
                threshold: (i * 4.1) % 100,
                isPlanted: false
            });
        }
    }

    function spawnFishEntity(species = 'school') {
        const dir = Math.random() > 0.5 ? 1 : -1;
        return {
            species,
            xNorm: dir === 1 ? -0.05 : 1.05,
            yNorm: species === 'manta' ? (0.18 + Math.random() * 0.25) :
                   species === 'turtle' ? (0.25 + Math.random() * 0.35) :
                   (0.22 + Math.random() * 0.55),
            vx: dir * (species === 'school' ? (0.0012 + Math.random() * 0.0015) : (0.0007 + Math.random() * 0.0006)),
            size: species === 'manta' ? 22 : (species === 'turtle' ? 16 : (5 + Math.random() * 4)),
            phase: Math.random() * Math.PI * 2,
            hue: species === 'school' ? (170 + Math.random() * 45) : 195
        };
    }

    function spawnPlasticEntity() {
        const types = ['bottle', 'bag', 'net'];
        return {
            type: types[Math.floor(Math.random() * types.length)],
            xNorm: 0.05 + Math.random() * 0.9,
            yNorm: 0.08 + Math.random() * 0.68,
            vx: (Math.random() - 0.5) * 0.0004,
            vy: Math.sin(Math.random() * Math.PI) * 0.0002,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.015,
            scale: 0.8 + Math.random() * 0.5
        };
    }

    for (let i = 0; i < 65; i++) {
        ecoPlankton.push({
            xNorm: Math.random(),
            yNorm: Math.random() * 0.88,
            r: 0.8 + Math.random() * 2.1,
            phase: Math.random() * Math.PI * 2,
            speed: 0.0002 + Math.random() * 0.0004
        });
    }
    for (let i = 0; i < 5; i++) {
        ecoRays.push({
            xTop: 0.15 + i * 0.18,
            width: 0.06 + Math.random() * 0.05,
            phase: i * 1.3
        });
    }

    initCorals();
    for (let i = 0; i < 28; i++) ecoFishes.push(spawnFishEntity(i === 0 ? 'manta' : (i === 1 ? 'turtle' : 'school')));
    for (let i = 0; i < 14; i++) ecoPlastics.push(spawnPlasticEntity());

    function recalculateSimCurves() {
        const p = +simPlastic.value;
        const m = +simMpa.value;
        const f = +simFishery.value;
        const c = +simCarbon.value;

        document.getElementById('val-plastic').textContent = p;
        document.getElementById('val-mpa').textContent = m;
        document.getElementById('val-fishery').textContent = f;
        document.getElementById('val-carbon').textContent = c;

        const years = [];
        const fishSeries = [];
        const coralSeries = [];
        const sinkSeries = [];

        const fishDrive = ((f - 42) * 0.48 + (m - 14) * 0.62 + (p - 38) * 0.22) / 48;
        const coralDrive = ((c - 48) * 0.68 + (p - 38) * 0.26 + (m - 14) * 0.36) / 52;
        const sinkDrive = ((c - 38) * 0.45 + (m - 14) * 0.52 + (p - 38) * 0.22) / 48;

        for (let yr = 2026; yr <= 2050; yr++) {
            years.push(yr);
            const t = (yr - 2026) / 24;
            const fishVal = Math.min(98, Math.max(10, 62 + fishDrive * 35 * Math.pow(t, 0.85) + manualFishBoost * Math.min(1, t * 2)));
            const coralVal = Math.min(96, Math.max(6, 62 + coralDrive * 40 * Math.pow(t, 0.9) + manualCoralBoost * Math.min(1, t * 2)));
            const sinkVal = Math.min(98, Math.max(22, 70 + sinkDrive * 27 * Math.pow(t, 0.85)));
            fishSeries.push(fishVal);
            coralSeries.push(coralVal);
            sinkSeries.push(sinkVal);
        }

        simState.years = years;
        simState.fishSeries = fishSeries;
        simState.coralSeries = coralSeries;
        simState.sinkSeries = sinkSeries;

        const exactIdx = Math.max(0, Math.min(24, currentSimYear - 2026));
        const i0 = Math.floor(exactIdx);
        const i1 = Math.min(24, i0 + 1);
        const frac = exactIdx - i0;

        const lerp = (arr) => arr[i0] * (1 - frac) + arr[i1] * frac;
        const heatPenalty = heatwaveTimer > 0 ? 14 : 0;

        simState.currentFish = Math.round(lerp(fishSeries));
        simState.currentCoral = Math.max(5, Math.round(lerp(coralSeries) - heatPenalty));
        simState.currentSink = Math.round(lerp(sinkSeries));
        simState.healthIndex = Math.round(simState.currentFish * 0.35 + simState.currentCoral * 0.4 + simState.currentSink * 0.25);

        const tProgress = exactIdx / 24;
        const baseTempRise = 1.2 + tProgress * (1.8 - (c / 100) * 1.55) + (heatwaveTimer > 0 ? 0.9 : 0);
        simState.tempAnomaly = baseTempRise.toFixed(1);
        simState.ph = (8.06 - tProgress * (0.22 - (c / 100) * 0.24)).toFixed(2);
        simState.oxygen = Math.round(Math.min(99, Math.max(72, 94 + tProgress * ((c - 45) * 0.12) - (heatwaveTimer > 0 ? 5 : 0))));

        updateSimHUD();
        drawSimulationChart();
    }

    function updateSimHUD() {
        simCurrentYearEl.textContent = Math.floor(currentSimYear);
        simYearSlider.value = currentSimYear.toFixed(1);

        const healthEl = document.getElementById('kpi-health');
        const healthStatusEl = document.getElementById('kpi-health-status');
        const regimeBadge = document.getElementById('eco-regime-badge');

        healthEl.textContent = simState.healthIndex;
        if (simState.healthIndex >= 74) {
            healthEl.className = 'text-2xl font-black font-mono text-teal-300 mt-0.5';
            healthStatusEl.textContent = t('health_thriving');
            regimeBadge.textContent = t('regime_thriving');
            regimeBadge.className = 'px-2.5 py-1 rounded-lg bg-teal-950/85 backdrop-blur-md border border-teal-400/50 text-[11px] font-bold text-teal-200';
        } else if (simState.healthIndex >= 48) {
            healthEl.className = 'text-2xl font-black font-mono text-amber-300 mt-0.5';
            healthStatusEl.textContent = t('health_watch');
            regimeBadge.textContent = t('regime_watch');
            regimeBadge.className = 'px-2.5 py-1 rounded-lg bg-amber-950/85 backdrop-blur-md border border-amber-400/50 text-[11px] font-bold text-amber-200';
        } else {
            healthEl.className = 'text-2xl font-black font-mono text-rose-400 mt-0.5';
            healthStatusEl.textContent = t('health_collapse');
            regimeBadge.textContent = t('regime_collapse');
            regimeBadge.className = 'px-2.5 py-1 rounded-lg bg-rose-950/85 backdrop-blur-md border border-rose-500/60 text-[11px] font-bold text-rose-200';
        }

        const coralEl = document.getElementById('kpi-coral');
        coralEl.textContent = simState.currentCoral;
        coralEl.className = simState.currentCoral >= 60 ? 'text-teal-300' : (simState.currentCoral >= 38 ? 'text-amber-300' : 'text-rose-400');

        const fishEl = document.getElementById('kpi-fish');
        fishEl.textContent = simState.currentFish;
        fishEl.className = simState.currentFish >= 60 ? 'text-sky-300' : (simState.currentFish >= 38 ? 'text-amber-300' : 'text-rose-400');

        document.getElementById('hud-sim-temp').textContent = `+${simState.tempAnomaly}°C`;
        document.getElementById('hud-sim-ph').textContent = simState.ph;
        document.getElementById('hud-sim-o2').textContent = `${simState.oxygen}%`;

        document.getElementById('eco-fish-count').textContent = ecoFishes.length;
        document.getElementById('eco-trash-count').textContent = ecoPlastics.length;
    }

    function drawCoralEntity(ctx, coral, w, h, time) {
        const x = coral.xNorm * w;
        const y = h * 0.90;
        const s = coral.scale * (w / 620);
        const sway = Math.sin(time * 1.4 + coral.swayPhase) * 3.5 * s;

        const healthDiff = simState.currentCoral - coral.threshold;
        const bleachFactor = Math.max(0, Math.min(1, 1 - (healthDiff + 18) / 36));

        const r = Math.round(coral.color.r * (1 - bleachFactor) + 226 * bleachFactor);
        const g = Math.round(coral.color.g * (1 - bleachFactor) + 232 * bleachFactor);
        const b = Math.round(coral.color.b * (1 - bleachFactor) + 240 * bleachFactor);
        const mainColor = `rgb(${r}, ${g}, ${b})`;
        const glowAlpha = (1 - bleachFactor) * 0.35;

        ctx.save();
        ctx.translate(x, y);
        if (glowAlpha > 0.05) {
            ctx.shadowBlur = 12;
            ctx.shadowColor = `rgba(${coral.color.r}, ${coral.color.g}, ${coral.color.b}, ${glowAlpha})`;
        }

        if (coral.type === 'staghorn') {
            ctx.strokeStyle = mainColor;
            ctx.lineCap = 'round';
            ctx.lineWidth = 4.5 * s;
            const branches = [-0.45, -0.15, 0.18, 0.48];
            branches.forEach((ang, idx) => {
                const len = (28 + (idx % 2) * 10) * s;
                const bx = Math.sin(ang) * len + sway;
                const by = -Math.cos(ang) * len;
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(bx * 0.4, by * 0.6, bx, by);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(bx * 0.55, by * 0.55);
                ctx.lineTo(bx * 0.55 + (idx % 2 === 0 ? -9 : 9) * s + sway * 0.5, by * 0.85);
                ctx.stroke();
            });
        } else if (coral.type === 'brain') {
            ctx.fillStyle = mainColor;
            ctx.beginPath();
            ctx.arc(0, 2 * s, 18 * s, Math.PI, 0);
            ctx.fill();
            ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
            ctx.lineWidth = 1.4 * s;
            ctx.beginPath();
            ctx.arc(0, 2 * s, 12 * s, Math.PI * 1.1, -0.1);
            ctx.stroke();
        } else if (coral.type === 'fan') {
            ctx.strokeStyle = mainColor;
            ctx.lineWidth = 2 * s;
            for (let a = -0.7; a <= 0.7; a += 0.23) {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(Math.sin(a) * 18 * s + sway, -20 * s, Math.sin(a) * 32 * s + sway * 1.3, -34 * s);
                ctx.stroke();
            }
        } else {
            ctx.fillStyle = mainColor;
            [-8, 0, 8].forEach((offset, idx) => {
                const th = (22 + idx * 5) * s;
                ctx.beginPath();
                ctx.roundRect((offset - 3) * s + sway * 0.4, -th, 6 * s, th, 3 * s);
                ctx.fill();
            });
        }
        ctx.restore();
    }

    function drawFishEntity(ctx, fish, w, h, time) {
        const x = fish.xNorm * w;
        const y = fish.yNorm * h + Math.sin(time * 2.5 + fish.phase) * 4;
        const dir = fish.vx >= 0 ? 1 : -1;
        const tailWag = Math.sin(time * 9 + fish.phase) * 4;

        ctx.save();
        ctx.translate(x, y);
        ctx.scale(dir, 1);

        if (fish.species === 'manta') {
            const flap = Math.sin(time * 3.2 + fish.phase) * 7;
            ctx.fillStyle = 'rgba(14, 116, 144, 0.85)';
            ctx.strokeStyle = 'rgba(0, 245, 212, 0.7)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(18, 0);
            ctx.quadraticCurveTo(2, -16 + flap, -14, -4 + flap * 0.5);
            ctx.lineTo(-28, 0);
            ctx.lineTo(-14, 6 - flap * 0.3);
            ctx.quadraticCurveTo(2, 12, 18, 0);
            ctx.fill();
            ctx.stroke();
        } else if (fish.species === 'turtle') {
            const flipper = Math.sin(time * 4 + fish.phase) * 5;
            ctx.fillStyle = '#0d9488';
            ctx.beginPath();
            ctx.ellipse(0, 0, 12, 7, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#5eead4';
            ctx.beginPath();
            ctx.arc(14, 1, 3.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(4, 3);
            ctx.lineTo(-3, 12 + flipper);
            ctx.lineTo(-7, 4);
            ctx.fill();
        } else {
            const s = fish.size;
            ctx.fillStyle = `hsla(${fish.hue}, 88%, 64%, 0.9)`;
            ctx.beginPath();
            ctx.ellipse(0, 0, s, s * 0.48, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(-s * 0.8, 0);
            ctx.lineTo(-s * 1.45, -s * 0.45 + tailWag * 0.3);
            ctx.lineTo(-s * 1.45, s * 0.45 + tailWag * 0.3);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }

    function drawPlasticEntity(ctx, item, w, h) {
        const x = item.xNorm * w;
        const y = item.yNorm * h;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(item.rot);
        ctx.scale(item.scale, item.scale);

        if (item.type === 'bottle') {
            ctx.fillStyle = 'rgba(248, 250, 252, 0.35)';
            ctx.strokeStyle = 'rgba(251, 113, 133, 0.75)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.roundRect(-7, -3, 14, 6, 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#fb7185';
            ctx.fillRect(7, -1.8, 3, 3.6);
        } else if (item.type === 'bag') {
            ctx.fillStyle = 'rgba(226, 232, 240, 0.25)';
            ctx.strokeStyle = 'rgba(244, 63, 94, 0.65)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-8, -6);
            ctx.quadraticCurveTo(0, -10, 8, -5);
            ctx.quadraticCurveTo(10, 4, 4, 8);
            ctx.quadraticCurveTo(-5, 9, -8, -6);
            ctx.fill();
            ctx.stroke();
        } else {
            ctx.strokeStyle = 'rgba(251, 146, 60, 0.75)';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.arc(0, 0, 7, 0, Math.PI * 2);
            ctx.moveTo(-6, -4); ctx.lineTo(6, 4);
            ctx.moveTo(-5, 5); ctx.lineTo(5, -5);
            ctx.stroke();
        }
        ctx.restore();
    }

    let lastEcoFrame = performance.now();
    function renderEcoScene(now) {
        const dt = Math.min(0.05, (now - lastEcoFrame) / 1000);
        lastEcoFrame = now;
        const time = now / 1000;

        if (isSimPlaying) {
            currentSimYear += dt * 1.6;
            if (currentSimYear >= 2050) {
                currentSimYear = 2050;
                isSimPlaying = false;
                simPlayState = 'replay';
                simPlayIcon.className = 'fa-solid fa-play';
                simPlayText.textContent = t('sim_play_replay');
            }
            recalculateSimCurves();
        }

        if (heatwaveTimer > 0) {
            heatwaveTimer = Math.max(0, heatwaveTimer - dt);
            if (heatwaveTimer === 0) {
                document.getElementById('eco-event-banner').classList.add('hidden');
                recalculateSimCurves();
            }
        }

        const targetFishCount = Math.max(5, Math.round((simState.currentFish / 100) * 44));
        while (ecoFishes.length < targetFishCount) {
            const sp = ecoFishes.length % 16 === 0 ? 'manta' : (ecoFishes.length % 11 === 0 ? 'turtle' : 'school');
            ecoFishes.push(spawnFishEntity(sp));
        }
        while (ecoFishes.length > targetFishCount) ecoFishes.pop();

        const pVal = +simPlastic.value;
        const tProg = (currentSimYear - 2026) / 24;
        const baseTrash = Math.round(14 + tProg * (26 - (pVal / 100) * 36) - manualPlasticCleaned);
        const targetTrashCount = Math.max(0, Math.min(38, baseTrash));
        while (ecoPlastics.length < targetTrashCount) ecoPlastics.push(spawnPlasticEntity());
        while (ecoPlastics.length > targetTrashCount) ecoPlastics.pop();

        const dpr = window.devicePixelRatio || 1;
        const rect = ecoWrapper.getBoundingClientRect();
        if (rect.width > 0 && (ecoCanvas.width !== Math.round(rect.width * dpr) || ecoCanvas.height !== Math.round(rect.height * dpr))) {
            ecoCanvas.width = Math.round(rect.width * dpr);
            ecoCanvas.height = Math.round(rect.height * dpr);
        }
        ecoCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const w = rect.width;
        const h = rect.height;

        const hRatio = simState.healthIndex / 100;
        const waterGrad = ecoCtx.createLinearGradient(0, 0, 0, h);
        if (heatwaveTimer > 0) {
            waterGrad.addColorStop(0, '#0e7490');
            waterGrad.addColorStop(0.55, '#1e293b');
            waterGrad.addColorStop(1, '#090d16');
        } else if (hRatio >= 0.65) {
            waterGrad.addColorStop(0, '#0284c7');
            waterGrad.addColorStop(0.5, '#075985');
            waterGrad.addColorStop(1, '#041e33');
        } else if (hRatio >= 0.42) {
            waterGrad.addColorStop(0, '#0369a1');
            waterGrad.addColorStop(0.55, '#0f2942');
            waterGrad.addColorStop(1, '#061121');
        } else {
            waterGrad.addColorStop(0, '#115e59');
            waterGrad.addColorStop(0.55, '#132a2e');
            waterGrad.addColorStop(1, '#050a0f');
        }
        ecoCtx.fillStyle = waterGrad;
        ecoCtx.fillRect(0, 0, w, h);

        ecoRays.forEach(ray => {
            const swayX = Math.sin(time * 0.7 + ray.phase) * 0.04;
            const topX = (ray.xTop + swayX) * w;
            const rayW = ray.width * w;
            const rGrad = ecoCtx.createLinearGradient(topX, 0, topX + 40, h * 0.85);
            const alpha = 0.06 + hRatio * 0.08;
            rGrad.addColorStop(0, `rgba(125, 211, 252, ${alpha})`);
            rGrad.addColorStop(1, 'rgba(125, 211, 252, 0)');
            ecoCtx.fillStyle = rGrad;
            ecoCtx.beginPath();
            ecoCtx.moveTo(topX - rayW * 0.5, 0);
            ecoCtx.lineTo(topX + rayW * 0.5, 0);
            ecoCtx.lineTo(topX + rayW * 1.9, h * 0.88);
            ecoCtx.lineTo(topX - rayW * 0.9, h * 0.88);
            ecoCtx.closePath();
            ecoCtx.fill();
        });

        ecoPlankton.forEach(pt => {
            pt.yNorm -= pt.speed;
            if (pt.yNorm < 0.02) { pt.yNorm = 0.88; pt.xNorm = Math.random(); }
            const px = (pt.xNorm + Math.sin(time + pt.phase) * 0.01) * w;
            const py = pt.yNorm * h;
            ecoCtx.fillStyle = `rgba(186, 230, 253, ${0.2 + hRatio * 0.35})`;
            ecoCtx.beginPath();
            ecoCtx.arc(px, py, pt.r, 0, Math.PI * 2);
            ecoCtx.fill();
        });

        ecoCtx.fillStyle = '#031324';
        ecoCtx.beginPath();
        ecoCtx.moveTo(0, h * 0.89);
        for (let sx = 0; sx <= w; sx += 30) {
            const sy = h * 0.89 + Math.sin(sx * 0.015) * 6 + Math.cos(sx * 0.04) * 3;
            ecoCtx.lineTo(sx, sy);
        }
        ecoCtx.lineTo(w, h);
        ecoCtx.lineTo(0, h);
        ecoCtx.closePath();
        ecoCtx.fill();

        ecoCorals.forEach(c => drawCoralEntity(ecoCtx, c, w, h, time));

        ecoFishes.forEach(fish => {
            fish.xNorm += fish.vx;
            if (fish.vx > 0 && fish.xNorm > 1.08) fish.xNorm = -0.08;
            if (fish.vx < 0 && fish.xNorm < -0.08) fish.xNorm = 1.08;
            drawFishEntity(ecoCtx, fish, w, h, time);
        });

        ecoPlastics.forEach(item => {
            item.xNorm += item.vx + Math.sin(time + item.rot) * 0.00015;
            item.yNorm += Math.cos(time * 0.8 + item.rot) * 0.0002;
            item.rot += item.vRot;
            if (item.xNorm < 0.03) item.xNorm = 0.97;
            if (item.xNorm > 0.97) item.xNorm = 0.03;
            drawPlasticEntity(ecoCtx, item, w, h);
        });

        for (let i = ecoRipples.length - 1; i >= 0; i--) {
            const rp = ecoRipples[i];
            rp.r += 1.8;
            rp.alpha -= 0.025;
            if (rp.alpha <= 0) {
                ecoRipples.splice(i, 1);
                continue;
            }
            ecoCtx.strokeStyle = `rgba(${rp.rgb}, ${rp.alpha})`;
            ecoCtx.lineWidth = 2;
            ecoCtx.beginPath();
            ecoCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
            ecoCtx.stroke();

            if (rp.label) {
                ecoCtx.fillStyle = `rgba(${rp.rgb}, ${Math.min(1, rp.alpha * 1.4)})`;
                ecoCtx.font = 'bold 11px "Inter", "Noto Sans TC", "Noto Sans JP", sans-serif';
                ecoCtx.textAlign = 'center';
                ecoCtx.fillText(rp.label, rp.x, rp.y - rp.r * 0.4 - 6);
            }
        }

        requestAnimationFrame(renderEcoScene);
    }
    requestAnimationFrame(renderEcoScene);

    ecoCanvas.addEventListener('click', (e) => {
        const rect = ecoCanvas.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        const xNorm = cx / rect.width;
        const yNorm = cy / rect.height;

        if (activeEcoTool === 'coral') {
            const types = ['staghorn', 'brain', 'fan', 'tube'];
            const colors = [
                { r: 0, g: 245, b: 212 },
                { r: 251, g: 113, b: 133 },
                { r: 56, g: 189, b: 248 }
            ];
            ecoCorals.push({
                xNorm: Math.max(0.04, Math.min(0.96, xNorm)),
                scale: 0.9 + Math.random() * 0.4,
                type: types[Math.floor(Math.random() * types.length)],
                color: colors[Math.floor(Math.random() * colors.length)],
                swayPhase: Math.random() * Math.PI * 2,
                threshold: 10,
                isPlanted: true
            });
            if (ecoCorals.length > 38) ecoCorals.shift();
            manualCoralBoost = Math.min(18, manualCoralBoost + 2.5);
            ecoRipples.push({ x: cx, y: rect.height * 0.89, r: 6, alpha: 1, rgb: '0, 245, 212', label: t('ripple_coral') });
        } else if (activeEcoTool === 'cleanup') {
            let removed = 0;
            for (let i = ecoPlastics.length - 1; i >= 0; i--) {
                const dx = (ecoPlastics[i].xNorm - xNorm) * rect.width;
                const dy = (ecoPlastics[i].yNorm - yNorm) * rect.height;
                if (Math.hypot(dx, dy) < 65) {
                    ecoPlastics.splice(i, 1);
                    removed++;
                }
            }
            manualPlasticCleaned += Math.max(1, removed);
            ecoRipples.push({
                x: cx, y: cy, r: 10, alpha: 1, rgb: '56, 189, 248',
                label: removed > 0 ? t('ripple_clean_hit')(removed) : t('ripple_clean_scan')
            });
        } else if (activeEcoTool === 'feed') {
            for (let k = 0; k < 3; k++) {
                const f = spawnFishEntity('school');
                f.xNorm = Math.max(0.05, Math.min(0.95, xNorm + (Math.random() - 0.5) * 0.08));
                f.yNorm = Math.max(0.15, Math.min(0.8, yNorm + (Math.random() - 0.5) * 0.08));
                ecoFishes.push(f);
            }
            manualFishBoost = Math.min(18, manualFishBoost + 2.5);
            ecoRipples.push({ x: cx, y: cy, r: 8, alpha: 1, rgb: '129, 140, 248', label: t('ripple_feed') });
        }

        recalculateSimCurves();
    });

    const ecoToolBtns = document.querySelectorAll('.eco-tool-btn');
    function updateToolHint() {
        const map = { coral: 'hint_coral', cleanup: 'hint_cleanup', feed: 'hint_feed' };
        document.getElementById('eco-tool-hint').textContent = t(map[activeEcoTool]);
    }

    ecoToolBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            ecoToolBtns.forEach(b => {
                b.classList.remove('active', 'bg-teal-500/20', 'border-teal-400', 'text-teal-200', 'font-bold');
                b.classList.add('bg-slate-900/70', 'border-slate-700/80', 'text-slate-300', 'font-medium');
            });
            btn.classList.add('active', 'bg-teal-500/20', 'border-teal-400', 'text-teal-200', 'font-bold');
            btn.classList.remove('bg-slate-900/70', 'border-slate-700/80', 'text-slate-300', 'font-medium');
            activeEcoTool = btn.getAttribute('data-tool');
            updateToolHint();
        });
    });

    document.getElementById('trigger-heatwave-btn').addEventListener('click', () => {
        heatwaveTimer = 5.5;
        const banner = document.getElementById('eco-event-banner');
        document.getElementById('eco-event-title').textContent = t('heatwave_title');
        document.getElementById('eco-event-desc').textContent = t('heatwave_desc');
        banner.classList.remove('hidden');
        recalculateSimCurves();
    });

    function drawSimulationChart() {
        const dpr = window.devicePixelRatio || 1;
        const rect = chartCanvas.parentElement.getBoundingClientRect();
        if (rect.width <= 12) return;
        const w = rect.width - 12;
        const h = rect.height - 12;
        chartCanvas.width = w * dpr;
        chartCanvas.height = h * dpr;
        chartCanvas.style.width = `${w}px`;
        chartCanvas.style.height = `${h}px`;

        chartCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const padL = 32, padR = 12, padT = 12, padB = 22;
        const plotW = w - padL - padR;
        const plotH = h - padT - padB;

        chartCtx.clearRect(0, 0, w, h);
        chartCtx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
        chartCtx.fillStyle = '#94a3b8';
        chartCtx.font = '9px "JetBrains Mono", monospace';
        chartCtx.textAlign = 'right';

        for (let val = 0; val <= 100; val += 25) {
            const y = padT + plotH - (val / 100) * plotH;
            chartCtx.beginPath();
            chartCtx.moveTo(padL, y);
            chartCtx.lineTo(padL + plotW, y);
            chartCtx.stroke();
            chartCtx.fillText(`${val}%`, padL - 5, y + 3);
        }

        const labelYears = [2026, 2032, 2038, 2044, 2050];
        chartCtx.textAlign = 'center';
        labelYears.forEach(yr => {
            const ratio = (yr - 2026) / 24;
            const x = padL + ratio * plotW;
            chartCtx.fillText(yr, x, h - 6);
        });

        function drawSeries(data, strokeColor, fillColor) {
            if (!data || data.length === 0) return;
            chartCtx.beginPath();
            data.forEach((val, i) => {
                const x = padL + (i / (data.length - 1)) * plotW;
                const y = padT + plotH - (val / 100) * plotH;
                if (i === 0) chartCtx.moveTo(x, y);
                else chartCtx.lineTo(x, y);
            });
            chartCtx.strokeStyle = strokeColor;
            chartCtx.lineWidth = 2.4;
            chartCtx.lineJoin = 'round';
            chartCtx.stroke();

            chartCtx.lineTo(padL + plotW, padT + plotH);
            chartCtx.lineTo(padL, padT + plotH);
            chartCtx.closePath();
            chartCtx.fillStyle = fillColor;
            chartCtx.fill();
        }

        drawSeries(simState.sinkSeries, '#38bdf8', 'rgba(56, 189, 248, 0.08)');
        drawSeries(simState.fishSeries, '#00f5d4', 'rgba(0, 245, 212, 0.10)');
        drawSeries(simState.coralSeries, '#fb7185', 'rgba(251, 113, 133, 0.08)');

        const curRatio = (currentSimYear - 2026) / 24;
        const cursorX = padL + curRatio * plotW;
        chartCtx.save();
        chartCtx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
        chartCtx.lineWidth = 1.5;
        chartCtx.setLineDash([4, 3]);
        chartCtx.beginPath();
        chartCtx.moveTo(cursorX, padT);
        chartCtx.lineTo(cursorX, padT + plotH);
        chartCtx.stroke();
        chartCtx.restore();

        const nodes = [
            { val: simState.currentSink, col: '#38bdf8' },
            { val: simState.currentFish, col: '#00f5d4' },
            { val: simState.currentCoral, col: '#fb7185' }
        ];
        nodes.forEach(nd => {
            const ny = padT + plotH - (nd.val / 100) * plotH;
            chartCtx.beginPath();
            chartCtx.arc(cursorX, ny, 4, 0, Math.PI * 2);
            chartCtx.fillStyle = nd.col;
            chartCtx.fill();
            chartCtx.strokeStyle = '#020617';
            chartCtx.lineWidth = 1.2;
            chartCtx.stroke();
        });
    }

    function syncSimPlayButtonText() {
        if (simPlayState === 'pause') simPlayText.textContent = t('sim_play_pause');
        else if (simPlayState === 'resume') simPlayText.textContent = t('sim_play_resume');
        else if (simPlayState === 'replay') simPlayText.textContent = t('sim_play_replay');
        else simPlayText.textContent = t('sim_play_start');
    }

    simPlayBtn.addEventListener('click', () => {
        if (currentSimYear >= 2050 && !isSimPlaying) {
            currentSimYear = 2026;
        }
        isSimPlaying = !isSimPlaying;
        if (isSimPlaying) {
            simPlayIcon.className = 'fa-solid fa-pause';
            simPlayState = 'pause';
        } else {
            simPlayIcon.className = 'fa-solid fa-play';
            simPlayState = 'resume';
        }
        syncSimPlayButtonText();
    });

    document.getElementById('sim-step-btn').addEventListener('click', () => {
        isSimPlaying = false;
        simPlayIcon.className = 'fa-solid fa-play';
        simPlayState = 'start';
        syncSimPlayButtonText();
        currentSimYear = Math.min(2050, Math.floor(currentSimYear) + 1);
        recalculateSimCurves();
    });

    simYearSlider.addEventListener('input', () => {
        isSimPlaying = false;
        simPlayIcon.className = 'fa-solid fa-play';
        simPlayState = 'start';
        syncSimPlayButtonText();
        currentSimYear = parseFloat(simYearSlider.value);
        recalculateSimCurves();
    });

    [simPlastic, simMpa, simFishery, simCarbon].forEach(input => input.addEventListener('input', recalculateSimCurves));

    document.getElementById('reset-sim-btn').addEventListener('click', () => {
        isSimPlaying = false;
        simPlayIcon.className = 'fa-solid fa-play';
        simPlayState = 'start';
        syncSimPlayButtonText();
        currentSimYear = 2026;
        heatwaveTimer = 0;
        manualCoralBoost = 0;
        manualPlasticCleaned = 0;
        manualFishBoost = 0;
        document.getElementById('eco-event-banner').classList.add('hidden');
        simPlastic.value = 35; simMpa.value = 12; simFishery.value = 40; simCarbon.value = 30;
        initCorals();
        recalculateSimCurves();
    });

    document.getElementById('preset-bau').addEventListener('click', () => {
        simPlastic.value = 15; simMpa.value = 9; simFishery.value = 20; simCarbon.value = 15;
        if (currentSimYear === 2026) { isSimPlaying = true; simPlayIcon.className = 'fa-solid fa-pause'; simPlayState = 'pause'; syncSimPlayButtonText(); }
        recalculateSimCurves();
    });

    document.getElementById('preset-balanced').addEventListener('click', () => {
        simPlastic.value = 52; simMpa.value = 22; simFishery.value = 58; simCarbon.value = 50;
        if (currentSimYear === 2026) { isSimPlaying = true; simPlayIcon.className = 'fa-solid fa-pause'; simPlayState = 'pause'; syncSimPlayButtonText(); }
        recalculateSimCurves();
    });

    document.getElementById('preset-30x30').addEventListener('click', () => {
        simPlastic.value = 82; simMpa.value = 32; simFishery.value = 85; simCarbon.value = 80;
        if (currentSimYear === 2026) { isSimPlaying = true; simPlayIcon.className = 'fa-solid fa-pause'; simPlayState = 'pause'; syncSimPlayButtonText(); }
        recalculateSimCurves();
    });

    window.addEventListener('resize', drawSimulationChart);
    recalculateSimCurves();


    /* ======================================================================
       Module 8: Ocean Literacy Quiz & Personal Action Calculator
       ====================================================================== */
    let currentQuizIdx = 0, quizScore = 0, answeredCurrent = false, lastSelectedOption = -1;
    const qNumEl = document.getElementById('quiz-current-num');
    const qTextEl = document.getElementById('quiz-question-text');
    const qOptionsEl = document.getElementById('quiz-options');
    const qFeedbackEl = document.getElementById('quiz-feedback');
    const qFeedbackTitle = document.getElementById('quiz-feedback-title');
    const qFeedbackExp = document.getElementById('quiz-feedback-explanation');
    const qNextBtn = document.getElementById('quiz-next-btn');

    function loadQuizQuestion() {
        answeredCurrent = false;
        lastSelectedOption = -1;
        qFeedbackEl.classList.add('hidden');
        const list = quizQuestionsByLang[currentLang];
        const item = list[currentQuizIdx];
        qNumEl.textContent = currentQuizIdx + 1;
        qTextEl.textContent = item.q;
        qOptionsEl.innerHTML = item.options.map((opt, idx) => `
            <button class="quiz-opt-btn w-full text-left p-4 rounded-2xl bg-slate-950/65 border border-slate-700/80 hover:border-teal-400/60 hover:bg-slate-900/85 text-slate-200 text-sm md:text-base transition-all" data-idx="${idx}">
                ${opt}
            </button>
        `).join('');
        document.querySelectorAll('.quiz-opt-btn').forEach(btn => {
            btn.addEventListener('click', () => handleQuizAnswer(+btn.getAttribute('data-idx')));
        });
    }

    function renderQuizFeedbackUI() {
        const list = quizQuestionsByLang[currentLang];
        const item = list[currentQuizIdx];
        const isCorrect = lastSelectedOption === item.answer;
        qFeedbackTitle.innerHTML = isCorrect
            ? `<span class="text-teal-300"><i class="fa-solid fa-circle-check mr-1.5"></i> ${t('quiz_correct')}</span>`
            : `<span class="text-rose-400"><i class="fa-solid fa-circle-xmark mr-1.5"></i> ${t('quiz_wrong')}</span>`;
        qFeedbackExp.textContent = item.explanation;
        qNextBtn.innerHTML = currentQuizIdx === list.length - 1
            ? `${t('quiz_view_result')} <i class="fa-solid fa-award ml-1"></i>`
            : `${t('quiz_next')} <i class="fa-solid fa-arrow-right ml-1"></i>`;
    }

    function handleQuizAnswer(selectedIdx) {
        if (answeredCurrent) return;
        answeredCurrent = true;
        lastSelectedOption = selectedIdx;
        const item = quizQuestionsByLang[currentLang][currentQuizIdx];
        const isCorrect = selectedIdx === item.answer;
        if (isCorrect) quizScore++;

        document.querySelectorAll('.quiz-opt-btn').forEach((btn, idx) => {
            btn.disabled = true;
            if (idx === item.answer) {
                btn.classList.remove('border-slate-700/80', 'bg-slate-950/65');
                btn.classList.add('border-teal-400', 'bg-teal-950/65', 'text-teal-200', 'font-bold');
            } else if (idx === selectedIdx && !isCorrect) {
                btn.classList.remove('border-slate-700/80', 'bg-slate-950/65');
                btn.classList.add('border-rose-500', 'bg-rose-950/65', 'text-rose-200');
            }
        });

        renderQuizFeedbackUI();
        qFeedbackEl.classList.remove('hidden');
    }

    qNextBtn.addEventListener('click', () => {
        const len = quizQuestionsByLang[currentLang].length;
        if (currentQuizIdx < len - 1) { currentQuizIdx++; loadQuizQuestion(); }
        else { showQuizResult(); }
    });

    function showQuizResult() {
        document.getElementById('quiz-container').classList.add('hidden');
        document.getElementById('quiz-result-box').classList.remove('hidden');
        document.getElementById('quiz-final-score').textContent = quizScore;

        const rankTitle = document.getElementById('quiz-rank-title');
        const rankDesc = document.getElementById('quiz-rank-desc');
        if (quizScore === 5) {
            rankTitle.textContent = t('rank_master_t');
            rankDesc.textContent = t('rank_master_d');
        } else if (quizScore >= 3) {
            rankTitle.textContent = t('rank_explorer_t');
            rankDesc.textContent = t('rank_explorer_d');
        } else {
            rankTitle.textContent = t('rank_cadet_t');
            rankDesc.textContent = t('rank_cadet_d');
        }
    }

    document.getElementById('quiz-restart-btn').addEventListener('click', () => {
        currentQuizIdx = 0; quizScore = 0; answeredCurrent = false;
        document.getElementById('quiz-result-box').classList.add('hidden');
        document.getElementById('quiz-container').classList.remove('hidden');
        loadQuizQuestion();
    });
    loadQuizQuestion();

    const actionCheckboxes = document.querySelectorAll('.action-chk');
    function recalcPersonalImpact() {
        let totalPlastic = 0, totalCo2 = 0;
        actionCheckboxes.forEach(chk => {
            if (chk.checked) {
                totalPlastic += parseFloat(chk.getAttribute('data-plastic'));
                totalCo2 += parseFloat(chk.getAttribute('data-co2'));
            }
        });
        document.getElementById('calc-plastic').textContent = totalPlastic.toFixed(1);
        document.getElementById('calc-co2').textContent = Math.round(totalCo2);
    }
    actionCheckboxes.forEach(chk => chk.addEventListener('change', recalcPersonalImpact));
    recalcPersonalImpact();


    /* ======================================================================
       Module 9: Web Audio API Native Deep-Sea Sonar Synthesizer
       ====================================================================== */
    let audioCtx = null, isSoundOn = false, sonarInterval = null, droneGain = null;
    const soundBtn = document.getElementById('ambient-sound-btn');
    const soundIcon = document.getElementById('sound-icon');
    const soundLabel = document.getElementById('sound-label');

    function playSonarPing() {
        if (!audioCtx || !isSoundOn) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        const baseFreq = 980 - scrollRatio * 320;
        osc.frequency.setValueAtTime(baseFreq, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.96, audioCtx.currentTime + 1.4);

        gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.06, audioCtx.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.6);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 1.65);
    }

    soundBtn.addEventListener('click', () => {
        if (!isSoundOn) {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                const droneOsc = audioCtx.createOscillator();
                droneGain = audioCtx.createGain();
                droneOsc.type = 'sine';
                droneOsc.frequency.value = 55;
                droneGain.gain.value = 0.035;
                droneOsc.connect(droneGain);
                droneGain.connect(audioCtx.destination);
                droneOsc.start();
            }
            if (audioCtx.state === 'suspended') audioCtx.resume();
            isSoundOn = true;
            if (droneGain) droneGain.gain.setTargetAtTime(0.035, audioCtx.currentTime, 0.2);
            playSonarPing();
            sonarInterval = setInterval(playSonarPing, 4500);

            soundIcon.className = 'fa-solid fa-volume-high text-teal-300';
            soundLabel.textContent = t('sound_on');
        } else {
            isSoundOn = false;
            clearInterval(sonarInterval);
            if (droneGain && audioCtx) droneGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.2);

            soundIcon.className = 'fa-solid fa-volume-xmark';
            soundLabel.textContent = t('sound_off');
        }
    });


    /* ======================================================================
       Module 10: Real-Time Multi-Language Switching Engine (EN / ZH / JA)
       ====================================================================== */
    const langCycleBtn = document.getElementById('lang-cycle-btn');
    const langOptBtns = document.querySelectorAll('.lang-opt-btn');
    const langOrder = ['en', 'zh', 'ja'];
    const langBadgeCode = { en: 'EN', zh: '中', ja: '日' };

    function syncStageLanguage() {
        const sf = document.getElementById('jt83-stage-frame');
        if (sf && sf.contentWindow) {
            try { sf.contentWindow.postMessage({ type: 'setLang', lang: currentLang }, '*'); } catch (_) {}
        }
    }

    const jt83StageFrameEl = document.getElementById('jt83-stage-frame');
    if (jt83StageFrameEl) {
        jt83StageFrameEl.addEventListener('load', syncStageLanguage);
    }

    function applyLanguage(lang) {
        if (!i18nData[lang]) return;
        currentLang = lang;
        try { localStorage.setItem('sdg14_lang', lang); } catch (_) {}
        document.documentElement.lang = t('htmlLang');
        document.title = t('pageTitle');
        syncStageLanguage();

        // Update sidebar language buttons & compact badge
        langCycleBtn.textContent = langBadgeCode[lang];
        langOptBtns.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        // Update all static data-i18n elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const val = t(key);
            if (val.includes('<br>')) el.innerHTML = val;
            else el.textContent = val;
        });

        // Update dynamic sidebar utility labels
        soundLabel.textContent = isSoundOn ? t('sound_on') : t('sound_off');
        if (pinLabel) {
            pinLabel.textContent = sideNav.classList.contains('pinned') ? t('pin_on') : t('pin_off');
        }

        // Update HUD zone name
        updateScrollDepth();

        // Update LORE archive text
        updateLoreUIImmediate(activeLoreIndex);

        // Update Vertical Ocean Profile active zone
        renderZone(activeZoneKey);

        // Update 10 Targets Matrix & open modal if active
        renderTargets(activeTargetFilter);
        if (activeModalCode) {
            window.openTargetModal(activeModalCode);
        }

        // Update 2050 Simulator labels, hints, heatwave banner, and HUD
        syncSimPlayButtonText();
        updateToolHint();
        if (heatwaveTimer > 0) {
            document.getElementById('eco-event-title').textContent = t('heatwave_title');
            document.getElementById('eco-event-desc').textContent = t('heatwave_desc');
        }
        updateSimHUD();

        // Update Quiz question/options/feedback/result while preserving progress
        if (!document.getElementById('quiz-result-box').classList.contains('hidden')) {
            showQuizResult();
        } else {
            const item = quizQuestionsByLang[currentLang][currentQuizIdx];
            qTextEl.textContent = item.q;
            const optBtns = document.querySelectorAll('.quiz-opt-btn');
            optBtns.forEach((btn, idx) => {
                if (item.options[idx]) btn.textContent = item.options[idx];
            });
            if (answeredCurrent) {
                renderQuizFeedbackUI();
            }
        }
    }

    langOptBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            applyLanguage(btn.getAttribute('data-lang'));
        });
    });

    langCycleBtn.addEventListener('click', () => {
        const nextIdx = (langOrder.indexOf(currentLang) + 1) % langOrder.length;
        applyLanguage(langOrder[nextIdx]);
    });

    // Initialize default English UI cleanly
    applyLanguage('en');
});
