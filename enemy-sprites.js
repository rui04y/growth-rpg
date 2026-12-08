const enemySpriteIdByName = Object.freeze({
    "スライム": "slime",
    "グレムリン": "gremlin",
    "ゴブリン": "goblin",
    "オオカミ": "wolf",
    "ゾンビ": "zombie",
    "オーク": "orc",
    "リザードマン": "lizardman",
    "サラマンダー": "salamander",
    "炎の魔物": "fire_beast",
    "ドラゴン": "dragon",
    "リッチ": "lich",
    "デーモン": "demon",
    "魔王軍騎士": "demon_knight",
    "🐺 巨大オオカミ": "mini_wolf",
    "🪨 岩石巨人": "mini_rock_giant",
    "🔥 炎竜": "mini_flame_dragon",
    "⚔️ 魔将": "mini_demon_general",
    "👑 森の王": "boss_forest_king",
    "👹 洞窟の主": "boss_cave_lord",
    "🐉 火山の王": "boss_volcano_king",
    "👿 魔王": "boss_demon_king",
    "🌅 デイリーゴーレム": "daily_golem"
});

const enemySpriteFileById = Object.freeze({
    slime: "slime.png",
    gremlin: "gremlin.png",
    goblin: "goblin.png",
    wolf: "wolf.png",
    zombie: "zombie.png",
    orc: "orc.png",
    lizardman: "lizardman.png",
    salamander: "salamander.png",
    fire_beast: "fire_beast.png",
    dragon: "dragon.png",
    lich: "lich.png",
    demon: "demon.png",
    demon_knight: "demon_knight.png",
    mini_wolf: "mini_wolf.png",
    mini_rock_giant: "mini_rock_giant.png",
    mini_flame_dragon: "mini_flame_dragon.png",
    mini_demon_general: "mini_demon_general.png",
    boss_forest_king: "boss_forest_king.png",
    boss_cave_lord: "boss_cave_lord.png",
    boss_volcano_king: "boss_volcano_king.png",
    boss_demon_king: "boss_demon_king.png",
    rare_grassland: "rare_grassland.png",
    rare_cave: "rare_cave.png",
    rare_volcano: "rare_volcano.png",
    rare_castle: "rare_castle.png",
    daily_golem: "daily_golem.png"
});

const monsterBookEntries = [
    {id:"grassland_slime",name:"スライム",spriteId:"slime",category:"normal",description:"草原を漂う、弾力のある小さな魔物。"},
    {id:"grassland_gremlin",name:"グレムリン",spriteId:"gremlin",category:"normal",description:"草原に潜み、鋭い爪で旅人を狙う小鬼。"},
    {id:"grassland_goblin",name:"ゴブリン",spriteId:"goblin",category:"normal",description:"粗末な武器を手にした、気の荒い小鬼。"},
    {id:"grassland_wolf",name:"オオカミ",spriteId:"wolf",category:"normal",description:"群れで獲物を追う、草原の野獣。"},
    {id:"cave_zombie",name:"ゾンビ",spriteId:"zombie",category:"dungeon",description:"洞窟の奥をさまよう、よみがえった死者。"},
    {id:"cave_goblin",name:"ゴブリン",spriteId:"goblin",category:"dungeon",description:"洞窟に住み着き、牙や鉱石を集める小鬼。"},
    {id:"cave_orc",name:"オーク",spriteId:"orc",category:"dungeon",description:"洞窟の通路を守る、力自慢の戦士。"},
    {id:"cave_lizardman",name:"リザードマン",spriteId:"lizardman",category:"dungeon",description:"鱗に覆われた体で洞窟を巡回する戦士。"},
    {id:"volcano_salamander",name:"サラマンダー",spriteId:"salamander",category:"dungeon",description:"火山の熱から生まれた、炎をまとう魔物。"},
    {id:"volcano_orc",name:"オーク",spriteId:"orc",category:"dungeon",description:"火山地帯でも活動する、屈強なオーク。"},
    {id:"volcano_fire_beast",name:"炎の魔物",spriteId:"fire_beast",category:"dungeon",description:"燃え盛る炎をまとい、火山をさまよう魔物。"},
    {id:"volcano_dragon",name:"ドラゴン",spriteId:"dragon",category:"dungeon",description:"火山の空を支配する、強大な竜。"},
    {id:"castle_lich",name:"リッチ",spriteId:"lich",category:"dungeon",description:"魔王城に棲みつき、禁断の術を操る死霊術師。"},
    {id:"castle_lizardman",name:"リザードマン",spriteId:"lizardman",category:"dungeon",description:"魔王城を守る、頑丈な鱗を持つ戦士。"},
    {id:"castle_demon",name:"デーモン",spriteId:"demon",category:"dungeon",description:"魔界から現れ、城内を守護する悪魔。"},
    {id:"castle_demon_knight",name:"魔王軍騎士",spriteId:"demon_knight",category:"dungeon",description:"魔王軍に仕える、重装備の精鋭騎士。"},
    {id:"mini_wolf",name:"🐺 巨大オオカミ",spriteId:"mini_wolf",category:"boss",description:"群れを率いる巨大な狼。鋭い牙に注意。"},
    {id:"mini_rock_giant",name:"🪨 岩石巨人",spriteId:"mini_rock_giant",category:"boss",description:"岩石をまとった巨体で行く手を阻む強敵。"},
    {id:"mini_flame_dragon",name:"🔥 炎竜",spriteId:"mini_flame_dragon",category:"boss",description:"火山に棲む、灼熱の息を吐く竜。"},
    {id:"mini_demon_general",name:"⚔️ 魔将",spriteId:"mini_demon_general",category:"boss",description:"魔王軍を指揮する、恐るべき将軍。"},
    {id:"boss_forest_king",name:"👑 森の王",spriteId:"boss_forest_king",category:"boss",description:"草原を治める、森の力を宿した王。"},
    {id:"boss_cave_lord",name:"👹 洞窟の主",spriteId:"boss_cave_lord",category:"boss",description:"洞窟の最奥で冒険者を待ち受ける主。"},
    {id:"boss_volcano_king",name:"🐉 火山の王",spriteId:"boss_volcano_king",category:"boss",description:"火山を支配する、圧倒的な力を持つ竜王。"},
    {id:"boss_demon_king",name:"👿 魔王",spriteId:"boss_demon_king",category:"boss",description:"魔王城の頂に君臨する、すべての敵の王。"},
    {id:"rare_grassland",name:"なんか珍しいやつ",spriteId:"rare_grassland",category:"rare",description:"草原でごく稀に目撃される、不思議な存在。"},
    {id:"rare_cave",name:"なんか珍しいやつ",spriteId:"rare_cave",category:"rare",description:"洞窟の奥でごく稀に目撃される、謎の存在。"},
    {id:"rare_volcano",name:"なんか珍しいやつ",spriteId:"rare_volcano",category:"rare",description:"火山に現れるという、正体不明の珍客。"},
    {id:"rare_castle",name:"なんか珍しいやつ",spriteId:"rare_castle",category:"rare",description:"魔王城に潜むと噂される、謎の存在。"},
    {id:"daily_golem",name:"🌅 デイリーゴーレム",spriteId:"daily_golem",category:"dungeon",description:"デイリーダンジョンに現れる、石の守護者。"}
];

const monsterBookEntryById = Object.freeze(Object.fromEntries(
    monsterBookEntries.map(entry => [entry.id, entry])
));

const materialBookSourceById = Object.freeze({
    slimeGel: "草原：スライム",
    gremlinClaw: "草原：グレムリン",
    goblinFang: "草原・洞窟：ゴブリン",
    wolfFur: "草原：オオカミ",
    zombieBone: "洞窟：ゾンビ",
    orcHorn: "洞窟・火山：オーク",
    lizardScale: "洞窟・魔王城：リザードマン",
    salamanderFlame: "火山：サラマンダー",
    fireCrystal: "火山：炎の魔物",
    dragonFang: "火山：ドラゴン",
    lichSoul: "魔王城：リッチ",
    demonBeastHorn: "魔王城：デーモン",
    knightMedal: "魔王城：魔王軍騎士",
    giantWolfFang: "中ボス：巨大オオカミ",
    giantCore: "中ボス：岩石巨人",
    fireDragonHeart: "中ボス：炎竜",
    demonGeneralCore: "中ボス：魔将",
    slimeCore: "草原：スライム",
    moonFur: "草原：オオカミ／森の王",
    goblinSecretFang: "草原：グレムリン・ゴブリン／洞窟：ゴブリン",
    dragonWingCrystal: "中ボス：巨大オオカミ",
    undeadCore: "洞窟：ゾンビ／ボス：洞窟の主",
    giantHeartCore: "洞窟・火山：オーク／中ボス：岩石巨人",
    darkNightCloak: "洞窟・魔王城：リザードマン",
    dragonHeart: "火山：ドラゴン／ボス：火山の王",
    burningCore: "火山：サラマンダー",
    demonKingHornFragment: "中ボス：炎竜",
    demonFlame: "火山：炎の魔物",
    deathKnightSoul: "魔王城：リッチ・魔王軍騎士",
    magicCrystalCore: "魔王城：デーモン",
    demonGeneralBattleCore: "中ボス：魔将",
    demonSoul: "ボス：魔王",
    legacyDemonWing: "旧セーブデータから移行"
});

function describeRareMaterialEffect(material){

    if(!material?.effect || material.value === undefined){
        return "未設定";
    }

    const value = Number(material.value);
    if(!Number.isFinite(value)){
        return "未設定";
    }

    const amount = Number.isInteger(value) ? value : Number((value * 100).toFixed(2));
    const effectNames = {
        atk: "攻撃力",
        def: "防御力",
        maxHp: "最大HP",
        maxMp: "最大MP",
        allSkillPowerUp: "全スキル威力",
        allStatus: "全ステータス"
    };

    if(!effectNames[material.effect]){
        return "未設定";
    }

    const isPercent = material.effect === "allSkillPowerUp";
    const displayValue = isPercent ? `${Number((value * 100).toFixed(2))}%` : amount;
    return `${effectNames[material.effect]} +${displayValue}`;
}

const materialBookEntries = [...new Set([
    ...Object.keys(materialData || {}),
    ...Object.keys(rareMaterialData || {})
])].map(id => {
    const isNormal = Object.prototype.hasOwnProperty.call(materialData || {}, id);
    const isRare = Object.prototype.hasOwnProperty.call(rareMaterialData || {}, id);
    const isLegacyDemonWing = id === "legacyDemonWing";
    const conflict = isNormal && isRare;
    const normalName = materialData?.[id] || "";
    const rareName = rareMaterialData?.[id]?.name || "";
    const rawName = isLegacyDemonWing
        ? "👿 旧・悪魔の翼（分類未確定）"
        : conflict ? `${normalName} / ${rareName}` : normalName || rareName;
    const category = isLegacyDemonWing || conflict ? "unconfirmed" : isRare ? "rare" : "normal";
    const effect = isRare ? describeRareMaterialEffect(rareMaterialData[id]) : null;

    return {
        id,
        name: rawName.replace(/^\S+\s*/, ""),
        icon: (normalName || rareName).split(/\s+/)[0] || "?",
        category,
        source: materialBookSourceById[id] || "現在のゲームでは入手方法が設定されていない",
        effect,
        note: isLegacyDemonWing
            ? "旧セーブで共有されていたdemonWingの所持・発見記録を移行した項目です。"
            : conflict
            ? "通常素材名データとレア素材効果データの両方に同じIDが存在します。分類未確認。"
            : ""
    };
});

const materialBookCategories = [
    {id:"normal",label:"ノーマル"},
    {id:"rare",label:"レア"},
    {id:"unconfirmed",label:"未確認"}
];

let currentMaterialBookCategory = "normal";

function resolveMonsterBookEntry(enemyData){

    const spriteId = resolveEnemySpriteId(enemyData);
    if(!spriteId){
        return null;
    }

    const entryId = spriteId.startsWith("rare_") ||
        spriteId.startsWith("mini_") ||
        spriteId.startsWith("boss_") ||
        spriteId === "daily_golem"
        ? spriteId
        : `${currentDungeon}_${spriteId}`;

    return monsterBookEntryById[entryId] || null;
}

function ensureMonsterBookState(){

    if(!player.monsterBook || typeof player.monsterBook !== "object" || Array.isArray(player.monsterBook)){
        player.monsterBook = {};
    }
}

function recordMonsterEncounter(enemyData){

    const entry = resolveMonsterBookEntry(enemyData);
    if(!entry){
        return;
    }

    ensureMonsterBookState();
    const previous = player.monsterBook[entry.id];
    if(previous?.encountered){
        return;
    }

    player.monsterBook[entry.id] = {
        encountered: true,
        defeats: Math.max(0, Math.floor(Number(previous?.defeats) || 0))
    };
    autoSave();
}

function recordMonsterDefeat(enemyData){

    const entry = resolveMonsterBookEntry(enemyData);
    if(!entry){
        return;
    }

    ensureMonsterBookState();
    const previous = player.monsterBook[entry.id];
    player.monsterBook[entry.id] = {
        encountered: true,
        defeats: Math.max(0, Math.floor(Number(previous?.defeats) || 0)) + 1
    };
    autoSave();
}

function ensureMonsterBookState(){

    if(!player.monsterBook || typeof player.monsterBook !== "object" || Array.isArray(player.monsterBook)){
        player.monsterBook = {};
    }
}

function ensureMaterialBookState(){

    if(!player.materialBook || typeof player.materialBook !== "object" || Array.isArray(player.materialBook)){
        player.materialBook = {};
    }
}

function registerMaterialDiscovery(materialId){

    if(!materialBookEntries.some(entry => entry.id === materialId)){
        return;
    }

    ensureMaterialBookState();
    if(player.materialBook[materialId]){
        return;
    }

    player.materialBook[materialId] = true;
    autoSave();
}

function renderMonsterBook(){

    const list = document.getElementById("monsterBookList");
    const summary = document.getElementById("monsterBookSummary");
    if(!list || !summary){
        return;
    }

    ensureMonsterBookState();

    const registeredCount = monsterBookEntries.filter(entry =>
        player.monsterBook[entry.id]?.encountered
    ).length;
    summary.textContent = `登録 ${registeredCount} / ${monsterBookEntries.length}`;

    list.innerHTML = monsterBookEntries.map(entry => {
        const record = player.monsterBook[entry.id];
        const discovered = Boolean(record?.encountered);
        const spriteFile = enemySpriteFileById[entry.spriteId];
        const icon = discovered && spriteFile
            ? `<img class="monsterBookSprite" src="images/enemies/${spriteFile}" alt="" aria-hidden="true">`
            : '<span class="monsterBookUnknownSprite" aria-hidden="true">?</span>';
        const name = discovered ? entry.name : "？？？";
        const description = discovered ? entry.description : "遭遇すると図鑑に登録されます。";
        const defeats = discovered ? Math.max(0, Math.floor(Number(record.defeats) || 0)) : 0;

        return `
            <article class="monsterBookEntry ${discovered ? "isRegistered" : "isUnknown"}" data-monster-id="${entry.id}">
                ${icon}
                <div class="monsterBookEntryInfo">
                    <div class="monsterBookEntryHeading">
                        <h3>${name}</h3>
                        <span class="monsterBookStatus">${discovered ? "登録済み" : "未登録"}</span>
                    </div>
                    <p>${description}</p>
                    <span class="monsterBookDefeats">討伐数：${defeats}</span>
                </div>
            </article>
        `;
    }).join("");
}

const materialImageFiles = {
    slimeGel: "slimeGel.png",
    gremlinClaw: "gremlinClaw.png",
    goblinFang: "goblinFang.png",
    wolfFur: "wolfFur.png",
    killerBeeNeedle: "killerBeeNeedle.png",
    goblinArrowhead: "goblinArrowhead.png",
    ancientBranch: "ancientBranch.png",
    zombieBone: "zombieBone.png",
    orcHorn: "orcHorn.png",
    lizardScale: "lizardScale.png",
    vampireFang: "vampireFang.png",
    minotaurHorn: "minotaurHorn.png",
    darkCloth: "darkCloth.png",
    salamanderFlame: "salamanderFlame.png",
    fireCrystal: "fireCrystal.png",
    dragonFang: "dragonFang.png",
    flameIron: "flameIron.png",
    magmaGel: "magmaGel.png",
    wyvernWing: "wyvernWing.png",
    lichSoul: "lichSoul.png",
    demonBeastHorn: "demonBeastHorn.png",
    knightMedal: "knightMedal.png",
    deathKnightFragment: "deathKnightFragment.png",
    demonHorn: "demonHorn.png",
    magicCrystal: "magicCrystal.png",
    giantWolfFang: "giantWolfFang.png",
    giantCore: "giantCore.png",
    fireDragonHeart: "fireDragonHeart.png",
    demonGeneralCore: "demonGeneralCore.png"
};

function renderMaterialBook(category = currentMaterialBookCategory){

    const list = document.getElementById("materialBookList");
    const summary = document.getElementById("materialBookSummary");
    if(!list || !summary){
        return;
    }

    currentMaterialBookCategory = materialBookCategories.some(item => item.id === category)
        ? category
        : "normal";
    list.dataset.category = currentMaterialBookCategory;
    ensureMaterialBookState();

    const registeredCount = materialBookEntries.filter(entry => player.materialBook[entry.id]).length;
    summary.textContent = `登録 ${registeredCount} / ${materialBookEntries.length}`;

    for(const tab of document.querySelectorAll(".materialBookTab")){
        tab.setAttribute("aria-selected", String(tab.dataset.category === currentMaterialBookCategory));
    }

    const entries = materialBookEntries.filter(entry => entry.category === currentMaterialBookCategory);
    list.innerHTML = entries.map(entry => {
        const discovered = Boolean(player.materialBook[entry.id]);
        const amount = Math.max(0, Math.floor(Number(player.materials?.[entry.id]) || 0));
        const title = discovered ? entry.name : "？？？";
        const source = discovered ? entry.source : "？？？";
        const effect = discovered ? entry.effect || "未設定" : "？？？";
        const note = discovered ? entry.note : "";
        const isRare = currentMaterialBookCategory === "rare" || currentMaterialBookCategory === "unconfirmed";

        return `
            <article class="materialBookEntry ${discovered ? "isRegistered" : "isUnknown"}" data-material-id="${entry.id}">
                <span class="materialBookIcon" aria-hidden="true">
                    ${discovered
                    ? materialImageFiles[entry.id]
                    ? `<img src="images/materials/${materialImageFiles[entry.id]}" alt="${entry.name}">`
                    : entry.icon
                    : "?"}
                </span>
                <div class="materialBookEntryInfo">
                    <div class="materialBookEntryHeading">
                        <h3>${title}</h3>
                        <span class="materialBookStatus">${discovered ? "登録済み" : "未登録"}</span>
                    </div>
                    <span class="materialBookOwned">所持数：${amount}個</span>
                    <span class="materialBookSource">主な入手先：${source}</span>
                    ${isRare ? `<span class="materialBookEffect">効果：${effect}</span>` : ""}
                    ${note ? `<span class="materialBookNote">${note}</span>` : ""}
                </div>
            </article>
        `;
    }).join("");
}

function unlockAllEncyclopedia(){

    if(!confirm("モンスターと素材の図鑑をすべて開放しますか？")) {
        return;
    }

    ensureMonsterBookState();
    ensureMaterialBookState();

    for(const entry of monsterBookEntries){
        const previous = player.monsterBook[entry.id] || {};
        player.monsterBook[entry.id] = {
            ...previous,
            encountered: true
        };
    }

    for(const entry of materialBookEntries){
        player.materialBook[entry.id] = true;
    }

    autoSave();

    renderMonsterBook();
    renderMaterialBook(currentMaterialBookCategory);

    alert("図鑑をすべて開放しました！");
}

function openEncyclopedia(){

    if(inBattle){
        log("⚔️ 戦闘中は図鑑を開けません！");
        return;
    }

    document.getElementById("mainScreen").style.display = "none";
    document.getElementById("menuScreen").style.display = "none";
    document.getElementById("encyclopediaHomeScreen").style.display = "flex";
}

function closeEncyclopedia(){

    document.getElementById("encyclopediaHomeScreen").style.display = "none";
    document.getElementById("menuScreen").style.display = "block";
}

function openMonsterBook(){

    document.getElementById("encyclopediaHomeScreen").style.display = "none";
    document.getElementById("monsterBookScreen").style.display = "flex";
    renderMonsterBook();
}

function closeMonsterBook(){

    document.getElementById("monsterBookScreen").style.display = "none";
    document.getElementById("encyclopediaHomeScreen").style.display = "flex";
}

function openMaterialBook(){

    document.getElementById("encyclopediaHomeScreen").style.display = "none";
    document.getElementById("materialBookScreen").style.display = "flex";
    renderMaterialBook();
}

function closeMaterialBook(){

    document.getElementById("materialBookScreen").style.display = "none";
    document.getElementById("encyclopediaHomeScreen").style.display = "flex";
}

function resolveEnemySpriteId(enemyData){

    if(enemyData?.name === "なんか珍しいやつ"){
        return `rare_${currentDungeon}`;
    }

    return enemySpriteIdByName[enemyData?.name] || null;
}

function updateEnemyDisplay(enemyData){

    const heading = document.getElementById("enemyName");
    if(!heading || !enemyData){
        return;
    }

    heading.classList.add("enemyHeading");
    const spriteId = resolveEnemySpriteId(enemyData);
    const spriteFile = enemySpriteFileById[spriteId];
    const label = document.createElement("span");
    label.className = "enemyNameLabel";
    label.textContent = enemyData.name;

    if(!spriteFile){
        heading.replaceChildren(label);
        heading.dataset.enemySpriteId = "";
        return;
    }

    const image = document.createElement("img");
    image.className = "enemySprite";
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    const largeSprite = enemyData.boss || enemyData.miniBoss;
    image.width = largeSprite ? 48 : 40;
    image.height = largeSprite ? 48 : 40;
    image.dataset.spriteId = spriteId;
    image.onerror = () => {
        image.hidden = true;
        image.removeAttribute("src");
    };
    image.src = `images/enemies/${spriteFile}`;

    heading.replaceChildren(image, label);
    heading.dataset.enemySpriteId = spriteId;
}