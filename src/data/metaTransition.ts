import type { MetaShiftPivotEntry, MetaTargetNerfEntry } from '../types/patch';

export const META_TARGET_NERFS: MetaTargetNerfEntry[] = [
  {
    id: 'target-rite-of-passage-cat',
    name: 'Rite of Passage',
    ruTitle: 'Rite of Passage (Чарм Кота / Spirit Of The Cat) и все 9 духов',
    group: 'items',
    groupLabelRu: 'Ключевой уник-чарм 0.5/0.5.5',
    severityLabelRu: 'Жёсткий таргет-нерф',
    era055ContextRu:
      'Главный chase-чарм лиг 0.5 (Runes of Aldur) и 0.5.5 (Forbidden Rites): Spirit Of The Cat давал 100% increased Crit Chance, 30% Skill Speed, 15% Movement Speed и 60% Evasion на 10–20 сек, а с Pragmatism висел постоянно без траты зарядов.',
    nerfIn100Ru:
      'Spirit Of The Cat урезан более чем втрое по атаке и скорости: 30% Crit Chance (было 100%), 10% Skill Speed (было 30%), 5% Movement Speed (было 15%), 60% Evasion сохранён + периодический призыв духовных котов по целям с Low Life. Одновременно переработаны все остальные 8 духов, лимит чармов вырос до 6, а Pragmatism больше не отменяет расход зарядов.',
    replacementOrFixRu:
      'Кот больше не закрывает кап крита в одиночку. Присмотритесь к Spirit Of The Stag (+3% макс. эл. резистов, 10% Skill Speed, 5% MS, 20% Extra Lightning), Spirit Of The Wolf (10% Skill Speed, 5% MS, 10% Armour Break) или Spirit Of The Boar (+20% Extra Phys, +50% Bleed, -8% урона). Поддержка Bounty теперь стабильно кормит зарядами чармы, а Rune of Liberation в оружии даёт +1 слот чарма.',
    relatedEntities: [
      'Rite of Passage',
      'Spirit Of The Cat',
      'Spirit Of The Stag',
      'Spirit Of The Wolf',
      'Spirit Of The Boar',
      'Pragmatism',
      'Rune of Liberation',
    ],
    linkedBuildId: 'crit-builds',
  },
  {
    id: 'target-headhunter',
    name: 'Headhunter',
    ruTitle: 'Headhunter (ХХ) — урезка статов и ваал-рулетка модов',
    group: 'items',
    groupLabelRu: 'Культовый пояс 0.5/0.5.5',
    severityLabelRu: 'Умеренный нерф + реворк',
    era055ContextRu:
      'Безоговорочный топ-пояс эндгейм-спидфарма 0.5/0.5.5: давал +20–40 Strength/Dexterity и воровал ауры/моды редких монстров без вмешательства в механику кражи.',
    nerfIn100Ru:
      'Бонусы к силе и ловкости урезаны вдвое: +10–20 Strength и +10–20 Dexterity (было +20–40; существующие пояса можно ухудшить Divine Orb). Кроме того, осквернение (Corrupting) Headhunter теперь может повесить особое Ваал-зачарование, которое принудительно заменяет один конкретный украденный редкий мод на другой фиксированный мод.',
    replacementOrFixRu:
      'Как пояс для сверхбыстрого маппинга Headhunter по-прежнему актуален, особенно под новые замки Завоевателей и паки Азмери. Но атрибут-стакерам теперь не хватает ~20–40 статов с пояса, а на трейде нужно внимательно проверять Ваал-инчант перед покупкой осквернённого ХХ. Альтернативы под конкретные билды — Meginord\'s Girdle (реворк на Glory и Rage) или редкий пояс с новым префиксом на +0.56–0.62 зарядов флаконов/сек.',
    relatedEntities: ['Headhunter', "Meginord's Girdle", "Ryslatha's Coil"],
    linkedBuildId: 'bow-spear',
  },
  {
    id: 'target-aldur-runes',
    name: 'Legacy of Hoghunt',
    ruTitle: 'Руны 0.5 Aldur\'s Legacy и запрет в Татуировках Martial Artist',
    group: 'items',
    groupLabelRu: 'Наследие лиги 0.5 Runes of Aldur',
    severityLabelRu: 'Массовый нерф + привязка',
    era055ContextRu:
      'Лига 0.5 принесла имбалансные Legacy-руны: Legacy of Kingsguard, +5% базы крита с Legacy of Hoghunt, полный иммунитет к замедлениям от Legacy of Wanderlust, +1 слот чарма и 1 заряд/сек с Legacy of Elevore, а также их массовую вставку в Martial Artist Runic Meridian Tattoos.',
    nerfIn100Ru:
      'Все Aldur\'s Legacy Runes стали Socket-Bound и полностью запрещены в Runic Meridian Tattoos (доступна команда /reclaimsocketboundtattooedrunes). Legacy of Kingsguard отключена; Legacy of Hoghunt порезана с +5% до +3% крита; Legacy of Wanderlust даёт 66% reduced Slow Potency вместо иммунитета; Legacy of Elevore лишилась +1 слота и регена зарядов (теперь триггерит случайный чарм при Deflect); Runeseeker\'s Call 65% (было 75%), The Unleashed 20% (было 25%).',
    replacementOrFixRu:
      'Взамен обычные базовые руны усилены в 1.5–2 раза: Iron Rune даёт 25–60% Spell Damage в жезле/посохе (было 20–35%), Desert/Glacial/Storm Runes удвоены до 12–18% Extra Ele Damage, Body/Mind Runes подняты до 5–8% лича, а новая Rune of Liberation даёт +1 слот чарма в оружии.',
    relatedEntities: [
      'Legacy of Hoghunt',
      'Legacy of Kingsguard',
      'Legacy of Wanderlust',
      'Legacy of Elevore',
      'Rune of Liberation',
      'Iron Rune',
    ],
    linkedBuildId: 'melee-slam',
  },
  {
    id: 'target-pragmatism',
    name: 'Pragmatism',
    ruTitle: 'Pragmatism — удаление «бесплатных» чармов без расхода зарядов',
    group: 'items',
    groupLabelRu: 'Связка под Rite of Passage 0.5/0.5.5',
    severityLabelRu: 'Полный реворк',
    era055ContextRu:
      'В паре с Rite of Passage позволял чармам срабатывать с нулевым расходом зарядов («Charms use no Charges»), обеспечивая 100% аптайм Spirit Of The Cat на любом боссе и карте.',
    nerfIn100Ru:
      'Свойство «Charms use no Charges» полностью удалено. Теперь Pragmatism запрещает использовать чармы («Charms cannot be used»), перенесён на базу Maji Platemail (+17% Chaos Res вместо -17%), получил +1–3 Charm Slots и дарует постоянные бонусы Wildwood Empowerment на основе экипированных чармов (с уникальными эффектами для уник-чармов).',
    replacementOrFixRu:
      'Старая схема бесконечного авто-прока Rite of Passage умерла. Заряды чармов в 1.0.0 разгоняются через обновлённый Bounty (+5 зарядов сразу и +10 через 4 сек), пояса с +1–2 слотами (лимит игрока — 6) и Weapon Rune of Liberation.',
    relatedEntities: ['Pragmatism', 'Rite of Passage', 'Rune of Liberation'],
    linkedBuildId: 'crit-builds',
  },
  {
    id: 'target-adorned-jewels',
    name: 'The Adorned',
    ruTitle: 'The Adorned, Against the Darkness и удаление сокетов на магистралях',
    group: 'items',
    groupLabelRu: 'Джевел-скейлинг 0.5/0.5.5',
    severityLabelRu: 'Сильный нерф потолка',
    era055ContextRu:
      'Эндгейм-персонажи 0.5/0.5.5 строили всё дерево вокруг магистральных Jewel Sockets, стакали The Adorned (до 150% Magic / 75% Rare), Against the Darkness (+8–12 Spirit за нод) и радиусные Ancient Potent Liquid Melancholy.',
    nerfIn100Ru:
      'Все Jewel Sockets убраны с главных магистралей атрибутов (всего осталось 63 сокета за ключевыми нодами; команда /reclaimjewels). Радиус всех радиусных самоцветов уменьшен на 30%. The Adorned сжат до 13–127% (Magic) и 3–29% (Rare, было 0–75%). Against the Darkness порезан с +8–12 до +6–8 Spirit, а шанс крита и скорость конкретного оружия полностью удалены с самоцветов.',
    replacementOrFixRu:
      'Обычный редкий крит-джевел больше не даёт Crit Chance — вместо него ищите универсальный Crit Damage Bonus и урон состояний от критов, либо новые 16 модификаторов и 14 Time-Lost модов под Дуэлянта, Тени и Воина.',
    relatedEntities: ['The Adorned', 'Against the Darkness', 'Liquid Melancholy'],
    linkedBuildId: 'crit-builds',
  },
  {
    id: 'target-spirit-sceptres',
    name: 'Sacred Flame',
    ruTitle: 'Sacred Flame, Guiding Palm (трио) и Palm of the Dreamer',
    group: 'items',
    groupLabelRu: 'Скипетры на Дух 0.5/0.5.5',
    severityLabelRu: 'Нерф Spirit на 50–100%',
    era055ContextRu:
      'Скипетры давали огромный пул Spirit и ауры/триггеры для призывателей, аурастакеров и гибридных Tactician/Cast-on билдов.',
    nerfIn100Ru:
      'Sacred Flame и все три версии Guiding Palm (Eye / Heart / Mind) получили модификатор 50% reduced Spirit. Palm of the Dreamer теперь имеет 100% reduced Spirit.',
    replacementOrFixRu:
      'Дешёвый разгон десятков миньонов или 4+ persistent-аур через уникальный скипетр закрыт. Для миньонов переходим на редкие скипетры с плоским Spirit и +уровнями, либо на переработанного Infernalist (Loyal Pack / Covenant of K\'Tash) и снижение цены слабых Спектров до 35%.',
    relatedEntities: [
      'Sacred Flame',
      'Guiding Palm of the Eye',
      'Guiding Palm of the Heart',
      'Guiding Palm of the Mind',
      'Palm of the Dreamer',
    ],
    linkedBuildId: 'minion-totem',
  },
  {
    id: 'target-rathpith-caster-weapons',
    name: 'Rathpith Globe',
    ruTitle: 'Rathpith Globe и +Gem Levels на Жезлах, Посохах и Фокусах',
    group: 'items',
    groupLabelRu: 'Экипировка кастеров 0.5/0.5.5',
    severityLabelRu: 'Сильный нерф',
    era055ContextRu:
      'Мета-кастеры 0.5.5 (Blood Mage / Spark / CoC) разгоняли крит и базовый урон через 3% Spell Crit за 100 HP с Rathpith Globe и суффиксы +4/+5/+7 к уровням камней чар.',
    nerfIn100Ru:
      'Rathpith Globe режет Spell Crit за 100 HP в 3 раза (с 3% до 1%; урон чар чуть поднят с 6% до 7%). На оружии +All Spell Gems снижено до +3 (Жезлы, было +4) и +1 (Фокусы, было +2), теговые уровни — до +4/+5, причём все +уровни перенесены из суффиксов в префиксы (конкуренция со Spell Damage, который переведён в «more»). Cast Speed на бижутерии снижен до 21–24%.',
    replacementOrFixRu:
      'Стакинг +уровней и Spell Crit через Rathpith уступает место новым «more» префиксам на оружии, без-КД ротациям (Flameblast, Eye of Winter, Snap) и усиленным стихийным рунам (12–18% Extra Damage, 25–60% Spell Damage).',
    relatedEntities: ['Rathpith Globe', 'Dueling Wand', 'Seed of Cataclysm'],
    linkedBuildId: 'elemental-caster',
  },
  {
    id: 'target-gemling-legionnaire',
    name: 'Gemling Legionnaire',
    ruTitle: 'Gemling Legionnaire (~33.6% меты 0.5/0.5.5)',
    group: 'builds',
    groupLabelRu: 'Топ-1 Восхождение 0.5.5',
    severityLabelRu: 'Тотальная урезка качества',
    era055ContextRu:
      'Абсолютный лидер ладдера 0.5/0.5.5 (~33.6%): Advanced Thaumaturgy разгоняло бонусное качество на десятках камней — +4 снаряда на Spark, -20% шанса траты зарядов, +300% оглушения, +4м радиуса, 100% CDR Snap, +20% крита в Cast on Critical.',
    nerfIn100Ru:
      'В 1.0.0 переработаны бонусные эффекты качества для ~45 умений в Advanced Thaumaturgy: урезаны почти все мультипликаторы скорости, радиуса, не-расхода зарядов (20%→10%), количества снарядов (Spark +4→+3), Cast on Critical (+20%→+10% крита) и Ember Fusillade (-25% урона). При этом общий хардкап качества предметов вырос до 50% (пассивка Гемлинга даёт сверх капа).',
    replacementOrFixRu:
      'Гемлинг остаётся играбельным универсалом с 50%+ качеством экипировки, но больше не даёт сломанных порогов на каждом умении. Для арбалетов и гранат выгоднее уйти в Tactician (двойной Glory + безлимитные знамёна) или нового Дуэлянта; для крита — в Assassin.',
    relatedEntities: ['Gemling Legionnaire', 'Advanced Thaumaturgy', 'Spark', 'Cast on Critical'],
    linkedBuildId: 'crit-builds',
  },
  {
    id: 'target-witch-hunter',
    name: 'Witch Hunter',
    ruTitle: 'Witch Hunter (Sorcery Ward + Trial of the Sekhemas)',
    group: 'builds',
    groupLabelRu: 'Защитная мета 0.5/0.5.5',
    severityLabelRu: 'Критичный нерф капа',
    era055ContextRu:
      'Армор/эвейжн скейлинг позволял набирать до 32 000 стихийного барьера Sorcery Ward, практически игнорируя стихийный урон на картах и в Sekhemas.',
    nerfIn100Ru:
      'Sorcery Ward от Obsessive Rituals урезан с 32 000 до жёсткого потолка в 5 000 (30% от Armour+Evasion). Вдобавок в Trial of the Sekhemas любой урон по Ward теперь напрямую снимает Honour.',
    replacementOrFixRu:
      'Билдам через чистое стаканье Ward на 30k+ пришёл конец. В Секемах полагайтесь на уклонение, Deflection и блок, либо пересаживайтесь на Warbringer (урон через блок 15%, 30% в тотем) и Tactician.',
    relatedEntities: ['Witch Hunter', 'Sorcery Ward', 'Warbringer', 'Tactician'],
    linkedBuildId: 'crossbow-grenade',
  },
  {
    id: 'target-martial-artist',
    name: 'Martial Artist',
    ruTitle: 'Martial Artist (Hollow Form, Fist of Stone и Татуировки)',
    group: 'builds',
    groupLabelRu: 'Топ-мили и CoC-монах 0.5/0.5.5',
    severityLabelRu: 'Тройной таргет-нерф',
    era055ContextRu:
      '«Giga Bonk» Whirling Assault / Falling Thunder через перчатки Fist of Stone (+3% базы крита, 32% AoE, статы за каждый уровень), Hollow Form и Runic Meridian Tattoos с Aldur-рунами.',
    nerfIn100Ru:
      '1) Hollow Form теперь запрещает получать Power Charges. 2) Перчатки Fist of Stone порезаны по всем фронтам: +2% крита (было +3%), 22% AoE (было 32%), 33% ES Recharge (было 55%), скейлинг стал за каждые 2 уровня вместо 1. 3) Aldur\'s Legacy Runes запрещены в Runic Meridian Tattoos. 4) Whirling Assault получил 1.5с Added Attack Time и потерял скейл AoE.',
    replacementOrFixRu:
      'Внутри Монаха наверх поднимаются баффнутые Invoker (+15% Extra Cold/Lightning, 50% more Ele в Unbound Avatar, атакующий Elemental Expression) и Acolyte of Chayula (новый компаньон Keeper of the Flame, 4 выбора Unravelling под любой эл. статус, +20% Phys as Chaos).',
    relatedEntities: [
      'Martial Artist',
      'Hollow Form',
      'Fist of Stone',
      'Whirling Assault',
      'Invoker',
      'Acolyte of Chayula',
    ],
    linkedBuildId: 'melee-slam',
  },
  {
    id: 'target-coc-spark-bloodmage',
    name: 'Cast on Critical',
    ruTitle: 'CoC Spark, Blood Mage и глобальный крит-потолок',
    group: 'builds',
    groupLabelRu: 'Крит-кастеры 0.5/0.5.5',
    severityLabelRu: 'Комплексный нерф',
    era055ContextRu:
      'Безотказные сетапы Cast on Critical + Spark / Comet на Blood Mage (Gore Spike + Rathpith) или Инвокере с 100% критом через дерево, самоцветы, Critical Weakness (+20% base crit) и скрытый оверкап генерации энергии.',
    nerfIn100Ru:
      'Удалён почти весь Crit Chance с Древа и самоцветов; Critical Weakness даёт +1% итогового крита до 10 стаков; удалены камни Pinpoint Critical и Inexorable Critical; Cast on Critical потерял скрытый множитель энергии (плюс кап генерации 100% Monster Power); Spark бьёт одну цель не чаще раза в 1 сек (было 0.66с); у Blood Mage удалён Gore Spike (переработан Blood Barbs в Exsanguinate и добавлен Dominate).',
    replacementOrFixRu:
      'Чистый CoC-спам проседает. Переходите на ручной/триггерный цикл без-КД чар (Flameblast, Eye of Winter, Snap), усиленный Incinerate (урон ×3.5), The Assassin (Shadow) или не-критовый Elemental/Chaos DoT.',
    relatedEntities: [
      'Cast on Critical',
      'Spark',
      'Blood Mage',
      'Gore Spike',
      'Critical Weakness',
      'Rathpith Globe',
    ],
    linkedBuildId: 'crit-builds',
  },
  {
    id: 'target-spectres-silverfist',
    name: 'Bind Spectre',
    ruTitle: 'Spectres & Tamed Beasts (Mighty Silverfist и кастер-спектры)',
    group: 'builds',
    groupLabelRu: 'Спектроводы и Звери 0.5/0.5.5',
    severityLabelRu: 'Багфикс −55%..−70% урона',
    era055ContextRu:
      'Приручённый Mighty Silverfist (25% базы крита + крит-бонус) и спектры вроде Powered Zealots разгонялись дешёвым плоским добавленным уроном из-за бага формулы базы.',
    nerfIn100Ru:
      'Унификация расчётов отняла у Спектров и Зверей ~55% урона чар и плоского добавленного урона на 20 ур. (и ~70% на 30 ур.). Базовый крит Mighty Silverfist, Zekoa и Quadrilla Sergeant снижен с 25% до 15% без бонуса крит-урона (хотя топовым физ-зверям докинули +100–363% added attack scaling, частично смягчив удар для Silverfist). Тотемы же теперь тратят вашу ману и делят с вами КД/заряды.',
    replacementOrFixRu:
      'Спектры с плоским уроном и чарами просели. Пересаживайтесь на баффнутого Infernalist (2 дополнительные гончие Loyal Pack, возрождающийся Demon Magus для сокетнутых чар, Covenant of K\'Tash), Umbilicus Immortalis (неумирающие Undead-миньоны + передача Life Flask) или 2 новых уникальных зверей Spirit Walker.',
    relatedEntities: [
      'Bind Spectre',
      'Mighty Silverfist',
      'Infernalist',
      'Loyal Pack',
      'Demon Magus',
      'Umbilicus Immortalis',
    ],
    linkedBuildId: 'minion-totem',
  },
  {
    id: 'target-bows-spears-fissures',
    name: 'Twister',
    ruTitle: 'Twister, Ice Shot + Snipe, Molten Fissures и Stormblast/Galvanic swap',
    group: 'builds',
    groupLabelRu: 'Спид-клир 0.5/0.5.5',
    severityLabelRu: 'Ребаланс / частичный нерф',
    era055ContextRu:
      'Twister и Rake доминировали на копьях; Ice Shot + Snipe (3067% Icy Blast + бонус по уникальным) шотал боссов; Volcanic Fissure / Forge Hammer с афтершоками каждые 0.2с; Galvanic Shards чистил карты с 5 тира.',
    nerfIn100Ru:
      'Twister порезан по урону (65–171% вместо 80–232%) и частоте хитов (раз в 1с вместо 0.66с), Rake лишился 100% more Bleed. Shards в Ice Shot зафиксированы на 7 (не масштабируются), Snipe Icy Blast снижен (484–2337%, убран бонус по Unique). Molten Fissures бьют раз в 0.5с (было 0.2с) с −70% урона афтершоков. Galvanic Shards переименован в Shockburst Shards (9 тир, больше не цепляется и не шокает).',
    replacementOrFixRu:
      'Копья всё ещё быстрые (штраф хода 50% вместо 70%), а в луках рвутся вверх Gas Arrow (876% + Necrotic Poison) и Spiral Volley (+60% more за Frenzy Charge). На арбалетах просто поменяйте комбинацию на новый Galvanic Rounds (бывш. Shockburst Rounds, 30–190% + 2 цепи) → Stormblast Bolts (632% + 30% от детонатора).',
    relatedEntities: [
      'Twister',
      'Ice Shot',
      'Snipe',
      'Volcanic Fissure',
      'Galvanic Shards',
      'Galvanic Rounds',
    ],
    linkedBuildId: 'bow-spear',
  },
];

export const META_SHIFT_PIVOTS: MetaShiftPivotEntry[] = [
  {
    id: 'pivot-duelist-swords',
    titleRu: 'Дуэлянт на мечах: Cyclone / Perforate / Eviscerate',
    subtitleEn: 'The Knight & The Master at Arms · 40+ новых баз мечей',
    kind: 'new-class',
    kindLabelRu: 'Новый класс 1.0.0',
    migratesFromRu: 'С пиковых 0.5.5 билдов Whirling Assault Martial Artist и Twister Spear',
    whyStrongIn100Ru:
      '140 новых пассивок на дереве, 23 свежих умения, перенесённый к Дуэлянту Dance with Death (тяжёлый стан с Parry) и доступ к мечам «of Unmaking» (35–40% крита) из Corrupted Beacon. Cyclone решает проблему мобильного клира без штрафной анимации.',
    coreMechanicsRu:
      'Комбинации парирования (Parry теперь скейлится 1–20 ур.), удвоенное Кровотечение (30% физ. урона в сек на 8 сек) и ноды на мечи/стойки.',
    keyEntities: ['The Duelist', 'The Knight', 'The Master at Arms', 'Cyclone', 'Perforate', 'Dance with Death'],
    linkedBuildId: 'duelist-shadow',
  },
  {
    id: 'pivot-shadow-assassin-traps',
    titleRu: 'Тень (Assassin / Infiltrator): Blade Vortex, Ловушки и Новые криты',
    subtitleEn: 'Daggers, Traps & Embrace the Night',
    kind: 'new-class',
    kindLabelRu: 'Новый класс 1.0.0',
    migratesFromRu: 'Со старых крит-билдов через самоцветы, Gemling CoC и Ice Shot',
    whyStrongIn100Ru:
      'На фоне зачистки крита по всему дереву именно ветка Тени получает 166 новых нодов, 20+ баз кинжалов и 20+ баз ловушек. Для защиты можно уйти в Keystone Embrace the Night (щит Nightguard за отказ от Spirit), а для урона — в Blade Vortex, Fire Trap или Viper Strike.',
    coreMechanicsRu:
      'Ловушки и кинжалы «of Unmaking» из Corrupted Beacon, синергия с Poison 4 сек и Necrotic Poison (не сжигает лимит стаков).',
    keyEntities: [
      'The Shadow',
      'The Assassin',
      'The Infiltrator',
      'Blade Vortex',
      'Fire Trap',
      'Embrace the Night',
    ],
    linkedBuildId: 'duelist-shadow',
  },
  {
    id: 'pivot-crossbow-galvanic-grenade',
    titleRu: 'Арбалеты + Гранаты: фоновая перезарядка и Galvanic Rounds',
    subtitleEn: 'Tactician / Mercenary · Trarthan Ingenuity',
    kind: 'replacement',
    kindLabelRu: 'Прямая замена 0.5.5',
    migratesFromRu: 'С понерфленных Witch Hunter Ward, старых Galvanic Shards и Gemling',
    whyStrongIn100Ru:
      'Боеприпасы больше не сбрасывают перезарядку при переключении навыков и тратят ману при выстреле, Rapid Shot больше не перегревается, а Galvanic Rounds (бывший Shockburst Rounds) получил ×5 к урону и 2 цепи молнии с тира 5, идеально взрывая обновлённый Stormblast Bolts (до 632%).',
    coreMechanicsRu:
      'Новый бараж гранат по 1 КД (Gas Grenade до 6 зарядов и 779% облака), Tactician с двойным Glory и безлимитными знамёнами, либо любой класс через Keystone Trarthan Ingenuity (гранаты за 10 зарядов мана-флакона).',
    keyEntities: ['Galvanic Rounds', 'Stormblast Bolts', 'Gas Grenade', 'Rapid Shot', 'Tactician', 'Trarthan Ingenuity'],
    linkedBuildId: 'crossbow-grenade',
  },
  {
    id: 'pivot-chaos-dot-decay',
    titleRu: 'Хаос-DoT через Decay: Essence Drain + Soul Extraction',
    subtitleEn: 'Lich / Blood Mage / Shadow · Withering Disintegration',
    kind: 'buffed-meta',
    kindLabelRu: 'Восходящий архетип',
    migratesFromRu: 'Со старого медленного ED/Contagion и порезанных Спектров',
    whyStrongIn100Ru:
      'Essence Drain получил мощный лейтгейм-скейлинг (2368 vs 1955 DPS на 30 ур.) и сам накладывает Decay наряду с Contagion и Profane Ritual. Новое умение Soul Extraction взрывает врагов, срывая стаки Decay, а 12 новых нодов Decay на дереве + реворкнутый Decaying Hex закрывают потолок по боссам.',
    coreMechanicsRu:
      'Для хит-версий хаоса открыт Keystone Withering Disintegration (Withered усиливает Chaos Hit, но отключает ваш DoT); для чистого DoT — Derange (+30% more non-ailment DoT) и Withering Touch без штрафа урона.',
    keyEntities: ['Essence Drain', 'Contagion', 'Soul Extraction', 'Decaying Hex', 'Withering Disintegration'],
    linkedBuildId: 'chaos-dot',
  },
  {
    id: 'pivot-bow-hybrids-arcane-archery',
    titleRu: 'Луки 1.0.0: Gas Arrow, Spiral Volley и гибрид Лук+Жезл',
    subtitleEn: 'Pathfinder / Deadeye · Arcane Archery Keystone',
    kind: 'replacement',
    kindLabelRu: 'Прямая замена 0.5.5',
    migratesFromRu: 'С понерфленного Snipe босс-ваншота и 0.5.5 Ice Shot Shards',
    whyStrongIn100Ru:
      'Gas Arrow вырос по взрыву с 281% до 876% и накладывает Necrotic Poison, Spiral Volley даёт +60% more урона за Frenzy Charge (было 30%), Pathfinder ускорен в движении при стрельбе (-40% штрафа), а Keystone Arcane Archery разрешает носить Жезл (Wand) одновременно с Луком (при 50% штрафе к бонусам жезла).',
    coreMechanicsRu:
      'Sniper\'s Mark теперь даёт сразу 2/3 Frenzy Charge с редких и уникальных боссов, что идеально кормит обновлённый Spiral Volley, а 35 новых нодов флаконов ×2–2.5 решают ману/выживаемость на боссах.',
    keyEntities: ['Gas Arrow', 'Spiral Volley', 'Arcane Archery', 'Pathfinder', "Sniper's Mark"],
    linkedBuildId: 'bow-spear',
  },
  {
    id: 'pivot-nocd-elemental-casters',
    titleRu: 'Стихийные кастеры без КД: Incinerate, Flameblast и Eye of Winter',
    subtitleEn: 'Invoker / Infernalist / Sorceress · Auto-Infusions',
    kind: 'replacement',
    kindLabelRu: 'Прямая замена 0.5.5',
    migratesFromRu: 'С понерфленных CoC Spark, +Gem Levels стака и Frost Wall спама',
    whyStrongIn100Ru:
      'Flameblast, Eye of Winter, Snap и Lightning Conduit лишились кулдаунов; Incinerate вырос в 3.5 раза (до 201.4/сек); Infusions от Frost Bomb, Living Bomb и Orb of Storms теперь собираются автоматически с любой дистанции; а Exposure базово снимает −30% резистов (было −20%).',
    coreMechanicsRu:
      'Вместо +7/+5 к уровням умений на пушках ставьте фокус на новые «more» префиксы, усиленные стихийные руны (до +18% Extra Ele Damage и +60% Spell Damage) и Reworked Unique Pandemonius (инверсия резистов по Frozen целям).',
    keyEntities: ['Incinerate', 'Flameblast', 'Eye of Winter', 'Snap', 'Pandemonius', 'Invoker'],
    linkedBuildId: 'elemental-caster',
  },
  {
    id: 'pivot-bleed-poison-ailments',
    titleRu: 'ДоТ-атаки 1.0.0: Bleed ×2 (30%/сек) и Necrotic Poison + Impale',
    subtitleEn: 'Knight / Assassin / Ritualist · Pure Brutality',
    kind: 'buffed-meta',
    kindLabelRu: 'Восходящий архетип',
    migratesFromRu: 'С дешёвых веток Bleed/Poison на древе (удалены в 1.0.0)',
    whyStrongIn100Ru:
      'GGG убрали проходные чекбоксы шанса кровотечения/яда с дерева и самоцветов, но удвоили базу Bleed (с 15% до 30% физ. урона в сек на 8 сек), удвоили базу Poison (4 сек), ввели Necrotic Poison (вне общего лимита стаков) и сделали так, что извлечение Impale по отравленной цели вызывает AoE-взрыв.',
    coreMechanicsRu:
      'Brutality I/II больше не режут стихийный урон в ноль (дают 25–30% Extra Phys при 50% less Ele, не трогая Chaos), что открывает гибридные физ+хаос/яд и физ+блид связки через новые саппорты Dismember, Bloodthirst и Herald of Plague.',
    keyEntities: ['Necrotic Poison', 'Brutality II', 'Herald of Plague', 'Herald of Blood', 'Plague Bearer'],
    linkedBuildId: 'bleed-poison',
  },
  {
    id: 'pivot-slams-warbringer-titan',
    titleRu: 'Двуручные Булавы и Слэмы: Titan (35% Surpassing) и Warbringer',
    subtitleEn: 'Added Attack Time & Ancestral Spirits',
    kind: 'replacement',
    kindLabelRu: 'Прямая замена 0.5.5',
    migratesFromRu: 'С однообразного спама Molten Fissures (-70% урона афтершоков)',
    whyStrongIn100Ru:
      'У булав убраны фиксированные штрафы скорости в пользу Added Attack Time (двуручные булавы стали ощутимо быстрее). Boneshatter даёт до 3 Endurance Charges при оглушении боссов, Earthshatter до 9 шипов и шаг вперёд, Titan Earthbreaker даёт 35% Surpassing-шанса афтершока, а Warbringer получил 15% урона в блок и 30% отведения в тотем.',
    coreMechanicsRu:
      'Perfect Strike и Supercharged Slam теперь заряжаются на ходу, а с Crown/Plated Mace (20–25% имплисит афтершоков) и реворкнутым Tidebreaker (Anchor Drop) слэмы отрываются от нерфа фиссур.',
    keyEntities: ['Sunder', 'Boneshatter', 'Earthshatter', 'Titan', 'Warbringer', 'Tidebreaker'],
    linkedBuildId: 'melee-slam',
  },
  {
    id: 'pivot-infernalist-minions',
    titleRu: 'Infernalist (Стая гончих + Demon Magus) и Skeleton-ядро',
    subtitleEn: 'Loyal Pack, Vassal of K\'Tash & Umbilicus Immortalis',
    kind: 'replacement',
    kindLabelRu: 'Прямая замена 0.5.5',
    migratesFromRu: 'С понерфленных Спектров (-55%/-70% урона) и Sacred Flame стака',
    whyStrongIn100Ru:
      'Пока Спектры и Звери теряют багованный плоский урон, Infernalist получил +2 дополнительных гончих (Loyal Pack), воскрешаемого Demon Magus для авто-каста сокетнутых чар, а также мощный командный аура-бафф Covenant of K\'Tash (+Minion Damage и ES на килле). Усилены и основные скелеты (Brute, Frost Mage, Snipers).',
    coreMechanicsRu:
      'Реворк пояса Umbilicus Immortalis делает Undead-миньонов буквально неубиваемыми («Undead Minions Cannot be Killed») и делит с ними ваш Life Flask (получившим 2–2.5× баффы дерева).',
    keyEntities: ['Infernalist', 'Loyal Pack', 'Demon Magus', 'Skeletal Brute', 'Umbilicus Immortalis'],
    linkedBuildId: 'minion-totem',
  },
  {
    id: 'pivot-charm-cat-alternatives',
    titleRu: 'Чем заменить «Чарм Кота» и старые чарм-сетапы в 1.0.0',
    subtitleEn: '6 Charm Slots · Stag / Wolf / Boar · Rune of Liberation',
    kind: 'replacement',
    kindLabelRu: 'Замена экипировки 0.5.5',
    migratesFromRu: 'Со связки Rite of Passage (Cat) + Pragmatism + Legacy of Elevore',
    whyStrongIn100Ru:
      'Лимит слотов чармов у игрока увеличен вдвое — с 3 до 6. Даже при снижении имплисита на поясах (+1–2 слота), вы набираете слоты через новую Rune of Liberation (+1 слот в оружии) и заправляете их реворкнутым Bounty (+5/+10 зарядов за убийство).',
    coreMechanicsRu:
      'Для скорости и резистов берите Spirit Of The Stag (+3% макс. эл. резистов, 10% Skill Speed, 5% MS, 20% Extra Lightning) или Spirit Of The Wolf (10% Skill Speed, 5% MS, Armour Break); для физ-дота — Spirit Of The Boar; для ES/Cold — Spirit Of The Owl.',
    keyEntities: [
      'Rite of Passage',
      'Spirit Of The Stag',
      'Spirit Of The Wolf',
      'Spirit Of The Boar',
      'Rune of Liberation',
      'Bounty',
    ],
    linkedBuildId: 'crit-builds',
  },
];
