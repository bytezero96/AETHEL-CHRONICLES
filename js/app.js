
/* =========================================
   AETHEL CHRONICLES
   APPLICATION CORE
   Version: 0.2.0
========================================= */

window.AETHEL_GAME = {

    save: null,

    init() {

        console.log("Aethel Chronicles initializing...");

        // 1. Load player data
        this.save = window.AETHEL_STORAGE.load();

        if (!this.save) {
            console.error("Unable to load player data.");
            return;
        }

        // Ensure required save structures exist
        if (!Array.isArray(this.save.decks)) {
            this.save.decks = [];
        }

        if (!Array.isArray(this.save.collection)) {
            this.save.collection = [];
        }

        // 2. Initialize navigation
        window.AETHEL_NAVIGATION.init();

        // 3. Initialize collection
        window.AETHEL_COLLECTION.init();

        // 4. Initialize deck builder
        if (window.AETHEL_DECK_BUILDER) {
            window.AETHEL_DECK_BUILDER.init();
        } else {
            console.warn("Deck Builder system not found.");
        }

        // 5. Render dashboard featured cards
        window.AETHEL_COLLECTION.renderFeatured();

        // 6. Update player information
        this.updateDashboard();

        console.log("Aethel Chronicles ready.");

    },

    updateDashboard() {

        if (!this.save || !this.save.player) return;

        const player = this.save.player;

        // Gold
        const goldAmount = document.getElementById("goldAmount");

        if (goldAmount) {
            goldAmount.textContent = player.gold ?? 0;
        }

        // Crystals
        const crystalAmount = document.getElementById("crystalAmount");

        if (crystalAmount) {
            crystalAmount.textContent = player.crystals ?? 0;
        }

        // Victories
        const victoryCount = document.getElementById("victoryCount");

        if (victoryCount) {
            victoryCount.textContent =
                (player.victories ?? 0).toString().padStart(2, "0");
        }

        // Player level
        const playerLevel = document.getElementById("playerLevel");

        if (playerLevel) {
            playerLevel.textContent =
                (player.level ?? 1).toString().padStart(2, "0");
        }

        // Player XP
        const playerXp = document.getElementById("playerXp");

        if (playerXp) {
            playerXp.textContent =
                `${player.xp ?? 0} / 100 XP`;
        }

        // Deck count
        const deckCount = document.getElementById("deckCount");

        if (deckCount) {
            deckCount.textContent =
                (this.save.decks?.length ?? 0)
                    .toString()
                    .padStart(2, "0");
        }

        // Player name
        const profileName = document.querySelector(".player-info strong");

        if (profileName) {
            profileName.textContent = player.name || "Adventurer";
        }

    },

    addXP(amount) {

        if (!Number.isFinite(amount) || amount <= 0) return;

        if (!this.save || !this.save.player) return;

        const player = this.save.player;

        player.xp = (Number(player.xp) || 0) + amount;

        while (player.xp >= 100) {

            player.xp -= 100;
            player.level = (Number(player.level) || 1) + 1;

            player.gold = (Number(player.gold) || 0) + 50;

            console.log(
                "Level up! Current level:",
                player.level
            );

        }

        this.persist();

    },

    persist() {

        if (!this.save) return;

        window.AETHEL_STORAGE.save(this.save);

        this.updateDashboard();

    }

};


// =========================================
// APPLICATION START
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    window.AETHEL_GAME.init();

});
