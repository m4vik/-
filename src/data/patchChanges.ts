import type {
  BuildArchetypeMeta,
  PatchCategoryMeta,
  PatchChangeEntry,
  Poe2EntityRef,
} from '../types/patch';

export const PATCH_CATEGORIES: PatchCategoryMeta[] = [
  {
    id: 'classes-ascendancies',
    label: 'Классы и Восхождения',
    shortLabel: 'Классы',
    description:
      'Выход Дуэлянта (The Knight / Master at Arms) и Тени (Assassin / Infiltrator) с 52 умениями, а также ребаланс старых Восхождений: усиление Warbringer, Titan, Smith of Kitava и Pathfinder при нерфах Gemling, Witch Hunter и Blood Mage.',
    highlights: '2 новых класса · 4 Восхождения · 15+ обновлённых деревьев',
  },
  {
    id: 'combat-skills',
    label: 'Атаки и боевые умения',
    shortLabel: 'Атаки',
    description:
      'Переработка оружейных навыков: фоновая перезарядка и списание болтов при выстреле у арбалетов, перевод булав с жёсткого штрафа скорости на Added Attack Time, буст мобильности метательных копий (50% вместо 70%) и усиление Gas Arrow / Spiral Volley.',
    highlights: 'Луки · Арбалеты и гранаты · Копья · Булавы · Боевые посохи · Звери',
  },
  {
    id: 'spells-minions',
    label: 'Заклинания, миньоны и Дух',
    shortLabel: 'Заклинания',
    description:
      'Снятие кулдаунов у Flameblast, Eye of Winter, Snap и Lightning Conduit с автоподбором Инфузий, скейлинг Essence Drain до 30 ур. и новая механика Decay, нерф плоского урона Спектров на 55–70%, лимит Тотемов и ребаланс Cast on Critical / Знамён.',
    highlights: 'Стихийные чары · Хаос-DoT · Миньоны и Спектры · Дух и Вестники',
  },
  {
    id: 'support-gems',
    label: 'Камни поддержки и Lineage',
    shortLabel: 'Саппорты',
    description:
      'Более 55 новых обычных камней поддержки и 12 уникальных Lineage-саппортов, удаление устаревших камней (Volatility, Bleed I–IV, Poison I–III, Pinpoint Crit), единый Elemental Penetration, плюс баффы Brutality, Chain, Expanse и Decaying Hex.',
    highlights: '55+ новых саппортов · 12 Lineage · Чистка и объединение старых камней',
  },
  {
    id: 'mechanics-tree',
    label: 'Механики, Ailments и Древо',
    shortLabel: 'Механики',
    description:
      'Глобальная зачистка шанса крита на Древе и в Critical Weakness (+1% итогового крита), удвоение базового урона Bleed (30%), Poison 4 сек и Necrotic Poison, Opening Blows, Exposure -30%, 6 новых Keystones, 63 гнезда самоцветов и ×2–2.5 к нодам флаконов.',
    highlights: 'Крит · Кровотечение и Яд · 6 Keystones · 63 гнезда · Флаконы и 6 амулетов',
  },
  {
    id: 'items-uniques',
    label: 'Предметы, Уники и Крафт',
    shortLabel: 'Предметы',
    description:
      'Снижение +уровней чар на посохах/жезлах/фокусах и перевод их в префиксы, повышение хардкапа качества экипировки с 40% до 50%, бафф рун в 1.5–2 раза, реворк 40+ уников и 67 новых уников (Abyssus, Windripper, Seven-League Step).',
    highlights: 'Кап качества 50% · Нерф +Gem Levels · Руны · 67 новых и 40+ реворков уников',
  },
  {
    id: 'campaign-endgame',
    label: 'Кампания, Атлас и Лига 1.0.0',
    shortLabel: 'Эндгейм',
    description:
      'Акты 5–6 и удаление Интерлюдий, лига Conquerors of Wraeclast (крепости, замки и командиры Атласа), новый Атлас на 75 очков, нерф Tablet-скейла для Boss Fragments, мгновенные Delirium Splinters, правки Abyssal/Ritual Omens и Духов Азмери.',
    highlights: 'Акты 5–6 · Атлас 75 очков · Замки и командиры · Фарм-правки лиг',
  },
];

export const BUILD_ARCHETYPES: BuildArchetypeMeta[] = [
  {
    id: 'duelist-shadow',
    nameRu: 'Дуэлянт и Тень (Новые классы)',
    nameEn: 'Duelist & Shadow',
    verdictPolarity: 'new',
    headlineRu: '2 новых класса, 4 Восхождения и 50+ новых камней умений',
    takeawayRu:
      'В 1.0.0 дебютируют Duelist (Knight / Master at Arms) с мечами и контратаками и Shadow (Assassin / Infiltrator) с кинжалами, ловушками и механиками Тени.',
    featuredGems: ['Cyclone', 'Blade Vortex', 'Ethereal Knives', 'Fire Trap', 'Whirling Blades'],
  },
  {
    id: 'crossbow-grenade',
    nameRu: 'Арбалеты и Гранаты',
    nameEn: 'Crossbow & Grenades',
    verdictPolarity: 'buff',
    headlineRu: 'Перезарядка в фоне и система баража гранат',
    takeawayRu:
      'Болты продолжают перезаряжаться при смене умений, оплата тратится при выстреле, Rapid Shot больше не перегревается, а Gas Grenade получает до 6 зарядов и +20% урона.',
    featuredGems: ['Galvanic Rounds', 'Gas Grenade', 'Rapid Shot', 'Stormblast Bolts', 'Mortar Cannon'],
  },
  {
    id: 'chaos-dot',
    nameRu: 'Хаос-DoT и Распад (Decay)',
    nameEn: 'Chaos DoT & Decay',
    verdictPolarity: 'buff',
    headlineRu: 'Новая механика Decay и эндгейм-скейлинг Essence Drain',
    takeawayRu:
      'Essence Drain усиливается к 30 уровню (2368 vs 1955 Chaos DPS), Contagion и Profane Ritual накладывают Decay, а новое умение Soul Extraction снимает Decay ради взрывного урона.',
    featuredGems: ['Essence Drain', 'Contagion', 'Soul Extraction', 'Decaying Hex', 'Withering Touch'],
  },
  {
    id: 'elemental-caster',
    nameRu: 'Стихийные заклинатели',
    nameEn: 'Elemental Casters',
    verdictPolarity: 'rework',
    headlineRu: 'Убрали КД у топ-чар, но порезали +уровни камней на оружии',
    takeawayRu:
      'Flameblast, Eye of Winter, Snap и Lightning Conduit лишились кулдаунов, Инфузии собираются сами, Incinerate вырос в 3.5 раза. Взамен +уровни на посохах/жезлах снижены и стали префиксами, а Spark бьёт реже.',
    featuredGems: ['Incinerate', 'Arc', 'Flameblast', 'Eye of Winter', 'Spark'],
  },
  {
    id: 'crit-builds',
    nameRu: 'Крит-билды и Cast on Critical',
    nameEn: 'Crit & Triggers',
    verdictPolarity: 'nerf',
    headlineRu: 'Массовая зачистка шанса крита на дереве и самоцветах',
    takeawayRu:
      'GGG убрали почти весь шанс крита с пассивного дерева и самоцветов, перевели Critical Weakness на +1% итогового крита (макс. 10 стаков) и убрали скрытый множитель энергии в Cast on Critical.',
    featuredGems: ['Cast on Critical', 'Supercritical', 'Charge Regulation', 'Tangletongue', 'Seed of Cataclysm'],
  },
  {
    id: 'bow-spear',
    nameRu: 'Луки и Копья',
    nameEn: 'Bow & Spear',
    verdictPolarity: 'buff',
    headlineRu: 'Мобильность копий и взрывной урон Gas Arrow / Spiral Volley',
    takeawayRu:
      'Метательные копья теперь замедляют на 50% вместо 70%. Gas Arrow, Lightning Arrow, Spiral Volley и Wind Serpent’s Fury получили крупные баффы, тогда как Twister и взрыв Snipe по боссам ослаблены.',
    featuredGems: ['Gas Arrow', 'Spiral Volley', 'Lightning Arrow', 'Wind Serpent\'s Fury', 'Snipe'],
  },
  {
    id: 'melee-slam',
    nameRu: 'Ближний бой: Булавы и Посохи',
    nameEn: 'Slams, Maces & Quarterstaff',
    verdictPolarity: 'rework',
    headlineRu: 'Убраны штрафы скорости атак булав, но ослаблены Fissure-афтершоки',
    takeawayRu:
      'Булавы переведены на Added Attack Time (быстрее с двуручным оружием), Boneshatter даёт Заряды выносливости за оглушение, Sunder ускорен. Но афтершоки Molten Fissures бьют реже и слабее.',
    featuredGems: ['Boneshatter', 'Sunder', 'Earthshatter', 'Glacial Cascade', 'Tempest Flurry'],
  },
  {
    id: 'minion-totem',
    nameRu: 'Миньоны, Спектры и Тотемы',
    nameEn: 'Minions, Spectres & Totems',
    verdictPolarity: 'nerf',
    headlineRu: 'Исправление бага Спектров и новый лимит Тотемов',
    takeawayRu:
      'Спектры и Звери теряют 55–70% плоского добавленного урона и урона чар (кроме топовых зверей вроде Mighty Silverfist). Тотемы теперь тратят ваши ресурсы и делят КД, зато Infernalist получил стаю гончих и Demon Magus.',
    featuredGems: ['Bind Spectre', 'Skeletal Brute', 'Spell Totem', 'Shockwave Totem', 'Raging Spirits'],
  },
  {
    id: 'bleed-poison',
    nameRu: 'Яд, Кровотечение и Пробой',
    nameEn: 'Bleed, Poison & Armour Break',
    verdictPolarity: 'buff',
    headlineRu: 'База кровотечения удвоена, яд длится 4 сек, новый Necrotic Poison',
    takeawayRu:
      'Кровотечение теперь наносит 30% физ. урона в секунду (было 15%) и длится 8 сек, Poison — 4 сек, Necrotic Poison обходит лимит стаков, а Brutality I/II больше не обнуляет стихии.',
    featuredGems: ['Brutality I', 'Plague Bearer', 'Herald of Blood', 'Herald of Plague', 'Gas Arrow'],
  },
];

export const PATCH_CHANGES: PatchChangeEntry[] = [
  // ==================== NEW CLASSES & ASCENDANCIES ====================
  {
    id: 'class-duelist',
    name: 'The Duelist',
    ruTitle: 'Новый класс: Дуэлянт (Knight / Master at Arms)',
    category: 'classes-ascendancies',
    subgroup: 'New Class',
    polarity: 'new',
    builds: ['duelist-shadow', 'melee-slam', 'bleed-poison'],
    summaryRu:
      'Добавлен играбельный класс Дуэлянта, два его Восхождения (The Knight и The Master at Arms), более 20 типов одноручных и 20 двуручных мечей, а также 23 новых умения (включая Cyclone, Eviscerate, Perforate, Worldcutter).',
    beforeAfter: 'Новый класс · 2 Восхождения · 40+ баз мечей · 23 умения',
    buildImpactRu:
      'Открывает быстрые слэш-билды на мечах, парировании и мобильной зачистке через Cyclone и Rending Dash.',
    rawText:
      'Added a new playable character class, the Duelist. New Ascendancy: The Knight. New Ascendancy: The Master at Arms. Added over 20 One Hand Sword and Two Hand Sword base item types and 23 new skills including Cyclone, Eviscerate, Perforate, Worldcutter.',
    entityKind: 'class',
    relatedEntities: ['The Knight', 'The Master at Arms', 'Cyclone', 'Perforate', 'Eviscerate'],
  },
  {
    id: 'class-shadow',
    name: 'The Shadow',
    ruTitle: 'Новый класс: Тень (Assassin / Infiltrator)',
    category: 'classes-ascendancies',
    subgroup: 'New Class',
    polarity: 'new',
    builds: ['duelist-shadow', 'crit-builds', 'bleed-poison', 'chaos-dot'],
    summaryRu:
      'Добавлен класс Тени с Восхождениями The Assassin и The Infiltrator, 20+ базами кинжалов и 20+ базами ловушек. Приносит 29 новых умений: Blade Vortex, Ethereal Knives, Fire Trap, Viper Strike, Whirling Blades и другие.',
    beforeAfter: 'Новый класс · 2 Восхождения · 40+ баз кинжалов/ловушек · 29 умений',
    buildImpactRu:
      'Возвращает классические трап-билды и ядовито-критовых убийц на кинжалах в PoE2.',
    rawText:
      'Added a new playable character class, the Shadow. New Ascendancy: The Assassin. New Ascendancy: The Infiltrator. Added over 20 Dagger and Trap base item types and 29 new skills including Blade Vortex, Ethereal Knives, Fire Trap, Viper Strike.',
    entityKind: 'class',
    relatedEntities: ['The Assassin', 'The Infiltrator', 'Blade Vortex', 'Ethereal Knives', 'Fire Trap'],
  },

  // ==================== ASCENDANCY BALANCE ====================
  {
    id: 'asc-warbringer',
    name: 'Warbringer',
    ruTitle: 'Warbringer — усиление блока, тотемов и духов предков',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'buff',
    builds: ['melee-slam', 'minion-totem'],
    summaryRu:
      'Turtle Charm снижает урон от заблокированных ударов до 15% (было 20%), Wooden Wall перенаправляет 30% урона в тотем (было 20%), мелкие ноды блока дают 8% вместо 6%, а Ancestral Spirits получили новые эффекты (включая +20% физ. урона по pinned целям и Заряд выносливости каждые 6 сек).',
    beforeAfter: 'Блок: 20% → 15% урона · Тотем-щит: 20% → 30% · Ноды блока: 6% → 8%',
    buildImpactRu:
      'Очень сильный защитный и тотемный бафф: Warbringer становится ещё надёжнее в эндгейме.',
    rawText:
      'Turtle Charm causes you to take 15% of Damage from Blocked Hits (previously 20%). Wooden Wall takes 30% from nearest Totem (previously 20%). Ancestral Spirits gain new effects. Small Block nodes grant 8% (previously 6%).',
    entityKind: 'ascendancy',
  },
  {
    id: 'asc-smith-kitava',
    name: 'Smith of Kitava',
    ruTitle: 'Smith of Kitava — усиление Heat of the Forge и Living Weapon',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'buff',
    builds: ['melee-slam', 'elemental-caster'],
    summaryRu:
      'Умение Fire Spell on Hit от Heat of the Forge теперь даёт сокетнутым чарам 20–400% увеличенного урона на уровнях 1–20 (качество даёт 0–30% энергии вместо 0–15%). Проявленное оружие Living Weapon наносит на 50% больше урона.',
    beforeAfter: 'Heat of the Forge: +20–400% урон чар · Manifest Weapon: +50% more урона',
    buildImpactRu:
      'Делает гибридные билды «удар + огненные чары при попадании» и призыв оружия заметно сильнее.',
    rawText:
      'Fire Spell on Hit grants socketed skills 20–400% increased Damage at levels 1-20. Quality grants 0-30% Energy gained (previously 0-15%). Manifest Weapon deals 50% more damage.',
    entityKind: 'ascendancy',
  },
  {
    id: 'asc-titan',
    name: 'Titan',
    ruTitle: 'Titan — повышение шанса на афтершок (Earthbreaker)',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'buff',
    builds: ['melee-slam'],
    summaryRu:
      'Earthbreaker теперь даёт 35% превосходящего (Surpassing) шанса для Slam-умений вызвать дополнительный афтершок (было 25%).',
    beforeAfter: 'Шанс афтершока: 25% → 35% (Surpassing)',
    buildImpactRu:
      'Прямой бафф для всех двуручных слэм-билдов на Титане, особенно с учётом механики Surpassing.',
    rawText:
      'The Earthbreaker Ascendancy Passive Skill now grants 35% Surpassing chance for Slam Skills you use yourself to cause an additional Aftershock (previously 25%).',
    entityKind: 'ascendancy',
  },
  {
    id: 'asc-witch-hunter',
    name: 'Witch Hunter',
    ruTitle: 'Witch Hunter — жёсткий кап барьера Sorcery Ward',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'nerf',
    builds: ['crossbow-grenade', 'bow-spear'],
    summaryRu:
      'Максимальный объём элементального барьера Sorcery Ward (от Obsessive Rituals) урезан с 32 000 до 5 000.',
    beforeAfter: 'Макс. барьер Sorcery Ward: 32,000 → 5,000',
    buildImpactRu:
      'Сильный защитный нерф для сверх-разогнанных по броне и уклонению охотников на ведьм.',
    rawText:
      'The Sorcery Ward Skill granted by Obsessive Rituals now has Barrier up to a maximum of 5,000 (previously 32,000).',
    entityKind: 'ascendancy',
  },
  {
    id: 'asc-gemling',
    name: 'Gemling Legionnaire',
    ruTitle: 'Gemling Legionnaire — масштабный пересмотр бонусов качества камней',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'nerf',
    builds: ['elemental-caster', 'bow-spear', 'melee-slam', 'minion-totem'],
    summaryRu:
      'Нода Advanced Thaumaturgy переработана для 60+ камней: массово снижены бонусы на нетрату зарядов (20% → 10%), скорость атак/каста заменена на 20% more AoE или меньшие проценты, Spark даёт +3 снаряда вместо +4, Tempest Bell +5 ударов вместо +10, Snap 40% КД вместо 100%.',
    beforeAfter: 'Spark: +4 → +3 снаряда · Snap CDR: 100% → 40% · Не тратить заряд: 20% → 10%',
    buildImpactRu:
      'Универсальная мощь Gemling снижена, хотя отдельные камни (например Explosive/Glacial/Oil Spear +25% extra dmg) получили интересные опции.',
    rawText:
      'Advanced Thaumaturgy additional Quality effects updated across 60+ skills: Spark +3 projectiles (was +4), Tempest Bell +5 hits (was +10), Snap 40% CDR (was 100%), Charge retention 10% (was 20%).',
    entityKind: 'ascendancy',
    relatedEntities: ['Spark', 'Tempest Bell', 'Snap', 'Boneshatter', 'Barrage'],
  },
  {
    id: 'asc-pathfinder',
    name: 'Pathfinder',
    ruTitle: 'Pathfinder — бафф подвижности, защиты и всех Concoction-умений',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'buff',
    builds: ['bow-spear', 'bleed-poison', 'elemental-caster'],
    summaryRu:
      'Running Assault снижает штраф скорости при атаке в движении на 40% (было 30%), Sustainable Practices переводит 60% уклонения в снижение стихийного урона (было 50%). Все Concoction (Shattering, Fulminating, Explosive, Bleeding) получили резкий рост эффективности добавленного урона (до 281–408%!).',
    beforeAfter: 'Штраф движения: -30% → -40% · Concoction Added Dmg: 70–185% → 90–408%',
    buildImpactRu:
      'Превращает Pathfinder в одного из сильнейших лиг-стартеров на флаконных атаках и подвижных луках.',
    rawText:
      'Running Assault grants 40% less Movement Speed Penalty (was 30%). Sustainable Practices grants 60% of Evasion as Elemental DR (was 50%). Shattering/Fulminating/Explosive/Bleeding Concoctions gain massive Added Attack Damage effectiveness buffs.',
    entityKind: 'ascendancy',
    relatedEntities: ['Explosive Concoction', 'Shattering Concoction', 'Fulminating Concoction'],
  },
  {
    id: 'asc-blood-mage',
    name: 'Blood Mage',
    ruTitle: 'Blood Mage — Exsanguinate, Dominate и Blood Reservoir вместо Gore Spike',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'rework',
    builds: ['chaos-dot', 'bleed-poison', 'crit-builds'],
    summaryRu:
      'Удалена пассивка Gore Spike. Добавлена Dominion of Blood (проклятие Dominate с призывом убитых врагов), Blood Barbs теперь дарует умение Exsanguinate (цепные кровавые щупальца + Corrupted Blood), а Sanguine Tides переработана в Blood Reservoir (накопление и взрыв от похищенного HP).',
    beforeAfter: 'Удалена Gore Spike · Новые умения: Exsanguinate, Dominate, Blood Reservoir',
    buildImpactRu:
      'Blood Mage смещается от простого скейлинга крита от HP к активным кровавым заклинаниям и новой механике Corrupted Blood.',
    rawText:
      'Added Dominion of Blood (Dominate Skill). Blood Barbs reworked to grant Exsanguinate Skill. Sanguine Tides reworked to grant Blood Reservoir. Gore Spike removed.',
    entityKind: 'ascendancy',
    relatedEntities: ['Exsanguinate', 'Dominate', 'Blood Reservoir'],
  },
  {
    id: 'asc-infernalist',
    name: 'Infernalist',
    ruTitle: 'Infernalist — глобальная переработка: стая гончих, Demon Magus и 3 Завета',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'rework',
    builds: ['minion-totem', 'chaos-dot', 'elemental-caster'],
    summaryRu:
      'Удалены Bringer of Flame, Grinning Immolation и Seething Body. Добавлены: Loyal Pack (+2 адские гончие), Vassal of K\'Tash (Demon Magus, кастующий сокетнутые чары) и мульти-выбор Infernal Covenant (Beidat/Ghorr/K\'Tash). Pyromantic Pact переработан под High Mana. Ноды Beidat резервируют 33% HP вместо 25%.',
    beforeAfter: 'Удалены 3 старые ноды · Резерв Beidat: 25% → 33% HP · +3 новых механики',
    buildImpactRu:
      'Старые поджигающие крит-инферналисты ослаблены, зато саммонеры и кастеры через Заветы получили мощнейшие инструменты.',
    rawText:
      'Infernalist reworked: Pyromantic Pact reworked, added Loyal Pack (+2 Infernal Hounds), Vassal of K\'Tash (Summon Demon Magus), Infernal Covenant (Beidat/Ghorr/K\'Tash). Beidat nodes reserve 33% Life (was 25%). Bringer of Flame, Grinning Immolation and Seething Body removed.',
    entityKind: 'ascendancy',
  },
  {
    id: 'asc-abyssal-lich',
    name: 'Abyssal Lich',
    ruTitle: 'Abyssal Lich — перебалансировка бонусов Umbral Souls',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'rework',
    builds: ['minion-totem', 'chaos-dot'],
    summaryRu:
      'Все бонусы поглощённых скелетов от Umbral Well изменены: Warriors теперь дают +10% блока (вместо 15% физ. урона), Snipers +25% пробития, Storm Mages +20% регена маны (вместо 25% урона чар), Frost Mages +10% Extra Cold (вместо 35% макс. ES), Reavers +20% Impale Magnitude.',
    beforeAfter: 'Storm Mages: Spell Dmg → Mana Regen · Frost Mages: ES → 10% Extra Cold',
    buildImpactRu:
      'Снижает пассивный урон и ES от Umbral Souls, предлагая утилити-бонусы вроде пробития, блока и Extra Cold.',
    rawText:
      'Umbral Souls adjusted: Warriors 10% Block (was 15% Attack Dmg), Snipers 25% Pierce, Clerics 15% max ES, Arsonists 20% Ignite Mag, Storm Mages 20% Mana Regen, Frost Mages 10% Extra Cold, Brutes 25% Immobilisation, Reavers 20% Impale Mag.',
    entityKind: 'ascendancy',
  },
  {
    id: 'asc-chayula',
    name: 'Acolyte of Chayula',
    ruTitle: 'Acolyte of Chayula — спутник Keeper of the Flame и хаос-элементы',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'buff',
    builds: ['chaos-dot', 'melee-slam'],
    summaryRu:
      'Удалена Inner Turmoil. Добавлены Order of the Keepers (спутник, бьющий Quarterstaff-атаками) и Shared Teachings (телепорт/взрыв тени со стаками Extra Chaos). Unravelling стал мульти-выбором: Хаос может накладывать Freeze, Ignite или Shock. Chayula\'s Gift даёт 20% физ. урона получаемым как хаос.',
    beforeAfter: 'Новые ноды: Order of the Keepers & Shared Teachings · 20% Phys taken as Chaos',
    buildImpactRu:
      'Огромный апгрейд уникальной идентичности: теперь хаос-монах может играть через элементальные статусы и комбо со спутником.',
    rawText:
      'Added Order of the Keepers and Shared Teachings. Unravelling now allows Chaos Damage to contribute to Freeze, Ignite, or Shock. Chayula\'s Gift grants 20% Physical Damage taken as Chaos. Inner Turmoil removed.',
    entityKind: 'ascendancy',
  },
  {
    id: 'asc-martial-artist',
    name: 'Martial Artist',
    ruTitle: 'Martial Artist — нерф Fist of Stone и запрет зарядов в Hollow Form',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'nerf',
    builds: ['melee-slam', 'crit-builds'],
    summaryRu:
      'Hollow Form больше не позволяет получать Power Charges во время действия. Перчатки Fist of Stone ослаблены: базовый крит +2% (было +3%), AoE 22% (было 32%), старт перезарядки ES 33% (было 55%), а скейлинг от уровня игрока порезан вдвое (за 2 уровня вместо 1).',
    beforeAfter: 'Крит перчаток: +3% → +2% · ES старт: 55% → 33% · Скейл за уровень: ×0.5',
    buildImpactRu:
      'Существенно режет скейлинг безоружных крит-билдов на высоких уровнях.',
    rawText:
      'Hollow Form cannot gain Power Charges while using this Skill. Fist of Stone gloves nerfed: +2% crit (was +3%), 22% AoE (was 32%), 33% faster ES recharge start (was 55%), per-level stats halved to per 2 player levels.',
    entityKind: 'ascendancy',
  },
  {
    id: 'asc-invoker',
    name: 'Invoker',
    ruTitle: 'Invoker — усиление Extra Cold/Lightning и Unbound Avatar',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'buff',
    builds: ['elemental-caster', 'melee-slam'],
    summaryRu:
      'I am the Blizzard / I am the Thunder дают 15% Extra Cold/Lightning (было 10%). Unbound Avatar даёт 50% more стихийного урона (было 40%) и вклад всего урона в Shock/Ignite/Chill/Freeze. Штраф уклонения на Protect me from Harm снижен до 25% (было 35%). Elemental Expression теперь атака с высоким базовым уроном.',
    beforeAfter: 'Extra Ele: 10% → 15% · Unbound: 40% → 50% more · Штраф Evasion: 35% → 25%',
    buildImpactRu:
      'Чистый бафф как урона, так и выживаемости для стихийных монахов.',
    rawText:
      'I am the Blizzard/Thunder grant 15% Extra Damage (was 10%). Unbound Avatar grants 50% more Elemental Damage (was 40%). Protect me from Harm grants 25% less Evasion (was 35%). Elemental Expression converted to an Attack.',
    entityKind: 'ascendancy',
  },
  {
    id: 'asc-oracle',
    name: 'Oracle',
    ruTitle: 'Oracle — усиление тотемных затрат, но нерф крита и яда',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'nerf',
    builds: ['crit-builds', 'bleed-poison', 'minion-totem'],
    summaryRu:
      'Forced Outcome снижает Critical Damage Bonus на 50% за каждый промахнувшийся крит (было 30%). First Sting даёт 50% шанса яда (было 30%), но лишь 30% величины яда (было 80%). Взамен Harmony Within даёт 50% Cost Efficiency для умений тотемов.',
    beforeAfter: 'Штраф Forced Outcome: 30% → 50% · First Sting Poison Mag: 80% → 30%',
    buildImpactRu:
      'Билды через гарантированный крит и яд потеряли заметную долю множителя; тотемный Оракул получил компенсацию по мане.',
    rawText:
      'Harmony Within grants 50% Cost Efficiency of Skills used by Totems. Forced Outcome has 50% less Crit Damage Bonus per missed crit (was 30%). First Sting grants 50% chance to Poison (was 30%) and 30% Magnitude (was 80%).',
    entityKind: 'ascendancy',
  },

  // ==================== BOW & SPEAR SKILLS ====================
  {
    id: 'skill-gas-arrow',
    name: 'Gas Arrow',
    ruTitle: 'Gas Arrow — массивный бафф урона и Necrotic Poison',
    category: 'combat-skills',
    subgroup: 'Bow',
    polarity: 'buff',
    builds: ['bow-spear', 'bleed-poison'],
    summaryRu:
      'Облако газа теперь накладывает Necrotic Poison (не занимает лимит стаков яда). Взрыв усилен с 147–281% до 307–876% урона атаки (ур. 7–20), а облако — с 115–218% до 273–779%.',
    beforeAfter: 'Взрыв: 147–281% → 307–876% · Облако: 115–218% → 273–779%',
    buildImpactRu:
      'Один из крупнейших цифровых баффов патча: Gas Arrow возвращается как топ-скилл для ядовитых и взрывных лучников.',
    rawText:
      'Gas Arrow: Gas Cloud now applies a Necrotic Poison. Explosion deals 307-876% Attack Damage at gem levels 7-20 (previously 147-281%), and Gas Cloud deals 273–779% (previously 115-218%).',
    entityKind: 'skill',
  },
  {
    id: 'skill-spiral-volley',
    name: 'Spiral Volley',
    ruTitle: 'Spiral Volley — удвоенный урон и цепи за Frenzy Charges',
    category: 'combat-skills',
    subgroup: 'Bow',
    polarity: 'buff',
    builds: ['bow-spear'],
    summaryRu:
      'Получает 60% more урона за каждый поглощённый Frenzy Charge (было 30%) и +2 цепи за заряд (было 1). Время атаки переведено на +0.4 сек Added Attack Time.',
    beforeAfter: 'Урон за заряд: 30% → 60% more · Цепи за заряд: 1 → 2',
    buildImpactRu:
      'В паре с новым Sniper\'s Mark (до 3 зарядов с уников) становится монстром зачистки и урона.',
    rawText:
      'Spiral Volley: Now has +0.4s Added Attack Time instead of Total. Now has 60% more Damage per Frenzy Charge Consumed (previously 30%) and Chains 2 times per Frenzy Charge (previously 1).',
    entityKind: 'skill',
  },
  {
    id: 'skill-lightning-arrow',
    name: 'Lightning Arrow',
    ruTitle: 'Lightning Arrow — ускорение базовой скорости атаки до 100%',
    category: 'combat-skills',
    subgroup: 'Bow',
    polarity: 'buff',
    builds: ['bow-spear', 'elemental-caster'],
    summaryRu:
      'Базовая скорость атаки увеличена с 90% до 100%.',
    beforeAfter: 'Attack Speed: 90% → 100% of base',
    buildImpactRu:
      'Бесплатный ~11% ДПС-бафф и более отзывчивый геймплей для самого популярного лучного старта.',
    rawText: 'Lightning Arrow: Attack speed is now 100% of base (previously 90%).',
    entityKind: 'skill',
  },
  {
    id: 'skill-snipe',
    name: 'Snipe',
    ruTitle: 'Snipe — можно поглощать Freeze повторно, но урон взрыва снижен',
    category: 'combat-skills',
    subgroup: 'Bow',
    polarity: 'nerf',
    builds: ['bow-spear'],
    summaryRu:
      'Теперь не сбрасывает Stealth до выстрела, стоимость маны снижена на 50%, а Freeze на боссах можно поглощать до 3 раз. Но урон Icy Blast снижен с 764–3067% до 484–2337%, и удалён бонус +33–50% more по Unique-врагам.',
    beforeAfter: 'Взрыв: 764–3067% → 484–2337% · Убран бонус 50% more по боссам',
    buildImpactRu:
      'Ваншоты пиннакл-боссов с одного выстрела урезаны, ставка сделана на серию срабатываний по заморозке.',
    rawText:
      'Snipe: Does not break Stealth until released. Mana cost -50%. Icy Blast deals 484-2337% (was 764-3067%), no longer has 33-50% more vs Unique. Can consume Freeze multiple times on Rare/Unique.',
    entityKind: 'skill',
  },
  {
    id: 'skill-snipers-mark',
    name: "Sniper's Mark",
    ruTitle: "Sniper's Mark — до 3 Frenzy Charges с уникальных боссов",
    category: 'combat-skills',
    subgroup: 'Bow',
    polarity: 'buff',
    builds: ['bow-spear', 'crit-builds'],
    summaryRu:
      'Поглощение метки даёт 1 Frenzy Charge на обычных/магических врагах, 2 на редких и 3 на уникальных боссах.',
    beforeAfter: 'Frenzy Charges: 1 (Normal/Magic) · 2 (Rare) · 3 (Unique)',
    buildImpactRu:
      'Решает проблему генерации зарядов ярости на соло-таргете.',
    rawText:
      "Sniper's Mark: Now grants 1 Frenzy Charge when consumed on Normal/Magic, 2 on Rare, and 3 on Unique monsters.",
    entityKind: 'skill',
  },
  {
    id: 'skill-toxic-growth-domain',
    name: 'Toxic Growth',
    ruTitle: 'Toxic Growth & Toxic Domain — более плавный скейл пустул и -34% цены маны',
    category: 'combat-skills',
    subgroup: 'Bow',
    polarity: 'rework',
    builds: ['bow-spear', 'bleed-poison'],
    summaryRu:
      'Toxic Growth: 4 пустулы (было 5), лимит 12 (было 5), манакост 16–64 (было 24–98), качество даёт +20% величины яда. Пустулы больше не обходят лимит яда предсказанием урона, а растут от реального тикающего яда (включая старые яды на цели).',
    beforeAfter: 'Лимит пустул: 5 → 12 · Манакост: 24–98 → 16–64',
    buildImpactRu:
      'Больше не нужно искусственно занижать уровень камня — билд стал честнее по лимитам яда и приятнее в спаме.',
    rawText:
      'Toxic Growth: Fires 4 Pustules (was 5), limit 12 (was 5), mana cost 16-64 (was 24-98). Pustules now grow over time from real poison damage taken rather than predicting it.',
    entityKind: 'skill',
    relatedEntities: ['Toxic Domain', 'Poison Spores'],
  },
  {
    id: 'skill-spear-mobility',
    name: 'Lightning Spear',
    ruTitle: 'Метательные копья — штраф скорости бега снижен с 70% до 50%',
    category: 'combat-skills',
    subgroup: 'Spear',
    polarity: 'buff',
    builds: ['bow-spear'],
    summaryRu:
      'Lightning Spear, Twister, Glacial Lance, Explosive Spear, Whirlwind Lance и Storm Lance теперь замедляют персонажа при броске лишь на 50% (вместо 70%).',
    beforeAfter: 'Штраф движения: 70% → 50% (6 умений копий)',
    buildImpactRu:
      'Ощутимое повышение кайта и скорости зачистки на всех билдах с копьём.',
    rawText:
      'Lightning Spear, Twister, Glacial Lance, Explosive Spear, Whirlwind Lance, and Storm Lance now have a 50% movement speed penalty during skill use (previously 70%).',
    entityKind: 'skill',
    relatedEntities: ['Glacial Lance', 'Explosive Spear', 'Storm Lance', 'Whirlwind Lance'],
  },
  {
    id: 'skill-wind-serpents-fury',
    name: "Wind Serpent's Fury",
    ruTitle: "Wind Serpent's Fury — удвоение урона змея",
    category: 'combat-skills',
    subgroup: 'Spear',
    polarity: 'buff',
    builds: ['bow-spear'],
    summaryRu:
      'Урон змея увеличен ровно в 2 раза на уровнях 13–20: со 129–199% до 258–398%.',
    beforeAfter: 'Урон: 129–199% → 258–398% (+100%)',
    buildImpactRu:
      'Становится одним из самых сильных финальных ударов для копейщиков.',
    rawText:
      "Wind Serpent's Fury: Serpent now deals 258-398% damage at Gem levels 13-20 (previously 129-199%).",
    entityKind: 'skill',
  },
  {
    id: 'skill-twister-rake',
    name: 'Twister',
    ruTitle: 'Twister и Rake — нерф урона и частоты тиков',
    category: 'combat-skills',
    subgroup: 'Spear',
    polarity: 'nerf',
    builds: ['bow-spear', 'bleed-poison'],
    summaryRu:
      'Twister ослаблен с 80–232% до 65–171% и теперь попадает по одной цели раз в 1 сек (было 0.66 сек). У Rake удалён множитель 100% more Magnitude of Bleeding (но качество повышено до 40% more урона за дистанцию).',
    beforeAfter: 'Twister: 80–232% → 65–171%, тик 0.66s → 1.0s · Rake: -100% more Bleed',
    buildImpactRu:
      'Прямой нерф популярного Twister-шотгана и кровотечения через Rake (компенсируется общим баффом базы Bleed до 30%).',
    rawText:
      'Twister deals 65-171% (was 80-232%) and hits same target once per 1s (was 0.66s). Rake no longer has 100% more Magnitude of Bleeding Inflicted.',
    entityKind: 'skill',
    relatedEntities: ['Rake'],
  },

  // ==================== CROSSBOW & GRENADES ====================
  {
    id: 'skill-crossbow-rework',
    name: 'Crossbow Ammo',
    ruTitle: 'Арбалеты — фоновая перезарядка, бараж гранат и оплата при выстреле',
    category: 'combat-skills',
    subgroup: 'Crossbow',
    polarity: 'buff',
    builds: ['crossbow-grenade'],
    summaryRu:
      'Боеприпасы продолжают перезаряжаться в фоне при переключении на другой тип болтов. Мана тратится при выстреле, а не при перезарядке. Дополнительные гранаты летят быстрым баражом и тратят по 1 заряду КД за гранату.',
    beforeAfter: 'Фоновая перезарядка · Оплата на выстреле · Бараж гранат',
    buildImpactRu:
      'Кардинально убирает «неуклюжесть» арбалетов в комбо-ротациях и делает смену болтов плавной.',
    rawText:
      'Crossbow Ammo Skills continue to reload in the background while using another ammo skill. Costs are paid on skill use instead of reload. Additional grenades fire as a quick barrage consuming 1 cooldown each.',
    entityKind: 'skill',
    relatedEntities: ['Explosive Grenade', 'Cluster Grenade', 'Rapid Shot'],
  },
  {
    id: 'skill-galvanic-rounds',
    name: 'Galvanic Rounds',
    ruTitle: 'Galvanic Rounds (бывш. Shockburst Rounds) — рост урона в 5 раз и цепи',
    category: 'combat-skills',
    subgroup: 'Crossbow',
    polarity: 'buff',
    builds: ['crossbow-grenade'],
    summaryRu:
      'Shockburst Rounds переименован в Galvanic Rounds (теперь 5 тир вместо 11). Больше не запрещает Шок (+400% шанса на Шок), испускает цепные молнии (2 цепи), а урон вырос с 10–36% до 30–190%. Одновременно старые Galvanic Shards стали Shockburst Shards (9 тир) — взрывной пульс по шокнутым целям без цепей.',
    beforeAfter: 'Урон: 10–36% → 30–190% · Тир 11 → 5 · +400% Shock & 2 Chains',
    buildImpactRu:
      'Два умения поменялись ролями: Galvanic Rounds — генератор шока и зачистки, Shockburst Shards — детонатор шока с новым Stormblast Bolts.',
    rawText:
      'Shockburst Rounds renamed Galvanic Rounds (Tier 5, was 11). Now emits chaining lightning beams, deals 30-190% (was 10-36%), +400% chance to Shock. Galvanic Shards renamed Shockburst Shards (Tier 9), pulses on shocked enemies.',
    entityKind: 'skill',
    relatedEntities: ['Shockburst Shards', 'Stormblast Bolts'],
  },
  {
    id: 'skill-gas-grenade',
    name: 'Gas Grenade',
    ruTitle: 'Gas Grenade — до 6 зарядов КД и +20% урона',
    category: 'combat-skills',
    subgroup: 'Crossbow',
    polarity: 'buff',
    builds: ['crossbow-grenade', 'bleed-poison'],
    summaryRu:
      'На 20 уровне получает 6 зарядов перезарядки (было 3), базовый радиус фиксирован на 1.8м, облако быстрее расширяется, а урон взрыва/облака вырос с 218–612% до 261–735% / 232–779%.',
    beforeAfter: 'Заряды КД: 3 → 6 · Взрыв: 218–612% → 261–735%',
    buildImpactRu:
      'В сочетании с баражом гранат и новым Necrotic Poison ядовитый гренадёр становится мощнейшим спеком.',
    rawText:
      'Gas Grenade: Now scales up to 6 Cooldown charges at level 20 (was 3). Explosion deals 261-735% (was 218-612%) and Cloud 232-779% (was 218-612%).',
    entityKind: 'skill',
  },
  {
    id: 'skill-rapid-shot',
    name: 'Rapid Shot',
    ruTitle: 'Rapid Shot — больше никогда не перегревается',
    category: 'combat-skills',
    subgroup: 'Crossbow',
    polarity: 'buff',
    builds: ['crossbow-grenade'],
    summaryRu:
      'Умение больше не перегревается (можно продолжать стрелять после достижения максимума Heat), а Explosive/Cluster Grenade и Incendiary Shot тратят лишь 5 Heat вместо 15.',
    beforeAfter: 'Убран перегрев · Трата Heat на гранатах: 15 → 5',
    buildImpactRu:
      'Непрерывная стрельба из арбалета с регулярной подкруткой усиленных гранат.',
    rawText:
      'Rapid Shot: No longer overheats, meaning you can keep shooting after reaching maximum heat. Cluster/Explosive Grenade and Incendiary Shot consume 5 heat (previously 15).',
    entityKind: 'skill',
  },
  {
    id: 'skill-ballistas-mortar',
    name: 'Artillery Ballista',
    ruTitle: 'Artillery Ballista, Siege Ballista и Mortar Cannon — +25–30% урона, -35% HP',
    category: 'combat-skills',
    subgroup: 'Crossbow',
    polarity: 'buff',
    builds: ['crossbow-grenade', 'minion-totem'],
    summaryRu:
      'Artillery Ballista: урон 29–52% (было 24–40%). Siege Ballista: 54–87% / взрыв 108–174% (было 44–66% / 88–132%) и длительность 12 сек (было 8). Mortar Cannon получил -50% цены установки и -50% маны гранат (длительность 12 сек), но у всех тотемов на 35% меньше HP.',
    beforeAfter: 'Урон баллист: +25–30% · Длительность: 8s → 12s · HP тотемов: -35%',
    buildImpactRu:
      'Тотемы арбалетчика бьют ощутимо больнее и стоят дольше, но быстрее ломаются под фокусом.',
    rawText:
      'Artillery Ballista deals 29-52% (was 24-40%). Siege Ballista deals 54-87% / 108-174% (was 44-66% / 88-132%), duration 12s. Mortar Cannon costs 50% less mana. All have 35% less Life.',
    entityKind: 'skill',
    relatedEntities: ['Siege Ballista', 'Mortar Cannon'],
  },

  // ==================== ELEMENTAL & OCCULT SKILLS ====================
  {
    id: 'skill-no-cooldown-spells',
    name: 'Flameblast',
    ruTitle: 'Снят кулдаун у Flameblast, Eye of Winter, Snap и Lightning Conduit + автоподбор Инфузий',
    category: 'spells-minions',
    subgroup: 'Elemental',
    polarity: 'buff',
    builds: ['elemental-caster'],
    summaryRu:
      'Кулдаун полностью убран у Flameblast, Eye of Winter, Snap и Lightning Conduit. Кроме того, Инфузии от Living Bomb, Frost Bomb и Orb of Storms теперь автоматически притягиваются к кастеру с любого расстояния.',
    beforeAfter: 'КД: Удалён (4 чары) · Инфузии: автосбор на любой дистанции',
    buildImpactRu:
      'Освобождает билды от принудительных пауз и беготни за сферами инфузий — колоссальный QoL и ДПС для стихийных магов.',
    rawText:
      'Removed Cooldown from Flameblast, Eye of Winter, Snap, and Lightning Conduit. Infusions from Living Bomb, Frost Bomb and Orb of Storms are now automatically collected from any distance.',
    entityKind: 'skill',
    relatedEntities: ['Eye of Winter', 'Snap', 'Lightning Conduit', 'Living Bomb', 'Frost Bomb', 'Orb of Storms'],
  },
  {
    id: 'skill-incinerate',
    name: 'Incinerate',
    ruTitle: 'Incinerate — рост базового урона в 3.5 раза и выше мобильность',
    category: 'spells-minions',
    subgroup: 'Elemental',
    polarity: 'buff',
    builds: ['elemental-caster'],
    summaryRu:
      'Базовый урон огнём в секунду увеличен с 11.2–57.6 до 39–201.4 (ур. 9–20), а штраф скорости передвижения снижен с 70% до 50%.',
    beforeAfter: 'DPS база: 11.2–57.6 → 39–201.4 (+250%) · Штраф бега: 70% → 50%',
    buildImpactRu:
      'Переводит потоковый огнемёт из мем-умения в полноценного основного дамагера и сжигателя.',
    rawText:
      'Incinerate: Now deals 39-201.4 Fire Damage per second at Gem levels 9-20 (previously 11.2-57.6). Movement speed penalty is now 50% (previously 70%).',
    entityKind: 'skill',
  },
  {
    id: 'skill-arc',
    name: 'Arc',
    ruTitle: 'Arc — +51% базового урона, но ослаблен бонус Lightning Infusion',
    category: 'spells-minions',
    subgroup: 'Elemental',
    polarity: 'rework',
    builds: ['elemental-caster'],
    summaryRu:
      'Базовый урон на 20 уровне вырос с 20–386 до 31–585 (+51%), но множитель при поглощении Lightning Infusion снижен с 200% more до 100% more.',
    beforeAfter: 'База ур. 20: 20–386 → 31–585 · Инфузия: 200% → 100% more',
    buildImpactRu:
      'Базовый спам Arc без инфузии стал намного сильнее, а пик с инфузией почти не потерял в итоговом уроне (~151% vs ~150% относительно старого).',
    rawText:
      'Arc: Now deals 31-585 Lightning Damage at Gem level 20 (previously 20-386), and deals 100% more Damage when Lightning Infused (previously 200%).',
    entityKind: 'skill',
  },
  {
    id: 'skill-eye-of-winter',
    name: 'Eye of Winter',
    ruTitle: 'Eye of Winter — без КД, но урон снижен на ~45% и каст 2.0 сек',
    category: 'spells-minions',
    subgroup: 'Elemental',
    polarity: 'nerf',
    builds: ['elemental-caster'],
    summaryRu:
      'После удаления КД базовый урон снижен с 40–59 до 22–32, осколки летят 20/сек (было 30), первый удар по цели даёт 400% more (было 900%), бонус от орбов/земли 50% (было 100%), а каст вырос до 2.0 сек (было 1.4).',
    beforeAfter: 'Урон: 40–59 → 22–32 · Первое попадание: 900% → 400% · Каст: 1.4s → 2.0s',
    buildImpactRu:
      'Тяжёлый спам-нерф одиночной мощности за возможность кастовать умение подряд без кулдауна.',
    rawText:
      'Eye of Winter: Now deals 22-32 Cold Damage at level 20 (was 40-59), 20 shards/sec (was 30), 400% more on first hit (was 900%), Cast Time 2s (was 1.4s), 50% extra from ground/orbs (was 100%).',
    entityKind: 'skill',
  },
  {
    id: 'skill-spark',
    name: 'Spark',
    ruTitle: 'Spark — снижение частоты повторных попаданий одним залпом',
    category: 'spells-minions',
    subgroup: 'Elemental',
    polarity: 'nerf',
    builds: ['elemental-caster'],
    summaryRu:
      'Снаряды одного залпа Spark теперь могут поражать одну и ту же цель не чаще раза в 1.0 секунду (было 0.66 секунды).',
    beforeAfter: 'Интервал попаданий: 0.66s → 1.00s (-34% хитов по боссу)',
    buildImpactRu:
      'Существенный нерф соло-таргет ДПС в узких комнатах и при высоком duration.',
    rawText:
      'Spark: Projectiles fired at the same time can Hit the same target no more than once every 1 second (previously 0.66 seconds).',
    entityKind: 'skill',
  },
  {
    id: 'skill-comet-conduit',
    name: 'Comet',
    ruTitle: 'Comet и Lightning Conduit — перевод на 2.4 сек Base Cast Time',
    category: 'spells-minions',
    subgroup: 'Elemental',
    polarity: 'rework',
    builds: ['elemental-caster'],
    summaryRu:
      'Вместо «+1 сек к Total Cast Time» оба заклинания получили 2.4 сек Base Cast Time — теперь скорость сотворения чар (Cast Speed) масштабирует весь каст целиком. У Lightning Conduit при снятии КД базовый урон снижен с 189–568 до 133–398.',
    beforeAfter: '1.0s + 1.0s Total → 2.4s Base (скейлится от Cast Speed) · Conduit dmg -30%',
    buildImpactRu:
      'При высокой скорости каста и триггерах кастуется комфортнее, но спам-урон Lightning Conduit урезан.',
    rawText:
      'Comet and Lightning Conduit no longer have +1s Total Cast Time, now 2.4s Base Cast Time. Lightning Conduit deals 133-398 at level 20 (was 189-568).',
    entityKind: 'skill',
    relatedEntities: ['Lightning Conduit'],
  },
  {
    id: 'skill-fireball-firestorm',
    name: 'Firestorm',
    ruTitle: 'Fireball и Firestorm — стабильный бафф базового урона (+19%)',
    category: 'spells-minions',
    subgroup: 'Elemental',
    polarity: 'buff',
    builds: ['elemental-caster'],
    summaryRu:
      'Fireball на 20 уровне усилен с 224–336 до 266–399; Firestorm с 111–167 до 133–200 (и Fire Infusion теперь даёт 100% more вместо increased).',
    beforeAfter: 'Fireball: 224–336 → 266–399 · Firestorm: 111–167 → 133–200 (100% more)',
    buildImpactRu:
      'Компенсирует снижение уровней камней на оружии и делает огненные чары надёжнее.',
    rawText:
      'Fireball deals 266-399 at level 20 (was 224-336). Firestorm deals 133-200 (was 111-167), Fire Infusion grants 100% more Damage.',
    entityKind: 'skill',
    relatedEntities: ['Fireball'],
  },
  {
    id: 'skill-essence-drain',
    name: 'Essence Drain',
    ruTitle: 'Essence Drain, Decay и Soul Extraction — прорыв для Хаос-DoT в эндгейме',
    category: 'spells-minions',
    subgroup: 'Occult',
    polarity: 'buff',
    builds: ['chaos-dot'],
    summaryRu:
      'Essence Drain слабее на 3 уровне, но сильнее на 20 (454.8 vs 443.5) и значительно мощнее на 30 уровне (2368.1 vs 1955.8 Chaos DPS), плюс накладывает 8.3–227.4 Decay/сек. Contagion и Profane Ritual также вешают Decay, а новые умения Soul Extraction и Soul Rend срывают Decay ради огромного урона.',
    beforeAfter: 'ED ур. 30: 1955.8 → 2368.1 DPS (+21%) · +Decay + Soul Extraction',
    buildImpactRu:
      'Решает главную проблему Chaos DoT прошлых патчей — просадку урона по боссам Т15+.',
    rawText:
      'Essence Drain scales stronger at higher levels (2368.1 DPS at level 30 vs 1955.8) and inflicts Decay. Contagion and Profane Ritual inflict Decay. New skills Soul Extraction and Soul Rend consume Decay for massive damage.',
    entityKind: 'skill',
    relatedEntities: ['Contagion', 'Profane Ritual', 'Soul Extraction'],
  },
  {
    id: 'skill-spectre-nerf',
    name: 'Bind Spectre',
    ruTitle: 'Spectres & Tamed Beasts — исправлен баг с плоским уроном (-55% / -70%)',
    category: 'spells-minions',
    subgroup: 'Occult',
    polarity: 'nerf',
    builds: ['minion-totem'],
    summaryRu:
      'Исправлена ошибка, из-за которой модификатор базового физ. урона применялся ко всему урону спектров и зверей: они теряют ~55% урона чарами и плоского добавленного урона на 20 уровне (~70% на 30). Впрочем, тяжёлые атакующие звери вроде Mighty Silverfist (+363%) и Quadrillas (+100%) частично скомпенсированы вторым фиксом.',
    beforeAfter: 'Спектры (ур. 20 / 30): -55% / -70% flat & spell dmg · Стоимость призыва -35% для слабых',
    buildImpactRu:
      'Заклинительные спектры и дешёвый плоский скейлинг сильно порезаны; ставка смещается на скелетов и высокоранговых зверей.',
    rawText:
      'Fixed minion damage bug: Spectres and Tamed Beasts deal ~55% less at level 20 and ~70% less at level 30 with spells and flat added damage (counteracted for high-power beasts like Mighty Silverfist +363%).',
    entityKind: 'skill',
    relatedEntities: ['Skeletal Brute', 'Skeletal Frost Mage', 'Skeletal Snipers'],
  },
  {
    id: 'skill-skeleton-buffs',
    name: 'Skeletal Brute',
    ruTitle: 'Skeletal Brute, Frost Mage и Snipers — бафф команд и урона',
    category: 'spells-minions',
    subgroup: 'Occult',
    polarity: 'buff',
    builds: ['minion-totem'],
    summaryRu:
      'Skeletal Brute наносит на 20% more урона в целом, Shattering Roar усилен до 326–489 Cold (было 188–282) с КД 3 сек вместо 8. КД команд Frost Mage снижен с 12 до 6 сек, Snipers с 6 до 4 сек, а Ravenous Swarm бьёт на 40% быстрее и не исчезает по таймеру.',
    beforeAfter: 'Brute: +20% more & КД 8s → 3s · Frost Mage КД: 12s → 6s · Snipers: 6s → 4s',
    buildImpactRu:
      'Отличный бафф активных некромантов, играющих через командные кнопки скелетов.',
    rawText:
      'Skeletal Brute deals 20% more damage; Command Shattering Roar 326-489 Cold (was 188-282), CD 3s (was 8s). Frost Mage CD 6s (was 12s). Snipers CD 4s (was 6s). Ravenous Swarm attacks 40% faster with no duration limit.',
    entityKind: 'skill',
    relatedEntities: ['Skeletal Frost Mage', 'Skeletal Snipers', 'Ravenous Swarm'],
  },

  // ==================== MACE, PRIMAL, QUARTERSTAFF, KALGUURAN ====================
  {
    id: 'skill-mace-speed-rework',
    name: 'Sunder',
    ruTitle: 'Булавы (Sunder, Earthshatter, Boneshatter, Forge Hammer) — замена штрафа скорости на Added Attack Time',
    category: 'combat-skills',
    subgroup: 'Mace',
    polarity: 'buff',
    builds: ['melee-slam'],
    summaryRu:
      'У большинства умений булав убран множитель 40–80% базовой скорости и заменён на 100% базы + Added Attack Time (масштабируется от глобальной Attack Speed). Sunder получил новую плавную анимацию, 100% базы + 0.7с Added, Perfect Strike и Supercharged Slam теперь можно заряжать на ходу, а Stampede разгоняется на 70% быстрее.',
    beforeAfter: 'Sunder: 40% → 100% базы + 0.7s Added · Зарядка на ходу для Slam',
    buildImpactRu:
      'Двуручные булавы наконец перестают ощущаться «киселём», а инвестиции в скорость атаки работают честно.',
    rawText:
      'Mace skills replaced Attack Speed Penalty with 100% base speed + Added Attack Time. Sunder animation reworked (100% + 0.7s). Perfect Strike and Supercharged Slam can be charged while moving. Stampede windup -70%.',
    entityKind: 'skill',
    relatedEntities: ['Earthshatter', 'Forge Hammer', 'Perfect Strike', 'Supercharged Slam', 'Stampede'],
  },
  {
    id: 'skill-boneshatter',
    name: 'Boneshatter',
    ruTitle: 'Boneshatter — генерация Зарядов выносливости при оглушении',
    category: 'combat-skills',
    subgroup: 'Mace',
    polarity: 'buff',
    builds: ['melee-slam'],
    summaryRu:
      'Теперь дарует Заряды выносливости при оглушении: 1 за обычных/магических, 2 за редких и 3 за уникальных врагов. Качество даёт 20% more физ. урона (было 20% скорости), база скорости повышена с 60% до 100% + 0.45с Added.',
    beforeAfter: 'Endurance Charges on Stun (1/2/3) · Качество: 20% more Phys',
    buildImpactRu:
      'Самодостаточный генератор выносливости для любого воина и зачистки паков.',
    rawText:
      'Boneshatter grants Endurance Charges on Stun (1 Normal/Magic, 2 Rare, 3 Unique). Quality gives 20% more Physical Damage. Base speed 100% (was 60%) + 0.45s Added Attack Time.',
    entityKind: 'skill',
  },
  {
    id: 'skill-molten-fissures',
    name: 'Volcanic Fissure',
    ruTitle: 'Molten Fissures — нерф афтершоков на 70%, но можно накладывать трещины',
    category: 'combat-skills',
    subgroup: 'Mace',
    polarity: 'nerf',
    builds: ['melee-slam'],
    summaryRu:
      'Минимальный интервал между афтершоками расплавленных трещин увеличен с 0.2 до 0.5 сек, а урон всех афтершоков снижен на 70%. В качестве компенсации разные трещины под одной целью могут срабатывать одновременно.',
    beforeAfter: 'Интервал: 0.2s → 0.5s · Урон афтершоков: -70% less',
    buildImpactRu:
      'Серьёзно режет одиночный взрыв трещин по боссам, требуя генерации сразу множества раздельных трещин.',
    rawText:
      'Molten Fissures can hit same target from multiple fissures simultaneously, but minimum time between aftershocks is 0.5s (was 0.2s) and all aftershocks deal 70% less damage.',
    entityKind: 'skill',
    relatedEntities: ['Forge Hammer'],
  },
  {
    id: 'skill-tornado-rampage',
    name: 'Tornado',
    ruTitle: 'Primal: Tornado +50% физ. урона, Volcano +лимит, Rampage -20% расхода Rage',
    category: 'combat-skills',
    subgroup: 'Primal',
    polarity: 'buff',
    builds: ['melee-slam', 'elemental-caster'],
    summaryRu:
      'Tornado наносит на 50% more физ. урона и получил теги Fire, Cold и Lightning. Volcano даёт +1/+2 к лимиту на 10/20 уровне и чуть больше урона. Rampage тратит 4 Rage/сек вместо 5 и бьёт на 6% сильнее. Spell Totem даёт +20% more за Power Charge вместо 10%.',
    beforeAfter: 'Tornado: +50% more Phys · Spell Totem: 10% → 20% more / Charge',
    buildImpactRu:
      'Укрепляет друида/природные сборки и спелл-тотемы через Power Charges.',
    rawText:
      'Tornado deals 50% more Physical Damage and gains Fire/Cold/Lightning tags. Volcano gains +2 limit at level 20. Rampage costs 4 rage/sec (was 5) and deals 6% more damage. Spell Totem 20% more per Power Charge (was 10%).',
    entityKind: 'skill',
    relatedEntities: ['Volcano', 'Rampage', 'Spell Totem'],
  },
  {
    id: 'skill-quarterstaff',
    name: 'Glacial Cascade',
    ruTitle: 'Боевые посохи — ребаланс Glacial Cascade, Tempest Flurry, Killing Palm и Whirling Assault',
    category: 'combat-skills',
    subgroup: 'Quarterstaff',
    polarity: 'rework',
    builds: ['melee-slam', 'crit-builds'],
    summaryRu:
      'Tempest Flurry (3-4 удары +15% more), Wave of Frost (+12%), Wind Blast (+10%) и Falling Thunder (качество +30% more за заряд) усилены. Но Glacial Cascade потерял 425% more по боссам (теперь 250–345% по уровням), Killing Palm ограничен 2–4 доп. целями, Flicker Strike -35% дистанции, а Whirling Assault потерял скейл AoE.',
    beforeAfter: 'Glacial Cascade боссы: 425% → 345% · Tempest Flurry: +15% more · Flicker: -35% дистанции',
    buildImpactRu:
      'Монахи теряют часть взрывного урона по боссам и авто-зачистку Killing Palm/Flicker, но получают стабильные баффы комбо-атак.',
    rawText:
      'Glacial Cascade deals 250-345% to Frozen (was 425% vs Uniques). Killing Palm capped at 2-4 targets. Flicker Strike 35% reduced distance. Tempest Flurry 3rd/4th hits +15% more. Falling Thunder quality 30% more per charge.',
    entityKind: 'skill',
    relatedEntities: ['Tempest Flurry', 'Falling Thunder', 'Flicker Strike', 'Killing Palm', 'Whirling Assault'],
  },
  {
    id: 'skill-grim-pillars',
    name: 'Grim Pillars',
    ruTitle: 'Калгууранские чары — нерф Grim Pillars и реворк каста Skyfall',
    category: 'spells-minions',
    subgroup: 'Kalguuran',
    polarity: 'nerf',
    builds: ['elemental-caster'],
    summaryRu:
      'Grim Pillars создаёт 5 столбов вместо 8, кастуется 1.0 сек вместо 0.7 сек и наносит 74–111 / 128–191 Cold урона на 20 ур. (было 99–149 / 159–239). Взамен Leylines даёт 10–29% more всего урона (а не только Spell), а Repulsion стоит на 66% меньше Runic Ward.',
    beforeAfter: 'Столбы: 8 → 5 · Каст: 0.7s → 1.0s · Урон: -20–25%',
    buildImpactRu:
      'Спам Grim Pillars сильно порезан, но универсальный Leylines теперь работает даже на атаки.',
    rawText:
      'Grim Pillars creates 5 pillars (was 8), 1.0s cast time (was 0.7s), lower Cold damage. Leylines grants 10-29% more Damage (not only Spell). Repulsion Runic Ward cost -66%.',
    entityKind: 'skill',
    relatedEntities: ['Leylines', 'Skyfall'],
  },

  // ==================== SPIRIT SKILLS ====================
  {
    id: 'spirit-coc',
    name: 'Cast on Critical',
    ruTitle: 'Cast on Critical — убран скрытый множитель генерации энергии',
    category: 'spells-minions',
    subgroup: 'Spirit',
    polarity: 'nerf',
    builds: ['crit-builds', 'elemental-caster'],
    summaryRu:
      'Удалён скрытый множитель, из-за которого Cast on Critical генерировал больше энергии, чем задумано. В сочетании с лимитом 100% Monster Power на генерацию энергии за удар CoC срабатывает заметно реже.',
    beforeAfter: 'Скрытый множитель удалён · Кап энергии за удар: 100% Monster Power',
    buildImpactRu:
      'Авто-каст от критов больше не спамит заклинания с пулемётной скоростью от одного оверкилл-хита.',
    rawText:
      'Cast on Critical: Removed a hidden multiplier resulting in more energy generated than intended. Energy generation percentage capped at 100% of Ailment Threshold.',
    entityKind: 'skill',
  },
  {
    id: 'spirit-charge-regulation',
    name: 'Charge Regulation',
    ruTitle: 'Charge Regulation — замена more Crit на increased Crit и снижение Skill Speed',
    category: 'spells-minions',
    subgroup: 'Spirit',
    polarity: 'nerf',
    builds: ['crit-builds', 'bow-spear'],
    summaryRu:
      'Бонус при наличии Power Charge переведён из 24–26% MORE Critical Hit Chance в 27–30% INCREASED Critical Hit Chance. Скорость умений от Frenzy Charge снижена с 24–25% до 18–19%.',
    beforeAfter: 'Power Charge: 24–26% MORE → 27–30% INCREASED · Speed: 24–25% → 18–19%',
    buildImpactRu:
      'Один из самых заметных нерфов крит-ауры в игре: потеря мультипликативного шанса крита.',
    rawText:
      'Charge Regulation: Now grants 27-30% increased Critical Hit Chance with Power Charge (was 24-26% more) and 18-19% increased Skill Speed with Frenzy Charge (was 24-25%).',
    entityKind: 'skill',
  },
  {
    id: 'spirit-alchemist-boon',
    name: "Alchemist's Boon",
    ruTitle: "Alchemist's Boon — доступен с 4 тира и почти в 3 раза больше зарядов флаконов",
    category: 'spells-minions',
    subgroup: 'Spirit',
    polarity: 'buff',
    builds: ['bow-spear', 'bleed-poison'],
    summaryRu:
      'Теперь открывается как Spirit-камень 4 тира (было 14 тир), даёт 0.40–0.67 зарядов флакона в секунду (было 0.22–0.23), а качество добавляет +0.10/сек вместо +0.03.',
    beforeAfter: 'Тир: 14 → 4 · Заряды/сек: 0.22–0.23 → 0.40–0.67',
    buildImpactRu:
      'Фундаментальный бафф для сустейна флаконов на боссах и для всех билдов Pathfinder.',
    rawText:
      "Alchemist's Boon: Now Tier 4 (was Tier 14), grants 0.40-0.67 Flask Charges per second (was 0.22-0.23), quality +0.10/sec (was +0.03).",
    entityKind: 'skill',
  },
  {
    id: 'spirit-banners',
    name: 'War Banner',
    ruTitle: 'Знамена (Banners) — без общего лимита, 100 Glory и 10 сек длительности',
    category: 'spells-minions',
    subgroup: 'Spirit',
    polarity: 'rework',
    builds: ['melee-slam', 'duelist-shadow'],
    summaryRu:
      'Знамена больше не делят глобальный лимит (до 1 знамени каждого вида), требуют 100 Glory вместо 200 и стоят 10 секунд на всех уровнях, но накапливают вдвое меньше Glory за удар и -50% с уникальных боссов.',
    beforeAfter: 'Цена Glory: 200 → 100 · Лимит: 1 на вид · Набор Glory: ×0.5',
    buildImpactRu:
      'Любой билд теперь может комбинировать несколько разных Знамён (а Tactician — хранить вдвое больше Glory).',
    rawText:
      'Banner Skills limited to 1 per type (no shared global limit), require 100 Glory (was 200), 10s duration, generate half as much Glory per hit.',
    entityKind: 'skill',
  },
  {
    id: 'spirit-plague-heralds',
    name: 'Plague Bearer',
    ruTitle: 'Plague Bearer, Herald of Blood и Herald of Plague — яд, кровь и Necrotic Poison',
    category: 'spells-minions',
    subgroup: 'Spirit',
    polarity: 'rework',
    builds: ['bleed-poison'],
    summaryRu:
      'Plague Bearer хранит 6% ожидаемого урона яда (было 4%), лимит до 22 886 (было 15 257) и накладывает Necrotic Poison (но его собственный взрыв больше не скейлится повторно). Herald of Blood больше не сжигает трупы и даёт +10–29% Bleed Magnitude вместо Aggravate. Herald of Plague разносит ВСЕ обычные яды по разным врагам.',
    beforeAfter: 'Plague Bearer: 4% → 6% (лимит +50%) · Herald of Blood: больше нет сжигания трупов',
    buildImpactRu:
      'Делает ядовитую и кровавую зачистку значительно чище и синергичнее.',
    rawText:
      'Plague Bearer stores 6% (was 4%) up to 22886 (was 15257), inflicts Necrotic Poison, damage unscalable. Herald of Blood no longer destroys corpses, grants Bleed Magnitude. Herald of Plague spreads all regular poisons.',
    entityKind: 'skill',
    relatedEntities: ['Herald of Blood', 'Herald of Plague'],
  },

  // ==================== SUPPORT GEMS ====================
  {
    id: 'sup-brutality',
    name: 'Brutality I',
    ruTitle: 'Brutality I & II — больше не блокируют стихийный урон полностью',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'rework',
    builds: ['melee-slam', 'bleed-poison'],
    summaryRu:
      'Вместо «25%/30% more Physical Damage и 0 стихийного/хаос урона» Brutality I/II теперь дают «25%/30% урона как Extra Physical и 50% less Elemental Damage» (и не режут Chaos!).',
    beforeAfter: 'No Ele/Chaos → Gain 25/30% Extra Phys & 50% less Ele (Chaos работает!)',
    buildImpactRu:
      'Огромное открытие: теперь Brutality можно использовать в гибридных физико-хаосных или стихийно-конверт билдах.',
    rawText:
      'Brutality I/II: Now grant Gain 25%/30% of Damage as Extra Physical Damage and Deal 50% less Elemental Damage (previously Deal 25%/30% More Physical Damage, Deal no Elemental or Chaos Damage).',
    entityKind: 'support',
    relatedEntities: ['Brutality II'],
  },
  {
    id: 'sup-controlled-destruction',
    name: 'Controlled Destruction',
    ruTitle: 'Controlled Destruction — бафф с 25% до 30% more Spell Hit Damage',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'buff',
    builds: ['elemental-caster'],
    summaryRu:
      'Поддерживаемые заклинания теперь наносят 30% more урона ударами (было 25%).',
    beforeAfter: 'Spell Hit Damage: 25% → 30% more',
    buildImpactRu:
      'Безкритовые заклинатели получают чистый апгрейд основного саппорта.',
    rawText:
      'Controlled Destruction: Now grants Supported Spells deal 30% More Hit Damage (previously 25%).',
    entityKind: 'support',
  },
  {
    id: 'sup-chain',
    name: 'Chain I',
    ruTitle: 'Chain I, II & III — штраф урона больше не режет первый удар',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'buff',
    builds: ['bow-spear', 'elemental-caster'],
    summaryRu:
      'Штраф урона у Chain I, II и III теперь действует только на последующие отскоки, но не на первое попадание.',
    beforeAfter: 'Штраф первого удара: удалён (работает только на цепях)',
    buildImpactRu:
      'Теперь саппорты Chain можно оставлять в связке даже на боссах без потери соло-ДПС.',
    rawText:
      'Chain I, Chain II and Chain III: The Damage penalty now does not apply to the first hit, only the chains.',
    entityKind: 'support',
    relatedEntities: ['Chain II', 'Chain III'],
  },
  {
    id: 'sup-arcane-surge',
    name: 'Arcane Surge',
    ruTitle: 'Arcane Surge Support — срабатывает после траты 40% маны вместо 100%',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'buff',
    builds: ['elemental-caster'],
    summaryRu:
      'Порог срабатывания снижен с 100% до 40% максимальной маны, а базовая длительность самого баффа Arcane Surge в игре удвоена с 4 до 8 секунд.',
    beforeAfter: 'Порог маны: 100% → 40% · Бафф: 4s → 8s',
    buildImpactRu:
      'Почти 100% аптайм Arcane Surge на любом заклинателе без вложений в оверкост маны.',
    rawText:
      'Arcane Surge: Now grants Arcane Surge after spending 40% of max Mana (was 100%), lasting 8 seconds (was 10s on support, 4s base buff).',
    entityKind: 'support',
  },
  {
    id: 'sup-ambush-find-weakness',
    name: 'Find Weakness',
    ruTitle: 'Ambush → Find Weakness — удалён +100% more Crit по Full Life',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'nerf',
    builds: ['crit-builds'],
    summaryRu:
      'Ambush переименован в Find Weakness. Вместо 100% more шанса крита по целям с полным здоровьем теперь накладывает 5 стаков Critical Weakness (что после нерфа даёт +5% итогового крита).',
    beforeAfter: '100% more Crit (Full Life) → 5 Critical Weakness (+5% итогового крита)',
    buildImpactRu:
      'Сильно урезает ваншот-потенциал критовых билдов на паках.',
    rawText:
      'Ambush renamed to Find Weakness. No longer grants 100% more Crit Chance vs Full Life; now inflicts 5 Critical Weakness on Hit vs Full Life.',
    entityKind: 'support',
  },
  {
    id: 'sup-supercritical',
    name: 'Supercritical',
    ruTitle: 'Supercritical — снижение бонуса крит. урона со 100% до 75%',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'nerf',
    builds: ['crit-builds'],
    summaryRu:
      'Бонус к Critical Damage Bonus уменьшен со 100% до 75%.',
    beforeAfter: 'Critical Damage Bonus: 100% → 75%',
    buildImpactRu:
      'Часть общепатчевого нерфа потолка критового урона.',
    rawText:
      'Supercritical: Now grants Supported Skills have 75% Increased Critical Damage Bonus (previously 100%).',
    entityKind: 'support',
  },
  {
    id: 'sup-ignite',
    name: 'Ignite I',
    ruTitle: 'Ignite I, II & III — нерф Flammability, но поджог тикает быстрее',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'rework',
    builds: ['elemental-caster'],
    summaryRu:
      'Величина Flammability снижена с 100%/150%/200% more до 30%/40%/50% more, но взамен поджоги наносят урон на 20%/25%/30% быстрее.',
    beforeAfter: 'Flammability: 100–200% → 30–50% · Скорость тиков: +20–30% faster',
    buildImpactRu:
      'Сложнее поджигать боссов без доп. вложений, но сам горение наносит ДПС быстрее (плюс база Ignite выросла до 5 сек).',
    rawText:
      'Ignite I/II/III: Flammability Magnitude 30/40/50% more (was 100/150/200%), Ignites deal Damage 20/25/30% faster.',
    entityKind: 'support',
    relatedEntities: ['Ignite II', 'Ignite III'],
  },
  {
    id: 'sup-expanse',
    name: 'Expanse',
    ruTitle: 'Expanse — +100% Area of Effect (было 50%), но в семье AoE',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'buff',
    builds: ['melee-slam', 'elemental-caster'],
    summaryRu:
      'Теперь даёт 100% increased Area of Effect (было 50%), но отнесён к семейству Increased Area of Effect Support (нельзя сочетать с другими AoE-саппортами этой семьи).',
    beforeAfter: 'AoE: 50% → 100% · Добавлено ограничение семейства AoE',
    buildImpactRu:
      'Огромный радиус в одном слоте для умений с КД.',
    rawText:
      'Expanse: Now grants 100% increased Area of Effect (previously 50%), and now belongs to the Increased Area of Effect Support Family.',
    entityKind: 'support',
  },
  {
    id: 'sup-swift-affliction',
    name: 'Swift Affliction I',
    ruTitle: 'Swift Affliction I & II — дополнительно +30% more величины состояний (Ailments)',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'buff',
    builds: ['bleed-poison', 'chaos-dot'],
    summaryRu:
      'В дополнение к старым эффектам оба саппорта теперь дают 30% more Damaging Ailment Magnitude (поджог, яд, кровотечение).',
    beforeAfter: 'Новое: +30% more Damaging Ailment Magnitude',
    buildImpactRu:
      'Маст-хэв камень поддержки для любых ядовитых, огненных DoT и блид-билдов.',
    rawText:
      'Swift Affliction I and II: Now grant 30% more Damaging Ailment magnitude in addition to their other effects.',
    entityKind: 'support',
    relatedEntities: ['Swift Affliction II'],
  },
  {
    id: 'sup-removed-gems',
    name: 'Elemental Penetration',
    ruTitle: 'Удаление десятков старых саппортов (Volatility, Bleed I-IV, Poison I-III, Pinpoint Crit) и единый Elemental Penetration',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'nerf',
    builds: ['crit-builds', 'bleed-poison', 'elemental-caster'],
    summaryRu:
      'Больше нельзя получить: Volatility и Catharsis (удалены из инвентарей), Pinpoint Critical, Inexorable Critical I/II, Bleed I–IV, Poison I–III, Incision, Armour Break I–III, Brutus\' Brain, Urgent Totems III, Reinforced Totems I/II. Fire/Cold/Lightning Penetration объединены в новый Elemental Penetration.',
    beforeAfter: 'Удалены ~25 старых тир-саппортов · 3 пенетры → Elemental Penetration',
    buildImpactRu:
      'Сильнейшая чистка таблицы камней поддержки — многие старые связки (особенно на халявный шанс крита/яда/блида) больше не существуют.',
    rawText:
      'Cold/Fire/Lightning Penetration converted to Elemental Penetration. Volatility and Catharsis deleted. Bleed I-IV, Poison I-III, Pinpoint Critical, Inexorable Critical I-II, Incision, Armour Break I-III can no longer be obtained.',
    entityKind: 'support',
  },
  {
    id: 'sup-new-lineage',
    name: "Darktongue's Reproach",
    ruTitle: '12 новых Lineage-камней и 55+ новых обычных камней поддержки',
    category: 'support-gems',
    subgroup: 'Lineage Support',
    polarity: 'new',
    builds: ['duelist-shadow', 'chaos-dot', 'melee-slam', 'elemental-caster'],
    summaryRu:
      'Добавлены 12 уникальных Lineage Support (Darktongue\'s Reproach, Greatwolf\'s Bane, Hyrri\'s Draw, Innocence\'s Ambition, Lundara\'s Gale, Meginord\'s Pride, Ngamahu\'s Fire и др.) и более 55 новых саппортов (Combustion, Decay, Skitterbots, Impaling Blade I-III, Fire/Cold/Lightning Inhibitor, Sandstorm и др.).',
    beforeAfter: '+12 Lineage Supports · +55 обычных камней поддержки',
    buildImpactRu:
      'Заменяют удалённые тир-камни новыми узкоспециализированными механиками для ловушек, теней, прокола, распада и инфузий.',
    rawText:
      'Added 12 new Lineage Supports (Darktongue\'s Reproach, Greatwolf\'s Bane, Hyrri\'s Draw, etc.) and 55+ new Support Gems including Decay, Skitterbots, Combustion, Impaling Blade, Inhibitors.',
    entityKind: 'support',
    relatedEntities: ["Greatwolf's Bane", "Hyrri's Draw", 'Decay', 'Skitterbots', 'Combustion'],
  },
  {
    id: 'sup-ricochet-heavy',
    name: 'Ricochet I',
    ruTitle: 'Ricochet I/II и Heavy Projectiles I/II — 100% отскок и бонус урона',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'buff',
    builds: ['bow-spear', 'crossbow-grenade'],
    summaryRu:
      'Ricochet I/II дают 75%/100% шанса отскока от стен (было 40%/50%) с множителем маны 120%. Бывший Projectile Deceleration I/II переименован в Heavy Projectiles I/II и даёт +10%/15% more урона снарядами. Взамен Projectile Acceleration I/II потерял more Projectile Speed (теперь increased).',
    beforeAfter: 'Ricochet II: 50% → 100% отскок · Heavy Projectiles: +10%/15% more',
    buildImpactRu:
      'Медленные, но тяжёлые проджектайлы получают прямой множитель урона, а рикошет в подземельях стал гарантированным.',
    rawText:
      'Ricochet I/II grant 75%/100% chance to Chain from terrain (was 40%/50%), 120% cost. Projectile Deceleration renamed Heavy Projectiles I/II (+10%/15% more damage).',
    entityKind: 'support',
    relatedEntities: ['Ricochet II', 'Heavy Projectiles I', 'Heavy Projectiles II'],
  },
  {
    id: 'sup-decaying-hex',
    name: 'Decaying Hex',
    ruTitle: 'Decaying Hex, Derange и Withering Touch — мощные баффы для Chaos DoT',
    category: 'support-gems',
    subgroup: 'Support',
    polarity: 'buff',
    builds: ['chaos-dot'],
    summaryRu:
      'Decaying Hex теперь вешает новый стак Decay. Derange даёт 30% more не-айльмент DoT и работает с потоковыми умениями (ценой +100% ES от манакоста). Withering Touch больше не режет урон умения на 25% less! А Acrimony даёт 20% more DoT и -100% регенерации врага.',
    beforeAfter: 'Withering Touch: убран -25% less dmg · Derange: 30% more DoT · Acrimony: +20% more',
    buildImpactRu:
      'Комплексное усиление всех саппортов для Essence Drain, Contagion и Soul Extraction.',
    rawText:
      'Decaying Hex applies Decay. Derange grants 30% more non-Ailment DoT and supports Channelled skills. Withering Touch no longer has 25% less Damage. Acrimony grants 20% more non-Ailment DoT.',
    entityKind: 'support',
    relatedEntities: ['Derange', 'Withering Touch', 'Acrimony'],
  },

  // ==================== PLAYER MECHANICS & PASSIVE TREE ====================
  {
    id: 'mech-crit-tree',
    name: 'Critical Weakness',
    ruTitle: 'Глобальный нерф крита: зачистка Древа, Самоцветов и Critical Weakness',
    category: 'mechanics-tree',
    subgroup: 'Mechanic',
    polarity: 'nerf',
    builds: ['crit-builds'],
    summaryRu:
      'Почти все ноды на Increased Critical Hit Chance удалены с пассивного дерева (заменены на условный урон или Crit Bonus). Critical Hit Chance больше не роллится на самоцветах. Critical Weakness теперь даёт +1% к ИТОГОВОМУ криту (было к базовому) и максимум 10 стаков вместо 20.',
    beforeAfter: 'Дерево и самоцветы: без Crit Chance · Critical Weakness: +1% Total (макс 10)',
    buildImpactRu:
      'Достичь 100% шанса крита на любом билде стало радикально сложнее; основной источник крита теперь — база оружия (до 57–66% local), перчатки и уникальные предметы.',
    rawText:
      'Removed almost all increased Critical Hit chance from Passive Tree and Jewels. Critical Weakness now grants +1% to Total Critical Hit Chance (previously Base), max 10 stacks (was 20).',
    entityKind: 'keystone',
  },
  {
    id: 'mech-bleed-poison-ignite',
    name: 'Necrotic Poison',
    ruTitle: 'Апгрейд Ailments: база Bleed ×2, Poison 4 сек, Necrotic Poison, Ignite 5 сек, Exposure -30%',
    category: 'mechanics-tree',
    subgroup: 'Mechanic',
    polarity: 'buff',
    builds: ['bleed-poison', 'elemental-caster', 'bow-spear'],
    summaryRu:
      'Базовая величина Bleeding удвоена с 15% до 30% пре-митигейшн физ. урона и длится 8 сек на монстрах (было 5). Poison длится 4 сек (было 2). Введён Necrotic Poison (не занимает лимит ядов). Ignite длится 5 сек (было 4). Exposure снижает резисты на -30% вместо -20%.',
    beforeAfter: 'Bleed: 15% → 30% (8s) · Poison: 2s → 4s · Ignite: 4s → 5s · Exposure: -20% → -30%',
    buildImpactRu:
      'Порог входа в DoT стал жёстче (убраны шансы яда/блида с дерева), но при сборе шанса само состояние наносит вдвое больше базового урона.',
    rawText:
      'Bleeding base Magnitude is 30% (was 15%) and duration 8s on monsters (was 5s). Poison duration 4s (was 2s). Introduced Necrotic Poison. Ignite 5s (was 4s). Exposure -30% (was -20%).',
    entityKind: 'skill',
  },
  {
    id: 'mech-withered-impale',
    name: 'Withered',
    ruTitle: 'Withered усилит любой DoT, а Impale взрывает отравленных врагов',
    category: 'mechanics-tree',
    subgroup: 'Mechanic',
    polarity: 'rework',
    builds: ['chaos-dot', 'bleed-poison'],
    summaryRu:
      'Withered теперь увеличивает получаемый Damage over Time (5% за стак до 10 стаков) вместо общего Chaos Damage Taken. Для чистого хит-хаоса добавлен новый Keystone Withering Disintegration. Impale ограничен 20 стаками (было 60), но извлечение Impale из отравленной цели вызывает физ-взрыв в радиусе 1.5м.',
    beforeAfter: 'Withered: Chaos Taken → DoT Taken · Impale лимит: 60 → 20 (+Poison взрыв)',
    buildImpactRu:
      'Открывает гибридные билды Poison + Impale и усиливает любой DoT (включая Ignite/Bleed) через Withered.',
    rawText:
      'Withered now inflicts 5% increased Damage over Time Taken up to 10 stacks (previously Chaos Damage Taken). Impale default limit 20 (was 60); extracting Impale from a Poisoned target causes an explosion.',
    entityKind: 'keystone',
  },
  {
    id: 'mech-jewel-sockets',
    name: 'Pain Attunement',
    ruTitle: 'Реворк Древа: 63 гнезда самоцветов за Notable-нодами и макс. заряды +2 → +1',
    category: 'mechanics-tree',
    subgroup: 'Keystone',
    polarity: 'nerf',
    builds: ['crit-builds', 'elemental-caster', 'melee-slam'],
    summaryRu:
      'Гнёзда самоцветов убраны с магистралей характеристик — теперь их 63 за ключевыми ветками (бесплатный полный сброс дерева!). Макс. Endurance/Frenzy/Power заряды снижены на дереве с +2 до +1. Pain Attunement переработан (20% more на 8 сек при получении удара на Low Life, но враги бьют по вам на 50% сильнее критом).',
    beforeAfter: 'Заряды на дереве: +2 → +1 · Радиус самоцветов: -30% · Гнёзд: 63 за Notable',
    buildImpactRu:
      'Пресекает дешёвый «стэкинг» самоцветов вдоль дорог и ограничивает верхний предел зарядов. Выдан бесплатный респек всем персонажам.',
    rawText:
      'Jewel Sockets removed from attribute highways (63 total behind Notables). Maximum Charge passives reduced from +2 to +1. Pain Attunement reworked. Free Passive Tree refund granted.',
    entityKind: 'keystone',
    relatedEntities: ['Unwavering Stance', 'Dance with Death'],
  },
  {
    id: 'mech-new-keystones',
    name: 'Arcane Archery',
    ruTitle: '6 новых Keystones: Arcane Archery, Trarthan Ingenuity, Withering Disintegration и др.',
    category: 'mechanics-tree',
    subgroup: 'Keystone',
    polarity: 'new',
    builds: ['bow-spear', 'crossbow-grenade', 'chaos-dot', 'duelist-shadow'],
    summaryRu:
      'Новые ключевые умения: Arcane Archery (можно взять Wand вместе с Bow, -50% бонусов с Wand), Trarthan Ingenuity (гранаты любым оружием за 10 зарядов мана-флакона), Withering Disintegration (Withered усиливает Chaos Hit, но вы не наносите DoT), Indomitable Will (Stun/Ailment от маны вместо ES), Embrace the Night (механика Nightguard без Spirit), Emergency Aid (компаньоны пьют ваш Life Flask).',
    beforeAfter: '+6 новых Keystones · Комбо Bow+Wand · Гранаты в ближнем бою',
    buildImpactRu:
      'Огромный простор для нестандартных теорикрафтов 1.0.0 — от лучников с жезлом до бесспиритных ассасинов с Nightguard.',
    rawText:
      'Added 6 new Keystones: Emergency Aid, Trarthan Ingenuity, Arcane Archery, Withering Disintegration, Indomitable Will, Embrace the Night.',
    entityKind: 'keystone',
    relatedEntities: ['Trarthan Ingenuity', 'Withering Disintegration', 'Indomitable Will', 'Embrace the Night', 'Emergency Aid'],
  },
  {
    id: 'mech-flask-tree',
    name: 'Flask Passives',
    ruTitle: 'Древо и флаконы: ×2–2.5 к пассивкам флаконов и фиксированная длительность',
    category: 'mechanics-tree',
    subgroup: 'Mechanic',
    polarity: 'buff',
    builds: ['bow-spear', 'bleed-poison', 'melee-slam'],
    summaryRu:
      'Пассивные ноды флаконов на дереве усилены в 2–2.5 раза (25% скорости восстановления мана-флаконов, 20% рековери HP, 0.25 зарядов/сек). Бонусы «во время эффекта флакона» теперь действуют фиксированное время и не спадают при заполнении HP/Маны. Максимум слотов амулетов (Charm Slots) увеличен с 3 до 6.',
    beforeAfter: 'Пассивки флаконов: ×2–2.5 · Charm Slots: 3 → 6',
    buildImpactRu:
      'Боевой сустейн на боссах без лича становится полноценно жизнеспособным.',
    rawText:
      'Mana/Life Flask passive nodes multiplied by 2x-2.5x. During-flask bonuses changed to fixed duration. Maximum Charm Slots increased to 6 (previously 3).',
    entityKind: 'mechanic' as Poe2EntityRef['kind'],
  },

  // ==================== UNIQUES & GEAR ====================
  {
    id: 'gear-caster-weapons',
    name: 'Dueling Wand',
    ruTitle: 'Оружие кастеров (Staves, Wands, Foci) — нерф +Gem Levels и перевод в Префиксы',
    category: 'items-uniques',
    subgroup: 'Equipment',
    polarity: 'nerf',
    builds: ['elemental-caster', 'chaos-dot', 'minion-totem'],
    summaryRu:
      'Потолок +уровней ко всем чарам снижен: Посохи +4 (было +6), Жезлы +3 (было +4), Фокусы +1 (было +2); профильные теги: Посохи +5 (было +7), Жезлы +4 (было +5). Все +уровни перенесены в Префиксы, а префиксы на increased Spell/Elemental Damage заменены на более низкие значения MORE Damage.',
    beforeAfter: 'Staff: +6/+7 → +4/+5 · Wand: +4/+5 → +3/+4 · Focus: +2 → +1 (Prefixes)',
    buildImpactRu:
      'Крупнейший сдвиг экипировки для всех кастеров: +уровни больше не перекрывают любые другие моды на порядок, а крафт палок полностью перестраивается.',
    rawText:
      'Staff max +all Spell Gems +4 (was +6), +tag +5 (was +7). Wand +3/+4 (was +4/+5). Focus +1 (was +2). Now Prefixes instead of Suffixes. Spell damage prefixes changed to lower More Damage.',
    entityKind: 'unique',
  },
  {
    id: 'gear-2h-crit',
    name: 'Giant Maul',
    ruTitle: 'Оружие ближнего боя: двуручки 1.3× (было 1.4×) и локальный крит на оружии',
    category: 'items-uniques',
    subgroup: 'Equipment',
    polarity: 'rework',
    builds: ['melee-slam', 'crit-builds'],
    summaryRu:
      'Урон двуручного боевого оружия (Quarterstaves, 2H Maces, Crossbows) снижен с ~1.4× до ~1.3× от одноручного, плоские добавки -9%. Моды шанса крита на оружии переведены с плоского +4.4–5% на локальный 57–66% increased Critical Hit Chance (на перчатках теперь роллится Crit Chance вместо Crit Damage).',
    beforeAfter: '2H множитель: 1.4× → 1.3× · Крит на оружии: +5% плоский → 57–66% local',
    buildImpactRu:
      'База оружия с высоким встроенным критом (13% Quarterstaff, 8.5–10% Crossbow) становится в разы ценнее.',
    rawText:
      'Two-handed Martial Weapons deal ~1.3x of One-handed (was 1.4x). Critical Hit Chance on Martial Weapons now Increased Local (57-66% T1) instead of flat +. Gloves roll Crit Chance instead of Crit Damage.',
    entityKind: 'unique',
  },
  {
    id: 'uniq-alphas-howl',
    name: "Alpha's Howl",
    ruTitle: "Alpha's Howl — реворк: стая волков (Werewolf Pack), но 60 Spirit вместо 100",
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'rework',
    builds: ['minion-totem', 'melee-slam'],
    summaryRu:
      'Теперь дарует умение Werewolf Pack (призывает стаю волков-компаньонов, взрывающихся холодом при смерти и усиливаемых Lunar Blessing) и модификатор Packleader, но бонус Духа снижен со +100 до +60 Spirit.',
    beforeAfter: 'Spirit: +100 → +60 · Новое: Werewolf Pack & Packleader',
    buildImpactRu:
      'Нерф как универсальной «шапки ради +100 духа», но крутой билд-образующий уник под оборотней и компаньонов.',
    rawText:
      "Alpha's Howl: Now grants Werewolf Pack Skill and Packleader, and +60 to Spirit (previously +100).",
    entityKind: 'unique',
  },
  {
    id: 'uniq-headhunter',
    name: 'Headhunter',
    ruTitle: 'Headhunter — статы урезаны вдвое, добавлен уникальный осквернённый энчант',
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'nerf',
    builds: ['bow-spear', 'melee-slam', 'crit-builds'],
    summaryRu:
      'Сила и Ловкость на поясе снижены с +20–40 до +10–20. При осквернении Headhunter теперь может получить особый энчант, подменяющий определённый украденный мод редких монстров на другой специфический мод.',
    beforeAfter: 'STR/DEX: +20–40 → +10–20 · Новый Corruption Enchant',
    buildImpactRu:
      'Меньше базовых атрибутов, но больше пространства для рискованного ваал-гамблинга.',
    rawText:
      'Headhunter: Now has +10-20 Strength and Dexterity (previously +20-40). Corrupting now has a chance to grant a special Corruption Enchantment.',
    entityKind: 'unique',
  },
  {
    id: 'uniq-rathpith',
    name: 'Rathpith Globe',
    ruTitle: 'Rathpith Globe — крит за 100 HP порезан в 3 раза (3% → 1%)',
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'nerf',
    builds: ['crit-builds', 'elemental-caster', 'chaos-dot'],
    summaryRu:
      'Non-Channelling умения теперь получают лишь 1% increased Spell Critical Hit Chance за каждые 100 Max Life (было 3%), хотя урон чар слегка поднят с 6% до 7% за 100 HP. Добавлены Vaal Cultivation моды для DoT и миньонов.',
    beforeAfter: 'Крит за 100 HP: 3% → 1% · Урон чар за 100 HP: 6% → 7%',
    buildImpactRu:
      'Жёстко ограничивает хп-стак крит-магов, хотя не-критовые билды через HP даже немного выиграли.',
    rawText:
      'Rathpith Globe: 1% increased Spell Crit Chance per 100 Maximum Life (was 3%) and 7% increased Spell Damage per 100 Maximum Life (was 6%). Added DoT and Minion Vaal Cultivation mods.',
    entityKind: 'unique',
  },
  {
    id: 'uniq-brass-dome',
    name: 'The Brass Dome',
    ruTitle: 'The Brass Dome — штраф макс. резистов увеличен до -10%..-5%',
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'nerf',
    builds: ['melee-slam'],
    summaryRu:
      'Штраф ко всем максимальным стихийным сопротивлениям усилен с -5..-1% до -10..-5%.',
    beforeAfter: 'Max Elemental Res: -5..-1% → -10..-5%',
    buildImpactRu:
      'Заставляет искать идеальный ролл (-5%) или компенсировать кап сопротивлений.',
    rawText:
      'The Brass Dome: Now has -10 to -5% to all Maximum Elemental Resistances (previously -5 to -1%).',
    entityKind: 'unique',
  },
  {
    id: 'uniq-doryanis-prototype',
    name: "Doryani's Prototype",
    ruTitle: "Doryani's Prototype — встроенный штраф -20..-40% Lightning Res",
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'buff',
    builds: ['elemental-caster', 'crossbow-grenade', 'bow-spear'],
    summaryRu:
      'Броня теперь сама даёт от -20% до -40% Lightning Resistance (в плюс к своей механике!), но больше не может получить cultivated-мод на сопротивление молнии.',
    beforeAfter: 'Новое: -20% до -40% Lightning Resistance на броне',
    buildImpactRu:
      'Облегчает уход в глубокий минус по сопротивлению молнии для резкого буста молниевых билдов.',
    rawText:
      "Doryani's Prototype: Now provides -20 to -40% Lightning Resistance. Can no longer gain cultivated lightning resistance modifier.",
    entityKind: 'unique',
  },
  {
    id: 'uniq-tangletongue',
    name: 'Tangletongue',
    ruTitle: 'Tangletongue и Seed of Cataclysm — нерф шанса крита',
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'nerf',
    builds: ['crit-builds', 'bow-spear'],
    summaryRu:
      'Tangletongue теперь даёт +4–6% к базовому криту (было +5–8%), а Seed of Cataclysm — 25–40% шанса крита чар (было 30–50%).',
    beforeAfter: 'Tangletongue: +5–8% → +4–6% · Seed: 30–50% → 25–40%',
    buildImpactRu:
      'Умеренное снижение лучших критовых уников патча.',
    rawText:
      'Tangletongue now grants +4-6% to Critical Hit Chance (was +5-8%). Seed of Cataclysm grants 25-40% increased Spell Crit Chance (was 30-50%).',
    entityKind: 'unique',
    relatedEntities: ['Seed of Cataclysm'],
  },
  {
    id: 'uniq-adorned',
    name: 'The Adorned',
    ruTitle: 'The Adorned — сжатие разброса для Magic (13–127%) и нерф Rare (3–29%)',
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'nerf',
    builds: ['crit-builds', 'elemental-caster', 'melee-slam'],
    summaryRu:
      'Эффект осквернённых Magic-самоцветов изменён с 0–150% на 13–127%, а Rare-самоцветов — резко снижен с 0–75% до 3–29%. Также радиус всех радиусных самоцветов (включая Against the Darkness, чей Дух снижен до +6–8) урезан на 30%.',
    beforeAfter: 'Magic: 0–150% → 13–127% · Rare: 0–75% → 3–29% · Радиус джевелов: -30%',
    buildImpactRu:
      'В паре с удалением 63 гнёзд с магистралей эндгейм-потолок через самоцветы серьёзно урезан.',
    rawText:
      'The Adorned: 13-127% for Corrupted Magic Jewels (was 0-150%), 3-29% for Corrupted Rare Jewels (was 0-75%). All radius jewels lowered by 30%. Against the Darkness +6-8 Spirit (was +8-12).',
    entityKind: 'unique',
    relatedEntities: ['Against the Darkness'],
  },
  {
    id: 'uniq-umbilicus-xoph',
    name: 'Umbilicus Immortalis',
    ruTitle: 'Реворки уников: Umbilicus Immortalis, Xoph\'s Blood, Pandemonius и 40+ других',
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'rework',
    builds: ['minion-totem', 'elemental-caster', 'bleed-poison'],
    summaryRu:
      'Масштабный редизайн более 40 существующих уников: Umbilicus Immortalis делает Undead-миньонов неубиваемыми и делится Life Flask; Xoph\'s Blood даёт Avatar of Fire; Pandemonius инвертирует стихийные резисты замороженных врагов; Blood Price даёт Blood Magic и физ. урон от траты HP; Tidebreaker роняет гигантский якорь при оглушении.',
    beforeAfter: '40+ переработанных уников · Новые встроенные скиллы с сокетами',
    buildImpactRu:
      'Огромный пласт новых билд-образующих предметов: многие старые «шард-уники» теперь дают уникальные активные скиллы.',
    rawText:
      'Over 40 Unique items reworked: Umbilicus Immortalis (Undead Minions cannot be killed), Xoph\'s Blood (Avatar of Fire), Pandemonius (invert Frozen resistances), Blood Price (Blood Magic), Tidebreaker (Anchor Drop).',
    entityKind: 'unique',
    relatedEntities: ["Xoph's Blood", 'Pandemonius', 'Blood Price', 'Tidebreaker', 'Radiant Grief'],
  },
  {
    id: 'uniq-spirit-sceptres',
    name: 'Sacred Flame',
    ruTitle: 'Sacred Flame и трио Guiding Palm / Palm of the Dreamer — -50%..-100% Spirit',
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'nerf',
    builds: ['minion-totem', 'elemental-caster'],
    summaryRu:
      'Sacred Flame и все три Guiding Palm (Eye / Heart / Mind) теперь имеют 50% reduced Spirit, а Palm of the Dreamer — 100% reduced Spirit.',
    beforeAfter: 'Sacred Flame / Guiding Palm: 50% reduced Spirit · Palm of the Dreamer: 100% reduced',
    buildImpactRu:
      'Больше не позволяют дешёво разгонять десятки миньонов или множество аур одним скипетром.',
    rawText:
      'Sacred Flame, Guiding Palm of the Eye/Heart/Mind now have 50% reduced Spirit. Palm of the Dreamer now has 100% reduced Spirit.',
    entityKind: 'unique',
    relatedEntities: ['Guiding Palm of the Eye', 'Palm of the Dreamer'],
  },
  {
    id: 'uniq-rite-of-passage',
    name: 'Rite of Passage',
    ruTitle: 'Rite of Passage (Чарм Кота) — ребаланс всех 9 Духов и тройной нерф Spirit Of The Cat',
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'nerf',
    builds: ['crit-builds', 'bow-spear', 'elemental-caster', 'duelist-shadow'],
    summaryRu:
      'Таргет-нерф главного chase-чарма 0.5/0.5.5: Spirit Of The Cat теперь даёт 30% Critical Hit Chance (было 100%), 10% Skill Speed (было 30%), 5% Movement Speed (было 15%) и 60% Evasion + призыв духовных котов по Low Life врагам. Перебалансированы и все остальные 8 духов: Stag (+3% макс. эл. рез., 10% Skill Speed, 5% MS, 20% Extra Lightning), Wolf (10% Skill Speed, 5% MS, 10% Armour Break), Boar (20% Extra Phys, 50% Bleed, -8% урона), Owl (20% Extra Cold, 25% ES Recharge), Serpent (20% Extra Chaos, 50% Poison), Primate (+23%/+3% Chaos Res, 30% Minion Dmg), Bear и Ox.',
    beforeAfter: 'Cat Crit: 100% → 30% · Skill Speed: 30% → 10% · Move Speed: 15% → 5%',
    buildImpactRu:
      'Чарм Кота больше не закрывает крит и скорость в одиночку; вместо него растёт ценность Stag, Wolf, Boar и новых 6 слотов чармов.',
    rawText:
      'Spirit buffs granted by Rite of Passage changed: Spirit Of The Cat now grants 60% Evasion, 30% Critical Hit chance (was 100%), 10% Skill Speed (was 30%), 5% Movement Speed (was 15%) and summons spiritual Cats hitting low life enemies. Stag, Wolf, Boar, Owl, Serpent, Primate, Bear and Ox spirits also rebalanced.',
    entityKind: 'unique',
    relatedEntities: ['Spirit Of The Cat', 'Spirit Of The Stag', 'Spirit Of The Wolf', 'Spirit Of The Boar', 'Pragmatism'],
  },
  {
    id: 'uniq-pragmatism',
    name: 'Pragmatism',
    ruTitle: 'Pragmatism — удаление «бесплатных» чармов и реворк в Wildwood Empowerment',
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'rework',
    builds: ['crit-builds', 'bow-spear'],
    summaryRu:
      'Броня перенесена на базу Maji Platemail, получила +17% Chaos Res (было -17%), 200–260% Armour/Evasion (было до 300%) и +1–3 Charm Slots. Главное свойство «Charms use no Charges» удалено: теперь чармы нельзя использовать, а вместо этого вы получаете пассивные баффы Wildwood Empowerment за каждый надетый чарм.',
    beforeAfter: 'Нет бесплатных чармов → пассивный Wildwood Empowerment · +1–3 Charm Slots',
    buildImpactRu:
      'Разрывает связку 0.5.5 с бесконечным проком Rite of Passage; для активных чармов теперь нужен Bounty или высокий реген зарядов.',
    rawText:
      'Pragmatism reworked: Maji Platemail base, +17% Chaos Res (was -17%), +1-3 Charm Slots. No longer has Charms use no Charges; now has Charms cannot be used and grants Wildwood Empowerment Bonuses based on equipped charms.',
    entityKind: 'unique',
    relatedEntities: ['Rite of Passage', 'Bounty', 'Rune of Liberation'],
  },
  {
    id: 'gear-aldur-legacy-runes',
    name: 'Legacy of Hoghunt',
    ruTitle: 'Руны 0.5 Aldur\'s Legacy — привязка Socket-Bound, запрет в Татуировках и нерфы',
    category: 'items-uniques',
    subgroup: 'Equipment',
    polarity: 'nerf',
    builds: ['melee-slam', 'crit-builds', 'elemental-caster'],
    summaryRu:
      'Все Aldur\'s Legacy Runes (из лиги 0.5) стали Socket-Bound и запрещены в татуировках Martial Artist Runic Meridian (команда возврата /reclaimsocketboundtattooedrunes). Legacy of Kingsguard отключена; Legacy of Hoghunt порезана с +5% до +3% крита; Wanderlust даёт 66% reduced Slow Potency вместо иммунитета; Elevore переработана (случайный чарм при Deflect вместо +1 слота и 1 заряда/сек). Но взамен Rune of Liberation даёт +1 слот чарма в оружии, а также добавлено 7 новых Legacy-рун.',
    beforeAfter: 'Kingsguard отключена · Hoghunt: +5% → +3% крит · Запрет в татуировках · +7 новых рун',
    buildImpactRu:
      'Закрывает читерские слоты татуировок и дешёвый иммунитет к замедлениям 0.5, одновременно открывая +1 слот чарма через Rune of Liberation.',
    rawText:
      "Aldur's Legacy Runes are now Socket-Bound and cannot be socketed in Martial Artist Runic Meridian Tattoos. Legacy of Kingsguard disabled, Legacy of Hoghunt +3% Crit (was +5%), Legacy of Wanderlust 66% reduced Slowing Potency, Legacy of Elevore triggers random Charm on Deflect. Added 7 new Legacy Runes and Rune of Liberation (+1 Charm Slot in Weapon).",
    entityKind: 'unique',
    relatedEntities: ['Legacy of Kingsguard', 'Legacy of Wanderlust', 'Legacy of Elevore', 'Rune of Liberation', 'Martial Artist'],
  },
  {
    id: 'gear-runes-buffs',
    name: 'Iron Rune',
    ruTitle: 'Руны кастеров и сустейна — бафф в 1.5–2 раза (Desert, Glacial, Storm, Body, Mind)',
    category: 'items-uniques',
    subgroup: 'Equipment',
    polarity: 'buff',
    builds: ['elemental-caster', 'melee-slam'],
    summaryRu:
      'Desert, Glacial и Storm Runes в жезлах/посохах теперь дают 12/14/16/18% Extra Fire/Cold/Lightning (было 6/8/10/12%). Iron Runes дают до 60% Spell Damage (было 35%). Body/Mind Runes усилили лич HP и маны до 5–8% в оружии. Улучшен и потолок качества предметов: хардкап поднят с 40% до 50%.',
    beforeAfter: 'Элементальные руны: 6–12% → 12–18% · Iron Rune: 35% → 60% · Кап качества: 40% → 50%',
    buildImpactRu:
      'Частично компенсирует нерф +уровней на посохах/жезлах и делает сокеты в оружии гораздо весомее.',
    rawText:
      'Desert/Glacial/Storm Runes grant 12/14/16/18% Extra Damage in Wands/Staves (was 6/8/10/12%). Iron Runes up to 60% Spell Damage (was 35%). Hard cap on item quality is now 50% (was 40%).',
    entityKind: 'unique',
    relatedEntities: ['Desert Rune', 'Glacial Rune', 'Storm Rune', 'Body Rune'],
  },
  {
    id: 'uniq-new-100-roster',
    name: 'Windripper',
    ruTitle: '67 новых уникальных предметов (Windripper, Abyssus, Seven-League Step, Kaom\'s Roots)',
    category: 'items-uniques',
    subgroup: 'Unique',
    polarity: 'new',
    builds: ['bow-spear', 'duelist-shadow', 'crit-builds', 'melee-slam'],
    summaryRu:
      'В релиз 1.0.0 добавлено 67 новых уникальных предметов, среди которых культовые Abyssus, Windripper, Seven-League Step, Kaom\'s Roots, Oro\'s Sacrifice, Redbeak, Hiltless и Hinekora\'s Will.',
    beforeAfter: '67 новых уников в пуле 1.0.0',
    buildImpactRu:
      'Расширяет набор эндгейм-уников для скорости зачистки, луков, мечей и защиты от оглушения.',
    rawText:
      "Added 67 new Unique items including Abyssus, Windripper, Seven-League Step, Kaom's Roots, Oro's Sacrifice, Redbeak, Hiltless, Hinekora's Will, Siegebreaker.",
    entityKind: 'unique',
    relatedEntities: ['Abyssus', 'Seven-League Step', "Kaom's Roots", "Oro's Sacrifice", 'Redbeak'],
  },

  // ==================== ADDITIONAL MECHANICS & ASCENDANCIES ====================
  {
    id: 'asc-tactician-spiritwalker-ritualist',
    name: 'Spirit Walker',
    ruTitle: 'Spirit Walker, Tactician и Ritualist — новые звери, Glory и реворк Blood Boil',
    category: 'classes-ascendancies',
    subgroup: 'Ascendancy',
    polarity: 'rework',
    builds: ['minion-totem', 'melee-slam', 'bleed-poison'],
    summaryRu:
      'Spirit Walker получил 2 новых приручаемых уникальных зверя (The Vermin Lord и Siro, the Tortured Beast) и Extra Cold на Primal Bounty; Tactician хранит вдвое больше Glory для знамён; у Ritualist переработан Blood Boil (наносит 0.2–0.3% от Corrupted Blood в секунду и взрывает 2% HP врага при смерти), а Disciple of Varashta скейлит Kelari\'s Malediction от CDR.',
    beforeAfter: 'Tactician: ×2 макс. Glory · +2 уникальных зверя · Реворк Blood Boil',
    buildImpactRu:
      'Убирает бесполезную для Tactician старую пассивку на лимит знамён и подгоняет Ritualist под новый Corrupted Blood.',
    rawText:
      'Spirit Walker: added The Vermin Lord and Siro, the Tortured Beast; Primal Bounty grants 5-8% Extra Cold. Tactician: Whoever Pays Best doubles max Glory. Ritualist: Blood Boil reworked around Corrupted Blood. Disciple of Varashta: Kelari\'s Malediction scales with Cooldown Recovery Speed.',
    entityKind: 'ascendancy',
    relatedEntities: ['Tactician', 'Ritualist', 'Disciple of Varashta', 'Oracle'],
  },
  {
    id: 'mech-opening-blows-charms',
    name: 'Opening Blows',
    ruTitle: 'Opening Blows, Corrupted Blood, Exposure -30% и 6 слотов амулетов (Charms)',
    category: 'mechanics-tree',
    subgroup: 'Mechanic',
    polarity: 'buff',
    builds: ['melee-slam', 'elemental-caster', 'bow-spear', 'bleed-poison'],
    summaryRu:
      'Введена механика Opening Blows (срабатывает выше 65/80/90/95% HP цели вместо строгого Full Life — спасение для игры в пати и с миньонами). Exposure снижает резисты на -30% (было -20%), Arcane Surge длится 8 сек (было 4), максимум слотов Charms увеличен с 3 до 6, а Corrupted Blood теперь удваивает потерю жизни при получении урона.',
    beforeAfter: 'Exposure: -20% → -30% · Arcane Surge: 4с → 8с · Charm Slots: 3 → 6',
    buildImpactRu:
      'Стихийные билды и персонажи с миньонами получают стабильный доступ к эффектам начала боя и вдвое больше защитных амулетов.',
    rawText:
      'Added Opening Blows (65% Normal, 80% Magic, 90% Rare, 95% Unique). Exposure now applies -30% Elemental Resistances (was -20%). Arcane Surge lasts 8 seconds (was 4). Maximum 6 Charm Slots (was 3). Corrupted Blood reworked.',
    entityKind: 'keystone',
    relatedEntities: ['Arcane Surge', 'Rite of Passage'],
  },

  // ==================== CAMPAIGN, CONQUERORS LEAGUE & ENDGAME FARMS ====================
  {
    id: 'end-acts-5-6',
    name: 'Oriath',
    ruTitle: 'Акты 5 и 6: финал кампании, 120+ новых баз и удаление Интерлюдий',
    category: 'campaign-endgame',
    subgroup: 'Campaign',
    polarity: 'new',
    builds: ['duelist-shadow', 'elemental-caster', 'melee-slam', 'bow-spear'],
    summaryRu:
      'Релиз завершает сюжетную кампанию 6 актами: добавлены 24 новые локации в разоренном Ориате, 18 новых уникальных боссов, свыше 20 чемпионских редких энкаунтеров и 120+ новых базовых предметов. Промежуточные Интерлюдии полностью удалены, а кривая опыта в кампании перенастроена против недокача.',
    beforeAfter: '24 зоны в Актах 5–6 · 18 боссов · 120+ баз · Удалены Интерлюдии',
    buildImpactRu:
      'Быстрая и цельная прокачка до карт без повторов Интерлюдий плюс новые базы эндгейм-экипировки.',
    rawText:
      'Added Acts 5 and 6 with 24 distinct areas, 18 new Unique Bosses, over 20 Champion Rare encounters, and over 120 new base item types. Interludes have been removed. Adjusted campaign experience gained.',
    entityKind: 'keystone',
  },
  {
    id: 'end-conquerors-league',
    name: 'Conquerors of Wraeclast',
    ruTitle: 'Лига Conquerors of Wraeclast — крепости фракций, замки и командиры Атласа',
    category: 'campaign-endgame',
    subgroup: 'League',
    polarity: 'new',
    builds: ['duelist-shadow', 'crossbow-grenade', 'bow-spear', 'elemental-caster'],
    summaryRu:
      'В кампании доступно 70+ точек вербовки войск для Варрика, а в эндгейме — выбор из 3 фракций, штурм более 100 замков с глобальными бонусами к Item Rarity и спец-картам. В сокровищницах падает новый материал перековки с заменой нежелательных модов на случайные Fractured-свойства, а командиры Атласа в реальном времени чистят карты за ваши Waystones.',
    beforeAfter: '70+ точек вербовки · 100+ замков · Fractured-рефорж · Командиры Атласа',
    buildImpactRu:
      'Добавляет пассивный доход от Waystones через командиров и мощнейший инструмент для создания Fractured-предметов.',
    rawText:
      'Conquerors of Wraeclast League: 70+ points of interest in campaign, 3 factions in endgame, over 100 castles to siege for increased item rarity, treasury crafting material applying random fractured modifiers, and real-time commanders clearing maps with Waystones.',
    entityKind: 'keystone',
    relatedEntities: ['Fracturing Orb'],
  },
  {
    id: 'end-atlas-75-points',
    name: 'Core Atlas Tree',
    ruTitle: 'Новый Атлас на 75 очков и не-повторяемые карты с 1 попыткой',
    category: 'campaign-endgame',
    subgroup: 'Endgame',
    polarity: 'rework',
    builds: ['elemental-caster', 'bow-spear', 'melee-slam', 'crossbow-grenade'],
    summaryRu:
      'Базовое дерево Атласа полностью пересобрано под 75 очков (очки даются за карты со значками крепостей и квесты), а усложняющие моды стали опциональными нодами выбора. При этом карты The Jade Isles, Sacred Reservoir, Derelict Mansion, Sealed Vault, The Patriarch Halls и The Matriarch Halls теперь проваливаются при смерти (без повтора).',
    beforeAfter: 'Дерево Атласа: до 75 очков · 6 карт стали 1-attempt · Лиг-боссы: 6 → 3 очка',
    buildImpactRu:
      'Закрывать Атлас стало заметно быстрее, но на 6 особых картах нельзя умирать, а лиговые Pinnacle-боссы дают по 3 очка вместо 6 (кроме Экспедиции).',
    rawText:
      'The Core Atlas Tree has been recreated requiring 75 points. League Pinnacle Bosses award 3 Atlas Passive Points (was 6, Expedition unaffected). Six special maps can now be failed on death.',
    entityKind: 'keystone',
  },
  {
    id: 'end-boss-fragments-nerf',
    name: 'Ancient Crisis Fragment',
    ruTitle: 'Нерф фарма Boss Fragments — отключён скейл от Tablet Waystone%',
    category: 'campaign-endgame',
    subgroup: 'Endgame',
    polarity: 'nerf',
    builds: ['bow-spear', 'crossbow-grenade', 'elemental-caster', 'melee-slam'],
    summaryRu:
      'Шанс дропа Ancient Crisis Fragment, Faded Crisis Fragment, Weathered Crisis Fragment, Origin Cradle и Origin Spark больше не скейлится от модификатора табличек (Tablets) на шанс Waystones в области — работает только шанс Waystone на самих Waystones.',
    beforeAfter: 'Tablets на Waystones больше не бустят Boss Fragments',
    buildImpactRu:
      'Меняет эндгейм-экономику табличек: для фарма проходок на боссов нужно роллить Waystones напрямую.',
    rawText:
      'Ancient Crisis Fragment, Faded Crisis Fragment, Weathered Crisis Fragment, Origin Cradle, and Origin Spark no longer scale drop chance with increased Waystones found in Area Tablet Modifier, only with Waystone chance on Waystones themselves.',
    entityKind: 'unique',
  },
  {
    id: 'end-delirium-essences',
    name: 'Simulacrum Splinter',
    ruTitle: 'Делириум и Сущности — мгновенные осколки и +13% Archaic Corruption',
    category: 'campaign-endgame',
    subgroup: 'League',
    polarity: 'buff',
    builds: ['bow-spear', 'crossbow-grenade', 'duelist-shadow', 'elemental-caster'],
    summaryRu:
      'Simulacrum Splinters теперь падают по ходу энкаунтера Делириума, а не в самом конце. Опция мастера Doryani «Archaic Corruption» получила +13% шанса дополнительно осквернить Сущности при коррапте, Essence of the Breach вешает +20% max quality как Fractured-мод, а в Sloughed Gully убрали мешающую коллизию Dormant Burrower.',
    beforeAfter: 'Делириум: мгновенный лут осколков · Doryani: +13% доп. коррапта Сущностей',
    buildImpactRu:
      'Сильно ускоряет быстрый фарм Делириума и поднимает выгоду от крафт-фарма Сущностей под новый кап 50% качества.',
    rawText:
      'Simulacrum Splinter drops are no longer withheld until the end of Delirium Encounters. Doryani Archaic Corruption adds 13% chance to Corrupt Essences an additional time. Essence of the Breach applies +20% to Maximum Quality as Fractured.',
    entityKind: 'unique',
  },
  {
    id: 'end-abyss-ritual-nerfs',
    name: "Amanamu's Void",
    ruTitle: 'Бездны и Ритуал — нерф оменов Аманаму и удаление 4 Chaotic Omens',
    category: 'campaign-endgame',
    subgroup: 'League',
    polarity: 'nerf',
    builds: ['elemental-caster', 'minion-totem', 'chaos-dot'],
    summaryRu:
      'Amanamu\'s Void Omens потеряли 100% шанс дропа, а все Abyssal Omens получили сниженную базу и теперь зависят от Quantity-модификаторов. Из Ритуала полностью удалены Omen of Chaotic Rarity, Chaotic Quantity, Chaotic Monsters и Chaotic Effectiveness; амулеты Lament/Portent/Absent взвешены по редкости и больше не падают только Normal из The Genesis Tree.',
    beforeAfter: 'Amanamu: 100% → шанс от Quantity · Ритуал: −4 Chaotic Omens',
    buildImpactRu:
      'Резко снижает доходность «пустого» фарма Бездны и убирает хаотическое скалирование Ритуала.',
    rawText:
      "Amanamu's Void Omens no longer have 100% chance; Abyssal Omens have lower base chance and scale with quantity. Omen of Chaotic Rarity/Quantity/Monsters/Effectiveness are no longer obtainable.",
    entityKind: 'unique',
  },
  {
    id: 'end-azmeri-strongboxes',
    name: 'Ornate Strongbox',
    ruTitle: 'Духи Азмери, Изгои и Сейфы — Secrets of the Azmeri и Ornate Strongbox',
    category: 'campaign-endgame',
    subgroup: 'Endgame',
    polarity: 'buff',
    builds: ['bow-spear', 'duelist-shadow', 'crit-builds'],
    summaryRu:
      'Doryani «Dam the River» позволяет духам Азмери вселяться в редких монстров; Azmeri Bloodline даёт Rogue Exiles +1 случайного и +2 духов Азмери; новая опция Jado «Secrets of the Azmeri» наделяет игрока духом при убийстве одержимых врагов, а Jado «Stolen Relics» теперь спавнит Ornate Strongbox в обход блокировки от Intriguing Designs.',
    beforeAfter: 'Dam the River на рарниках · Secrets of the Azmeri · Ornate Strongbox',
    buildImpactRu:
      'Открывает сочную связку фарма духов Азмери, одержимых Изгоев и элитных сейфов на картах (кроме City-биомов, где убраны Ancient-моды).',
    rawText:
      "Doryani's Dam the River: Azmeri Spirits may Influence Rare Monsters. Jado's Secrets of the Azmeri lets players gain Spirit possession on kill. Jado's Stolen Relics now spawns an Ornate Strongbox.",
    entityKind: 'keystone',
  },
  {
    id: 'end-beacon-reliquary',
    name: 'Twilight Reliquary',
    ruTitle: 'Twilight Reliquary (+2259 Foil уников) и Corrupted Precursor Beacon (+48 уников)',
    category: 'campaign-endgame',
    subgroup: 'Endgame',
    polarity: 'buff',
    builds: ['duelist-shadow', 'crit-builds', 'bow-spear'],
    summaryRu:
      'В пул Twilight Reliquary добавлено 2259 новых фойловых вариантов уников. Corrupted Precursor Beacon получил 48 новых уникальных наград, а также мечи, кинжалы и ловушки с доступом к гарантированному крит-моду «of Unmaking» (усиленному до 35–40%).',
    beforeAfter: '+2259 Foil в Reliquary · +48 уников в Beacon · «of Unmaking» 35–40%',
    buildImpactRu:
      'На фоне дефицита крита на дереве фарм Corrupted Beacon за мечами и кинжалами с «of Unmaking» становится крайне ценным.',
    rawText:
      'Added 2259 more foiled Unique Item options to Twilight Reliquary. Added 48 new Unique rewards, Swords, Daggers, Traps and "of Unmaking" (35-40% Crit) to Corrupted Precursor Beacon.',
    entityKind: 'unique',
  },
  {
    id: 'end-monsters-sekhemas',
    name: 'Mighty Silverfist',
    ruTitle: 'Звери и Секемы — нерф крита Silverfist (25% → 15%), Uncut Spirit и Ward → Honour',
    category: 'campaign-endgame',
    subgroup: 'Monsters',
    polarity: 'rework',
    builds: ['minion-totem', 'crossbow-grenade', 'crit-builds'],
    summaryRu:
      'Приручённые топ-звери Mighty Silverfist, Zekoa the Headcrusher и Quadrilla Sergeant теперь имеют 15% базового крита вместо 25% и лишились бонуса крит. урона. В Trial of the Sekhemas босс Rattlecage при первом килле роняет Uncut Spirit Gem, но урон по Ward теперь отнимает Honour. Спектры Powered Zealots теперь попадают Spark-ом по летающим врагам.',
    beforeAfter: 'Крит топ-зверей: 25% → 15% · Sekhemas: Ward бьёт по Honour · +Uncut Spirit',
    buildImpactRu:
      'Заметно ослабляет крит-спектроводов на обезьянах, но делает прохождение Sekhemas прозрачнее для новичков и опаснее для Witch Hunter на Ward.',
    rawText:
      'Mighty Silverfist, Zekoa, and Quadrilla Sergeant have 15% base Crit (was 25%) when tamed. Rattlecage drops Uncut Spirit Gem on first kill. Damage to Ward causes Honour loss in Trial of the Sekhemas. Powered Zealot Spark hits flying enemies.',
    entityKind: 'skill',
    relatedEntities: ['Bind Spectre', 'Spark'],
  },
];

// Build comprehensive PoE2DB hover dictionary from patch entities + iconic PoE2 1.0.0 skills/uniques
const EXTRA_POE2DB_ENTITIES: Poe2EntityRef[] = [
  { name: 'The Knight', kind: 'ascendancy', note: 'Новое Восхождение Дуэлянта (1.0.0)' },
  { name: 'The Master at Arms', kind: 'ascendancy', note: 'Новое Восхождение Дуэлянта (1.0.0)' },
  { name: 'The Assassin', kind: 'ascendancy', note: 'Новое Восхождение Тени (1.0.0)' },
  { name: 'The Infiltrator', kind: 'ascendancy', note: 'Новое Восхождение Тени (1.0.0)' },
  { name: 'Cyclone', kind: 'skill', note: 'Новое умение Дуэлянта (мечи)' },
  { name: 'Blade Vortex', kind: 'skill', note: 'Новое умение Тени (чары/клинки)' },
  { name: 'Ethereal Knives', kind: 'skill', note: 'Новое умение Тени' },
  { name: 'Fire Trap', kind: 'skill', note: 'Новая ловушка Тени' },
  { name: 'Whirling Blades', kind: 'skill', note: 'Новое умение перемещения Тени' },
  { name: 'Eviscerate', kind: 'skill', note: 'Новое умение Дуэлянта' },
  { name: 'Perforate', kind: 'skill', note: 'Новое умение Дуэлянта' },
  { name: 'Worldcutter', kind: 'skill', note: 'Новое умение Дуэлянта' },
  { name: 'Viper Strike', kind: 'skill', note: 'Новое ядовитое умение Тени' },
  { name: 'Molten Forge', kind: 'skill', note: 'Новое умение Булавы (1.0.0)' },
  { name: 'Blood Rage', kind: 'skill', note: 'Новое умение Копья (1.0.0)' },
  { name: 'Spirits of Solerai', kind: 'skill', note: 'Новое умение Духа Волшебницы (1.0.0)' },
  { name: 'Soul Extraction', kind: 'skill', note: 'Новое оккультное умение: срывает Decay для взрывного урона хаосом' },
  { name: 'Deadeye', kind: 'ascendancy', note: 'Уточнение описания Gathering Winds' },
  { name: 'Spirit Walker', kind: 'ascendancy', note: '2 новых уникальных зверя и апгрейд Primal Bounty' },
  { name: 'Ritualist', kind: 'ascendancy', note: 'Реворк Blood Boil под новый Corrupted Blood' },
  { name: 'Lich', kind: 'ascendancy', note: 'Уточнение Price of Power' },
  { name: 'Disciple of Varashta', kind: 'ascendancy', note: 'Kelari\'s Malediction скейлится от CDR' },
  { name: 'Tactician', kind: 'ascendancy', note: 'Двойной запас Glory для знамён' },
  { name: 'Contagion', kind: 'skill', note: 'Накладывает Decay и точечно разносит яд' },
  { name: 'Profane Ritual', kind: 'skill', note: 'Накладывает 39–326.1 Decay/сек' },
  { name: 'Raging Spirits', kind: 'skill', note: 'Перенесено на вкладку Witch в меню Духа' },
  { name: 'Convalescence', kind: 'skill', note: 'Убрано со страницы Witch' },
  { name: 'Living Bomb', kind: 'skill', note: 'Лимит 1 семя на каждого врага, автосбор Инфузий' },
  { name: 'Frost Bomb', kind: 'skill', note: 'Инфузии собираются автоматически с любой дистанции' },
  { name: 'Orb of Storms', kind: 'skill', note: 'Тир 5, автосбор Инфузий' },
  { name: 'Lightning Conduit', kind: 'skill', note: 'КД удалён, 2.4с Base Cast Time, базовый урон снижен' },
  { name: 'Snap', kind: 'skill', note: 'КД удалён, Тир 3, поглощает Freeze несколько раз на боссах' },
  { name: 'Lightning Warp', kind: 'skill', note: 'Длительность дебаффа 6 сек (было 4)' },
  { name: 'Elemental Weakness', kind: 'skill', note: 'Длительность увеличена до 8.4–9 сек' },
  { name: 'Temporal Chains', kind: 'skill', note: 'Длительность увеличена до 8.4–9 сек' },
  { name: 'Enfeeble', kind: 'skill', note: 'Длительность увеличена до 8–9 сек' },
  { name: 'Vulnerability', kind: 'skill', note: 'Длительность увеличена до 8.4–9 сек' },
  { name: 'Frost Wall', kind: 'skill', note: '1 заряд КД вместо 3, но перезарядка 3с (было 5с)' },
  { name: 'Fireball', kind: 'skill', note: 'Бафф урона до 266–399 на 20 ур.' },
  { name: 'Ball Lightning', kind: 'skill', note: '+500% шанса на Шок (было 375%)' },
  { name: 'Shockburst Shards', kind: 'skill', note: 'Переименованные Galvanic Shards (Тир 9), пульс по шоку' },
  { name: 'Stormblast Bolts', kind: 'skill', note: 'Тир 11, взрыв до 632% (+30% от детонатора)' },
  { name: 'Explosive Shot', kind: 'skill', note: 'Взрывает подожжённых врагов (больше сам не поджигает)' },
  { name: 'Incendiary Shot', kind: 'skill', note: 'Поджог бьёт на 200% чаще, расход 5 Heat (было 15)' },
  { name: 'Plasma Blast', kind: 'skill', note: 'Не отменяется после 90% зарядки, +2с Added Attack Time' },
  { name: 'Siege Ballista', kind: 'skill', note: 'Урон +25–30%, длительность 12с, -35% HP' },
  { name: 'Mortar Cannon', kind: 'skill', note: '-50% цены установки и маны гранат, 12с' },
  { name: 'Explosive Grenade', kind: 'skill', note: 'Тратит 5 Heat (было 15), бараж по 1 КД' },
  { name: 'Cluster Grenade', kind: 'skill', note: 'Тратит 5 Heat (было 15), бараж по 1 КД' },
  { name: 'Earthshatter', kind: 'skill', note: 'До 9 Earthen Pillars (было 6), 100% скорости + шаг вперёд' },
  { name: 'Forge Hammer', kind: 'skill', note: '100% базовой скорости + 0.3с Added' },
  { name: 'Armour Breaker', kind: 'skill', note: '100% скорости + 0.15с Added, качество more Armour Break' },
  { name: 'Perfect Strike', kind: 'skill', note: 'Теперь можно заряжать во время движения' },
  { name: 'Supercharged Slam', kind: 'skill', note: 'Теперь можно заряжать во время движения' },
  { name: 'Stampede', kind: 'skill', note: 'Замах сокращён на ~70%' },
  { name: 'Shockwave Totem', kind: 'skill', note: 'Стоимость маны снижена на 70%' },
  { name: 'Ancestral Warrior Totem', kind: 'skill', note: 'Больше не стоит маны при установке' },
  { name: 'Glacial Lance', kind: 'skill', note: 'Штраф бега 50% (было 70%), взрыв до 755%' },
  { name: 'Explosive Spear', kind: 'skill', note: 'Frenzy-версия до 817%, 100% more Ignite' },
  { name: 'Storm Lance', kind: 'skill', note: 'Детонация до 531% (было 405%), штраф бега 50%' },
  { name: 'Whirlwind Lance', kind: 'skill', note: 'Вихрь наносит Projectile-урон вместо Melee' },
  { name: 'Rake', kind: 'skill', note: 'Убран +100% more Bleed, качество до 40% more' },
  { name: 'Tempest Flurry', kind: 'skill', note: '3-й и 4-й удары +15% more урона' },
  { name: 'Falling Thunder', kind: 'skill', note: 'Качество даёт 30% more урона за Power Charge' },
  { name: 'Flicker Strike', kind: 'skill', note: 'Дальность повторных прыжков снижена на 35%' },
  { name: 'Killing Palm', kind: 'skill', note: 'Ограничение 2–4 доп. цели' },
  { name: 'Whirling Assault', kind: 'skill', note: '1.5с Added Time, убран скейл AoE от уровня' },
  { name: 'Hand of Chayula', kind: 'skill', note: '100% базы + 0.5с Added Time' },
  { name: 'Volcano', kind: 'skill', note: '+2 к лимиту на 20 ур., быстрее перенацеливание' },
  { name: 'Rampage', kind: 'skill', note: '4 Rage/сек (было 5), +6% урона' },
  { name: 'Spell Totem', kind: 'skill', note: '+20% more за Power Charge (было 10%)' },
  { name: 'Herald of Blood', kind: 'skill', note: 'Не сжигает трупы, даёт +10–29% Bleed Magnitude' },
  { name: 'Herald of Plague', kind: 'skill', note: 'Распространяет все обычные яды по разным врагам' },
  { name: 'Herald of Ash', kind: 'skill', note: 'Исправлены баги поджога от оверкилла (30–49%)' },
  { name: 'Arctic Armour', kind: 'skill', note: 'Единый Cold урон 164–246 без стадий, 300% Chill / 200% Freeze' },
  { name: 'Projected Mirage', kind: 'skill', note: 'Бывший Mirage Archer, эффективность резерва 20% (было 40%)' },
  { name: 'Toxic Domain', kind: 'skill', note: 'Растительные умения внутри становятся Overgrown, реген HP ×2' },
  { name: 'Shattering Concoction', kind: 'skill', note: 'Added Attack Dmg 90–281% (было 70–185%), крит 12%' },
  { name: 'Fulminating Concoction', kind: 'skill', note: 'Added Attack Dmg 90–281% (было 70–185%)' },
  { name: 'Explosive Concoction', kind: 'skill', note: 'Added Attack Dmg 100–408% (было 70–185%), радиус 2м' },
  { name: 'Dark Effigy', kind: 'skill', note: 'Манакост снижен на 70%' },
  { name: 'Hexblast', kind: 'skill', note: 'Можно взрывать до половины срока проклятия (-65% урона)' },
  { name: 'Ravenous Swarm', kind: 'skill', note: 'Атакует на 40% быстрее и не исчезает' },
  { name: 'Brutality II', kind: 'support', note: '+30% Extra Phys, 50% less Ele (Chaos не режется)' },
  { name: 'Chain II', kind: 'support', note: 'Штраф урона не влияет на первый удар' },
  { name: 'Chain III', kind: 'support', note: 'Штраф урона не влияет на первый удар' },
  { name: 'Swift Affliction II', kind: 'support', note: '+30% more Damaging Ailment Magnitude' },
  { name: 'Derange', kind: 'support', note: '+30% more не-айльмент DoT, работает на Channelling' },
  { name: 'Withering Touch', kind: 'support', note: 'Удалён штраф -25% less Damage' },
  { name: 'Acrimony', kind: 'support', note: '+20% more DoT, -100% регенерации врага' },
  { name: 'Ignite II', kind: 'support', note: '40% more Flammability, урон горения на 25% быстрее' },
  { name: 'Ignite III', kind: 'support', note: '50% more Flammability, урон горения на 30% быстрее' },
  { name: 'Ricochet II', kind: 'support', note: '100% шанс отскока от стен' },
  { name: 'Heavy Projectiles I', kind: 'support', note: '+10% more Projectile Damage' },
  { name: 'Heavy Projectiles II', kind: 'support', note: '+15% more Projectile Damage' },
  { name: 'Combustion', kind: 'support', note: 'Новый камень поддержки 1.0.0' },
  { name: 'Decay', kind: 'support', note: 'Новый камень поддержки под механику Decay' },
  { name: 'Skitterbots', kind: 'support', note: 'Новый камень поддержки 1.0.0' },
  { name: "Greatwolf's Bane", kind: 'support', note: 'Новый Lineage Support 1.0.0' },
  { name: "Hyrri's Draw", kind: 'support', note: 'Новый Lineage Support 1.0.0' },
  { name: "Xoph's Blood", kind: 'unique', note: 'Реворк: Avatar of Fire и 10–20% Non-Fire taken as Fire' },
  { name: 'Pandemonius', kind: 'unique', note: 'Реворк: инверсия резистов по Frozen + Heart of Ice' },
  { name: 'Blood Price', kind: 'unique', note: 'Реворк: Blood Magic, +180–220 HP, физ. урон от траты HP' },
  { name: 'Tidebreaker', kind: 'unique', note: 'Реворк: 140–180% Phys и Anchor Drop при Heavy Stun' },
  { name: 'Radiant Grief', kind: 'unique', note: 'Реворк: дарует сокетабельное умение Radiance (от Light Radius)' },
  { name: 'Seed of Cataclysm', kind: 'unique', note: 'Шанс крита чар снижен с 30–50% до 25–40%' },
  { name: 'Against the Darkness', kind: 'unique', note: 'Дух на нодах в радиусе снижен до +6–8 (было +8–12)' },
  { name: 'Trarthan Ingenuity', kind: 'keystone', note: 'Гранаты любым оружием за 10 зарядов мана-флакона' },
  { name: 'Withering Disintegration', kind: 'keystone', note: 'Withered усиливает Chaos Hit, но отключает ваш DoT' },
  { name: 'Indomitable Will', kind: 'keystone', note: 'Stun/Ailment скейлится от максимальной Маны вместо ES' },
  { name: 'Embrace the Night', kind: 'keystone', note: 'Нет Spirit, но открывает щит-резервацию Nightguard' },
  { name: 'Emergency Aid', kind: 'keystone', note: 'Компаньоны используют ваши Life Flasks на Low Life' },
  { name: 'Unwavering Stance', kind: 'keystone', note: 'Иммунитет к Light Stun, защита от Heavy Stun в спринте' },
  { name: 'Dance with Death', kind: 'keystone', note: 'Перенесён к Дуэлянту: Heavy Stun через Parry' },
  { name: 'Abyssus', kind: 'unique', note: 'Новый уникальный шлем в 1.0.0' },
  { name: 'Windripper', kind: 'unique', note: 'Новый уникальный лук в 1.0.0' },
  { name: 'Seven-League Step', kind: 'unique', note: 'Новые уникальные сапоги на скорость в 1.0.0' },
  { name: "Kaom's Roots", kind: 'unique', note: 'Новые уникальные сапоги в 1.0.0' },
  { name: "Oro's Sacrifice", kind: 'unique', note: 'Новый уникальный меч в 1.0.0' },
  { name: 'Redbeak', kind: 'unique', note: 'Новый уникальный меч в 1.0.0' },
  { name: 'Tactician', kind: 'ascendancy', note: 'Двойной максимум Glory для знамён' },
  { name: 'Ritualist', kind: 'ascendancy', note: 'Blood Boil переработан под Corrupted Blood' },
  { name: 'Spirit Walker', kind: 'ascendancy', note: '2 новых уникальных зверя и бафф Primal Bounty' },
  { name: 'Disciple of Varashta', kind: 'ascendancy', note: "Kelari's Malediction скейлится от CDR" },
  { name: 'Oracle', kind: 'ascendancy', note: '+50% Cost Efficiency тотемов и бафф шанса яда' },
  { name: 'Rite of Passage', kind: 'unique', note: 'Ребаланс всех 9 баффов Духов зверей' },
  { name: 'Fracturing Orb', kind: 'unique', note: 'Теперь требует минимум 4 раскалываемых мода' },
  { name: 'Ancient Crisis Fragment', kind: 'unique', note: 'Дроп больше не скейлится от Tablet Waystone%' },
  { name: 'Origin Spark', kind: 'unique', note: 'Фрагмент босса; шанс дропа больше не скейлится от Tablet Waystone%' },
  { name: 'Origin Cradle', kind: 'unique', note: 'Фрагмент босса; шанс дропа больше не скейлится от Tablet Waystone%' },
  { name: 'Simulacrum Splinter', kind: 'unique', note: 'Выпадает сразу во время энкаунтера Делириума' },
  { name: 'Spirit Of The Cat', kind: 'keystone', note: 'Дух Кота: порезан с 100/30/15 до 30% Crit, 10% Skill Speed, 5% MS' },
  { name: 'Spirit Of The Stag', kind: 'keystone', note: 'Дух Оленя: +3% макс. эл. рез., 10% Skill Speed, 5% MS, 20% Extra Lightning' },
  { name: 'Spirit Of The Wolf', kind: 'keystone', note: 'Дух Волка: 10% Skill Speed, 5% MS, 10% Armour Break + рывок' },
  { name: 'Spirit Of The Boar', kind: 'keystone', note: 'Дух Кабана: +20% Extra Phys, +50% Bleed Magnitude, 8% reduced Dmg taken' },
  { name: 'Spirit Of The Owl', kind: 'keystone', note: 'Дух Совы: +20% Extra Cold, 25% ES Recharge, +30% Damage' },
  { name: 'Spirit Of The Serpent', kind: 'keystone', note: 'Дух Змеи: +20% Extra Chaos, +50% Poison Magnitude, +30% Damage' },
  { name: 'Pragmatism', kind: 'unique', note: 'Реворк: нет бесплатных чармов; пассивный Wildwood Empowerment и +1–3 слота' },
  { name: 'Legacy of Kingsguard', kind: 'unique', note: 'Отключена в пуле 1.0.0' },
  { name: 'Legacy of Wanderlust', kind: 'unique', note: '66% reduced Slowing Potency вместо полного иммунитета' },
  { name: 'Legacy of Elevore', kind: 'unique', note: 'Реворк: применяет случайный чарм при Deflect (убраны +1 слот и 1 заряд/с)' },
  { name: 'Rune of Liberation', kind: 'unique', note: 'Бывш. Rune of Acrobatics: даёт +1 Charm Slot в оружии' },
  { name: 'Desert Rune', kind: 'unique', note: '12–18% Extra Fire в жезлах и посохах (было 6–12%)' },
  { name: 'Glacial Rune', kind: 'unique', note: '12–18% Extra Cold в жезлах и посохах (было 6–12%)' },
  { name: 'Storm Rune', kind: 'unique', note: '12–18% Extra Lightning в жезлах и посохах (было 6–12%)' },
  { name: 'Body Rune', kind: 'unique', note: '5–8% Phys Life Leech в оружии, до +90 HP в броне' },
  { name: 'Guiding Palm of the Heart', kind: 'unique', note: 'Нерф: теперь имеет 50% reduced Spirit' },
  { name: 'Guiding Palm of the Mind', kind: 'unique', note: 'Нерф: теперь имеет 50% reduced Spirit' },
  { name: 'Palm of the Dreamer', kind: 'unique', note: 'Нерф: теперь имеет 100% reduced Spirit' },
  { name: "Meginord's Girdle", kind: 'unique', note: 'Ребаланс: +10 Glory/с под Life Flask и до +30 Rage при 200+ STR' },
  { name: "Ryslatha's Coil", kind: 'unique', note: 'Теперь фиксированно 30% Less Minimum Physical Attack Damage' },
  { name: 'Advanced Thaumaturgy', kind: 'ascendancy', note: 'Гемлинг: переработаны бонусы качества ~45 умений' },
  { name: 'Sorcery Ward', kind: 'ascendancy', note: 'Witch Hunter: лимит барьера снижен с 32,000 до 5,000' },
  { name: 'Hollow Form', kind: 'ascendancy', note: 'Martial Artist: больше нельзя получать Power Charges' },
  { name: 'Fist of Stone', kind: 'unique', note: 'Перчатки Martial Artist: +2% крит, 22% AoE, статы за 2 уровня' },
  { name: 'Gore Spike', kind: 'ascendancy', note: 'Удалена из Восхождения Blood Mage в 1.0.0' },
  { name: 'Blood Boil', kind: 'ascendancy', note: 'Ritualist: переработан под новый Corrupted Blood' },
  { name: 'Loyal Pack', kind: 'ascendancy', note: 'Infernalist: призыв 2 дополнительных адских гончих' },
  { name: 'Demon Magus', kind: 'skill', note: 'Infernalist: возрождающийся демон для каста сокетнутых чар' },
  { name: 'Arcane Archery', kind: 'keystone', note: 'Новый Keystone: можно носить Жезл (Wand) вместе с Луком' },
  { name: 'Galvanic Shards', kind: 'skill', note: 'Переименован в Shockburst Shards (Тир 9, пульс без цепей)' },
  { name: 'Shockburst Rounds', kind: 'skill', note: 'Переименован в Galvanic Rounds (Тир 5, 30–190% + 2 цепи)' },
  { name: 'Bounty', kind: 'support', note: 'Реворк: +5 зарядов флаконов/чармов за килл и +10 через 4 сек' },
  { name: 'Liquid Melancholy', kind: 'unique', note: 'Ancient Potent: радиус самоцвета снижен до Large и -25% эффекта малых нодов' },
  { name: 'Liquid Despair', kind: 'unique', note: 'Ancient: даёт Ailment Magnitude на изумрудах и Duration на сапфирах' },
  { name: 'Liquid Fear', kind: 'unique', note: 'Concentrated: даёт Critical Hit Damage на любых самоцветах' },
  { name: 'Essence of the Breach', kind: 'unique', note: 'Вешает +20% к макс. качеству как Fractured-модификатор' },
  { name: 'Ornate Strongbox', kind: 'keystone', note: 'Jado Stolen Relics больше не отключается от Intriguing Designs' },
  { name: 'Intriguing Designs', kind: 'keystone', note: 'Атлас-пассивка, больше не отключающая Ornate Strongbox от Jado' },
  { name: 'Omen of Chaotic Rarity', kind: 'unique', note: 'Удалён из пула Ритуала в 1.0.0' },
  { name: 'The Genesis Tree', kind: 'keystone', note: 'Амулеты Lament/Portent/Absent больше не всегда падают Normal редкости' },
];

export const POE2_ENTITY_DICTIONARY: Poe2EntityRef[] = (() => {
  const map = new Map<string, Poe2EntityRef>();
  for (const entry of PATCH_CHANGES) {
    const key = entry.poe2dbName ?? entry.name;
    if (!map.has(key)) {
      map.set(key, {
        name: key,
        kind: entry.entityKind,
        note: entry.ruTitle,
      });
    }
  }
  for (const extra of EXTRA_POE2DB_ENTITIES) {
    if (!map.has(extra.name)) {
      map.set(extra.name, extra);
    }
  }
  return Array.from(map.values());
})();
