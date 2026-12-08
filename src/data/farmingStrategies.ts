import type { FarmFocusId, FarmingStrategyEntry } from '../types/patch';

export const FARM_FOCUS_CATEGORIES: Array<{
  id: FarmFocusId;
  label: string;
  description: string;
}> = [
  {
    id: 'league-conquerors',
    label: 'Завоеватели Рэкласта',
    description:
      'Главная новинка 1.0.0: штурм 100+ замков фракций, Fractured-крафт сокровищниц и пассивный фарм Waystones командирами.',
  },
  {
    id: 'atlas-bosses',
    label: 'Атлас, Боссы и Проходки',
    description:
      'Сокращённый Атлас на 75 очков, фикс Tablet-абуза на Boss Fragments, 1-portal карты и буст Экспедиции (6 очков).',
  },
  {
    id: 'league-mechanics',
    label: 'Лиговые фермы (0.5.5 → 1.0.0)',
    description:
      'Что стало с фармом Rite of Passage (Чарм Кота), Headhunter в Ритуале, Бездн Аманаму и Делириума в релизе 1.0.0.',
  },
  {
    id: 'crafting-currency',
    label: 'Крафт, Качество и Сундуки',
    description:
      'Новый хардкап качества 50%, коррапт Сущностей у Doryani (+13%), Corrupted Beacon («of Unmaking» 35–40%) и 2259 Foil в Reliquary.',
  },
];

export const FARMING_TRANSITION_SUMMARY: Array<{
  from055: string;
  to100: string;
  verdict: 'buff' | 'nerf' | 'rework';
  verdictLabel: string;
}> = [
  {
    from055: 'Ритуал + 4 Chaotic Omens (фарм Headhunter и оменов)',
    to100: 'Удалены все 4 Chaotic Omens; Headhunter потерял 50% STR/DEX и получил Ваал-рулетку. Остаётся крафт-фарм редких Absent-амулетов и базовых оменов.',
    verdict: 'nerf',
    verdictLabel: 'Убито / перенос',
  },
  {
    from055: 'Season of the Hunt / Azmeri (охота за Чармом Кота Rite of Passage)',
    to100: 'Кот урезан (100%→30% крит), но сама механика Азмери сильно апнута: Dam the River на рарниках, Secrets of the Azmeri на игрока и +2 духа у Изгоев.',
    verdict: 'rework',
    verdictLabel: 'Ребаланс пула',
  },
  {
    from055: 'Таблички с % Waystones для быстрого фарма фрагментов боссов',
    to100: 'Tablet Waystone% больше НЕ скейлит Crisis/Origin фрагменты. Шанс роллится только на самих Waystones; 6 топ-карт теперь проваливаются при смерти.',
    verdict: 'nerf',
    verdictLabel: 'Фикс абуза',
  },
  {
    from055: 'Быстрая Бездна с гарантированным Amanamu’s Void (100%)',
    to100: '100% дроп Amanamu убран, база оменов снижена — теперь обязателен разгон Quantity на карте/табличках.',
    verdict: 'nerf',
    verdictLabel: 'Сильный нерф',
  },
  {
    from055: 'Медленный Delirium (лут в конце) и крафт крафт-валютой через Экспедицию',
    to100: 'Simulacrum Splinter падают мгновенно, Экспедиция сохранила полные +6 очков Атласа (остальные боссы порезаны до 3) и получила 100+ замков Conquerors.',
    verdict: 'buff',
    verdictLabel: 'Топ-выбор 1.0.0',
  },
];

export const FARMING_STRATEGIES: FarmingStrategyEntry[] = [
  {
    id: 'farm-conquerors-strongholds',
    titleRu: 'Осада замков фракций и Командиры Атласа',
    subtitleEn: 'Conquerors of Wraeclast · Strongholds & Commanders',
    focus: 'league-conquerors',
    focusLabelRu: 'Завоеватели Рэкласта',
    polarity: 'new',
    lootTypeRu: 'Fractured-рефорж, Золото, Item Rarity и карты с модами',
    keyChangeBadge: '100+ замков фракций · Пассивный фарм Waystones командирами',
    metaComparison055Ru:
      'В 0.5/0.5.5 ничего подобного не было (приходилось чистить всё руками). В 1.0.0 фракция даёт глобальный Rarity, а лишние Waystones приносят пассивный лут через командиров.',
    patchSummaryRu:
      'В эндгейме вы строите крепость с Варриком, выбираете одну из 3 фракций и штурмуете вражеские замки. В сокровищницах падает золото, ценные предметы и новый материал крафта, который перековывает вещь, заменяя нежелательные моды на случайные заблокированные (Fractured) свойства. Плюс командиры в реальном времени чистят карты за ваши Waystones и приносят награды, а захват 100+ замков фракциями открывает бонусы к Item Rarity и спец-картам.',
    strategyAdviceRu:
      'Главная универсальная ферма старта 1.0.0: используйте очки кампании (70+ точек интереса) для набора элитных отрядов, параллельно отправляйте командиров со слабыми Waystones на фоновый фарм и выходите на сокровищницы замков ради Fractured-материала для дорогого крафта под 50% качества.',
    atlasSetupRu:
      'Любой захваченный вашей фракцией замок можно использовать как новую точку старта для экспансии по Атласу.',
    relatedEntities: ['Fracturing Orb'],
    rawLines: [
      'In the endgame, join Varric in establishing a stronghold for your growing army. Choose between three factions, each with its own style of fortress and unique troops to recruit.',
      'Conquer castles to uncover their treasury rooms... you\'ll often find a new type of crafting material that lets you reforge your gear, replacing unwanted modifiers with random fractured modifiers.',
      'Assign your commander with troops and Waystones, and they\'ll send their army to clear maps and collect the rewards.',
      'Capture a castle from another faction to gain various benefits, including increased item rarity and access to special maps with rewarding modifiers.',
    ],
  },
  {
    id: 'farm-azmeri-exiles-strongbox',
    titleRu: 'Духи Азмери (Rite of Passage) + Изгои + Ornate Strongboxes',
    subtitleEn: 'Azmeri Spirits · Season of the Hunt · Jado & Doryani',
    focus: 'league-mechanics',
    focusLabelRu: 'Фарм 0.5.5 → 1.0.0',
    polarity: 'buff',
    lootTypeRu: 'Rite of Passage (9 духов), Лут одержимых рарников/изгоев, Ornate Strongboxes',
    keyChangeBadge: 'Dam the River на рарниках · Secrets of the Azmeri · Ornate Сейф',
    metaComparison055Ru:
      'В 0.5/0.5.5 весь фарм Азмери крутился вокруг табличек Season of the Hunt ради охоты за ультрадорогим Чармом Кота (Spirit Of The Cat). В 1.0.0 Кот порезан с 100% до 30% крита (упала монопольная цена), но вырос спрос на Stag/Wolf/Boar и появилась мега-связка со спавном духов на рарниках, Изгоях и Ornate-сейфах.',
    patchSummaryRu:
      'Связка переработана и усилена сразу несколькими патчноутами: Doryani «Dam the River» позволяет духам Азмери влиять на редких монстров; Ancient-мод Azmeri Bloodline даёт Изгоям +1 случайного духа и +2 духов Азмери; новая опция Jado «Secrets of the Azmeri» (вместо Eastern Knowledge) наделяет самого игрока духом при убийстве одержимых мобов (до 0.5с за каждые 10 empowerment); а «Jado\'s Stolen Relics» теперь даёт Ornate Strongbox, который не отключается пассивкой Intriguing Designs.',
    strategyAdviceRu:
      'Отличная альтернатива Ритуалу и Бездне в 1.0.0: вы комбинируете духов на рарниках, мульти-одержимых Rogue Exiles и Ornate-сейфы, при этом не ломая себе синергию через Intriguing Designs. Дополнительно при убийстве одержимых врагов вы сами получаете духов (Stag/Wolf/Cat) прямо во время зачистки.',
    atlasSetupRu:
      'Комбинируйте Jado\'s Stolen Relics / Secrets of the Azmeri и Doryani\'s Dam the River, осторожнее со снижением шанса Release (Sacred Sap теперь режет Release на -20%).',
    riskOrCaveatRu:
      'В городских биомах (City Biomes) Ancient-модификаторы больше не появляются — планируйте маршруты с Azmeri Bloodline вне City-карт, иначе потеряете Изгоев с духами.',
    relatedEntities: [
      'Rite of Passage',
      'Spirit Of The Cat',
      'Spirit Of The Stag',
      'Ornate Strongbox',
      'Intriguing Designs',
    ],
    rawLines: [
      'Doryani\'s Dam the River Atlas Master Option now additionally has Azmeri Spirits may Influence Rare Monsters.',
      'Jado\'s Eastern Knowledge Atlas Master Option has been replaced with Secrets of the Azmeri.',
      'The Strongbox from Jado\'s Stolen Relics Atlas Master Option is now an Ornate Strongbox, preventing it from being disabled by the Intriguing Designs Atlas Passive Skill.',
      'The Azmeri Bloodline Ancient Modifier now causes Rogue Exiles to be Possessed by an additional random Spirit, and 2 additional Azmeri Spirits.',
      'Ancient Modifiers no longer appear in City Biomes.',
    ],
  },
  {
    id: 'farm-atlas-75-bosses',
    titleRu: 'Быстрый Атлас (75 очков) и фарм фрагментов Боссов',
    subtitleEn: 'Core Atlas Tree · Boss Fragments & Waystones',
    focus: 'atlas-bosses',
    focusLabelRu: 'Атлас и Боссы',
    polarity: 'rework',
    lootTypeRu: 'Ancient/Faded/Weathered Crisis Fragment, Origin Cradle, Origin Spark',
    keyChangeBadge: 'Атлас: 75 очков · Фрагменты не скейлятся от Tablet Waystone%',
    metaComparison055Ru:
      'В 0.5.5 босс-рашеры стакали таблички (Tablets) на % Waystones, за пару минут набивая инвентарь фрагментами боссов. В 1.0.0 этот скейл отключён, а за лиговых боссов дают 3 очка вместо 6.',
    patchSummaryRu:
      'Базовое дерево Атласа полностью переделано: теперь нужно всего 75 очков, а усложняющие моды вынесены в опциональные ноды выбора. Очки идут только с карт со значками в крепости и квестов (источников больше, чем 75). Лиговые Pinnacle-боссы дают 3 очка в своё дерево вместо 6 (кроме Экспедиции). Важный нерф: шанс дропа Crisis/Origin фрагментов больше НЕ скейлится от Tablet-мода на Waystones.',
    strategyAdviceRu:
      'Не тратьте деньги на таблички с «increased Waystones found in Area» ради фарма проходок на боссов — в 1.0.0 это больше не работает! Для максимизации дропа Crisis Fragments, Origin Cradle и Origin Spark ролльте высокий шанс Waystones прямо на самих Waystones.',
    atlasSetupRu:
      'Быстро закрывайте 75 очков по значкам крепости (избыточные карты можно пропустить) и вкачивайте ветку боссов без лишнего усложнения.',
    riskOrCaveatRu:
      'Осторожно: The Jade Isles, Sacred Reservoir, Derelict Mansion, Sealed Vault, The Patriarch Halls и The Matriarch Halls теперь проваливаются при смерти (1 попытка)!',
    relatedEntities: ['Ancient Crisis Fragment', 'Origin Cradle', 'Origin Spark'],
    rawLines: [
      'The number of points required to fully allocate the new tree is 75.',
      'Defeating League Pinnacle Bosses now award 3 Atlas Passive Points from their relevant Atlas Passive Tree (previously 6), Expedition is not affected by this change.',
      'The following Boss Fragments no longer scale their drop chance with the increased Waystones found in Area Tablet Modifier, but still scale with Waystone chance found on Waystones themselves: Ancient Crisis Fragment, Faded Crisis Fragment, Weathered Crisis Fragment, Origin Cradle, and Origin Spark.',
      'The following Maps can now be failed, meaning they cannot be repeated on death: The Jade Isles, Sacred Reservoir, Derelict Mansion, Sealed Vault, The Patriarch Halls, and The Matriarch Halls.',
    ],
  },
  {
    id: 'farm-delirium-splinters',
    titleRu: 'Спид-фарм Делириума, Осколков Симулякра и Эмоций',
    subtitleEn: 'Delirium · Instant Simulacrum Splinters',
    focus: 'league-mechanics',
    focusLabelRu: 'Фарм 0.5.5 → 1.0.0',
    polarity: 'buff',
    lootTypeRu: 'Simulacrum Splinter, Жидкие эмоции (Liquid Despair / Liquid Fear)',
    keyChangeBadge: 'Осколки падают сразу · Нерф радиуса Liquid Melancholy',
    metaComparison055Ru:
      'В 0.5.5 Делириум раздражал задержкой лута до конца энкаунтера, а главной эмоцией была Liquid Melancholy на Very Large радиус самоцвета. В 1.0.0 лут мгновенный, но Melancholy порезана.',
    patchSummaryRu:
      'Осколки Симулякра (Simulacrum Splinter) больше не удерживаются до окончания энкаунтера Делириума — лут выпадает сразу по мере убийства монстров. Из минусов для крафта эмоциями: Ancient Potent Liquid Melancholy теперь расширяет радиус самоцвета только до Large (было Very Large) и режет малые ноды на 25%, а Ancient Liquid Contempt делает +1 Префикс/Суффикс расколотыми (Fractured).',
    strategyAdviceRu:
      'Делириум стал значительно комфортнее для быстрых зачисток: не нужно ждать конца зеркала или добивать последних мобов ради сундука с осколками. Учитывайте сдвиг спроса с Melancholy на переработанные Liquid Despair (Ailment Magnitude / Duration) и Liquid Fear (Crit Damage на любые самоцветы).',
    atlasSetupRu:
      'Забирайте ключевые ноды Delirium и комбинируйте с плотными механиками на быстрых линейных картах.',
    relatedEntities: ['Simulacrum Splinter', 'Liquid Melancholy', 'Liquid Despair', 'Liquid Fear'],
    rawLines: [
      'Simulacrum Splinter drops are no longer withheld until the end of Delirium Encounters.',
      'The Ancient Potent Liquid Melancholy Emotion now grants the Upgrades Radius to Large crafted Modifier (previously Very Large).',
      'The +1 Prefix Modifiers Allowed and +1 Suffix Modifier Allowed Jewel Modifiers granted by the Ancient Potent Liquid Contempt and Ancient Liquid Contempt are now considered Fractured Modifiers.',
    ],
  },
  {
    id: 'farm-essences-doryani',
    titleRu: 'Сущности (Essences) и 50% качество экипировки',
    subtitleEn: 'Essences · Doryani Archaic Corruption',
    focus: 'crafting-currency',
    focusLabelRu: 'Крафт и Сущности',
    polarity: 'buff',
    lootTypeRu: 'Осквернённые Сущности, Essence of the Breach, Базы 50% качества',
    keyChangeBadge: '+13% доп. осквернения у Doryani · Кап качества 50%',
    metaComparison055Ru:
      'В 0.5/0.5.5 потолок качества составлял 40%, а люди часто путали бонус Corrupted Monster с корраптом самой сущности. В 1.0.0 кап 50% вызывает новый бум крафта.',
    patchSummaryRu:
      'Опция мастера Атласа Doryani «Archaic Corruption» получила +13% шанса дополнительно осквернить Сущности при их осквернении (и уточнена разница с бонусом Corrupted Monster). Плюс хардкап качества предметов вырос с 40% до 50%, а Essence of the Breach теперь вешает +20% к максимальному качеству как Fractured-модификатор.',
    strategyAdviceRu:
      'Огромный спрос на топовые осквернённые Сущности и Essence of the Breach на старте и в мид-гейме: игроки перекрафчивают оружие и броню под 50% качества. Также UI монстров с 5+ сущностями теперь читается без спама («...and X other Essences»).',
    atlasSetupRu:
      'Выбирайте Doryani\'s Archaic Corruption + все ноды Сущностей в новом 75-очковом дереве Атласа и носите Vaal Orbs на каждую карту.',
    relatedEntities: ['Essence of the Breach'],
    rawLines: [
      'Doryani\'s Archaic Corruption Atlas Master Option now additionally has 13% chance when Corrupting Essences to Corrupt them an additional time.',
      'Essence of the Breach now applies +20% to Maximum Quality as a Fractured Modifier.',
      'The hard cap on item quality is now 50% (previously 40%).',
    ],
  },
  {
    id: 'farm-abyss-omens',
    titleRu: 'Бездны и Омены Аманаму (нерф базы, скейл от Quantity)',
    subtitleEn: 'Abyss & Amanamu\'s Void Omens',
    focus: 'league-mechanics',
    focusLabelRu: 'Фарм 0.5.5 → 1.0.0',
    polarity: 'nerf',
    lootTypeRu: 'Abyssal Omens, Amanamu\'s Void, Desecrated базы',
    keyChangeBadge: 'Убран 100% дроп Amanamu · Базовый шанс снижен, скейл от Quantity',
    metaComparison055Ru:
      'В 0.5/0.5.5 Бездна была печатным станком из-за 100% дропа Amanamu\'s Void и дешёвого спама на любых картах. В 1.0.0 лавочка прикрыта.',
    patchSummaryRu:
      'Фарм Оменов Бездны серьёзно порезали: Amanamu\'s Void Omens больше не выпадают со 100% шансом, а у всех Abyssal Omens снижена базовая вероятность дропа. Компенсация — теперь омены Бездны скейлятся от модификаторов Quantity. Из приятного: Изгои (Rogue Exiles) возле Бездны больше не превращаются в Lichborn, а кнопки продолжения боя с боссом Бездны стали заметнее.',
    strategyAdviceRu:
      'Фармить Бездну «на голых картах» ради гарантированных оменов больше невыгодно. Чтобы стратегия окупалась, обязательно разгоняйте Quantity на Waystones и табличках, а также помните: Desecrated-моды по-прежнему нельзя расколоть (Fracture).',
    atlasSetupRu:
      'Только в связке с максимальным Item Quantity и плотностью паков, без расчёта на быстрый босс-раш ради 100% Amanamu.',
    relatedEntities: ["Amanamu's Void"],
    rawLines: [
      'Amanamu\'s Void Omens now only have a chance to drop, rather than being 100% chance. All Abyssal Omens now scale with quantity modifiers but have a lower base chance to drop.',
      'Interaction buttons to continue the Abyss boss fight, instead of ending it, are much more obvious.',
      'Rogue Exiles are now able to be found near an Abyss without becoming Lichborn.',
    ],
  },
  {
    id: 'farm-ritual-omens',
    titleRu: 'Ритуал, Headhunter и The Genesis Tree (минус Chaotic Omens)',
    subtitleEn: 'Ritual · Genesis Tree Amulets · Headhunter Chase',
    focus: 'league-mechanics',
    focusLabelRu: 'Фарм 0.5.5 → 1.0.0',
    polarity: 'nerf',
    lootTypeRu: 'Headhunter, Lament / Portent / Absent амулеты, базовые омены',
    keyChangeBadge: 'Удалены 4 Chaotic Omens · Взвешенный дроп амулетов',
    metaComparison055Ru:
      'В 0.5.5 Ритуал в city-картах на максимальной дани (tribute) был главным источником Headhunter + Chaotic Omens. В 1.0.0 вырезаны все 4 Chaotic Omens, а ХХ порезали статы.',
    patchSummaryRu:
      'Из дропа Ритуала полностью удалены четыре популярных омена: Omen of Chaotic Rarity, Omen of Chaotic Quantity, Omen of Chaotic Monsters и Omen of Chaotic Effectiveness. Амулеты Lament, Portent и Absent теперь взвешены по редкости (Lament — частый, Absent — самый редкий), но при создании через The Genesis Tree они больше не генерируются всегда обычной (Normal) редкости.',
    strategyAdviceRu:
      'Ритуал теряет свой главный мультипликатор через хаотические омены, поэтому в 1.0.0 он уступает Завоевателям, Азмери и Делириуму как сольная валютная ферма. Остаётся смысл крутить Ритуал в поиске редких Absent/Portent-амулетов и отложенного Headhunter.',
    atlasSetupRu:
      'Используйте Ритуал как второстепенную механику при охоте за Absent-амулетами или при игре через The Genesis Tree.',
    relatedEntities: ['Headhunter', 'Omen of Chaotic Rarity', 'The Genesis Tree'],
    rawLines: [
      'The following Ritual Omens are no longer obtainable: Omen of Chaotic Rarity, Omen of Chaotic Quantity, Omen of Chaotic Monsters, and Omen of Chaotic Effectiveness.',
      'Lament, Portent and Absent amulets are now weighted between each type, with Lament being the most common, Portent rarer and Absent the rarest.',
      'Lament, Portent, Absent and Corona Amulets no longer always generate as Normal Rarity when created from The Genesis Tree.',
    ],
  },
  {
    id: 'farm-expedition-sekhemas',
    titleRu: 'Экспедиция (6 очков Атласа) и Trial of the Sekhemas',
    subtitleEn: 'Expedition · Trial of the Sekhemas',
    focus: 'atlas-bosses',
    focusLabelRu: 'Атлас и Испытания',
    polarity: 'buff',
    lootTypeRu: 'Logbooks, Очки Экспедиции, Uncut Spirit Gem, Награды Секемов',
    keyChangeBadge: 'Экспедиция сохранила 6 очков · Убрана блокировка в Sloughed Gully',
    metaComparison055Ru:
      'Экспедиция была S-тир фармом старта 0.5 из-за нерфа крафта белых/синих баз и прямой покупки у вендоров. В 1.0.0 она ЕДИНСТВЕННАЯ сохранила +6 очков дерева за босса (остальные порезаны до 3)!',
    patchSummaryRu:
      'Экспедиция — единственная лиговая ветка, которую не затронул нерф очков Атласа за босса (по-прежнему 6 очков вместо 3). В Grand Expeditions (Sloughed Gully) убрана коллизия объектов Dormant Burrower, мешавшая проходу. В Trial of the Sekhemas босс Rattlecage при первой победе теперь даёт Uncut Spirit Gem, но урон по Ward теперь снимает Честь (Honour).',
    strategyAdviceRu:
      'Дерево Экспедиции быстрее всего в игре выходит на полную мощность (+6 очков за босса), а Sloughed Gully фармится без застреваний — отличный выбор на первые дни лиги для Logbooks и вендор-крафта новых баз 5–6 Актов (мечей и кинжалов). В Sekhemas билдам на Ward (Witch Hunter) нужно менять защиту.',
    atlasSetupRu:
      'Закрывайте босса Экспедиции рано ради полных +6 очков в профильное дерево, затем масштабируйте взрывчатку и Logbooks.',
    riskOrCaveatRu:
      'В Trial of the Sekhemas весь урон, попавший в Ward, теперь засчитывается как потеря Honour — старые Ward-билды теряют там эффективность.',
    rawLines: [
      'Defeating League Pinnacle Bosses now award 3 Atlas Passive Points from their relevant Atlas Passive Tree (previously 6), Expedition is not affected by this change.',
      'The collision on the Dormant Burrower objects in Grand Expeditions has been removed so that they no longer block access to other parts of the area in the Sloughed Gully.',
      'Rattlecage, the Earthbreaker in the Trial of the Sekhemas now drops an Uncut Spirit Gem when first defeated.',
      'In the Trial of the Sekhemas, damage dealt to Ward now causes Honour loss.',
    ],
  },
  {
    id: 'farm-beacon-reliquary',
    titleRu: 'Corrupted Precursor Beacon и Twilight Reliquary',
    subtitleEn: 'Unique Hunting & Guaranteed of Unmaking',
    focus: 'crafting-currency',
    focusLabelRu: 'Уники и Базы',
    polarity: 'buff',
    lootTypeRu: '2259 Foil-уников, 48 уников Маяка, Мечи/Кинжалы/Ловушки «of Unmaking»',
    keyChangeBadge: '+2259 Foil в Reliquary · +48 уников в Beacon · «of Unmaking» 35–40%',
    metaComparison055Ru:
      'На фоне тотальной чистки шанса крита с дерева и самоцветов 0.5.5, гарантированный крит-мод «of Unmaking» и 48 новых уников делают Маяк в 1.0.0 золотой жилой.',
    patchSummaryRu:
      'Огромное расширение пула эндгейм-сундуков: в Twilight Reliquary добавлено 2259 новых фойловых (foiled) вариантов уникальных предметов, а Corrupted Precursor Beacon получил 48 новых уникальных наград, а также мечи, кинжалы и ловушки. Кроме того, все типы оружия в Beacon получили доступ к гарантированному моду «of Unmaking» (теперь 35–40% крита вместо 35–38%).',
    strategyAdviceRu:
      'В 1.0.0 каждый процент локального и глобального крита на вес золота, поэтому фарм Corrupted Precursor Beacon за новыми мечами Дуэлянта и кинжалами Тени с гарантированным «of Unmaking» (35–40% крита) становится одной из самых маржинальных ниш.',
    atlasSetupRu:
      'Собирайте ключи/проходки в Twilight Reliquary и фармите Corrupted Precursor Beacon с фокусом на новые базы оружия.',
    relatedEntities: ['Headhunter', 'The Adorned', 'Windripper', 'Abyssus'],
    rawLines: [
      'Added 2259 more foiled Unique Item options that the Twilight Reliquary can yield.',
      'Added 48 new Unique item reward options to the Corrupted Precursor Beacon.',
      'Added Swords, Daggers and Traps as reward options for the Corrupted Precursor Beacon. Additionally all Weapon types have access to "of Unmaking" guaranteed modifier.',
      'The "of Unmaking" Modifier now grants 35-40% increased Critical Hit Chance (previously 35-38%).',
    ],
  },
];
