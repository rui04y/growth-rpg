let battleDrops = [];
const timedBoostItems = [
    {
        id: "luckyCharm",
        name: "🍀 幸運のお守り",
        description: "素材ドロップ率が2倍（30分）",
        price: 200,
        durationKey: "luckyCharmExpiresAt"
    },
    {
        id: "expPotion",
        name: "✨ 経験値の秘薬",
        description: "敵撃破時の経験値が2倍（30分）",
        price: 200,
        durationKey: "expPotionExpiresAt"
    }
];

let player = {


    level: 1,
    hp: 100,
    maxHp: 100,

    exp: 0,
    nextExp: 100,

    atk: 10,
    def: 5,
    statusPoints: 0,

    comboCount: 0,

    statusBonus: {
    atk: 0,
    def: 0,
    hp: 0,
    mp: 0
    },

    mp: 30,
    maxMp: 30,

    gold: 100,
    magicStone: 0,


    unlockedStages: {
    grassland: true,
    cave: true,
    volcano: false,
    castle: false
    },
    bossDefeated: {
    grassland: false,
    cave: false,
    volcano: false,
    castle: false
    },

    emergencyHealUsed: false,
    // 🔨 不滅／輪廻
    immortalTraitUsed: false,



    // ====================
    // 🏋️ 訓練回数
    // ====================

    trainingCount: {
        
        atk: 0,
        def: 0,
        hp: 0,
        mp: 0
    },
    trainingLastRecovery: Date.now(),
    dailyDungeonDate: null,
    dailyDungeonReadyAt: null,
    dailyQuests: null,
    achievements: null,
    monsterBook: {},
    materialBook: {},
    materialIdMigrations: { demonMaterialsSplitV2: true },
    
    maxTrainingCount: 30,

    itemUseCount: 0,
    maxItemUseCount: 3,

    // ====================
    // 🎒 アイテム
    // ====================

    items: {
        potion: 0,
        manaPotion: 0,
        luckyCharm: 0,
        expPotion: 0
    },
    timedBoosts: {
        luckyCharmExpiresAt: 0,
        expPotionExpiresAt: 0
    },


    // ====================
    // 🛡️ 装備
    // ====================

    equipment: {
        weapon: "なし",
        armor: "なし"
    },
    

    // ====================
    // 🎒 インベントリ
    // ====================

    materials: {},
    inventory: [],


    // ====================
    // ✨ スキル
    // ====================

    skills: {

        strong: {
            learned: true,
            level: 1,
            useCount: 0
        },

        fireball: {
            learned: true,
            level: 1,
            useCount: 0
        },

        thunder: {
            learned: false,
            level: 1,
            useCount: 0
        },

        ultimate: {
            learned: false,
            level: 1,
            useCount: 0
        }

    },
    effects: [],

    titles: [],
    equippedTitle: null,

    titleNoDamage: true,
    titleFirstDamageUsed: false,

    // 🏆 称号用カウンター
    titleNoDamageWins: 0,
    titleCriticalStreak: 0,
    titleBareHandBossWins: 0,

    // 🏆 ノーダメージ判定
    titleNoDamage: true,

    

};
if(player.totalTrainingCount === undefined){
    player.totalTrainingCount = 0;
}

if(player.maxTrainingCount === undefined){
    player.maxTrainingCount = 30;
}
let currentDungeon = null;


const equipmentData = [
{
    name:"木の剣",
    type:"weapon",
    attack:5,
    defense:0
},
{
    name:"鉄の剣",
    type:"weapon",
    attack:12,
    defense:0
},
{
    name: "鋼の剣",
    type: "weapon",
    attack: 25,
    defense: 0
},

{
    name: "ミスリルソード",
    type: "weapon",
    attack: 45,
    defense: 0
},

{
    name: "ドラゴンソード",
    type: "weapon",
    attack: 70,
    defense: 0
},

{
    name: "伝説の剣",
    type: "weapon",
    attack: 110,
    defense: 0
},
{
    name:"革の盾",
    type:"armor",
    attack:0,
    defense:8
},
{
    name: "鉄の盾",
    type: "armor",
    attack: 0,
    defense: 15
},
{
    name: "鋼の盾",
    type: "armor",
    attack: 0,
    defense: 25
},

{
    name: "ミスリルシールド",
    type: "armor",
    attack: 0,
    defense: 45
},

{
    name: "ドラゴンシールド",
    type: "armor",
    attack: 0,
    defense: 70
},

{
    name: "伝説の盾",
    type: "armor",
    attack: 0,
    defense: 110
},


{
    name: "森王の剣",
    type: "weapon",
    attack: 20,
    effect: "skillPowerUp",
    effectText: "🌲 強撃ダメージ +10%"
},

{
    name: "岩王の剣",
    type: "weapon",
    attack: 35,
    effect: "skillPowerUp15",
    effectText: "🪨 強撃ダメージ +15%"
},

{
    name: "炎帝の剣",
    type: "weapon",
    attack: 50,
    effect: "fireballPowerUp",
    effectText: "🔥 ファイアボールダメージ +20%"
},
{
    name: "魔王の剣",
    type: "weapon",
    attack: 80,
    effect: "allSkillPowerUp",
    effectText: "👿 全スキルダメージ +15%"

},

// ガチャ N
{
    name: "スキルドパッド",
    type: "weapon",
    attack: 8,
    defense: 0
},

{
    name: "暗黒",
    type: "weapon",
    attack: 6,
    defense: 0
},

{
    name: "鉄鋼",
    type: "armor",
    attack: 0,
    defense: 8
},

// ガチャ R
{
    name: "ストームブレイカー",
    type: "weapon",
    attack: 15,
    defense: 0,
    effect: "criticalRateUp3",
    effectText: "⚡ クリティカル率 +3%"
},

{
    name: "ネクロノミコン",
    type: "weapon",
    attack: 11,
    defense: 0,
    effect: "skillDamageUp5",
    effectText: "📖 スキルダメージ +5%"
},

{
    name: "シャドウ",
    type: "armor",
    attack: 0,
    defense: 12,
    effect: "damageReduction",
    effectText: "🌑 被ダメージ -5%"
},

// ガチャ SR
{
    name: "雷撃",
    type: "weapon",
    attack: 60,
    defense: 0,
    effect: "thunderStrike",
    effectText: "⚡ 10%の確率で追加ダメージ"
},

{
    name: "アサナトス",
    type: "armor",
    attack: 0,
    defense: 60,
    effect: "maxHpUp",
    effectText: "❤️ 最大HP +10%"
},

{
    name: "ニクス",
    type: "weapon",
    attack: 80,
    defense: 0,
    effect: "criticalDamageUp",
    effectText: "💥 クリティカルダメージ +20%"
},

{
    name: "アイアンメイデン",
    type: "armor",
    attack: 0,
    defense: 70,
    effect: "damageReflect",
    effectText: "🛡️ 受けたダメージの10%を反射"
},

{
    name: "虎の眼",
    type: "weapon",
    attack: 70,
    defense: 0,
    effect: "criticalRateUp5",
    effectText: "🎯 クリティカル率 +5%"
},

{
    name: "不滅の鎧",
    type: "armor",
    attack: 0,
    defense: 75,
    effect: "turnHeal5",
    effectText: "💚 毎ターン最大HPの5%回復"
},
// ガチャ SSR
{
    name: "コキュートス",
    type: "weapon",
    attack: 120,
    defense: 0,
    effect: "enemyAtkDown20",
    effectText: "❄️ 20%の確率で敵ATK -20%（1ターン）"
},

{
    name: "紫煙",
    type: "armor",
    attack: 0,
    defense: 90,
    effect: "damageReduction15",
    effectText: "🌫️ 被ダメージ -15%"
},

{
    name: "雷撃の戦斧",
    type: "weapon",
    attack: 140,
    defense: 0,
    effect: "enemyStun",
    effectText: "⚡ 10%の確率で敵を行動不能（1ターン）"
},

{
    name: "イクイスース",
    type: "armor",
    attack: 0,
    defense: 100,
    effect: "emergencyHeal20",
    effectText: "💚 HP30%以下で1回だけ最大HPの20%回復"
},
// ガチャ UR
{
    name: "カミーノ・レアル",
    type: "weapon",
    attack: 180,
    defense: 0,
    effect: "normalAttackUp",
    effectText: "⚔️ 通常攻撃ダメージ +15%"
},

{
    name: "ベートーヴェン",
    type: "weapon",
    attack: 160,
    defense: 0,
    effect: "lowHpAttackUp",
    effectText: "🎼 HP50%以下で攻撃力 +20%"
},

{
    name: "パガニーニ",
    type: "weapon",
    attack: 140,
    defense: 0,
    effect: "comboDamageUp",
    effectText: "🎻 同じ敵への連続攻撃で1回につきダメージ +5%（最大+30%）"
},

{
    name: "リスト",
    type: "armor",
    attack: 0,
    defense: 130,
    effect: "lowHpDamageReduction",
    effectText: "🎹 HP50%以下で被ダメージ -25%"
},

{
    name: "ワーグナー",
    type: "armor",
    attack: 0,
    defense: 150,
    effect: "heavyDamageReduction",
    effectText: "🎵 最大HPの20%を超えるダメージを20%軽減"
},



];

let currentEquipment = null;

let equipmentAttackBonus = 0;
let equipmentDefenseBonus = 0;

let enemy = null;
let inBattle = false;
let defending = false;

function updateScreen() {

    applyRareMaterialEffects();

    const totalMaxHp = getTotalMaxHp();
    const totalMaxMp = getTotalMaxMp();

    const level = document.getElementById("level");
    if(level) level.textContent = player.level;

    const maxHp = document.getElementById("maxHp");
    if(maxHp) maxHp.textContent = totalMaxHp;

    const maxMp = document.getElementById("maxMp");
    if(maxMp) maxMp.textContent = totalMaxMp;

    const exp = document.getElementById("exp");
    if(exp) exp.textContent = player.exp;

    const nextExp = document.getElementById("nextExp");
    if(nextExp) nextExp.textContent = player.nextExp;

    const atk = document.getElementById("atk");
    if(atk) atk.textContent = getTotalAtk();

    const def = document.getElementById("def");
    if(def) def.textContent = getTotalDef();

    const gold = document.getElementById("gold");
    if(gold) gold.textContent = player.gold;

    const mp = document.getElementById("mp");
    if(mp) mp.textContent = player.mp;

    const weapon = document.getElementById("weapon");
    if(weapon) weapon.textContent = player.equipment.weapon;

    const armor = document.getElementById("armor");
    if(armor) armor.textContent = player.equipment.armor;

    const hp = document.getElementById("hp");
    if(hp) hp.textContent = player.hp;

    const hpBar = document.getElementById("hpBar");
    if(hpBar){
        const hpPercent = (player.hp / totalMaxHp) * 100;
        hpBar.style.width = hpPercent + "%";
    }

    const mpBar = document.getElementById("mpBar");
    if(mpBar){
        const mpPercent = (player.mp / totalMaxMp) * 100;
        mpBar.style.width = mpPercent + "%";
    }

    const expBar = document.getElementById("expBar");
    if(expBar){
        const expPercent = (player.exp / player.nextExp) * 100;
        expBar.style.width = expPercent + "%";
    }

    const trainingCountText =
        document.getElementById("trainingCountText");

    if(trainingCountText){
        const remainingTraining =
            player.maxTrainingCount - player.totalTrainingCount;

        trainingCountText.textContent =
            `🏋️ 残り訓練回数：${remainingTraining} / ${player.maxTrainingCount}`;
    }

    const magicStone = document.getElementById("magicStone");
    if(magicStone){
        magicStone.textContent = player.magicStone;
    }

    updateTimedBoostStatus();
}

function getTimedBoostRemaining(itemData, now = Date.now()){

    return Math.max(
        0,
        (Number(player.timedBoosts?.[itemData.durationKey]) || 0) - now
    );
}

function isTimedBoostActive(itemId, now = Date.now()){

    const itemData = timedBoostItems.find(item => item.id === itemId);
    return itemData ? getTimedBoostRemaining(itemData, now) > 0 : false;
}

function grantEnemyExperience(enemy){

    playSE(enemy.boss ? "boss_defeat" : "enemy_defeat");
    const multiplier = isTimedBoostActive("expPotion") ? 2 : 1;
    player.exp += enemy.exp * multiplier;
    recordMonsterDefeat(enemy);
}

function formatBoostTimeRemaining(milliseconds){

    const totalSeconds = Math.ceil(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const twoDigits = value => String(value).padStart(2, "0");

    return hours > 0
        ? `${hours}:${twoDigits(minutes)}:${twoDigits(seconds)}`
        : `${twoDigits(minutes)}:${twoDigits(seconds)}`;
}

function updateTimedBoostStatus(){

    if(!document.body){
        return;
    }

    let status = document.getElementById("activeBoostStatus");

    if(!status){
        status = document.createElement("div");
        status.id = "activeBoostStatus";
        status.className = "activeBoostStatus";
        status.setAttribute("aria-label", "発動中の強化アイテム");
        document.body.appendChild(status);
    }

    const now = Date.now();
    player.timedBoosts = player.timedBoosts || {};
    for(const itemData of timedBoostItems){
        if(getTimedBoostRemaining(itemData, now) === 0){
            player.timedBoosts[itemData.durationKey] = 0;
        }
    }
    const activeItems = timedBoostItems.filter(item =>
        getTimedBoostRemaining(item, now) > 0
    );

    if(activeItems.length === 0){
        status.hidden = true;
        status.textContent = "";
        return;
    }

    status.hidden = false;
    status.innerHTML = activeItems.map(item => `
        <div>${item.name} <span>残り ${formatBoostTimeRemaining(getTimedBoostRemaining(item, now))}</span></div>
    `).join("");
}

function renderTimedBoostItems(container){

    const ownedItems = timedBoostItems.filter(item =>
        (Number(player.items?.[item.id]) || 0) > 0
    );

    if(ownedItems.length === 0){
        return;
    }

    container.insertAdjacentHTML("beforeend", `
        <h3>✨ 時間制限付き強化</h3>
        ${ownedItems.map(item => `
            <div class="timedBoostInventoryItem">
                <strong>${item.name} ×${Number(player.items[item.id]) || 0}</strong>
                <p>${item.description}</p>
                <button type="button" onclick="useTimedBoostItem('${item.id}')">使用する</button>
            </div>
        `).join("")}
    `);
}

function useTimedBoostItem(itemId){

    const itemData = timedBoostItems.find(item => item.id === itemId);
    const itemCount = Number(player.items?.[itemId]) || 0;

    if(!itemData || itemCount < 1){
        log("✨ 使用できる強化アイテムを持っていません。");
        return;
    }

    const now = Date.now();
    player.timedBoosts = player.timedBoosts || {};
    player.timedBoosts[itemData.durationKey] =
        Math.max(now, Number(player.timedBoosts[itemData.durationKey]) || 0) + 30 * 60 * 1000;
    player.items[itemId] = itemCount - 1;

    updateScreen();
    if(typeof updateInventoryPage === "function"){
        updateInventoryPage();
    }
    autoSave();
    log(`${itemData.name}を使用しました。効果時間を30分追加しました。`);
    playSE("item_use");
}

// =========================
// 🔨 鍛造装備の効果取得
// =========================

function getCraftEffect(effectName){

    let total = 0;

    const equippedNames = [
        player.equipment?.weapon,
        player.equipment?.armor
    ];

    equippedNames.forEach(name => {

        if(!name){
            return;
        }

        const item = equipmentData.find(
            e => e.name === name
        );

        if(
            item &&
            item.crafted &&
            item.craftEffects &&
            item.craftEffects[effectName]
        ){

            total += item.craftEffects[effectName];

        }

    });

    return total;

}


// =========================
// ⚔️ 総攻撃力
// =========================

function getTotalAtk(){

    let atk =
        player.atk +
        (player.rareEffects?.atk || 0);

    // 🔨 鍛造装備 ATK%
    const craftAtk = getCraftEffect("atk");

    if(craftAtk > 0){

        atk = Math.floor(
            atk * (1 + craftAtk)
        );

    }

    // 🏆 真武闘
    if(player.equippedTitle === "真武闘"){
        atk += Math.floor(player.def * 0.3);
    }

    return atk;

}


// =========================
// 🛡️ 総防御力
// =========================

function getTotalDef(){

    let def =
        player.def +
        (player.rareEffects?.def || 0);

    // 🔨 鍛造装備 DEF%
    const craftDef = getCraftEffect("def");

    if(craftDef > 0){

        def = Math.floor(
            def * (1 + craftDef)
        );

    }

    // 🛡️ 守護者
    if(
    hasGuardianTraitCombo() &&
    player.hp <= getTotalMaxHp() * 0.5
    ){

    def = Math.floor(def * 1.2);

    log("🛡️ 守護者発動！ DEF +20%");
    }

    return def;

}


// =========================
// ❤️ 総最大HP
// =========================

function getTotalMaxHp(){

    let maxHp =
        player.maxHp +
        (player.rareEffects?.maxHp || 0);

    // ❤️ アサナトス
    if(
        player.effects &&
        player.effects.includes("maxHpUp")
    ){

        maxHp = Math.floor(
            maxHp * 1.1
        );

    }

    // 🔨 鍛造装備 最大HP%
    const craftMaxHp =
        getCraftEffect("maxHp");

    if(craftMaxHp > 0){

        maxHp = Math.floor(
            maxHp * (1 + craftMaxHp)
        );

    }

    return maxHp;

}


// =========================
// 🔵 総最大MP
// =========================

function getTotalMaxMp(){

    let maxMp =
        player.maxMp +
        (player.rareEffects?.maxMp || 0);

    // 🔨 鍛造装備 最大MP%
    const craftMaxMp =
        getCraftEffect("maxMp");

    if(craftMaxMp > 0){

        maxMp = Math.floor(
            maxMp * (1 + craftMaxMp)
        );

    }

    return maxMp;

}
function log(text) {
    const logElement = document.getElementById("log");

    logElement.innerHTML += text + "<br>";

    // ログを一番下まで自動スクロール
    logElement.scrollTop = logElement.scrollHeight;
}

function train(type) {

    // 古いセーブデータへの対応
    if(player.totalTrainingCount === undefined){
        player.totalTrainingCount = 0;
    }

    if(player.maxTrainingCount === undefined){
        player.maxTrainingCount = 10;
    }

    // 訓練回数の上限チェック
    if(player.totalTrainingCount >= player.maxTrainingCount){

        log("🏋️ 訓練回数を使い切りました！");
        return;

    }

    // 戦闘中チェック
    if(inBattle){
        log("⚔️ 戦闘中は訓練できません！");
        return;
    }

    // 訓練回数データが古い形式なら作り直す
    if(
        !player.trainingCount ||
        typeof player.trainingCount !== "object"
    ){
        player.trainingCount = {
            atk: 0,
            def: 0,
            hp: 0,
            mp: 0
        };
    }

    // この種類の訓練回数がなければ0
    if(player.trainingCount[type] === undefined){
        player.trainingCount[type] = 0;
    }

    // この分野の訓練回数
    player.trainingCount[type]++;

    // 訓練回数に応じて効率低下
    let efficiency = Math.max(
        0.5,
        1 - (player.trainingCount[type] - 1) * 0.1
    );
    // ====================
    // ⚔️ 攻撃訓練
    // ====================

    if(type === "atk"){

        let baseGain = Math.floor(Math.random() * 2) + 1;

        let gain = Math.max(
            1,
            Math.floor(baseGain * efficiency)
        );

        player.atk += gain;

        log(
            `⚔️ 攻撃訓練！ ATK +${gain} ` +
            `(効率 ${Math.floor(efficiency * 100)}%)`
        );
    }


    // ====================
    // 🛡️ 防御訓練
    // ====================

    else if(type === "def"){

        let baseGain = Math.floor(Math.random() * 2) + 1;

        let gain = Math.max(
            1,
            Math.floor(baseGain * efficiency)
        );

        player.def += gain;

        log(
            `🛡️ 防御訓練！ DEF +${gain} ` +
            `(効率 ${Math.floor(efficiency * 100)}%)`
        );
    }


    // ====================
    // ❤️ 体力訓練
    // ====================

    else if(type === "hp"){

        let baseGain = Math.floor(Math.random() * 6) + 5;

        let gain = Math.max(
            1,
            Math.floor(baseGain * efficiency)
        );

        player.maxHp += gain;
        player.hp += gain;

        log(
            `❤️ 体力訓練！ 最大HP +${gain} ` +
            `(効率 ${Math.floor(efficiency * 100)}%)`
        );
    }


    // ====================
    // ✨ 魔力訓練
    // ====================

    else if(type === "mp"){

        let baseGain = Math.floor(Math.random() * 3) + 1;

        let gain = Math.max(
            1,
            Math.floor(baseGain * efficiency)
        );

        player.maxMp += gain;
        player.mp += gain;

        log(
            `✨ 魔力訓練！ 最大MP +${gain} ` +
            `(効率 ${Math.floor(efficiency * 100)}%)`
        );
    }
      // 全体の訓練回数を増やす
            player.totalTrainingCount++;
        recordDailyQuestProgress("training", 1);

    updateScreen();
    autoSave();


}


function recoverTrainingEfficiency() {

    const now = Date.now();

    const elapsed = now - player.trainingLastRecovery;

    // 1時間 = 3600000ミリ秒
    const hours = Math.floor(elapsed / 3600000);

    if(hours <= 0){
        return;
    }

    for(const type of ["atk", "def", "hp", "mp"]){
        player.trainingCount[type] = Math.max(
            0,
            (Number(player.trainingCount[type]) || 0) - hours
        );
    }

    // 回復した時間を記録
    player.trainingLastRecovery += hours * 3600000;
}

function getTrainingRecoveryRemainingMs(){

    recoverTrainingEfficiency();

    const pendingRecoveries = Math.max(
        0,
        ...["atk", "def", "hp", "mp"].map(type =>
            Number(player.trainingCount?.[type]) || 0
        )
    );

    if(pendingRecoveries === 0){
        return 0;
    }

    const hourMs = 3600000;
    const elapsed = Math.max(0, Date.now() - player.trainingLastRecovery);
    const timeUntilNextRecovery = hourMs - (elapsed % hourMs);

    return (pendingRecoveries - 1) * hourMs + timeUntilNextRecovery;
}

function getNextDailyDungeonReset(now = Date.now()){

    const nextReset = new Date(now);
    nextReset.setHours(24, 0, 0, 0);
    return nextReset.getTime();
}

function getDailyDungeonReadyAt(now = Date.now()){

    if(player.dailyDungeonDate !== new Date(now).toDateString()){
        return 0;
    }

    const savedReadyAt = Number(player.dailyDungeonReadyAt);

    return Number.isFinite(savedReadyAt) && savedReadyAt > 0
        ? savedReadyAt
        : getNextDailyDungeonReset(now);
}

function getDailyDungeonRemainingMs(now = Date.now()){

    const readyAt = getDailyDungeonReadyAt(now);
    return readyAt ? Math.max(0, readyAt - now) : 0;
}


function openTrainingMenu(){

    if(inBattle){
        log("⚔️ 戦闘中は訓練できません！");
        return;
    }

    document.getElementById("trainingMenu").style.display = "block";
    autoSave();
}


function closeTrainingMenu(){

    document.getElementById("trainingMenu").style.display = "none";
}





function levelUp() {

    playSE("level_up");
    player.level++;

    // 通常のステータス上昇
    player.maxHp += 10;
    player.hp = getTotalMaxHp();

    player.atk += 2;
    player.def += 2;

    player.nextExp += 50;

    player.mp = player.maxMp;

    // ⭐ ステータスポイント獲得
    player.statusPoints += 3;

    log(`🎉 レベルアップ！ Lv.${player.level}になった！`);
    log(`⭐ ステータスポイントを3獲得！`);

    checkSkillLearn();
}


function checkSkillLearn(){

    if(player.level >= 3 && !player.skills.thunder.learned){

        player.skills.thunder.learned = true;

        log("⚡ 新しいスキル「サンダー」を習得した！");
    }

    if(player.level >= 5 && !player.skills.ultimate.learned){

        player.skills.ultimate.learned = true;

        log("💥 新しいスキル「大技」を習得した！");
    }
}

function adventure(dungeonType = "grassland") {
    player.emergencyHealUsed = false;

    // 🔨 捕食者
    player.predatorTraitActive = false;

    player.itemUseCount = 0;
    if (inBattle) {
        log("すでに戦闘中！");
        return;
    }

    currentDungeon = dungeonType;



   const enemies = {

    // 🌳 草原
    grassland: [

        {
            name:"スライム",
            hp:50, maxHp:50, atk:8, exp:20, gold:15,
            drop:"slimeGel", dropRate:0.5,
            rareDrop:"slimeCore", rareDropRate:0.05
        },

        {
            name:"グレムリン",
            hp:50, maxHp:50, atk:10, exp:20, gold:15,
            drop:"gremlinClaw", dropRate:0.4,
            rareDrop:"goblinSecretFang", rareDropRate:0.05
        },

        {
            name:"ゴブリン",
            hp:80, maxHp:80, atk:12, exp:35, gold:15,
            drop:"goblinFang", dropRate:0.5,
            rareDrop:"goblinSecretFang", rareDropRate:0.05
        },

        {
            name:"オオカミ",
            hp:100, maxHp:100, atk:15, exp:50, gold:25,
            drop:"wolfFur", dropRate:0.6,
            rareDrop:"moonFur", rareDropRate:0.05
        }
    ],


    // 🕳️ 洞窟
    cave: [

        {
            name:"ゾンビ",
            hp:150, maxHp:150, atk:10, exp:20, gold:15,
            drop:"zombieBone", dropRate:0.5,
            rareDrop:"undeadCore", rareDropRate:0.05
        },

        {
            name:"ゴブリン",
            hp:100, maxHp:100, atk:15, exp:40, gold:35,
            drop:"goblinFang", dropRate:0.5,
            rareDrop:"goblinSecretFang", rareDropRate:0.05
        },

        {
            name:"オーク",
            hp:180, maxHp:180, atk:22, exp:80, gold:35,
            drop:"orcHorn", dropRate:0.45,
            rareDrop:"giantHeartCore", rareDropRate:0.05
        },

        {
            name:"リザードマン",
            hp:220, maxHp:220, atk:27, exp:110, gold:50,
            drop:"lizardScale", dropRate:0.4,
            rareDrop:"darkNightCloak", rareDropRate:0.05
        }
    ],


    // 🌋 火山
    volcano: [

        {
            name:"サラマンダー",
            hp:450, maxHp:450, atk:60, exp:250, gold:100,
            drop:"salamanderFlame", dropRate:0.4,
            rareDrop:"burningCore", rareDropRate:0.05
        },

        {
            name:"オーク",
            hp:250, maxHp:250, atk:30, exp:100, gold:45,
            drop:"orcHorn", dropRate:0.5,
            rareDrop:"giantHeartCore", rareDropRate:0.05
        },

        {
            name:"炎の魔物",
            hp:350, maxHp:350, atk:38, exp:150, gold:65,
            drop:"fireCrystal", dropRate:0.45,
            rareDrop:"demonFlame", rareDropRate:0.05
        },

        {
            name:"ドラゴン",
            hp:500, maxHp:500, atk:50, exp:300, gold:125,
            drop:"dragonFang", dropRate:0.35,
            rareDrop:"dragonHeart", rareDropRate:0.05
        }
    ],


    // 🏰 魔王城
    castle: [

        {
            name:"リッチ",
            hp:700, maxHp:700, atk:50, exp:50, gold:80,
            drop:"lichSoul", dropRate:0.35,
            rareDrop:"deathKnightSoul", rareDropRate:0.05
        },

        {
            name:"リザードマン",
            hp:400, maxHp:400, atk:45, exp:180, gold:75,
            drop:"lizardScale", dropRate:0.45,
            rareDrop:"darkNightCloak", rareDropRate:0.05
        },

        {
            name:"デーモン",
            hp:600, maxHp:600, atk:55, exp:250, gold:110,
            drop:"demonBeastHorn", dropRate:0.4,
            rareDrop:"magicCrystalCore", rareDropRate:0.05
        },

        {
            name:"魔王軍騎士",
            hp:800, maxHp:800, atk:65, exp:350, gold:150,
            drop:"knightMedal", dropRate:0.3,
            rareDrop:"deathKnightSoul", rareDropRate:0.05
        }
    ]
    };


    // =========================
    // 中ボス
    // =========================

    const miniBosses = {

    grassland:
        {
            name:"🐺 巨大オオカミ",
            hp:300, maxHp:300, atk:30,
            exp:150, gold:120,
            miniBoss:true,
            drop:"giantWolfFang",
            dropRate:1,
            rareDrop:"dragonWingCrystal",
            rareDropRate:0.15
        },

    cave:
        {
            name:"🪨 岩石巨人",
            hp:600, maxHp:600, atk:45,
            exp:300, gold:250,
            miniBoss:true,
            drop:"giantCore",
            dropRate:1,
            rareDrop:"giantHeartCore",
            rareDropRate:0.15
        },

    volcano:
        {
            name:"🔥 炎竜",
            hp:2000, maxHp:2000, atk:200,
            exp:600, gold:500,
            miniBoss:true,
            drop:"fireDragonHeart",
            dropRate:1,
            rareDrop:"demonKingHornFragment",
            rareDropRate:0.15
        },

    castle:
        {
            name:"⚔️ 魔将",
            hp:15000, maxHp:15000, atk:600,
            exp:1000, gold:800,
            miniBoss:true,
            drop:"demonGeneralCore",
            dropRate:1,
            rareDrop:"demonGeneralBattleCore",
            rareDropRate:0.15
        }
    };


    // =========================
    // ボス
    // =========================

    const bosses = {

    grassland:
        {
            name:"👑 森の王",
            hp:600, maxHp:600, atk:50,
            exp:500, gold:500,
            boss:true,
            rareDrop:"moonFur",
            rareDropRate:0.25
        },

    cave:
        {
            name:"👹 洞窟の主",
            hp:1200, maxHp:1200, atk:70,
            exp:1000, gold:1000,
            boss:true,
            rareDrop:"undeadCore",
            rareDropRate:0.25
        },

    volcano:
        {
            name:"🐉 火山の王",
            hp:5000, maxHp:5000, atk:310,
            exp:2000, gold:2000,
            boss:true,
            rareDrop:"dragonHeart",
            rareDropRate:0.25
        },

    castle:
        {
            name:"👿 魔王",
            hp:60000, maxHp:60000, atk:900,
            exp:5000, gold:5000,
            boss:true,
            rareDrop:"demonSoul",
            rareDropRate:0.25
        }
    };



    const rare = { 
        grassland:
            {name:"なんか珍しいやつ", hp:400, maxHp:400, atk:1, exp:1000, gold:100, boss:true},

        cave:
            {name:"なんか珍しいやつ", hp:1000, maxHp:1000, atk:1, exp:4000, gold:4000, boss:true},

        volcano:
            {name:"なんか珍しいやつ", hp:4500, maxHp:4500, atk:1, exp:6000, gold:6000, boss:true},

        castle:
            {name:"なんか珍しいやつ", hp:50000, maxHp:50000, atk:1, exp:10000, gold:10000, boss:true}
    };


    











    const enemyList = enemies[dungeonType];

    const random = Math.random();

    // =========================
    // 敵を決定
    // =========================

    if(random < 0.00001){

    // 0.001% → レアモン
    enemy = {...rare[dungeonType]};

    log(`⚠️ レア！ ${enemy.name} が現れた！`);

    }
    else if(random < 0.03){

    // 3% → ボス
    enemy = {...bosses[dungeonType]};

    log(`👑 BOSS！ ${enemy.name} が現れた！`);

    }
    else if(random < 0.12){

    // 9% → 中ボス
    enemy = {...miniBosses[dungeonType]};

    log(`⚠️ 強敵！ ${enemy.name} が現れた！`);

    }
    else{

    // 残り約88% → 通常敵
    enemy = {
        ...enemyList[
            Math.floor(Math.random() * enemyList.length)
        ]
    };

    log(enemy.name + " が現れた！");

    }

    recordMonsterEncounter(enemy);
    
    inBattle = true;
    battleDrops = [];
       

    // 🏆 称号用：今回の戦闘ではまだダメージを受けていない
    player.titleNoDamage = true;
    player.titleFirstDamageUsed = false;

    if(enemy.boss){
    playBossBGM();
    }else{
    playBattleBGM();
    }   
    
    player.immortalTraitUsed = false;
    document.getElementById("battle").style.display = "block";

    document.getElementById("enemyName").textContent = enemy.name;
    updateEnemyDisplay(enemy);
    document.getElementById("enemyHp").textContent = enemy.hp;
    document.getElementById("enemyMaxHp").textContent = enemy.maxHp;
    document.getElementById("enemyHpBar").style.width = "100%";


}

// =====================
// 🌅 デイリーダンジョン
// =====================

function dailyDungeon(){

    if(inBattle){
        log("⚔️ 戦闘中はデイリーダンジョンに挑戦できません！");
        return;
    }

    if(getDailyDungeonRemainingMs() > 0){
        log("🌅 今日のデイリーダンジョンはもう挑戦済みです！");
        return;
    }

    // 挑戦済みにする
    player.dailyDungeonDate = new Date().toDateString();
    player.dailyDungeonReadyAt = getNextDailyDungeonReset();

    // デイリー専用の敵
    enemy = {
        name: "🌅 デイリーゴーレム",
        hp: 300,
        maxHp: 300,
        atk: 30,
        exp: 100,
        gold: 300,
        boss: false,
        burn: 0,
        paralysis: 0,
        stunned: 0
    };

    recordMonsterEncounter(enemy);

    inBattle = true;

    battleDrops = [];

    // 🏆 称号用：今回の戦闘はノーダメージ状態
    player.titleNoDamage = true;    

    player.titleFirstDamageUsed = false;

    if(enemy.boss){
    playBossBGM();
    }else{
    playBattleBGM();
    }   
    playBattleBGM();
    player.immortalTraitUsed = false;

    log("🌅 デイリーダンジョン！");
    log("⚔️ " + enemy.name + " が現れた！");
    
    document.getElementById("battle").style.display = "block";
    updateEnemyDisplay(enemy);

    updateScreen();

    document.getElementById("enemyHp").textContent = enemy.hp;

    document.getElementById("enemyHpBar").style.width = "100%";

    autoSave();
}

const materialData = {
    slimeGel: "🟢 スライムジェル",
    gremlinClaw: "🦴 グレムリンの爪",
    goblinFang: "🦷 ゴブリンの牙",
    wolfFur: "🐺 オオカミの毛皮",
    killerBeeNeedle: "🐝 キラービーの針",
    goblinArrowhead: "🏹 ゴブリンの矢じり",
    ancientBranch: "🌳 古代樹の枝",


    zombieBone: "🦴 ゾンビの骨",
    orcHorn: "🦏 オークの角",
    lizardScale: "🐲 リザードマンの鱗",
    vampireFang: "🧛 吸血鬼の牙",
    minotaurHorn: "🐂 ミノタウロスの角",
    darkCloth: "🌑 闇の布",


    salamanderFlame: "🔥 サラマンダーの炎",
    fireCrystal: "🔴 炎の魔石",
    dragonFang: "🐉 ドラゴンの牙",
    flameIron: "🔥 炎鉄",
    magmaGel: "🌋 マグマジェル",
    wyvernWing: "🐉 ワイバーンの翼",

    lichSoul: "👻 リッチの魂",
    demonBeastHorn: "👿 デーモンの角",
    knightMedal: "⚔️ 魔王軍騎士の勲章",
    deathKnightFragment: "💀 デスナイトの欠片",
    demonHorn: "👿 悪魔の角",
    legacyDemonWing: "👿 旧・悪魔の翼（分類未確定）",
    magicCrystal: "💎 魔晶石",

    giantWolfFang: "🐺 巨大オオカミの牙",
    giantCore: "🪨 岩石巨人の核",
    fireDragonHeart: "🔥 炎竜の心臓",
    demonGeneralCore: "⚔️ 魔将の核"


    
};

const materialExchangeData = {

    // 🌳 草原
    slimeGel: 5,
    gremlinClaw: 5,
    goblinFang: 6,
    wolfFur: 7,

    killerBeeNeedle: 7,
    goblinArrowhead: 8,
    ancientBranch: 9,

    // 🕳️ 洞窟
    zombieBone: 8,
    orcHorn: 10,
    lizardScale: 12,

    vampireFang: 13,
    minotaurHorn: 15,
    darkCloth: 16,

    // 🌋 火山
    salamanderFlame: 14,
    fireCrystal: 16,
    dragonFang: 20,

    flameIron: 20,
    magmaGel: 22,
    wyvernWing: 25,

    // 🏰 魔王城
    lichSoul: 22,
    demonBeastHorn: 25,
    knightMedal: 30,

    deathKnightFragment: 32,
    demonHorn: 35,
    legacyDemonWing: 35,
    magicCrystal: 40,

    // 👑 中ボス
    giantWolfFang: 20,
    giantCore: 35,
    fireDragonHeart: 60,
    demonGeneralCore: 100
};

const materialExchangeRates = materialExchangeData;

const rareMaterialData = {

    // ==============================
    // 🌳 草原
    // ==============================

    slimeCore: {
        name: "💎 スライムコア",
        effect: "maxHp",
        value: 20
    },

    moonFur: {
        name: "🌙 月光の毛皮",
        effect: "def",
        value: 5
    },

    goblinSecretFang: {
        name: "🦷 ゴブリンの秘牙",
        effect: "atk",
        value: 8
    },

    dragonWingCrystal: {
        name: "🐉 竜翼の結晶",
        effect: "allSkillPowerUp",
        value: 0.05
    },


    // ==============================
    // 🕳️ 洞窟
    // ==============================

    undeadCore: {
        name: "🧟 死者の核",
        effect: "def",
        value: 8
    },

    giantHeartCore: {
        name: "🐂 巨人の心核",
        effect: "atk",
        value: 12
    },

    darkNightCloak: {
        name: "🌑 闇夜の外套",
        effect: "def",
        value: 10
    },


    // ==============================
    // 🌋 火山
    // ==============================

    dragonHeart: {
        name: "❤️ 竜の心臓",
        effect: "atk",
        value: 10
    },

    burningCore: {
        name: "🔥 焼熱の核",
        effect: "allSkillPowerUp",
        value: 0.10
    },

    demonKingHornFragment: {
        name: "👿 悪魔王の角片",
        effect: "atk",
        value: 10
    },


    // ==============================
    // 🏰 魔王城
    // ==============================

    demonFlame: {
        name: "🔥 魔界の炎",
        effect: "allSkillPowerUp",
        value: 0.10
    },

    deathKnightSoul: {
        name: "💀 死騎士の魂",
        effect: "atk",
        value: 10
    },

    magicCrystalCore: {
        name: "💎 魔力の結晶核",
        effect: "maxMp",
        value: 10
    },

    demonWing: {
        name: "👿 悪魔王の翼",
        effect: "allSkillPowerUp",
        value: 0.05
    },

    legacyDemonWing: {
        name: "👿 旧・悪魔の翼（分類未確定）",
        effect: "allSkillPowerUp",
        value: 0.05
    },

    demonGeneralBattleCore: {
        name: "⚔️ 魔将の戦核",
        effect: "allStatus",
        value: 8
    },


    // ==============================
    // 👑 ボス
    // ==============================

    demonSoul: {
        name: "👑 魔王の魂",
        effect: "allStatus",
        value: 10
    }

};

function rareEnemyDrop(enemy){

    // レアドロップ設定がない場合
    if(!enemy.rareDrop){
        return;
    }

    // 確率判定
    const dropRate = isTimedBoostActive("luckyCharm")
        ? Math.min(1, enemy.rareDropRate * 2)
        : enemy.rareDropRate;
    if(Math.random() >= dropRate){
        return;
    }

    // materialsがない場合の対策
    if(!player.materials){
        player.materials = {};
    }

    // 初めて入手
    if(player.materials[enemy.rareDrop] === undefined){
        player.materials[enemy.rareDrop] = 0;
    }

    player.materials[enemy.rareDrop]++;
    registerMaterialDiscovery(enemy.rareDrop);
    recordAchievementProgress("materialsCollected", 1);
    recordDailyQuestProgress("materials", 1);

    const dropName =
        rareMaterialData[enemy.rareDrop].name;

    log(
        `✨✨ レアドロップ！ ${dropName}を入手！`
    );

    // 戦闘結果用に記録
    if(!battleDrops){
        battleDrops = [];
    }

    battleDrops.push(`✨✨ ${dropName} ×1`);

    applyRareMaterialEffects();
}

function applyRareMaterialEffects(){

    player.rareEffects = {
        atk: 0,
        def: 0,
        maxHp: 0,
        maxMp: 0,
        allSkillPowerUp: 0
    };

    if(!player.materials){
        return;
    }

    for(const rareId in rareMaterialData){

        // 1個以上持っている場合
        if(player.materials[rareId] > 0){

            const rare = rareMaterialData[rareId];

            // ⚔️ ATK
            if(rare.effect === "atk"){

                player.rareEffects.atk += rare.value;

            }

            // 🛡️ DEF
            else if(rare.effect === "def"){

                player.rareEffects.def += rare.value;

            }

            // ❤️ 最大HP
            else if(rare.effect === "maxHp"){

                player.rareEffects.maxHp += rare.value;

            }

            // 🔵 最大MP
            else if(rare.effect === "maxMp"){

                player.rareEffects.maxMp += rare.value;

            }

            // 👑 全ステータス
            else if(rare.effect === "allStatus"){

                player.rareEffects.atk += rare.value;
                player.rareEffects.def += rare.value;
                player.rareEffects.maxHp += rare.value;
                player.rareEffects.maxMp += rare.value;

            }

            // ✨ 全スキル威力
            else if(rare.effect === "allSkillPowerUp"){

                player.rareEffects.allSkillPowerUp += rare.value;

            }

        }

    }

}


function enemyDrop(enemy){

    // ドロップ設定がない敵
    if(!enemy.drop){
        return;
    }

    // ドロップ確率判定
    const dropRate = isTimedBoostActive("luckyCharm")
        ? Math.min(1, enemy.dropRate * 2)
        : enemy.dropRate;
    if(Math.random() >= dropRate){
        return;
    }

    // 古いセーブデータ対策
    if(!player.materials){
        player.materials = {};
    }

    // 初めて入手した素材なら0個から開始
    if(player.materials[enemy.drop] === undefined){
        player.materials[enemy.drop] = 0;
    }

    // 素材を1個追加
    player.materials[enemy.drop]++;
    registerMaterialDiscovery(enemy.drop);
    recordAchievementProgress("materialsCollected", 1);
    recordDailyQuestProgress("materials", 1);

    const dropName = materialData[enemy.drop];

    log(`🎁 ${dropName}を入手した！`);

    // 戦闘結果用に記録
    if(!battleDrops){
        battleDrops = [];
    }

    battleDrops.push(`🎁 ${dropName} ×1`);
}

function bossReward() {

    if(player.bossDefeated[currentDungeon]){
        return;
    }

    player.bossDefeated[currentDungeon] = true;

    let rewardGold = 0;
    let rewardItem = null;

    if(currentDungeon === "grassland"){

        rewardGold = 500;

        rewardItem = "森王の剣";

    }

    else if(currentDungeon === "cave"){

        rewardGold = 1000;

        rewardItem = "岩石の剣";

    }

    else if(currentDungeon === "volcano"){

        rewardGold = 2000;

        rewardItem = "炎帝の剣";

    }

    else if(currentDungeon === "castle"){

        rewardGold = 5000;

        rewardItem = "魔王の剣";

    }


    // GOLD獲得
    player.gold += rewardGold;


    // 装備をインベントリに追加
    if(rewardItem){

        player.inventory.push(rewardItem);
    }


    log(
        `🎉 初回ボス撃破報酬！\n` +
        `💰 GOLD +${rewardGold}G\n` +
        `⚔️ ${rewardItem} を獲得！`
    );


    autoSave();
}



function unlockNextStage() {

    if(currentDungeon === "grassland" ||
       currentDungeon === "cave") {

        if(!player.unlockedStages.volcano) {

            player.unlockedStages.volcano = true;

            log("🎉 🌋 火山が解放された！");
        }
    }

    else if(currentDungeon === "volcano") {

        if(!player.unlockedStages.castle) {

            player.unlockedStages.castle = true;

            log("🎉 🏰 魔王城が解放された！");
        }
    }

    else if(currentDungeon === "castle") {

        log("👑 魔王城を完全攻略した！");
    }

    autoSave();
}
function heal() {

    if(inBattle){
        log("⚔️ 戦闘中は回復できません！");
        return;
    }

    player.hp = getTotalMaxHp();

    log("❤️ 全回復した！");

    updateScreen();

    autoSave();
}

function restoreAfterBattle(){

    player.hp = getTotalMaxHp();
    player.mp = getTotalMaxMp();
    updateScreen();
}

function saveGame() {
    localStorage.setItem("growthRPG", JSON.stringify(player));
    log("💾 セーブしました！");
}
function autoSave() {
    localStorage.setItem("growthRPG", JSON.stringify(player));
    updateQuestNotification();

    if(
        document.getElementById("questScreen")?.style.display === "block" &&
        document.getElementById("achievementTabButton")?.getAttribute("aria-selected") === "true"
    ){
        renderAchievements();
    }
}

function loadGame() {

    let save = localStorage.getItem("growthRPG");
    let materialBookStateChanged = false;

    if (save) {

        player = JSON.parse(save);
        player.items = Object.assign(
            { potion: 0, manaPotion: 0, luckyCharm: 0, expPotion: 0 },
            player.items || {}
        );
        player.timedBoosts = Object.assign(
            { luckyCharmExpiresAt: 0, expPotionExpiresAt: 0 },
            player.timedBoosts || {}
        );
        player.monsterBook = player.monsterBook && typeof player.monsterBook === "object" && !Array.isArray(player.monsterBook)
            ? player.monsterBook
            : {};
        if(!player.materialBook || typeof player.materialBook !== "object" || Array.isArray(player.materialBook)){
            player.materialBook = {};
            materialBookStateChanged = true;
        }
        player.materials = player.materials && typeof player.materials === "object" && !Array.isArray(player.materials)
            ? player.materials
            : {};
        player.materialIdMigrations = player.materialIdMigrations && typeof player.materialIdMigrations === "object" && !Array.isArray(player.materialIdMigrations)
            ? player.materialIdMigrations
            : {};

        if(!player.materialIdMigrations.demonMaterialsSplitV2){
                const oldWingCount = Math.max(0, Number(player.materials.demonWing) || 0);
                const legacyWingCount = Math.max(0, Number(player.materials.legacyDemonWing) || 0);
                const oldDemonHornCount = Math.max(0, Number(player.materials.demonHorn) || 0);
                const demonBeastHornCount = Math.max(0, Number(player.materials.demonBeastHorn) || 0);

                if(Object.prototype.hasOwnProperty.call(player.materials, "demonWing")){
                    if(oldWingCount > 0){
                        player.materials.legacyDemonWing = Math.max(oldWingCount, legacyWingCount);
                    }
                    delete player.materials.demonWing;
                }

                if(Object.prototype.hasOwnProperty.call(player.materials, "demonHorn")){
                    if(oldDemonHornCount > 0){
                        player.materials.demonBeastHorn = Math.max(oldDemonHornCount, demonBeastHornCount);
                    }
                    delete player.materials.demonHorn;
                }

                if(player.materialBook.demonWing){
                    player.materialBook.legacyDemonWing = true;
                    delete player.materialBook.demonWing;
                }
                if(player.materialBook.demonHorn){
                    player.materialBook.demonBeastHorn = true;
                    delete player.materialBook.demonHorn;
                }

                if(Array.isArray(player.craftedEquipment)){
                    for(const item of player.craftedEquipment){
                        if(Array.isArray(item.materials)){
                            item.materials = item.materials.map(materialId => {
                                if(materialId === "demonWing") return "legacyDemonWing";
                                if(materialId === "demonHorn") return "demonBeastHorn";
                                return materialId;
                            });
                        }
                    }
                }

                player.materialIdMigrations.demonMaterialsSplitV2 = true;
                materialBookStateChanged = true;
            }

        for(const [materialId, amount] of Object.entries(player.materials || {})){
            if(Number(amount) > 0 && !player.materialBook[materialId]){
                player.materialBook[materialId] = true;
                materialBookStateChanged = true;
            }
        }

        // 称号システムの旧セーブデータ対応
        if(!player.titles){
        player.titles = [];
        }

        if(player.equippedTitle === undefined){
        player.equippedTitle = null;
        }

        // ====================
        // 🔨 鍛造装備を復元
        // ====================

        if(!player.craftedEquipment){
        player.craftedEquipment = [];
        }

        player.craftedEquipment.forEach(item => {

        if(!equipmentData.some(
        e => e.name === item.name
        )){
        equipmentData.push(item);
        }

        });

        // ====================
        // 古いセーブデータ対策
        // ====================

        if(!player.trainingCount){

            player.trainingCount = {
                atk: 0,
                def: 0,
                hp: 0,
                mp: 0
            };
        }

        if(!player.trainingLastRecovery){

            player.trainingLastRecovery = Date.now();
        }


        // ====================
        // 訓練効率を時間経過で回復
        // ====================

        recoverTrainingEfficiency();


        updateScreen();

        log("📂 ロードしました！");

    } else {

        log("セーブデータがありません。");
    }

    const dailyQuestStateChanged = ensureDailyQuestState();
    const achievementStateChanged = ensureAchievementState();
    if(
        (dailyQuestStateChanged || achievementStateChanged || materialBookStateChanged) &&
        localStorage.getItem("growthRPG")
    ){
        autoSave();
    }
    updateQuestNotification();
    scheduleDailyQuestReset();
}

// =========================
// 🔨 狂戦士の判定
// =========================

function hasBerserkerTraitCombo(){

    const equippedNames = [
        player.equipment?.weapon,
        player.equipment?.armor
    ];

    for(const name of equippedNames){

        if(!name) continue;

        const item = equipmentData.find(
            e => e.name === name
        );

        if(
            item &&
            item.crafted &&
            item.craftTraits &&
            item.craftTraits.includes("狂暴") &&
            item.craftTraits.includes("剛力")
        ){

            return true;

        }

    }

    return false;
}

function hasPredatorTraitCombo(){

    const equippedNames = [
        player.equipment?.weapon,
        player.equipment?.armor
    ];

    for(const name of equippedNames){

        if(!name) continue;

        const item = equipmentData.find(
            e => e.name === name
        );

        if(
            item &&
            item.crafted &&
            item.craftTraits &&
            item.craftTraits.includes("狩猟") &&
            item.craftTraits.includes("野性")
        ){

            return true;

        }

    }

    return false;
}

// 🔥 竜炎の判定
function hasDragonFlameTraitCombo(){

    const equippedNames = [
        player.equipment?.weapon,
        player.equipment?.armor
    ];

    for(const name of equippedNames){

        if(!name) continue;

        const item = equipmentData.find(
            e => e.name === name
        );

        if(
            item &&
            item.crafted &&
            item.craftTraits &&
            item.craftTraits.includes("炎") &&
            item.craftTraits.includes("竜")
        ){

            return true;

        }

    }

    return false;
}

// 👻 魂喰らいの判定
function hasSoulEaterTraitCombo(){

    const equippedNames = [
        player.equipment?.weapon,
        player.equipment?.armor
    ];

    for(const name of equippedNames){

        if(!name) continue;

        const item = equipmentData.find(
            e => e.name === name
        );

        if(
            item &&
            item.crafted &&
            item.craftTraits &&
            item.craftTraits.includes("魔力") &&
            item.craftTraits.includes("霊魂")
        ){

            return true;

        }

    }

    return false;
}

// 🗿 不動の判定
function hasImmovableTraitCombo(){

    const equippedNames = [
        player.equipment?.weapon,
        player.equipment?.armor
    ];

    for(const name of equippedNames){

        if(!name) continue;

        const item = equipmentData.find(
            e => e.name === name
        );

        if(
            item &&
            item.crafted &&
            item.craftTraits &&
            item.craftTraits.includes("硬質") &&
            item.craftTraits.includes("大地")
        ){

            return true;

        }

    }

    return false;
}

// 😈 禁忌の判定
function hasForbiddenTraitCombo(){

    const equippedNames = [
        player.equipment?.weapon,
        player.equipment?.armor
    ];

    for(const name of equippedNames){

        if(!name) continue;

        const item = equipmentData.find(
            e => e.name === name
        );

        if(
            item &&
            item.crafted &&
            item.craftTraits &&
            item.craftTraits.includes("悪魔") &&
            item.craftTraits.includes("霊魂")
        ){

            return true;

        }

    }

    return false;
}

// 🛡️ 守護者の判定
function hasGuardianTraitCombo(){

    const equippedNames = [
        player.equipment?.weapon,
        player.equipment?.armor
    ];

    for(const name of equippedNames){

        if(!name) continue;

        const item = equipmentData.find(
            e => e.name === name
        );

        if(
            item &&
            item.crafted &&
            item.craftTraits &&
            item.craftTraits.includes("騎士") &&
            item.craftTraits.includes("生命")
        ){

            return true;

        }

    }

    return false;
}

// 👑 竜王の怒りの判定
function hasDragonKingRageTraitCombo(){

    const equippedNames = [
        player.equipment?.weapon,
        player.equipment?.armor
    ];

    for(const name of equippedNames){

        if(!name) continue;

        const item = equipmentData.find(
            e => e.name === name
        );

        if(
            item &&
            item.crafted &&
            item.craftTraits &&
            item.craftTraits.includes("炎") &&
            item.craftTraits.includes("竜") &&
            item.craftTraits.includes("狂暴")
        ){

            return true;

        }

    }

    return false;
}


function attack(){

    if(!inBattle) return;
    playSE("attack_swing");
    
    let totalAtk = getTotalAtk();

    let damage = Math.floor(
    totalAtk * 0.5 +
    Math.random() * totalAtk * 0.5
    );
    

    // 👑 竜王の怒り：通常攻撃を炎属性にする
    let isFireAttack = false;

    if(
    player.hp <= player.maxHp * 0.5 &&
    hasDragonKingRageTraitCombo()
    ){
    isFireAttack = true;
    log("🔥 竜王の怒り！ 通常攻撃が炎属性になった！");
    }

   // 💥 クリティカル
    let criticalRate = 0.1;

    // ⚡ ストームブレイカー
    if(
    player.effects &&
    player.effects.includes("criticalRateUp3")
    ){
    criticalRate += 0.03;
    }

    // 🎯 虎の眼
    if(
    player.effects &&
    player.effects.includes("criticalRateUp5")
    ){
    criticalRate += 0.05;
    }


    // 🔨 捕食者
    if(player.predatorTraitActive){

    criticalRate += 0.10;

    log("🐺 捕食者発動！ 次の攻撃クリティカル率 +10%");

    // 次の攻撃で効果を消費
    player.predatorTraitActive = false;
    }

    // 🔨 鍛造装備のクリティカル率
    const craftCriticalRate =
    getCraftEffect("criticalRate");

    criticalRate += craftCriticalRate;

    let isCritical = Math.random() < criticalRate;

    


    if(isCritical){

    // 🏆 称号：クリティカル連続回数
    player.titleCriticalStreak++;


    if(player.titleCriticalStreak >= 8){
        obtainTitle("加算");
    }

    else{

    player.titleCriticalStreak = 0;

    }

    let criticalMultiplier = 2;

    


    if(hasPredatorTraitCombo()){
    player.predatorTraitActive = true;
    log("🐺 捕食者発動準備！ 次の攻撃のクリティカル率 +10%");
    }


    // 🌙 ニクス
    if(
    player.effects &&
    player.effects.includes("criticalDamageUp")
    ){
    criticalMultiplier += 0.2;

    log("🌙 ニクスの効果発動！ クリティカルダメージ +20%");
    }

    // 🔨 鍛造装備のクリティカルダメージ
    const craftCriticalDamage =
    getCraftEffect("criticalDamage");

    criticalMultiplier += craftCriticalDamage;

    damage = Math.floor(damage * criticalMultiplier);

    log("💥 クリティカル！");
    }


   // ⚡ 雷撃
    if(
    player.effects &&
    player.effects.includes("thunderStrike") &&
    Math.random() < 0.1
    ){
    const bonusDamage = Math.floor(getTotalAtk() * 0.5);

    damage += bonusDamage;

    log(
        "⚡ 雷撃発動！ +" +
        bonusDamage +
        "ダメージ！"
    );
    }

    // 🎻 パガニーニ
    if(player.effects && player.effects.includes("comboDamageUp")){

    player.comboCount++;

    let comboBonus = Math.min(player.comboCount * 5, 30);

    damage = Math.floor(damage * (1 + comboBonus / 100));

    log("🎻 パガニーニ：連続攻撃 +" + comboBonus + "%");

    }

    // 🏰 カミーノ・レアル
    if(player.effects && player.effects.includes("normalAttackUp")){
    damage = Math.floor(damage * 1.15);
    log("🏰 カミーノ・レアルの効果発動！");
    }

    // 🎼 ベートーヴェン
    if(
    player.effects &&
    player.effects.includes("lowHpAttackUp") &&
    player.hp <= player.maxHp * 0.5
    ){
    damage = Math.floor(damage * 1.2);
    log("🎼 ベートーヴェンの効果発動！");
    }

    // 🔨 狂戦士
    if(
    player.hp <= player.maxHp * 0.5 &&
    hasBerserkerTraitCombo()
    ){
    damage = Math.floor(damage * 1.2);

    log("🔥 狂戦士発動！ 通常攻撃ダメージ +20%");
    }

    // 👑 竜王の怒り
    if(
    player.hp <= player.maxHp * 0.5 &&
    hasDragonKingRageTraitCombo()
    ){

    damage = Math.floor(damage * 1.2);

    log("👑 竜王の怒り発動！ 通常攻撃ダメージ +20%");
    }

    // 👑 竜王の怒り：炎ダメージ
    if(
    player.hp <= player.maxHp * 0.5 &&
    hasDragonKingRageTraitCombo()
    ){

    const bonusFireDamage = Math.floor(
        enemy.maxHp * 0.05
    );

    damage += bonusFireDamage;

    log(
        "🔥 竜王の怒り！ +" +
        bonusFireDamage +
        "炎ダメージ！"
    );
    }

    // 🔥 竜炎
    if(
    hasDragonFlameTraitCombo() &&
    Math.random() < 0.1
    ){
    const bonusDamage = Math.floor(enemy.maxHp * 0.05);

    damage += bonusDamage;

    log(
        "🔥 竜炎発動！ +" +
        bonusDamage +
        "炎ダメージ！"
    );
    }


    // ⚡ 雷撃の戦斧
    if(
    player.effects &&
    player.effects.includes("enemyStun") &&
    Math.random() < 0.1
    ){
    enemy.stunned = 1;
    log("⚡ 雷撃の戦斧発動！ 敵は1ターン行動不能！");
    }
    
    // 🏆 加算
    if(player.equippedTitle === "加算"){

    damage = Math.floor(damage * 1.5);

    log("➕ 加算発動！ 与えるダメージ +50%");
    }

    applyEnemyDamage(damage);
    playSE("hit");
    log("⚔️ " + damage + "ダメージを与えた！");

    document.getElementById("enemyHp").textContent = enemy.hp;

    let percent = enemy.hp / enemy.maxHp * 100;
    document.getElementById("enemyHpBar").style.width = percent + "%";

    if(enemy.hp <= 0){

        player.comboCount = 0;

        // 🏆 称号：素手でボス撃破
        if(
        enemy.boss &&
        player.equipment.weapon === "なし"
        ){

        player.titleBareHandBossWins++;

        

        if(player.titleBareHandBossWins >= 20){

        obtainTitle("真武闘");
        }
        }

        // 🏆 称号：ノーダメージ勝利
        if(player.titleNoDamage){

        player.titleNoDamageWins++;

       
        if(player.titleNoDamageWins >= 10){

        obtainTitle("初撃無効");
        }
        }

        grantEnemyExperience(enemy);
        player.gold += enemy.gold;

        log(enemy.name + " を倒した！");

        enemyDrop(enemy);
        rareEnemyDrop(enemy);

        while(player.exp >= player.nextExp){
        player.exp -= player.nextExp;
        levelUp();
    }

    updateScreen();

    if(enemy.boss){
        bossReward();
        unlockNextStage(currentDungeon);
    }

    inBattle = false;
    restoreAfterBattle();
    playTownBGM();

    autoSave();

    showBattleResult();

    return;
    }

    enemyAttack();
}



function runAway(){
    if(!inBattle) return;

    inBattle = false;
    restoreAfterBattle();
    playTownBGM();

    autoSave();

    console.log("逃走時保存:", JSON.parse(localStorage.getItem("growthRPG")));

    log("逃げ出した！");
    location.href = "index.html";
}
updateScreen();
function defend(){

    if(!inBattle) return;

    defending = true;

    log("🛡️ 防御した！");

    enemyAttack();
}
function skill(){

    console.log("skill発動", player.effects);

    if(!inBattle) return;
    playSE("heavy_attack");

    if(player.mp < 5){
        log("MPが足りない！");
        return;
    }

    player.mp -= 5;

   let damage =
    getTotalAtk() * (2 + (player.skills.strong.level - 1) * 0.5) +
    Math.floor(Math.random() * 10);

    // 森王の剣の特殊効果
    if(player.effects && player.effects.includes("skillPowerUp")){
    damage = Math.floor(damage * 1.1);
    log("🌲 森王の剣の効果発動！");
    }

    applyEnemyDamage(damage);

    document.getElementById("enemyHp").textContent = enemy.hp;

    let percent = enemy.hp / enemy.maxHp * 100;
    document.getElementById("enemyHpBar").style.width = percent + "%";

    updateScreen();

    log("✨ 強撃！ " + damage + "ダメージ！");

    if(enemy.hp <= 0){

        player.comboCount = 0;

        // 🏆 称号：素手でボス撃破
        if(
        enemy.boss &&
        player.equipment.weapon === "なし"
        ){

        player.titleBareHandBossWins++;

    

        if(player.titleBareHandBossWins >= 20){

        obtainTitle("真武闘");
        }
        }

        // 🏆 称号：ノーダメージ勝利
        if(player.titleNoDamage){

        player.titleNoDamageWins++;

       

        if(player.titleNoDamageWins >= 10){

        obtainTitle("初撃無効");
        }
        }
     
        grantEnemyExperience(enemy);
        player.gold += enemy.gold;
        enemyDrop(enemy);
        rareEnemyDrop(enemy);
        while(player.exp >= player.nextExp){
            player.exp -= player.nextExp;
            levelUp();
        }

        updateScreen();

        log(enemy.name + " を倒した！");
        if(enemy.boss){
            bossReward();
        unlockNextStage(currentDungeon);
        }
        inBattle = false;
        restoreAfterBattle();
        playTownBGM();

        autoSave();

        showBattleResult();

        return;

    enemyAttack();}
}



// =====================
// 🏪 ショップカテゴリー表示
// =====================

function showShopCategory(category){

    const shopList = document.getElementById("shopList");

    shopList.innerHTML = "";

    document.getElementById("shopGold").textContent = player.gold;
    document.getElementById("shopMagicStone").textContent =
        player.magicStone || 0;


    // =====================
    // 🧪 アイテム
    // =====================

    if(category === "item"){

    createShopConsumable(
        "❤️ ポーション",
        "HPを回復するアイテム",
        30,
        "❤️ 購入",
        function(quantity){
            buyItem("potion", "ポーション", 30, quantity);
        }
    );


    createShopConsumable(
        "🔵 マナポーション",
        "MPを回復するアイテム",
        50,
        "🔵 購入",
        function(quantity){
            buyItem("manaPotion", "マナポーション", 50, quantity);
        }
    );

    }


    // =====================
    // ⚔️ 武器
    // =====================

    if(category === "weapon"){

        createShopItem(
            "⚔️ 木の剣",
            "ATK +5",
            100,
            "購入",
            function(){
                buyWeapon("木の剣", 100, 5);
            }
        );


        createShopItem(
            "⚔️ 鉄の剣",
            "ATK +12",
            300,
            "購入",
            function(){
                buyWeapon("鉄の剣", 300, 12);
            }
        );


        createShopItem(
            "⚔️ 鋼の剣",
            "ATK +25",
            700,
            "購入",
            function(){
                buyWeapon("鋼の剣", 700, 25);
            }
        );


        createShopItem(
            "⚔️ ミスリルソード",
            "ATK +45",
            1500,
            "購入",
            function(){
                buyWeapon("ミスリルソード", 1500, 45);
            }
        );


        createShopItem(
            "⚔️ ドラゴンソード",
            "ATK +70",
            30000,
            "購入",
            function(){
                buyWeapon("ドラゴンソード", 30000, 70);
            }
        );


        createShopItem(
            "⚔️ 伝説の剣",
            "ATK +110",
            99999,
            "購入",
            function(){
                buyWeapon("伝説の剣", 99999, 110);
            }
        );

    }


    // =====================
    // 🛡️ 防具
    // =====================

    if(category === "armor"){

        createShopItem(
            "🛡️ 革の盾",
            "DEF +8",
            200,
            "購入",
            function(){
                buyArmor("革の盾", 200, 8);
            }
        );


        createShopItem(
            "🛡️ 鉄の盾",
            "DEF +15",
            400,
            "購入",
            function(){
                buyArmor("鉄の盾", 400, 15);
            }
        );


        createShopItem(
            "🛡️ 鋼の盾",
            "DEF +25",
            800,
            "購入",
            function(){
                buyArmor("鋼の盾", 800, 25);
            }
        );


        createShopItem(
            "🛡️ ミスリルシールド",
            "DEF +45",
            1800,
            "購入",
            function(){
                buyArmor("ミスリルシールド", 1800, 45);
            }
        );


        createShopItem(
            "🛡️ ドラゴンシールド",
            "DEF +60",
            35000,
            "購入",
            function(){
                buyArmor("ドラゴンシールド", 35000, 60);
            }
        );


        createShopItem(
            "🛡️ 伝説の盾",
            "DEF +80",
            99999,
            "購入",
            function(){
                buyArmor("伝説の盾", 99999, 80);
            }
        );

    }

    // =====================
    // 🎁 特別
    // =====================

    if(category === "special"){

        magicStonePacks.forEach(createMagicStoneShopItem);
        timeReductionItems.forEach(createTimeReductionShopItem);
        timedBoostItems.forEach(createTimedBoostShopItem);

    }



}

const magicStonePacks = [
    { name: "🔹 小魔石", amount: 10, price: 100 },
    { name: "🔷 中魔石", amount: 50, price: 400 },
    { name: "💎 大魔石", amount: 120, price: 900 },
    { name: "✨ 特大魔石", amount: 300, price: 2000 }
];

const timeReductionItems = [
    {
        id: "timeSand",
        name: "⏳ 時の砂",
        description: "訓練またはデイリー待機を30分短縮",
        price: 100,
        reductionMs: 30 * 60 * 1000
    },
    {
        id: "timeHourglass",
        name: "⌛ 時空の砂時計",
        description: "訓練またはデイリー待機を3時間短縮",
        price: 400,
        reductionMs: 3 * 60 * 60 * 1000
    },
    {
        id: "timeCrystal",
        name: "🔮 時空結晶",
        description: "選択した待機時間を即時完了",
        price: 800,
        immediate: true
    }
];

function createTimedBoostShopItem(itemData){

    const shopList = document.getElementById("shopList");
    const item = document.createElement("div");
    item.className = "shopItem";
    item.innerHTML = `
        <h3>${itemData.name}</h3>
        <p>${itemData.description}</p>
        <p>💎 ${itemData.price}魔石</p>
        <button type="button" class="timedBoostPurchaseButton" data-price="${itemData.price}">
            購入
        </button>
    `;

    const button = item.querySelector("button");
    button.disabled = (Number(player.magicStone) || 0) < itemData.price;
    button.addEventListener("click", () => purchaseTimedBoostItem(itemData, button));
    shopList.appendChild(item);
}

let timedBoostPurchaseInProgress = false;

function purchaseTimedBoostItem(itemData, button){

    if(timedBoostPurchaseInProgress){
        return;
    }

    const magicStone = Number(player.magicStone) || 0;
    if(magicStone < itemData.price){
        log("🔮 魔石が足りません！");
        playSE("purchase_failure");
        return;
    }

    if(!window.confirm(`${itemData.name}\n${itemData.price}魔石で購入しますか？`)){
        return;
    }

    timedBoostPurchaseInProgress = true;
    button.disabled = true;

    try{
        player.magicStone = magicStone - itemData.price;
        player.items = player.items || {};
        player.items[itemData.id] = (Number(player.items[itemData.id]) || 0) + 1;

        updateScreen();
        const shopMagicStone = document.getElementById("shopMagicStone");
        if(shopMagicStone){
            shopMagicStone.textContent = player.magicStone;
        }
        autoSave();
        log(`${itemData.name}を購入しました。所持数：${player.items[itemData.id]}個`);
        playSE("purchase_success");
        window.alert(`${itemData.name}を購入しました。所持数：${player.items[itemData.id]}個`);
    }
    finally{
        timedBoostPurchaseInProgress = false;
        updateTimedBoostPurchaseButtons();
    }
}

function updateTimedBoostPurchaseButtons(){

    const magicStone = Number(player.magicStone) || 0;
    document.querySelectorAll(".timedBoostPurchaseButton").forEach(button => {
        button.disabled = magicStone < Number(button.dataset.price);
    });
}

function createTimeReductionShopItem(itemData){

    const shopList = document.getElementById("shopList");
    const item = document.createElement("div");

    item.className = "shopItem";
    item.innerHTML = `
        <h3>${itemData.name}</h3>
        <p>${itemData.description}</p>
        <p>💎 ${itemData.price}魔石</p>
        <button type="button" class="timeReductionPurchaseButton" data-price="${itemData.price}">
            購入
        </button>
    `;

    const button = item.querySelector("button");
    button.disabled = (Number(player.magicStone) || 0) < itemData.price;
    button.addEventListener("click", () => purchaseTimeReductionItem(itemData, button));
    shopList.appendChild(item);
}

let timeReductionPurchaseInProgress = false;

function purchaseTimeReductionItem(itemData, button){

    if(timeReductionPurchaseInProgress){
        return;
    }

    timeReductionPurchaseInProgress = true;
    document.querySelectorAll(".timeReductionPurchaseButton").forEach(itemButton => {
        itemButton.disabled = true;
    });

    try{
        const magicStone = Number(player.magicStone) || 0;

        if(magicStone < itemData.price){
            log("🔮 魔石が足りません！");
            playSE("purchase_failure");
            return;
        }

        player.magicStone = magicStone - itemData.price;
        player.items = player.items || {};
        player.items[itemData.id] = (Number(player.items[itemData.id]) || 0) + 1;

        updateScreen();
        document.getElementById("shopMagicStone").textContent = player.magicStone;
        autoSave();

        const message = `${itemData.name}を購入しました。所持数：${player.items[itemData.id]}個`;
        log(`🧪 ${message}`);
        playSE("purchase_success");
        window.alert(message);
    }
    finally{
        window.setTimeout(() => {
            timeReductionPurchaseInProgress = false;
            updateTimeReductionPurchaseButtons();
        }, 300);
    }
}

function updateTimeReductionPurchaseButtons(){

    const magicStone = Number(player.magicStone) || 0;

    document.querySelectorAll(".timeReductionPurchaseButton").forEach(button => {
        button.disabled = magicStone < Number(button.dataset.price);
    });
}

function formatTimeRemaining(milliseconds){

    const totalMinutes = Math.ceil(milliseconds / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if(hours > 0){
        return minutes > 0 ? `${hours}時間${minutes}分` : `${hours}時間`;
    }

    return `${totalMinutes}分`;
}

function renderTimeReductionItems(container){

    const ownedItems = timeReductionItems.filter(item =>
        (Number(player.items?.[item.id]) || 0) > 0
    );

    if(ownedItems.length === 0){
        return;
    }

    const trainingRemaining = getTrainingRecoveryRemainingMs();
    const dailyRemaining = getDailyDungeonRemainingMs();

    const targetOptions = `
        <option value="">対象を選択</option>
        <option value="training" ${trainingRemaining > 0 ? "" : "disabled"}>
            訓練の回復${trainingRemaining > 0 ? `（残り${formatTimeRemaining(trainingRemaining)}）` : "（待機なし）"}
        </option>
        <option value="dailyDungeon" ${dailyRemaining > 0 ? "" : "disabled"}>
            デイリーダンジョン${dailyRemaining > 0 ? `（残り${formatTimeRemaining(dailyRemaining)}）` : "（待機なし）"}
        </option>
    `;

    container.insertAdjacentHTML("beforeend", `
        <h3>⏱ 時短アイテム</h3>
        ${ownedItems.map(item => `
            <div class="timeReductionInventoryItem">
                <strong>${item.name} ×${player.items[item.id]}</strong>
                <p>${item.description}</p>
                <label for="timeReductionTarget-${item.id}">使用対象</label>
                <select id="timeReductionTarget-${item.id}" class="timeReductionTarget">
                    ${targetOptions}
                </select>
                <button type="button" onclick="useTimeReductionItem('${item.id}', 'timeReductionTarget-${item.id}')">
                    使用する
                </button>
            </div>
        `).join("")}
    `);
}

function applyTrainingTimeReduction(reductionMs, remainingMs){

    if(reductionMs >= remainingMs){
        for(const type of ["atk", "def", "hp", "mp"]){
            player.trainingCount[type] = 0;
        }

        player.trainingLastRecovery = Date.now();
        return;
    }

    player.trainingLastRecovery -= reductionMs;
    recoverTrainingEfficiency();
}

function useTimeReductionItem(itemId, targetSelectId){

    const itemData = timeReductionItems.find(item => item.id === itemId);
    const itemCount = Number(player.items?.[itemId]) || 0;
    const target = document.getElementById(targetSelectId)?.value;

    if(!itemData || itemCount < 1){
        log("⏱ 使用できる時短アイテムを持っていません。");
        return;
    }

    let remainingMs = 0;

    if(target === "training"){
        remainingMs = getTrainingRecoveryRemainingMs();
    }
    else if(target === "dailyDungeon"){
        remainingMs = getDailyDungeonRemainingMs();
    }
    else{
        log("⏱ 使用対象を選択してください。");
        return;
    }

    if(remainingMs <= 0){
        log("⏱ 対象の待機時間がありません。");
        return;
    }

    const reductionMs = itemData.immediate
        ? remainingMs
        : Math.min(itemData.reductionMs, remainingMs);

    if(target === "training"){
        applyTrainingTimeReduction(reductionMs, remainingMs);
    }
    else{
        const now = Date.now();
        player.dailyDungeonReadyAt = Math.max(
            now,
            getDailyDungeonReadyAt(now) - reductionMs
        );
    }

    player.items[itemId] = itemCount - 1;
    updateScreen();

    if(typeof updateInventoryPage === "function"){
        updateInventoryPage();
    }

    autoSave();
    playSE("item_use");

    const targetName = target === "training"
        ? "訓練"
        : "デイリーダンジョン";
    const message = `${itemData.name}を1個使用し、${targetName}の待機時間を短縮しました。`;

    log(`⏱ ${message}`);
    window.alert(message);
}

function createMagicStoneShopItem(pack){

    const shopList = document.getElementById("shopList");
    const item = document.createElement("div");

    item.className = "shopItem";
    item.innerHTML = `
        <h3>${pack.name}</h3>
        <p>魔石 ${pack.amount}個</p>
        <p>💴 ${pack.price.toLocaleString()}円</p>
        <p>開発・テスト用購入（実際の決済は発生しません）</p>
        <button type="button">テスト購入</button>
    `;

    const button = item.querySelector("button");
    button.addEventListener("click", () => purchaseMagicStonePack(pack, button));
    shopList.appendChild(item);
}

let magicStonePurchaseInProgress = false;

async function purchaseMagicStonePack(pack, button){

    if(magicStonePurchaseInProgress){
        return;
    }

    magicStonePurchaseInProgress = true;
    button.disabled = true;
    let purchaseCompleted = false;

    try{
        const confirmed = window.confirm(
            `${pack.name}\n魔石 ${pack.amount}個 / ${pack.price.toLocaleString()}円\n\n` +
            "開発・テスト用購入です。実際の決済は発生しません。\n購入しますか？"
        );

        if(!confirmed){
            return;
        }

        const paymentResult = await processMagicStonePayment(pack);

        if(!paymentResult?.success){
            log("購入を完了できませんでした。");
            window.alert("購入を完了できませんでした。");
            return;
        }

        player.magicStone = (Number(player.magicStone) || 0) + pack.amount;
        purchaseCompleted = true;
        updateScreen();
        autoSave();

        const resultMessage =
            `テスト購入完了：魔石を${pack.amount}個付与しました。実際の決済は発生していません。`;
        log(`🔮 ${resultMessage}`);
        window.alert(resultMessage);
    }
    catch(error){
        console.error("魔石テスト購入に失敗しました。", error);
        log("購入処理に失敗しました。");
        window.alert("購入処理に失敗しました。");
    }
    finally{
        if(purchaseCompleted){
            window.setTimeout(() => {
                magicStonePurchaseInProgress = false;
                button.disabled = false;
            }, 1000);
        }
        else{
            magicStonePurchaseInProgress = false;
            button.disabled = false;
        }
    }
}


// =====================
// 🏪 商品カード作成
// =====================

function createShopItem(name, description, price, buttonText, buyFunction){

    const shopList = document.getElementById("shopList");

    const item = document.createElement("div");

    item.className = "shopItem";

    item.innerHTML = `
        <h3>${name}</h3>

        <p>${description}</p>

        <p>💰 1個 ${price.toLocaleString()} G</p>

        <button>${buttonText}</button>
    `;


    const button = item.querySelector("button");


    button.onclick = function(){

        buyFunction();

        document.getElementById("shopGold").textContent = player.gold;

    };


    shopList.appendChild(item);

}


// =====================
// 🏪 消費アイテム用商品カード
// =====================

function createShopConsumable(
    name,
    description,
    price,
    buttonText,
    buyFunction
){

    const shopList = document.getElementById("shopList");

    const item = document.createElement("div");

    item.className = "shopItem";

    item.innerHTML = `
        <h3>${name}</h3>

        <p>${description}</p>

        <p>💰 1個 ${price.toLocaleString()} G</p>

        <label>
            数量：
            <input
                type="number"
                class="shopQuantity"
                value="1"
                min="1"
                step="1"
            >
        </label>

        <button>${buttonText}</button>
    `;


    const button = item.querySelector("button");

    const quantityInput =
        item.querySelector(".shopQuantity");


    button.onclick = function(){

        const quantity = Number(quantityInput.value);


        if(!Number.isInteger(quantity) || quantity < 1){

            log("⚠️ 購入数は1以上の整数にしてください。");

            return;

        }


        buyFunction(quantity);

        document.getElementById("shopGold").textContent =
            player.gold;

    };


    shopList.appendChild(item);

}


// =====================
// 🧪 アイテム購入
// =====================

function buyItem(itemKey, itemName, price, quantity){

    const totalPrice = price * quantity;


    if(player.gold < totalPrice){

        log(
            "💰 お金が足りません！ " +
            quantity + "個購入するには " +
            totalPrice.toLocaleString() + " G必要です。"
        );

        playSE("purchase_failure");
        return;

    }


    player.gold -= totalPrice;

    player.items[itemKey] += quantity;


    log(
        "🧪 " +
        itemName +
        "を " +
        quantity +
        "個購入した！"
    );


    updateScreen();

    document.getElementById("shopGold").textContent = player.gold;

    autoSave();
    playSE("purchase_success");

}

// =====================
// 🏪 ショップを閉じる
// =====================

function closeShop(){

    document.getElementById("shopScreen").style.display = "none";

}




function buyWeapon(name,price,attack){

    if(player.gold < price){

        log("お金が足りません！");
        playSE("purchase_failure");
        return;

    }


    if(player.inventory.includes(name)){

        log("すでに持っています！");
        playSE("purchase_failure");
        return;

    }


    player.gold -= price;


    player.inventory.push(name);

    // ここで保存
    autoSave(); 


    // 前の武器補正を削除
    player.atk -= player.equipment.weaponAtk || 0;


    // 装備
    player.equipment.weapon = name;

    player.equipment.weaponAtk = attack;


    player.atk += attack;


    log("⚔️ " + name + "を手に入れて装備した！");
    playSE("purchase_success");


    updateEquipmentStatus();
    showEquipment();
    updateScreen();

}






function buyArmor(name,price,defense){


    if(player.gold < price){

        log("お金が足りません！");
        playSE("purchase_failure");
        return;

    }


    if(player.inventory.includes(name)){

        log("すでに持っています！");
        playSE("purchase_failure");
        return;

    }


    player.gold -= price;


    player.inventory.push(name);

    // ここで保存
    autoSave();


    // 前の防具補正を削除
    player.def -= player.equipment.armorDef || 0;


    // 装備
    player.equipment.armor = name;

    player.equipment.armorDef = defense;





   


    player.def += defense;


    log("🛡️ " + name + "を手に入れて装備した！");
    playSE("purchase_success");


    updateEquipmentStatus();
    showEquipment();
    updateScreen();
}






function closeEquipment(){

    document.getElementById("equipmentScreen").style.display = "none";

}


function openEquipment(){

    if(inBattle){
        log("⚔️ 戦闘中は装備を変更できません！");
        return;
    }

    console.log("装備画面開いた");

    updateEquipmentStatus();
    showEquipment();

}


function closeEquipment(){

    document.getElementById("equipmentScreen").style.display = "none";

}


console.log("openEquipment:", typeof openEquipment);




function equipItem(index){

    let item = equipmentData[index];


    // 武器の場合
    if(item.type === "weapon"){

        // 前の武器補正を外す
        player.atk -= player.equipment.weaponAtk || 0;

        // 新しい武器を装備
        player.equipment.weapon = item.name;
        player.equipment.weaponAtk = item.attack;

        // 新しい攻撃力を加える
        player.atk += item.attack;

    }


    // 防具の場合
    if(item.type === "armor"){

        // 前の防具補正を外す
        player.def -= player.equipment.armorDef || 0;

        // 新しい防具を装備
        player.equipment.armor = item.name;
        player.equipment.armorDef = item.defense;

        // 新しい防御力を加える
        player.def += item.defense;

    }


   // ⭐ 装備の特殊効果を更新
    player.effects = [];

    const weaponData = equipmentData.find(
    e => e.name === player.equipment.weapon
    );

    const armorData = equipmentData.find(
    e => e.name === player.equipment.armor
    );

    // 武器の効果
    if(weaponData && weaponData.effect){
    player.effects.push(weaponData.effect);
    }

    // 防具の効果
    if(armorData && armorData.effect){
    player.effects.push(armorData.effect);
    }

    log("⚔️ " + item.name + "を装備した！");


    // 全画面を更新
    updateEquipmentStatus();
    showEquipment();
    updateScreen();

    // 装備状態を保存
    autoSave();
}




function showEquipment(){

    console.log("showEquipment動いた");

    const list = document.getElementById("equipmentList");

    if(!list){
        return;
    }

    list.innerHTML = "";

    const container = document.createElement("div");
    container.className = "equipmentColumns";


    // =========================
    // 🔨 鍛造装備の追加情報
    // =========================

    function getCraftInfo(item){

        if(!item.crafted){
            return "";
        }

        let html = "";

        // 素材効果
        if(item.craftEffects){

            html += `<br><strong>🔨 素材効果</strong>`;

            const effectNames = {
                atk: "⚔️ ATK",
                def: "🛡️ DEF",
                maxHp: "❤️ 最大HP",
                maxMp: "🔵 最大MP",
                criticalRate: "🎯 クリティカル率",
                criticalDamage: "💥 クリティカルダメージ",
                fireDamage: "🔥 炎ダメージ",
                skillDamage: "✨ スキルダメージ",
                damageTaken: "💔 被ダメージ"
            };

            for(const effectName in item.craftEffects){

                const value = item.craftEffects[effectName];

                if(effectNames[effectName]){

                    const percent = Math.round(value * 1000) / 10;

                    html += `<br>${effectNames[effectName]} ＋${percent}%`;

                }

            }

        }


        // 特性
        if(item.craftTraits && item.craftTraits.length > 0){

            html += `<br><strong>🏷️ 特性</strong>`;
            html += `<br>${item.craftTraits.join("・")}`;

        }


        // 同じ特性のボーナス
        if(
            item.sameTraitBonuses &&
            item.sameTraitBonuses.length > 0
        ){

            html += `<br><strong>✨ 特性ボーナス</strong>`;

            item.sameTraitBonuses.forEach(bonus => {

                html += `<br>${bonus}`;

            });

        }


        // 特性コンボ
        if(
            item.traitComboBonuses &&
            item.traitComboBonuses.length > 0
        ){

            html += `<br><strong>🔥 特性コンボ</strong>`;

            item.traitComboBonuses.forEach(combo => {

                html += `<br>${combo}`;

            });

        }

        return html;

    }


    // =========================
    // ⚔️ 武器
    // =========================

    const weaponColumn = document.createElement("div");

    weaponColumn.innerHTML = "<h3>⚔️ 武器</h3>";

    equipmentData.forEach((item, index) => {

        if(item.type !== "weapon"){
            return;
        }

        if(!player.inventory.includes(item.name)){
            return;
        }

        const div = document.createElement("div");

        div.className = "equipmentItem";

        let equipped = "";

        if(player.equipment.weapon === item.name){
            equipped = "（装備中）";
        }

        div.innerHTML = `
            ${item.name} ${equipped}<br>
            攻撃力 +${item.attack}
            ${item.effectText ? `<br>${item.effectText}` : ""}
            ${getCraftInfo(item)}
        `;

        div.onclick = function(){
            equipItem(index);
        };

        weaponColumn.appendChild(div);

    });


    // =========================
    // 🛡️ 防具
    // =========================

    const armorColumn = document.createElement("div");

    armorColumn.innerHTML = "<h3>🛡️ 防具</h3>";

    equipmentData.forEach((item, index) => {

        if(item.type !== "armor"){
            return;
        }

        if(!player.inventory.includes(item.name)){
            return;
        }

        const div = document.createElement("div");

        div.className = "equipmentItem";

        let equipped = "";

        if(player.equipment.armor === item.name){
            equipped = "（装備中）";
        }

        div.innerHTML = `
            ${item.name} ${equipped}<br>
            防御力 +${item.defense}
            ${item.effectText ? `<br>${item.effectText}` : ""}
            ${getCraftInfo(item)}
        `;

        div.onclick = function(){
            equipItem(index);
        };

        armorColumn.appendChild(div);

    });


    container.appendChild(weaponColumn);
    container.appendChild(armorColumn);

    list.appendChild(container);

}


function updateEquipmentStatus(){

    const weaponText = document.getElementById("weaponText");
    const armorText = document.getElementById("armorText");

    console.log("武器表示:", player.equipment.weapon);
    console.log("防具表示:", player.equipment.armor);

    if(weaponText){
        weaponText.textContent =
            "武器：" + player.equipment.weapon;
    }

    if(armorText){
        armorText.textContent =
            "防具：" + player.equipment.armor;
    }
}

function removeEquipment(){
    playSE("equip");
    playSE("equip");

    // 武器を外す
    player.atk -= player.equipment.weaponAtk || 0;

    // 防具を外す
    player.def -= player.equipment.armorDef || 0;


    // 装備をなしにする
    player.equipment.weapon = "なし";
    player.equipment.armor = "なし";


    // 装備補正をリセット
    player.equipment.weaponAtk = 0;
    player.equipment.armorDef = 0;

    player.effects = [];
    log("装備を外した！");


    // 表示更新
    updateEquipmentStatus();
    showEquipment();
    updateScreen();

}
function openSkillMenu(){

    if(!inBattle){
        return;
    }

    const list = document.getElementById("skillList");

    list.innerHTML = "";


    // ⚡ 強撃
    if(player.skills.strong.learned){

        const button = document.createElement("button");

        button.textContent =
            `⚡ 強撃 Lv.${player.skills.strong.level}（MP 5）`;

        button.onclick = function(){
            useSkill(1);
        };

        list.appendChild(button);
    }


    // 🔥 火球
    if(player.skills.fireball.learned){

        const button = document.createElement("button");

        button.textContent =
            `🔥 火球 Lv.${player.skills.fireball.level}（MP 10）`;

        button.onclick = function(){
            useSkill(2);
        };

        list.appendChild(button);
    }


    // 💥 大技
    if(player.skills.ultimate.learned){

        const button = document.createElement("button");

        button.textContent =
            `💥 大技 Lv.${player.skills.ultimate.level}（MP 20）`;

        button.onclick = function(){
            useSkill(3);
        };

        list.appendChild(button);
    }


    // ⚡ サンダー
    if(player.skills.thunder.learned){

        const button = document.createElement("button");

        button.textContent =
            `⚡ サンダー Lv.${player.skills.thunder.level}（MP 15）`;

        button.onclick = function(){
            useSkill(4);
        };

        list.appendChild(button);
    }


    document.getElementById("skillMenu").style.display = "block";
}


function closeSkillMenu(){

    document.getElementById("skillMenu").style.display = "none";

}

function burnDamage(){

    if(!enemy || enemy.burn <= 0){
        return;
    }

    const damage = 20;

    applyEnemyDamage(damage);

    enemy.burn--;

    document.getElementById("enemyHp").textContent = enemy.hp;

    const percent = enemy.hp / enemy.maxHp * 100;

    document.getElementById("enemyHpBar").style.width =
        percent + "%";

    log(`🔥 やけど！ ${damage}ダメージ！`);

    if(enemy.burn <= 0){
        log("🔥 やけどが治った！");
    }
}

function checkSkillLevelUp(skillName){

    const skill = player.skills[skillName];

    const requiredUses = skill.level * 10;

    if(skill.useCount >= requiredUses){

        skill.useCount = 0;
        skill.level++;

        let skillDisplayName;

        if(skillName === "strong"){
            skillDisplayName = "⚡ 強撃";
        }
        else if(skillName === "fireball"){
            skillDisplayName = "🔥 火球";
        }
        else if(skillName === "thunder"){
            skillDisplayName = "⚡ サンダー";
        }
        else if(skillName === "ultimate"){
            skillDisplayName = "💥 大技";
        }

        log(`✨ ${skillDisplayName} がLv.${skill.level}になった！`);
    }
}

function openDungeon(){

    if(inBattle){
        log("⚔️ 戦闘中は冒険先を変更できません！");
        return;
    }

    document.getElementById("dungeonScreen").style.display = "block";
    autoSave();
}


function closeDungeon(){

    document.getElementById("dungeonScreen").style.display = "none";
}

function startDungeon(type){

    clearLog();

    const dungeonName = {
        grassland: "🌳 草原",
        cave: "🕳️ 洞窟",
        volcano: "🌋 火山",
        castle: "🏰 魔王城"
    };

    // ====================
    // 🔒 ステージ解放チェック
    // ====================

    if(!player.unlockedStages[type]){

        log(`${dungeonName[type]}はまだ解放されていません！`);

        return;
    }

    // 選択したダンジョンを保存
    localStorage.setItem("selectedDungeon", type);

    // 戦闘ページへ移動
    location.href = "battle.html";
}

setInterval(function() {
    autoSave();
}, 30000);

setInterval(updateTimedBoostStatus, 1000);

function openItemMenu(){

    if(!inBattle){
        return;
    }

    useItem();
}

window.useItem = function(){

    // 戦闘中の使用回数制限
    if(inBattle && player.itemUseCount >= player.maxItemUseCount){

        log("🎒 この戦闘ではこれ以上アイテムを使えません！");
        return;
    }

    let choice = prompt(
`
🎒 アイテム

使用回数：${player.itemUseCount} / ${player.maxItemUseCount}

1. ポーション ×${player.items.potion}

2. マナポーション ×${player.items.manaPotion}`
    );

    switch(choice){

        case "1":

            if(player.items.potion > 0){

                player.items.potion--;

                player.hp = Math.min(
                getTotalMaxHp(),
                player.hp + 50
                );
                // 戦闘中なら使用回数を増やす
                if(inBattle){
                    player.itemUseCount++;
                }

                log("❤️ ポーションを使った！");
                playSE("item_use");

            }else{
                log("ポーションがありません！");
                playSE("purchase_failure");
            }

            break;


        case "2":

            if(player.items.manaPotion > 0){

                player.items.manaPotion--;

                player.mp = Math.min(
                getTotalMaxMp(),
                player.mp + 20
                );
                // 戦闘中なら使用回数を増やす
                if(inBattle){
                    player.itemUseCount++;
                }

                log("🔵 マナポーションを使った！");
                playSE("item_use");

            }else{
                log("マナポーションがありません！");
                playSE("purchase_failure");
            }

            break;
    }

    updateScreen();

};

function openStatusMenu(){

    if(inBattle){
        log("⚔️ 戦闘中はステータスを開けません！");
        return;
    }

    document.getElementById("statusMenu").style.display = "block";

    updateStatusMenu();
}


function closeStatusMenu(){

    document.getElementById("statusMenu").style.display = "none";

}


function updateStatusMenu(){

    document.getElementById("statusPoints").textContent =
        player.statusPoints;

    document.getElementById("statusAtk").textContent =
        player.atk;

    document.getElementById("statusDef").textContent =
        player.def;

    document.getElementById("statusMaxHp").textContent =
        player.maxHp;

    document.getElementById("statusMaxMp").textContent =
        player.maxMp;

}


function addStatusPoint(type){

    if(player.statusPoints <= 0){

        log("⭐ ステータスポイントがありません！");
        return;

    }


    if(!player.statusBonus){
        player.statusBonus = {
            atk: 0,
            def: 0,
            hp: 0,
            mp: 0
        };
    }


    if(type === "atk"){

        player.atk += 1;
        player.statusBonus.atk += 1;

    }
    else if(type === "def"){

        player.def += 1;
        player.statusBonus.def += 1;

    }
    else if(type === "hp"){

        player.maxHp += 5;
        player.hp += 5;

        player.statusBonus.hp += 5;

    }
    else if(type === "mp"){

        player.maxMp += 3;
        player.mp += 3;

        player.statusBonus.mp += 3;

    }


    player.statusPoints--;

    autoSave();

    updateStatusMenu();
    updateScreen();

}
function resetStatusPoints(){

    if(player.statusPoints === 0 &&
       (!player.statusBonus ||
        (
            player.statusBonus.atk === 0 &&
            player.statusBonus.def === 0 &&
            player.statusBonus.hp === 0 &&
            player.statusBonus.mp === 0
        ))){

        log("⭐ リセットするポイントがありません！");
        return;
    }


    if(player.gold < 100){

        log("💰 リセットには100G必要です！");
        return;

    }


    if(!confirm("⭐ ステータスポイントをリセットしますか？\n100Gかかります。")){
        return;
    }


    if(!player.statusBonus){
        player.statusBonus = {
            atk: 0,
            def: 0,
            hp: 0,
            mp: 0
        };
    }


    // 振り分けた分だけ元に戻す
    player.atk -= player.statusBonus.atk;
    player.def -= player.statusBonus.def;

    player.maxHp -= player.statusBonus.hp;
    player.maxMp -= player.statusBonus.mp;


    // 最大値を超えないように調整
    player.hp = Math.min(player.hp, player.maxHp);
    player.mp = Math.min(player.mp, player.maxMp);


    // 振り分けたポイントを返す
    player.statusPoints +=
        player.statusBonus.atk +
        player.statusBonus.def +
        player.statusBonus.hp / 5 +
        player.statusBonus.mp / 3;


    // 記録をリセット
    player.statusBonus = {
        atk: 0,
        def: 0,
        hp: 0,
        mp: 0
    };


    player.gold -= 100;

    autoSave();

    log("🔄 ステータスポイントをリセットした！");

    updateStatusMenu();
    updateScreen();

}
function clearLog(){

    document.getElementById("log").textContent = "";

}
function openInventory(){

    if(inBattle){
        log("⚔️ 戦闘中はインベントリを開けません！");
        return;
    }

    document.getElementById("inventoryScreen").style.display = "block";

    updateInventory();
}


function closeInventory(){

    document.getElementById("inventoryScreen").style.display = "none";
}


function updateInventory(){

    // ====================
    // 🧪 消費アイテム
    // ====================

    const itemList = document.getElementById("itemList");

    itemList.innerHTML = `
        ❤️ ポーション ×${player.items.potion}<br>
        🔵 マナポーション ×${player.items.manaPotion}
    `;


    // ====================
    // 🛠️ 素材
    // ====================

    const materialList =
    document.getElementById("materialList");

    materialList.innerHTML = "";

    let hasMaterial = false;


    // ====================
    // 🛠️ 通常素材
    // ====================

    if(player.materials){

        for(let material in player.materials){

            if(
                player.materials[material] > 0 &&
                materialExchangeRates?.[material]
            ){

                materialList.innerHTML += `
                <div>
                    ${materialData[material] || material}
                    ×${player.materials[material]}

                    <button onclick="exchangeMaterial('${material}', 10)">
                        🔮 10個→${materialExchangeRates?.[material] || 0}魔石
                    </button>
                </div>
                `;

                hasMaterial = true;
            }
        }
    }


    // ====================
    // ✨ レア素材
    // ====================

    if(player.materials){

        for(let rareId in rareMaterialData){

            if(player.materials[rareId] > 0){

            const rare =
                rareMaterialData[rareId];

            materialList.innerHTML += `
                <div>
                    ✨ ${rare.name}
                    ×${player.materials[rareId]}
                </div>
            `;

            hasMaterial = true;
        }
    }
    }


    // ==================== 
    // 素材がない場合
    // ====================

    if(!hasMaterial){

        materialList.textContent =
        "素材を持っていません";

    }
    else{

        let hasMaterial = false;

        for(let material in player.materials){

            if(player.materials[material] > 0){

                materialList.innerHTML += `
                    <div>
                        ${materialData[material] || material}
                        ×${player.materials[material]}

                        <button onclick="exchangeMaterial('${material}', 10)">
                            🔮 10個→${materialExchangeRates?.[material] || 0}魔石
                        </button>
                    </div>
                `;

                hasMaterial = true;
            }
        }

        if(!hasMaterial){

            materialList.textContent =
                "素材を持っていません";

        }
    }


    // ====================
    // ⚔️ 装備
    // ====================

    const equipmentList =
        document.getElementById("inventoryEquipmentList");

    equipmentList.innerHTML = "";

    if(!player.inventory ||
       player.inventory.length === 0){

        equipmentList.textContent =
            "装備を持っていません";

    }
    else{

        const equipmentCounts = {};

    player.inventory.forEach(item => {

    if(!equipmentCounts[item]){
        equipmentCounts[item] = 0;
    }

    equipmentCounts[item]++;

    });


    // レア度
    const rarityOrder = {
    UR: 5,
    SSR: 4,
    SR: 3,
    R: 2,
    N: 1
    };


    // ガチャデータからレア度を探す
    function getItemRarity(item){

    for(const rarity in gachaData){

        if(gachaData[rarity].includes(item)){
            return rarity;
        }

    }

    return "N";
    }


    // レア度順に並べる
    const sortedItems = Object.keys(equipmentCounts).sort((a, b) => {

    const rarityA = getItemRarity(a);
    const rarityB = getItemRarity(b);

    return rarityOrder[rarityB] - rarityOrder[rarityA];

    });


    // 表示
    sortedItems.forEach(item => {

    const rarity = getItemRarity(item);

    equipmentList.innerHTML +=
        `${rarity} ⚔️ ${item} ×${equipmentCounts[item]}<br>`;


    });
}}

function exchangeMaterial(materialId){

    const amount =
        player.materials?.[materialId] || 0;

    if(amount < 10){

        log("🛠️ 素材が10個必要です！");
        return;
    }

    if(!materialExchangeRates?.[materialId]){
        log("✨ レア素材は交換できません。");
        return;
    }

    const reward =
        materialExchangeRates[materialId];

    const materialName =
        materialData[materialId] || materialId;

    player.materials[materialId] -= 10;

    if(player.materials[materialId] <= 0){
        delete player.materials[materialId];
    }

    player.magicStone =
        (player.magicStone || 0) + reward;

    log(
        `🔮 ${materialName} ×10を交換して、魔石を${reward}個入手！`
    );

    updateInventory();
    updateScreen();
    autoSave();
}

function openMaterialExchange(){

    const modal = document.getElementById("materialExchangeModal");

    if(!modal){
        return;
    }

    renderMaterialExchange();
    modal.style.display = "flex";
}

function closeMaterialExchange(){

    const modal = document.getElementById("materialExchangeModal");

    if(modal){
        modal.style.display = "none";
    }
}

function renderMaterialExchange(){

    const list = document.getElementById("materialExchangeList");

    if(!list){
        return;
    }

    document.getElementById("exchangeMagicStone").textContent =
        player.magicStone || 0;

    const availableMaterials = Object.entries(player.materials || {})
        .filter(([materialId, amount]) =>
            amount > 0 && materialExchangeRates[materialId]
        );

    if(availableMaterials.length === 0){
        list.innerHTML = '<p class="materialExchangeNotice">交換できる素材を持っていません</p>';
        return;
    }

    list.innerHTML = availableMaterials.map(([materialId, amount]) => `
        <div class="materialExchangeCard${amount < 10 ? " disabled" : ""}">
            <div class="materialExchangeName">${materialData[materialId] || materialId}</div>
            <div class="materialExchangeAmount">所持数：${amount}個</div>
            <div class="materialExchangeAmount">10個 → ${materialExchangeRates[materialId]}魔石</div>
            <label for="materialExchangeQuantity-${materialId}">交換回数（1回=10個）</label>
            <input
                id="materialExchangeQuantity-${materialId}"
                class="materialExchangeQuantity"
                type="number"
                min="1"
                max="${Math.floor(amount / 10)}"
                step="1"
                value="1"
                ${amount < 10 ? "disabled" : ""}
            >
            <button type="button" onclick="exchangeMaterialFromShop('${materialId}', document.getElementById('materialExchangeQuantity-${materialId}').value)" ${amount < 10 ? "disabled" : ""}>
                交換する
            </button>
        </div>
    `).join("");
}

function exchangeMaterialFromShop(materialId, quantity){

    const amount =
        player.materials?.[materialId] || 0;

    const exchangeCount = Number(quantity);

    if(!Number.isInteger(exchangeCount) || exchangeCount < 1){
        log("🛠️ 交換回数を正しく入力してください。");
        return;
    }

    const requiredMaterials = exchangeCount * 10;

    if(amount < requiredMaterials){

        log(`🛠️ 素材が${requiredMaterials}個必要です！`);
        return;
    }

    if(!materialExchangeRates?.[materialId]){
        log("✨ レア素材は交換できません。");
        return;
    }

    const reward =
        materialExchangeRates[materialId];

    const materialName =
        materialData[materialId] || materialId;

    player.materials[materialId] -= requiredMaterials;

    if(player.materials[materialId] <= 0){
        delete player.materials[materialId];
    }

    player.magicStone =
        (player.magicStone || 0) + reward * exchangeCount;

    log(
        `🔮 ${materialName} ×${requiredMaterials}を交換して、魔石を${reward * exchangeCount}個入手！`
    );

    if(document.getElementById("itemList")){
        updateInventory();
    }

    updateScreen();
    autoSave();
    renderMaterialExchange();
}

function openMenu(){
    if(inBattle){
        log("⚔️ 戦闘中はメニューを開けません！");
        return;
    }

    document.getElementById("mainScreen").style.display = "none";
    document.getElementById("menuScreen").style.display = "block";
}

function closeMenu(){
    document.getElementById("menuScreen").style.display = "none";
    document.getElementById("mainScreen").style.display = "block";
}

function openQuestScreen(){

    if(inBattle){
        log("⚔️ 戦闘中はクエストを開けません！");
        return;
    }

    document.getElementById("mainScreen").style.display = "none";
    document.getElementById("menuScreen").style.display = "none";
    document.getElementById("questScreen").style.display = "block";
    switchQuestTab("quest");
}

function closeQuestScreen(){

    document.getElementById("questScreen").style.display = "none";
    document.getElementById("menuScreen").style.display = "none";
    document.getElementById("mainScreen").style.display = "block";
}

function switchQuestTab(tab){

    const isQuestTab = tab === "quest";
    const questScreen = document.getElementById("questScreen");
    questScreen.classList.toggle("achievementView", !isQuestTab);
    if(questScreen.style.display !== "none"){
        questScreen.style.display = isQuestTab ? "block" : "flex";
    }

    document.getElementById("questTabButton").setAttribute(
        "aria-selected",
        String(isQuestTab)
    );
    document.getElementById("achievementTabButton").setAttribute(
        "aria-selected",
        String(!isQuestTab)
    );
    if(isQuestTab){
        renderDailyQuests();
    }
    else{
        renderAchievements();
    }
}

const dailyQuestDefinitions = [
    { id: "training", title: "訓練の成果", target: 3, rewardGold: 100 },
    { id: "dungeons", title: "冒険者", target: 3, rewardGold: 150 },
    { id: "kills", title: "モンスター討伐", target: 10, rewardGold: 200 },
    { id: "materials", title: "素材収集", target: 10, rewardGold: 100 }
];

const staticAchievementEquipment = [...new Set(
    equipmentData
        .filter(item => !item.crafted && (item.type === "weapon" || item.type === "armor"))
        .map(item => item.name)
)];

const achievementDefinitions = [
    { id: "level-10", title: "冒険の始まり", description: "レベル10に到達する", target: 10, progress: () => player.level, reward: { gold: 100 } },
    { id: "level-30", title: "熟練者", description: "レベル30に到達する", target: 30, progress: () => player.level, reward: { gold: 500 } },
    { id: "level-50", title: "英雄", description: "レベル50に到達する", target: 50, progress: () => player.level, reward: { gold: 1500 } },
    { id: "level-100", title: "伝説の勇者", description: "レベル100に到達する", target: 100, progress: () => player.level, reward: { gold: 5000, magicStone: 10 } },
    { id: "kill-1", title: "初討伐", description: "敵を初めて倒す", target: 1, progress: () => player.achievements.stats.kills, reward: { gold: 50 } },
    { id: "kill-100", title: "討伐者", description: "敵を100体倒す", target: 100, progress: () => player.achievements.stats.kills, reward: { gold: 300 } },
    { id: "kill-500", title: "百戦錬磨", description: "敵を500体倒す", target: 500, progress: () => player.achievements.stats.kills, reward: { gold: 1000, magicStone: 3 } },
    { id: "kill-1000", title: "大討伐者", description: "敵を1000体倒す", target: 1000, progress: () => player.achievements.stats.kills, reward: { gold: 3000, magicStone: 10 } },
    { id: "dungeon-1", title: "初踏破", description: "ダンジョンを初めてクリアする", target: 1, progress: () => player.achievements.stats.dungeonClears, reward: { gold: 100 } },
    { id: "dungeon-10", title: "探索者", description: "ダンジョンを10回クリアする", target: 10, progress: () => player.achievements.stats.dungeonClears, reward: { gold: 500 } },
    { id: "dungeon-50", title: "熟練の冒険者", description: "ダンジョンを50回クリアする", target: 50, progress: () => player.achievements.stats.dungeonClears, reward: { gold: 1500, magicStone: 3 } },
    { id: "dungeon-100", title: "ダンジョンの覇者", description: "ダンジョンを100回クリアする", target: 100, progress: () => player.achievements.stats.dungeonClears, reward: { gold: 3000, magicStone: 10 } },
    { id: "training-1", title: "鍛錬開始", description: "訓練を初めて行う", target: 1, progress: () => Number(player.totalTrainingCount) || 0, reward: { gold: 50 } },
    { id: "training-100", title: "努力家", description: "訓練を100回行う", target: 100, progress: () => Number(player.totalTrainingCount) || 0, reward: { gold: 500 } },
    { id: "training-500", title: "鍛錬の達人", description: "訓練を500回行う", target: 500, progress: () => Number(player.totalTrainingCount) || 0, reward: { gold: 2000, magicStone: 5 } },
    { id: "material-1", title: "素材発見", description: "素材を初めて獲得する", target: 1, progress: () => player.achievements.stats.materialsCollected, reward: { gold: 50 } },
    { id: "material-100", title: "素材収集家", description: "素材を累計100個獲得する", target: 100, progress: () => player.achievements.stats.materialsCollected, reward: { gold: 300 } },
    { id: "material-500", title: "素材の目利き", description: "素材を累計500個獲得する", target: 500, progress: () => player.achievements.stats.materialsCollected, reward: { gold: 1000, magicStone: 3 } },
    { id: "material-1000", title: "素材マスター", description: "素材を累計1000個獲得する", target: 1000, progress: () => player.achievements.stats.materialsCollected, reward: { gold: 3000, magicStone: 10 } },
    { id: "equipment-1", title: "装備の第一歩", description: "装備を初めて入手する", target: 1, progress: () => getOwnedAchievementEquipment().size, reward: { gold: 100 } },
    { id: "equipment-10", title: "装備コレクター", description: "装備を10種類入手する", target: 10, progress: () => getOwnedAchievementEquipment().size, reward: { gold: 500, magicStone: 3 } },
    { id: "equipment-all", title: "武具蒐集家", description: "現在実装されている固定装備をすべて入手する", target: staticAchievementEquipment.length, progress: () => staticAchievementEquipment.filter(name => getOwnedAchievementEquipment().has(name)).length, reward: { gold: 3000, magicStone: 10 } },
    { id: "boss-1", title: "初めての強敵", description: "ボスを初めて倒す", target: 1, progress: () => Object.values(player.bossDefeated || {}).filter(Boolean).length, reward: { gold: 300 } },
    { id: "boss-grassland", title: "草原の守護者", description: "草原のボスを倒す", target: 1, progress: () => Number(Boolean(player.bossDefeated?.grassland)), reward: { gold: 300 } },
    { id: "boss-cave", title: "洞窟の制覇者", description: "洞窟のボスを倒す", target: 1, progress: () => Number(Boolean(player.bossDefeated?.cave)), reward: { gold: 500 } },
    { id: "boss-volcano", title: "火山の制覇者", description: "火山のボスを倒す", target: 1, progress: () => Number(Boolean(player.bossDefeated?.volcano)), reward: { gold: 800, magicStone: 3 } },
    { id: "boss-castle", title: "魔王城の制覇者", description: "魔王城のボスを倒す", target: 1, progress: () => Number(Boolean(player.bossDefeated?.castle)), reward: { gold: 1500, magicStone: 5 } },
    { id: "level-150", title: "伝説を超えて", description: "レベル150に到達する", target: 150, progress: () => player.level, reward: { gold: 8000, magicStone: 15 } },
    { id: "level-200", title: "頂点に立つ者", description: "レベル200に到達する", target: 200, progress: () => player.level, reward: { gold: 15000, magicStone: 30 } },
    { id: "kill-2000", title: "千軍万馬", description: "敵を累計2,000体倒す", target: 2000, progress: () => player.achievements.stats.kills, reward: { gold: 6000, magicStone: 15 } },
    { id: "kill-5000", title: "モンスターの天敵", description: "敵を累計5,000体倒す", target: 5000, progress: () => player.achievements.stats.kills, reward: { gold: 15000, magicStone: 40 } },
    { id: "dungeon-200", title: "迷宮の常連", description: "ダンジョンを累計200回クリアする", target: 200, progress: () => player.achievements.stats.dungeonClears, reward: { gold: 5000, magicStone: 10 } },
    { id: "dungeon-500", title: "迷宮の伝説", description: "ダンジョンを累計500回クリアする", target: 500, progress: () => player.achievements.stats.dungeonClears, reward: { gold: 15000, magicStone: 40 } },
    { id: "training-1000", title: "鍛錬の求道者", description: "訓練を累計1,000回行う", target: 1000, progress: () => Number(player.totalTrainingCount) || 0, reward: { gold: 5000, magicStone: 10 } },
    { id: "training-2000", title: "鍛錬の極み", description: "訓練を累計2,000回行う", target: 2000, progress: () => Number(player.totalTrainingCount) || 0, reward: { gold: 15000, magicStone: 30 } },
    { id: "material-2000", title: "素材の探究者", description: "素材を累計2,000個獲得する", target: 2000, progress: () => player.achievements.stats.materialsCollected, reward: { gold: 5000, magicStone: 10 } },
    { id: "material-5000", title: "大地の収集王", description: "素材を累計5,000個獲得する", target: 5000, progress: () => player.achievements.stats.materialsCollected, reward: { gold: 15000, magicStone: 30 } },
    { id: "equipment-25", title: "武具の蒐集家", description: "装備を25種類所持する", target: 25, progress: () => getOwnedAchievementEquipment().size, reward: { gold: 1500, magicStone: 10 } },
    { id: "equipment-50", title: "武具の大蒐集家", description: "装備を50種類所持する", target: 50, progress: () => getOwnedAchievementEquipment().size, reward: { gold: 5000, magicStone: 25 } },
    { id: "damage-10000", title: "強烈な一撃", description: "累計10,000ダメージを与える", target: 10000, progress: () => player.achievements.stats.totalDamageDealt, reward: { gold: 500 } },
    { id: "damage-100000", title: "大ダメージ", description: "累計100,000ダメージを与える", target: 100000, progress: () => player.achievements.stats.totalDamageDealt, reward: { gold: 1000, magicStone: 3 } },
    { id: "damage-1000000", title: "百万の破壊力", description: "累計1,000,000ダメージを与える", target: 1000000, progress: () => player.achievements.stats.totalDamageDealt, reward: { gold: 3000, magicStone: 10 } },
    { id: "damage-10000000", title: "一千万の破壊力", description: "累計10,000,000ダメージを与える", target: 10000000, progress: () => player.achievements.stats.totalDamageDealt, reward: { gold: 10000, magicStone: 25 } },
    { id: "max-damage-1000", title: "渾身の一撃", description: "1回の攻撃で1,000ダメージを与える", target: 1000, progress: () => player.achievements.stats.maxHitDamage, reward: { gold: 500 } },
    { id: "max-damage-5000", title: "必殺の一撃", description: "1回の攻撃で5,000ダメージを与える", target: 5000, progress: () => player.achievements.stats.maxHitDamage, reward: { gold: 1000, magicStone: 3 } },
    { id: "max-damage-10000", title: "究極の一撃", description: "1回の攻撃で10,000ダメージを与える", target: 10000, progress: () => player.achievements.stats.maxHitDamage, reward: { gold: 3000, magicStone: 10 } },
    { id: "max-damage-50000", title: "限界を超えた一撃", description: "1回の攻撃で50,000ダメージを与える", target: 50000, progress: () => player.achievements.stats.maxHitDamage, reward: { gold: 10000, magicStone: 25 } }
];

let dailyQuestNotificationText = "";
let dailyQuestResetTimer = null;

function getLocalQuestDate(date = new Date()){

    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

function getOwnedAchievementEquipment(){

    const owned = new Set(Array.isArray(player.inventory) ? player.inventory : []);
    const equipped = [player.equipment?.weapon, player.equipment?.armor];

    for(const name of equipped){
        if(name && name !== "なし"){
            owned.add(name);
        }
    }

    return owned;
}

function getCurrentMaterialTotal(){

    return Object.values(player.materials || {}).reduce((total, count) =>
        total + Math.max(0, Number(count) || 0),
    0);
}

function ensureAchievementState(){

    let changed = false;
    const defeatedBossCount = Object.values(player.bossDefeated || {})
        .filter(Boolean).length;

    if(!player.achievements || typeof player.achievements !== "object"){
        player.achievements = {
            stats: {
                kills: defeatedBossCount,
                dungeonClears: defeatedBossCount,
                materialsCollected: getCurrentMaterialTotal()
            },
            claimed: {}
        };
        changed = true;
    }

    const state = player.achievements;
    if(!state.stats || typeof state.stats !== "object"){
        state.stats = {};
        changed = true;
    }
    if(!state.claimed || typeof state.claimed !== "object"){
        state.claimed = {};
        changed = true;
    }

    const defaults = {
        kills: defeatedBossCount,
        dungeonClears: defeatedBossCount,
        materialsCollected: getCurrentMaterialTotal(),
        totalDamageDealt: 0,
        maxHitDamage: 0
    };
    const continuousStats = new Set(["totalDamageDealt", "maxHitDamage"]);
    for(const [stat, fallback] of Object.entries(defaults)){
        if(!Number.isFinite(Number(state.stats[stat])) || Number(state.stats[stat]) < 0){
            state.stats[stat] = fallback;
            changed = true;
        }
        else{
            state.stats[stat] = continuousStats.has(stat)
                ? Number(state.stats[stat])
                : Math.floor(Number(state.stats[stat]));
        }
    }

    for(const definition of achievementDefinitions){
        if(typeof state.claimed[definition.id] !== "boolean"){
            state.claimed[definition.id] = false;
            changed = true;
        }
    }

    return changed;
}

function recordAchievementProgress(stat, amount){

    ensureAchievementState();
    if(!Object.prototype.hasOwnProperty.call(player.achievements.stats, stat)){
        return;
    }

    const increment = Math.max(0, Math.floor(Number(amount) || 0));
    if(increment === 0){
        return;
    }

    player.achievements.stats[stat] += increment;
    updateQuestNotification();

    if(
        document.getElementById("achievementTabButton")?.getAttribute("aria-selected") === "true" &&
        document.getElementById("questScreen")?.style.display === "block"
    ){
        renderAchievements();
    }
}

function applyEnemyDamage(damage){

    if(!enemy || !Number.isFinite(Number(enemy.hp)) || enemy.hp <= 0){
        return 0;
    }

    const requestedDamage = Number(damage);
    if(!Number.isFinite(requestedDamage) || requestedDamage <= 0){
        return 0;
    }

    const actualDamage = Math.min(enemy.hp, requestedDamage);
    if(actualDamage <= 0){
        return 0;
    }

    enemy.hp -= actualDamage;
    ensureAchievementState();
    player.achievements.stats.totalDamageDealt += actualDamage;
    player.achievements.stats.maxHitDamage = Math.max(
        player.achievements.stats.maxHitDamage,
        actualDamage
    );
    autoSave();

    if(
        document.getElementById("achievementTabButton")?.getAttribute("aria-selected") === "true" &&
        document.getElementById("questScreen")?.style.display === "block"
    ){
        renderAchievements();
    }

    return actualDamage;
}

function getAchievementProgress(definition){

    const rawProgress = Math.max(0, Math.floor(Number(definition.progress()) || 0));
    const progress = Math.min(definition.target, rawProgress);

    return {
        progress,
        target: definition.target,
        complete: rawProgress >= definition.target
    };
}

function getClaimableAchievements(){

    ensureAchievementState();

    return achievementDefinitions.filter(definition =>
        !player.achievements.claimed[definition.id] &&
        getAchievementProgress(definition).complete
    );
}

function formatAchievementReward(reward){

    const parts = [];
    if(reward.gold){
        parts.push(`${reward.gold} Gold`);
    }
    if(reward.magicStone){
        parts.push(`魔石 ${reward.magicStone}個`);
    }
    return parts.join(" / ");
}

function renderAchievements(){

    ensureAchievementState();
    updateQuestNotification();

    const panel = document.getElementById("questTabPanel");
    if(!panel){
        return;
    }

    const orderedAchievements = achievementDefinitions
        .map((definition, index) => {
            const result = getAchievementProgress(definition);
            const claimed = player.achievements.claimed[definition.id];
            const group = claimed ? 2 : result.complete ? 0 : 1;

            return {
                definition,
                index,
                result,
                claimed,
                group,
                progressRatio: result.progress / result.target
            };
        })
        .sort((left, right) =>
            left.group - right.group ||
            (left.group === 1
                ? right.progressRatio - left.progressRatio
                : 0) ||
            left.index - right.index
        );
    const claimableCount = getClaimableAchievements().length;

    panel.innerHTML = `
        <h3>実績</h3>
        <div class="achievementActions">
            <button type="button" onclick="claimAllAchievementRewards()" ${claimableCount === 0 ? "disabled" : ""}>
                🎁 一括受取
            </button>
            <span>受取可能：${claimableCount}件</span>
        </div>
        <div id="achievementList" class="dailyQuestList achievementList">
            ${orderedAchievements.map(({definition, result, claimed}) => {
                const percent = Math.floor(result.progress / result.target * 100);

                return `
                    <section class="dailyQuestItem achievementItem" data-achievement-id="${definition.id}">
                        <div class="dailyQuestHeading">
                            <strong>${definition.title}</strong>
                            <span>${result.progress} / ${result.target}</span>
                        </div>
                        <p>${definition.description}</p>
                        <div class="dailyQuestProgress" role="progressbar" aria-label="${definition.title}" aria-valuemin="0" aria-valuemax="${result.target}" aria-valuenow="${result.progress}">
                            <div class="dailyQuestProgressFill" style="width:${percent}%"></div>
                        </div>
                        <p>報酬：${formatAchievementReward(definition.reward)}</p>
                        ${claimed
                            ? '<span class="dailyQuestClaimed">受取済み</span>'
                            : result.complete
                                ? `<span class="dailyQuestClaimed">達成</span><button type="button" onclick="claimAchievementReward('${definition.id}')">報酬を受け取る</button>`
                                : '<span>未達成</span>'}
                    </section>
                `;
            }).join("")}
        </div>
    `;
}

function claimAchievementReward(achievementId){

    ensureAchievementState();
    const definition = achievementDefinitions.find(item => item.id === achievementId);
    if(!definition){
        return;
    }

    const state = player.achievements;
    if(state.claimed[achievementId] || !getAchievementProgress(definition).complete){
        return;
    }

    playSE("reward");
    state.claimed[achievementId] = true;
    player.gold = (Number(player.gold) || 0) + (definition.reward.gold || 0);
    player.magicStone = (Number(player.magicStone) || 0) + (definition.reward.magicStone || 0);

    const rewardText = formatAchievementReward(definition.reward);
    log(`🏆 実績「${definition.title}」の報酬 ${rewardText} を受け取りました！`);
    updateScreen();
    autoSave();
    renderAchievements();
}

function claimAllAchievementRewards(){
    ensureAchievementState();
    const claimable = getClaimableAchievements();

    if(claimable.length === 0){
        return;
    }

    playSE("reward");

    let totalGold = 0;
    let totalMagicStone = 0;

    for(const definition of claimable){
        player.achievements.claimed[definition.id] = true;
        totalGold += definition.reward.gold || 0;
        totalMagicStone += definition.reward.magicStone || 0;
    }

    player.gold = (Number(player.gold) || 0) + totalGold;
    player.magicStone = (Number(player.magicStone) || 0) + totalMagicStone;

    const rewardParts = [];
    if(totalGold > 0){
        rewardParts.push(`${totalGold} Gold`);
    }
    if(totalMagicStone > 0){
        rewardParts.push(`魔石 ${totalMagicStone}個`);
    }

    const message = `実績報酬を${claimable.length}件一括受取：${rewardParts.join(" / ")}`;
    log(`🎁 ${message}`);
    updateScreen();
    autoSave();
    renderAchievements();
}

function ensureDailyQuestState(){

    const today = getLocalQuestDate();

    if(!player.dailyQuests || player.dailyQuests.date !== today){
        const hadPreviousState = Boolean(player.dailyQuests);
        player.dailyQuests = {
            date: today,
            progress: {},
            claimed: {},
            completionRewardClaimed: false
        };

        for(const quest of dailyQuestDefinitions){
            player.dailyQuests.progress[quest.id] = 0;
            player.dailyQuests.claimed[quest.id] = false;
        }

        player.dailyQuests.completionRewardClaimed = false;
        dailyQuestNotificationText = hadPreviousState
            ? "日付が変わり、デイリークエストが更新されました。"
            : "";
        return true;
    }

    let changed = false;
    const state = player.dailyQuests;

    if(!state.progress || typeof state.progress !== "object"){
        state.progress = {};
        changed = true;
    }

    if(!state.claimed || typeof state.claimed !== "object"){
        state.claimed = {};
        changed = true;
    }

    for(const quest of dailyQuestDefinitions){
        const progress = Number(state.progress[quest.id]);
        if(!Number.isFinite(progress) || progress < 0){
            state.progress[quest.id] = 0;
            changed = true;
        }
        else{
            state.progress[quest.id] = Math.min(
                quest.target,
                Math.floor(progress)
            );
        }

        if(typeof state.claimed[quest.id] !== "boolean"){
            state.claimed[quest.id] = false;
            changed = true;
        }
    }

    if(typeof state.completionRewardClaimed !== "boolean"){
        state.completionRewardClaimed = false;
        changed = true;
    }

    return changed;
}

function scheduleDailyQuestReset(){

    if(dailyQuestResetTimer){
        window.clearTimeout(dailyQuestResetTimer);
    }

    const now = new Date();
    const nextMidnight = new Date(now);
    nextMidnight.setHours(24, 0, 0, 0);

    dailyQuestResetTimer = window.setTimeout(() => {
        dailyQuestResetTimer = null;
        const changed = ensureDailyQuestState();

        if(changed && localStorage.getItem("growthRPG")){
            autoSave();
        }
        updateQuestNotification();

        const questScreen = document.getElementById("questScreen");
        if(
            questScreen &&
            questScreen.style.display === "block" &&
            document.getElementById("questTabButton")?.getAttribute("aria-selected") === "true"
        ){
            renderDailyQuests();
        }

        scheduleDailyQuestReset();
    }, Math.max(1000, nextMidnight.getTime() - now.getTime() + 25));
}

function recordDailyQuestProgress(questId, amount){

    const changed = ensureDailyQuestState();
    if(changed && localStorage.getItem("growthRPG")){
        autoSave();
    }

    const quest = dailyQuestDefinitions.find(item => item.id === questId);
    if(!quest){
        return;
    }

    const added = Math.max(0, Math.floor(Number(amount) || 0));
    const previous = player.dailyQuests.progress[questId];
    player.dailyQuests.progress[questId] = Math.min(
        quest.target,
        previous + added
    );
    if(previous < quest.target && player.dailyQuests.progress[questId] >= quest.target){
        playSE("quest_complete");
    }
    updateQuestNotification();

    const questScreen = document.getElementById("questScreen");
    if(
        player.dailyQuests.progress[questId] !== previous &&
        questScreen?.style.display === "block" &&
        document.getElementById("questTabButton")?.getAttribute("aria-selected") === "true"
    ){
        renderDailyQuests();
    }
}

function renderDailyQuests(){

    const changed = ensureDailyQuestState();
    if(changed && localStorage.getItem("growthRPG")){
        autoSave();
    }
    updateQuestNotification();

    const panel = document.getElementById("questTabPanel");
    if(!panel){
        return;
    }

    const state = player.dailyQuests;
    const completedCount = dailyQuestDefinitions.filter(quest =>
        state.progress[quest.id] >= quest.target
    ).length;
    const allCompleted = completedCount === dailyQuestDefinitions.length;

    panel.innerHTML = `
        <h3>デイリークエスト</h3>
        <p>更新日：${state.date}</p>
        <p class="dailyQuestNotification" role="status" aria-live="polite">${dailyQuestNotificationText}</p>
        <div class="dailyQuestList">
            ${dailyQuestDefinitions.map(quest => {
                const progress = state.progress[quest.id];
                const completed = progress >= quest.target;
                const claimed = state.claimed[quest.id];
                const percent = Math.floor(progress / quest.target * 100);

                return `
                    <section class="dailyQuestItem">
                        <div class="dailyQuestHeading">
                            <strong>${quest.title}</strong>
                            <span>${progress} / ${quest.target}</span>
                        </div>
                        <div class="dailyQuestProgress" role="progressbar" aria-label="${quest.title}" aria-valuemin="0" aria-valuemax="${quest.target}" aria-valuenow="${progress}">
                            <div class="dailyQuestProgressFill" style="width:${percent}%"></div>
                        </div>
                        <p>報酬：${quest.rewardGold} Gold</p>
                        ${claimed
                            ? '<span class="dailyQuestClaimed">受取済み</span>'
                            : completed
                                ? `<button type="button" onclick="claimDailyQuestReward('${quest.id}')">報酬を受け取る</button>`
                                : '<span>進行中</span>'}
                    </section>
                `;
            }).join("")}
        </div>
        <section class="dailyQuestCompletion">
            <strong>全クエスト達成報酬</strong>
            <span>${completedCount} / ${dailyQuestDefinitions.length}</span>
            <div class="dailyQuestProgress" role="progressbar" aria-label="全クエスト達成" aria-valuemin="0" aria-valuemax="${dailyQuestDefinitions.length}" aria-valuenow="${completedCount}">
                <div class="dailyQuestProgressFill" style="width:${Math.floor(completedCount / dailyQuestDefinitions.length * 100)}%"></div>
            </div>
            <p>報酬：魔石 5個</p>
            ${state.completionRewardClaimed
                ? '<span class="dailyQuestClaimed">受取済み</span>'
                : allCompleted
                    ? '<button type="button" onclick="claimDailyQuestCompletionReward()">追加報酬を受け取る</button>'
                    : '<span>全4クエスト達成で受け取れます</span>'}
        </section>
    `;
}

function claimDailyQuestReward(questId){

    ensureDailyQuestState();
    updateQuestNotification();
    const quest = dailyQuestDefinitions.find(item => item.id === questId);
    if(!quest){
        return;
    }

    const state = player.dailyQuests;
    if(state.claimed[questId] || state.progress[questId] < quest.target){
        return;
    }

    state.claimed[questId] = true;
    playSE("reward");
    player.gold = (Number(player.gold) || 0) + quest.rewardGold;
    updateQuestNotification();
    dailyQuestNotificationText = `${quest.title}を達成し、${quest.rewardGold} Goldを受け取りました。`;
    updateScreen();
    autoSave();
    log(`📋 ${dailyQuestNotificationText}`);
    renderDailyQuests();
}

function claimDailyQuestCompletionReward(){

    ensureDailyQuestState();
    updateQuestNotification();
    const state = player.dailyQuests;
    const allCompleted = dailyQuestDefinitions.every(quest =>
        state.progress[quest.id] >= quest.target
    );

    if(state.completionRewardClaimed || !allCompleted){
        return;
    }

    state.completionRewardClaimed = true;
    playSE("reward");
    player.magicStone = (Number(player.magicStone) || 0) + 5;
    updateQuestNotification();
    dailyQuestNotificationText = "全クエスト達成報酬として魔石を5個受け取りました。";
    updateScreen();
    autoSave();
    log(`📋 ${dailyQuestNotificationText}`);
    renderDailyQuests();
}

function updateQuestNotification(){

    const badge = document.getElementById("questNotificationBadge");
    if(!badge){
        return;
    }

    const state = player.dailyQuests;
    const currentDay = state?.date === getLocalQuestDate();
    const hasUnclaimedQuestReward = currentDay &&
        dailyQuestDefinitions.some(quest =>
            state.progress?.[quest.id] >= quest.target &&
            !state.claimed?.[quest.id]
        );
    const hasUnclaimedCompletionReward = currentDay &&
        !state.completionRewardClaimed &&
        dailyQuestDefinitions.every(quest =>
            state.progress?.[quest.id] >= quest.target
        );
    const hasUnclaimedAchievementReward = getClaimableAchievements().length > 0;

    badge.hidden = !(
        hasUnclaimedQuestReward ||
        hasUnclaimedCompletionReward ||
        hasUnclaimedAchievementReward
    );
}

// ====================
// 🎰 ガチャランク抽選
// ====================

function drawGachaRank(){

    const random = Math.random() * 100;

    if(random < 1){
        return "UR";
    }
    else if(random < 5){
        return "SSR";
    }
    else if(random < 20){
        return "SR";
    }
    else if(random < 50){
        return "R";
    }
    else{
        return "N";
    }
}


// ====================
// 🎰 ガチャ景品
// ====================

const gachaData = {

    N: [
        "スキルドパッド",
        "暗黒",
        "鉄鋼"
    ],

    R: [
        "ストームブレイカー",
        "ネクロノミコン",
        "シャドウ",
    ],

    SR: [
        "雷撃",
        "アサナトス",
        "ニクス",
        "アイアンメイデン",
        "虎の眼",
        "不滅の鎧"
    ],

    SSR: [
        "コキュートス",
        "紫煙",
        "雷撃の戦斧",
        "イクイスース"
    ],

    UR: [
        "カミーノ・レアル",
        "ベートーヴェン",
        "パガニーニ",
        "リスト",
        "ワーグナー",
    ]

};

function getGachaItem(rank){

    const items = gachaData[rank];
    if(!Array.isArray(items) || items.length === 0){
        return null;
    }

    return items[Math.floor(Math.random() * items.length)];
}


// ====================
// 🎰 ガチャ画面
// ====================

function openGacha(){

    document.getElementById("menuScreen").style.display = "none";
    document.getElementById("gachaScreen").style.display = "block";

    updateGachaScreen();
}


function closeGacha(){

    document.getElementById("gachaScreen").style.display = "none";
    document.getElementById("menuScreen").style.display = "block";

}


function updateGachaScreen(){

    document.getElementById("gachaMagicStone").textContent =
        player.magicStone || 0;
}

function drawGacha(){

    if((player.magicStone || 0) < 100){

        log("🔮 魔石が足りません！");
        playSE("purchase_failure");
        return;
    }

    playSE("gacha_roll");
    player.magicStone -= 100;

    const rank = drawGachaRank();
    const item = getGachaItem(rank);

    // インベントリに追加
    if(!player.inventory){
        player.inventory = [];
    }

    player.inventory.push(item);

    document.getElementById("gachaResult").innerHTML =
        `🎉 ${rank}「${item}」が当たった！`;

    log(`🎰 ${rank}「${item}」を入手！`);

    updateGachaScreen();
    updateScreen();
    autoSave();
}


function drawGacha10(){

    if((player.magicStone || 0) < 900){

        log("🔮 魔石が足りません！");
        playSE("purchase_failure");
        return;
    }

    playSE("gacha_roll");
    player.magicStone -= 900;

    let results = [];

    for(let i = 0; i < 10; i++){

        results.push(drawGachaRank());
    }

    // ⭐ R以上確定
    if(!results.some(rank =>
        rank === "R" ||
        rank === "SR" ||
        rank === "SSR" ||
        rank === "UR"
    )){

        results[9] = "R";
    }

    let resultHTML = "";

    results.forEach((rank, i) => {

        const item = getGachaItem(rank);

        if(!player.inventory){
            player.inventory = [];
        }

        player.inventory.push(item);

        resultHTML +=
            `${i + 1}. 🎁 ${rank}「${item}」<br>`;

    });

    document.getElementById("gachaResult").innerHTML =
        resultHTML;

    log("🎰 10連ガチャを引いた！");

    updateGachaScreen();
    updateScreen();
    autoSave();
}


// =========================
// 🎵 BGM・効果音システム
// =========================

const audioSettingsKey = "growthRPGAudioSettings";

const defaultAudioSettings = {
    seEnabled: true,
    seVolume: 0.18,
    bgmVolume: 0.4
};

function readAudioSettings(){

    try{
        const saved = JSON.parse(localStorage.getItem(audioSettingsKey) || "{}");
        const seVolume = Number(saved.seVolume ?? defaultAudioSettings.seVolume);
        const bgmVolume = Number(saved.bgmVolume ?? defaultAudioSettings.bgmVolume);

        return {
            seEnabled: saved.seEnabled !== false,
            seVolume: Number.isFinite(seVolume) ? Math.min(1, Math.max(0, seVolume)) : defaultAudioSettings.seVolume,
            bgmVolume: Number.isFinite(bgmVolume) ? Math.min(1, Math.max(0, bgmVolume)) : defaultAudioSettings.bgmVolume
        };
    }
    catch(error){
        return {...defaultAudioSettings};
    }
}

let audioSettings = readAudioSettings();
let seHandledCurrentClick = false;

const seLastPlayedAt = new Map();
const seAudioVoices = new Map();
const seActiveVoiceSet = new Set();

const soundEffectCatalog = {
    ui_click: "ui-click",
    tab: "tab",
    purchase_success: "purchase-success",
    purchase_failure: "purchase-failure",
    item_use: "item-use",
    quest_complete: "quest-complete",
    reward: "reward",
    attack_swing: "attack-swing",
    hit: "hit",
    heavy_attack: "heavy-attack",
    magic_cast: "magic-cast",
    enemy_defeat: "enemy-defeat",
    boss_defeat: "boss-defeat",
    player_damage: "player-damage",
    level_up: "level-up",
    gacha_roll: "gacha-roll",
    equip: "equip",
    enhance: "enhance"
};

// =========================
// 🎧 Web Audio API
// =========================

let audioContext = null;

const audioGainNodes = new WeakMap();

function getAudioContext(){

    if(audioContext){
        return audioContext;
    }

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if(!AudioContextClass){
        console.warn("Web Audio APIに対応していません。");
        return null;
    }

    try{
        audioContext = new AudioContextClass();
        return audioContext;
    }
    catch(error){
        console.warn("AudioContextを作成できませんでした。", error);
        return null;
    }
}

function connectAudioElement(audio){

    const context = getAudioContext();

    if(!context || !audio){
        return null;
    }

    let gain = audioGainNodes.get(audio);

    if(gain){
        return gain;
    }

    try{
        const source = context.createMediaElementSource(audio);
        gain = context.createGain();

        source.connect(gain);
        gain.connect(context.destination);

        audioGainNodes.set(audio, gain);

        // 音量はGainNode側で管理する
        audio.volume = 1;

        return gain;
    }
    catch(error){
        console.warn("音声接続に失敗しました。", error);
        return null;
    }
}

function setAudioVolume(audio, volume){

    if(!audio) return;

    const gain = audioGainNodes.get(audio);

    if(gain && audioContext){
        gain.gain.setTargetAtTime(
            volume,
            audioContext.currentTime,
            0.01
        );
    }else{
        // Web Audio APIが使えない場合の代替処理
        audio.volume = volume;
    }
}

function unlockAudio(){

    const context = getAudioContext();

    if(context && context.state !== "running"){
        context.resume().catch(error => {
            console.warn("音声を開始できませんでした。", error);
        });
    }
}

// =========================
// 🎵 BGM
// =========================

const townBGM = new Audio("audio/bgm/town.mp3");
const battleBGM = new Audio("audio/bgm/battle.mp3");
const bossBGM = new Audio("audio/bgm/boss06.mp3");

for(const audio of [townBGM, battleBGM, bossBGM]){
    audio.loop = true;
    audio.preload = "auto";
}

function saveAudioSettings(){

    try{
        localStorage.setItem(
            audioSettingsKey,
            JSON.stringify(audioSettings)
        );
    }
    catch(error){
        console.warn("音声設定を保存できませんでした。", error);
    }
}

function applyAudioSettings(){

    for(const audio of [townBGM, battleBGM, bossBGM]){
        if(audio){
            setAudioVolume(audio, audioSettings.bgmVolume);
        }
    }

    for(const voices of seAudioVoices.values()){
        for(const audio of voices){
            setAudioVolume(audio, audioSettings.seVolume);
        }
    }

    if(!audioSettings.seEnabled){
        for(const audio of seActiveVoiceSet){
            audio.pause();
            audio.currentTime = 0;
            audio.onended = null;
            audio.onerror = null;
        }

        seActiveVoiceSet.clear();
    }

    const enabled = document.getElementById("seEnabled");
    const seVolume = document.getElementById("seVolume");
    const bgmVolume = document.getElementById("bgmVolume");
    const seValue = document.getElementById("seVolumeValue");
    const bgmValue = document.getElementById("bgmVolumeValue");

    if(enabled) enabled.checked = audioSettings.seEnabled;
    if(seVolume) seVolume.value = audioSettings.seVolume;
    if(bgmVolume) bgmVolume.value = audioSettings.bgmVolume;

    if(seValue){
        seValue.textContent =
            `${Math.round(audioSettings.seVolume * 100)}%`;
    }

    if(bgmValue){
        bgmValue.textContent =
            `${Math.round(audioSettings.bgmVolume * 100)}%`;
    }
}

function bindAudioSettings(){

    const enabled = document.getElementById("seEnabled");
    const seVolume = document.getElementById("seVolume");
    const bgmVolume = document.getElementById("bgmVolume");

    if(!enabled || enabled.dataset.bound){
        return;
    }

    enabled.dataset.bound = "true";

    enabled.addEventListener("change", () => {
        audioSettings.seEnabled = enabled.checked;
        saveAudioSettings();
        applyAudioSettings();
    });

    seVolume.addEventListener("input", () => {
        audioSettings.seVolume = Number(seVolume.value);
        saveAudioSettings();
        applyAudioSettings();
    });

    bgmVolume.addEventListener("input", () => {
        audioSettings.bgmVolume = Number(bgmVolume.value);
        saveAudioSettings();
        applyAudioSettings();
    });

    applyAudioSettings();
}

function openAudioSettings(){

    const menu = document.getElementById("menuScreen");
    const settings = document.getElementById("audioSettingsScreen");

    if(!menu || !settings) return;

    menu.style.display = "none";
    settings.style.display = "block";

    bindAudioSettings();
}

function closeAudioSettings(){

    const menu = document.getElementById("menuScreen");
    const settings = document.getElementById("audioSettingsScreen");

    if(!menu || !settings) return;

    settings.style.display = "none";
    menu.style.display = "block";
}

// =========================
// 🎵 BGM再生
// =========================

function startBGMTrack(audio){

    unlockAudio();

    const gain = connectAudioElement(audio);

    if(gain){
        setAudioVolume(audio, audioSettings.bgmVolume);
    }else{
        audio.volume = audioSettings.bgmVolume;
    }

    if(!audio.paused){
        return Promise.resolve();
    }

    audio.currentTime = 0;

    return audio.play();
}

function playTownBGM(){

    battleBGM.pause();
    battleBGM.currentTime = 0;

    bossBGM.pause();
    bossBGM.currentTime = 0;

    return startBGMTrack(townBGM);
}

function playBattleBGM(){

    townBGM.pause();
    townBGM.currentTime = 0;

    return startBGMTrack(battleBGM);
}

function playBossBGM(){

    townBGM.pause();
    townBGM.currentTime = 0;

    battleBGM.pause();
    battleBGM.currentTime = 0;

    return startBGMTrack(bossBGM);
}

function stopTownBGM(){

    townBGM.pause();
    townBGM.currentTime = 0;
}

// =========================
// 🔊 効果音
// =========================

function playSE(soundName){

    seHandledCurrentClick = true;

    Promise.resolve().then(() => {
        seHandledCurrentClick = false;
    });

    if(!audioSettings.seEnabled || audioSettings.seVolume <= 0){
        return;
    }

    const soundFile = soundEffectCatalog[soundName];

    if(!soundFile){
        return;
    }

    const nowMs = Date.now();

    if(nowMs - (seLastPlayedAt.get(soundName) || 0) < 70){
        return;
    }

    seLastPlayedAt.set(soundName, nowMs);

    try{
        let voices = seAudioVoices.get(soundName);

        if(!voices){
            voices = [];
            seAudioVoices.set(soundName, voices);
        }

        let audio = voices.find(voice => voice.paused || voice.ended);

        if(!audio && voices.length < 2){
            audio = new Audio(`audio/se/${soundFile}.wav`);
            audio.preload = "none";
            voices.push(audio);
        }

        if(!audio || (seActiveVoiceSet.size >= 8 && !seActiveVoiceSet.has(audio))){
            return;
        }

        unlockAudio();

        const gain = connectAudioElement(audio);

        if(gain){
            setAudioVolume(audio, audioSettings.seVolume);
        }else{
            audio.volume = audioSettings.seVolume;
        }

        audio.currentTime = 0;

        audio.onended = () => seActiveVoiceSet.delete(audio);
        audio.onerror = () => seActiveVoiceSet.delete(audio);

        seActiveVoiceSet.add(audio);

        const playback = audio.play();

        if(playback && typeof playback.catch === "function"){
            playback.catch(error => {
                seActiveVoiceSet.delete(audio);

                if(error.name !== "NotAllowedError"){
                    console.warn(
                        `効果音を再生できませんでした: ${soundFile}`,
                        error
                    );
                }
            });
        }
    }
    catch(error){
        console.warn("効果音を再生できませんでした。", error);
    }
}

// =========================
// 🖱️ ボタン効果音
// =========================

document.addEventListener("click", event => {

    const target = event.target instanceof Element
        ? event.target
        : null;

    const button = target?.closest("button");

    if(!button || button.disabled || seHandledCurrentClick){
        return;
    }

    const isTab =
        button.matches('[role="tab"], .shopCategories button, .shopTabs button, .questTabs button') ||
        /showShopCategory|switchQuestTab|selectCraftType/.test(
            button.getAttribute("onclick") || ""
        );

    playSE(isTab ? "tab" : "ui_click");
});

// =========================
// 🎵 最初のユーザー操作でBGM開始
// =========================

function startBGMOnce(){

    let playback;

    try{
        unlockAudio();

        if(inBattle){
            if(enemy && enemy.boss){
                playback = playBossBGM();
            }else{
                playback = playBattleBGM();
            }
        }else{
            playback = playTownBGM();
        }

        Promise.resolve(playback).then(() => {
            document.removeEventListener("pointerdown", startBGMOnce);
        }).catch(error => {
            console.warn("BGMを開始できませんでした。", error);
        });
    }
    catch(error){
        console.warn("BGMを開始できませんでした。", error);
    }
}

document.addEventListener("pointerdown", startBGMOnce);

// 初期設定を適用
applyAudioSettings();


// ==============================
// 🏆 称号システム
// ==============================


const titleDescriptions = {

    "加算":
        "クリティカルを8回連続で成功させた証。与えるダメージが50%増加する。",

    "真武闘":
        "武器を使わずにボスを20回撃破した証。防御力の30%を攻撃力に加える。",

    "初撃無効":
        "ノーダメージ勝利を10回達成した証。最初に受けるダメージを無効化する。"

};

// 称号画面を開く
function openTitleMenu(){

    

    if(inBattle){
        log("⚔️ 戦闘中は称号を確認できません！");
        return;
    }

    document.getElementById("titleScreen").style.display = "block";

    updateTitleMenu();
}


// 称号画面を閉じる
function closeTitleMenu(){

    document.getElementById("titleScreen").style.display = "none";

}


// 称号画面を更新
function updateTitleMenu(){

    const titleList = document.getElementById("titleList");
    const equippedTitle = document.getElementById("equippedTitle");

    titleList.innerHTML = "";

    // 現在装備中の称号
    if(player.equippedTitle){

        equippedTitle.textContent = player.equippedTitle;

    }else{

        equippedTitle.textContent = "なし";

    }


    // 未獲得なら何も一覧に出さない
    if(player.titles.length === 0){

        titleList.innerHTML = "<p>まだ称号を獲得していません。</p>";
        return;

    }


    // 獲得済みの称号だけ表示
    player.titles.forEach(title => {

        // 称号を入れる箱
        const container = document.createElement("div");

        // 称号ボタン
        const button = document.createElement("button");

        button.textContent =
            title === player.equippedTitle
            ? `🏆 ${title}（装備中）`
            : `🏆 ${title}`;

        button.onclick = function(){

            equipTitle(title);

        };


        // 称号の説明
        const description = document.createElement("p");

        description.textContent =
            titleDescriptions[title] ||
            "この称号の説明は未設定です。";


        // 箱に追加
        container.appendChild(button);
        container.appendChild(description);

        // 一覧に追加
        titleList.appendChild(container);

    });

}


// 称号を獲得する
function obtainTitle(title){

    if(player.titles.includes(title)){
        return;
    }

    player.titles.push(title);

    log(`🏆 新しい称号を獲得しました！「${title}」`);

    updateTitleMenu();

    autoSave();

}


// 称号を装備する
function equipTitle(title){
    if(!player.titles.includes(title)){ return; }

    player.equippedTitle = title;

    log(`🏆 称号「${title}」を装備しました！`);

    updateTitleMenu();
    updateScreen();
    autoSave();
}

function showBattleResult(){

    recordDailyQuestProgress("dungeons", 1);
    recordDailyQuestProgress("kills", 1);
    recordAchievementProgress("dungeonClears", 1);
    recordAchievementProgress("kills", 1);
    autoSave();

    const result =
        document.getElementById("battleResult");

    const resultText =
        document.getElementById("battleResultText");

    if(!result || !resultText){
        return;
    }

    let dropText = "";

    if(battleDrops.length === 0){

        dropText = "<p>なし</p>";

    }else{

        dropText = battleDrops
            .map(drop => `<p>${drop}</p>`)
            .join("");

    }

    resultText.innerHTML = `
        <p>⚔️ ${enemy.name} を倒した！</p>

        <p>⭐ EXP +${enemy.exp}</p>

        <p>💰 ゴールド +${enemy.gold}</p>

        <hr>

        <h3>🎁 ドロップ</h3>

        ${dropText}
    `;

    result.style.display = "block";
}
