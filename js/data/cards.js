
/* =========================================
   AETHEL CHRONICLES
   CARD DATABASE
========================================= */

window.AETHEL_CARDS = [

    {
        id: "AC001",
        name: "Azure Cloak Wanderer",
        element: "water",
        elementName: "Água",
        elementIcon: "◉",
        level: 5,
        type: "Spellcaster / Human",
        rarity: "rare",
        rarityName: "Rara",
        atk: 1400,
        def: 1800,
        effect: "When this unit enters the battlefield, draw 1 card. Once per turn, you may exhaust this unit to look at the top 3 cards of your deck and rearrange them in any order.",
        image: "",
        quantity: 1
    },

    {
        id: "AC002",
        name: "Emberfang Guardian",
        element: "fire",
        elementName: "Fogo",
        elementIcon: "✹",
        level: 4,
        type: "Warrior / Beast",
        rarity: "common",
        rarityName: "Comum",
        atk: 1900,
        def: 1200,
        effect: "When this unit attacks, gain 100 ATK until the end of the turn.",
        image: "",
        quantity: 1
    },

    {
        id: "AC003",
        name: "Ancient Rootkeeper",
        element: "earth",
        elementName: "Terra",
        elementIcon: "⬟",
        level: 6,
        type: "Guardian / Nature",
        rarity: "epic",
        rarityName: "Épica",
        atk: 1600,
        def: 2600,
        effect: "Once per turn, restore 300 DEF to another allied unit.",
        image: "",
        quantity: 1
    },

    {
        id: "AC004",
        name: "Whisper of Zephyr",
        element: "wind",
        elementName: "Ar",
        elementIcon: "≋",
        level: 3,
        type: "Spirit / Elemental",
        rarity: "rare",
        rarityName: "Rara",
        atk: 1200,
        def: 1000,
        effect: "This unit can attack immediately after being summoned if you control no other units.",
        image: "",
        quantity: 1
    },

    {
        id: "AC005",
        name: "Solaris High Oracle",
        element: "light",
        elementName: "Luz",
        elementIcon: "☼",
        level: 8,
        type: "Priestess / Divine",
        rarity: "legendary",
        rarityName: "Lendária",
        atk: 2800,
        def: 2400,
        effect: "When summoned, restore 500 life points and draw 1 card.",
        image: "",
        quantity: 1
    },

    {
        id: "AC006",
        name: "Voidborn Reaper",
        element: "dark",
        elementName: "Trevas",
        elementIcon: "◈",
        level: 7,
        type: "Undead / Assassin",
        rarity: "epic",
        rarityName: "Épica",
        atk: 2500,
        def: 1700,
        effect: "When this unit defeats an enemy, deal 300 damage to the enemy leader.",
        image: "",
        quantity: 1
    }

];


/* =========================================
   CARD HTML GENERATOR
========================================= */

window.renderCardMarkup = function(card) {

    const stars = Array.from(
        { length: Math.min(card.level, 10) },
        () => '<span class="star">✦</span>'
    ).join("");

    const artwork = card.image
        ? `<img src="${card.image}" alt="${card.name}" loading="lazy">`
        : `<div class="card-art-placeholder">✧</div>`;

    return `
        <article
            class="card"
            data-id="${card.id}"
            data-element="${card.element}"
            data-rarity="${card.rarity}"
            aria-label="${card.name}"
        >

            <div class="card-inner">

                <header class="card-header">

                    <span class="card-name">
                        ${card.name}
                    </span>

                    <span class="card-element"
                          title="${card.elementName}">
                        ${card.elementIcon}
                    </span>

                </header>

                <div class="card-level">
                    ${stars}
                </div>

                <div class="card-art">
                    ${artwork}
                </div>

                <div class="card-type">
                    ${card.type}
                </div>

                <div class="card-effect">
                    <strong>ABILITY DESCRIPTION</strong>
                    ${card.effect}
                </div>

                <div class="card-stats">

                    <div class="card-stat">
                        <span class="card-stat-icon">⚔</span>

                        <div class="card-stat-info">
                            <small>ATK</small>
                            <strong>${card.atk}</strong>
                        </div>
                    </div>

                    <div class="card-stat">
                        <span class="card-stat-icon">🛡</span>

                        <div class="card-stat-info">
                            <small>DEF</small>
                            <strong>${card.def}</strong>
                        </div>
                    </div>

                </div>

                <footer class="card-footer">
                    <span>${card.id}</span>
                    <span>${card.rarityName.toUpperCase()}</span>
                </footer>

            </div>

        </article>
    `;
};
