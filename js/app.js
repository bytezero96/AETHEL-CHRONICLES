
/* =========================================
   AETHEL CHRONICLES
   APPLICATION CORE
   Version: 0.1.0
========================================= */

window.AETHEL_GAME = {

    save: null,

    init() {

        console.log("Aethel Chronicles initializing...");

        // Load player data
        this.save = window.AETHEL_STORAGE.load();

        // Initialize navigation
        window.AETHEL_NAVIGATION.init();

        // Initialize collection
        window.AETHEL_COLLECTION.init();

        // Render dashboard
        window.AETHEL_COLLECTION.renderFeatured();

        // Update player information
        this.updateDashboard();

        console.log("Aethel Chronicles ready.");

    },

    updateDashboard() {

        const player = this.save.player;

        document.getElementById("goldAmount").textContent =
            player.gold;

        document.getElementById("crystalAmount").textContent =
            player.crystals;

        document.getElementById("victoryCount").textContent =
            player.victories.toString().padStart(2, "0");

        document.getElementById("playerLevel").textContent =
            player.level.toString().padStart(2, "0");

        document.getElementById("playerXp").textContent =
            `${player.xp} / 100 XP`;

        document.getElementById("deckCount").textContent =
            this.save.decks.length.toString().padStart(2, "0");

        const profileName = document.querySelector(".player-info strong");

        if (profileName) {
            profileName.textContent = player.name;
        }

    },

    addXP(amount) {

        if (!Number.isFinite(amount) || amount <= 0) return;

        const player = this.save.player;

        player.xp += amount;

        while (player.xp >= 100) {

            player.xp -= 100;
            player.level++;

            player.gold += 50;

            console.log("Level up! Current level:", player.level);

        }

        this.persist();

    },

    persist() {

        window.AETHEL_STORAGE.save(this.save);

        this.updateDashboard();

    }

};


// Start application

document.addEventListener("DOMContentLoaded", () => {

    window.AETHEL_GAME.init();

});
