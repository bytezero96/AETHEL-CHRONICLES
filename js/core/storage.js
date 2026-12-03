
/* =========================================
   AETHEL CHRONICLES
   LOCAL STORAGE SYSTEM
========================================= */

window.AETHEL_STORAGE = {

    KEY: "aethel_chronicles_save",

    defaultData: {
        player: {
            name: "Adventurer",
            level: 1,
            xp: 0,
            gold: 250,
            crystals: 50,
            victories: 0
        },

        collection: [
            "AC001",
            "AC002",
            "AC003",
            "AC004",
            "AC005",
            "AC006"
        ],

        decks: [],

        campaign: {
            currentChapter: 1,
            completedMissions: []
        }
    },

    load() {

        try {

            const saved = localStorage.getItem(this.KEY);

            if (!saved) {
                return this.createDefault();
            }

            const parsed = JSON.parse(saved);

            if (!parsed.player || !parsed.collection) {
                return this.createDefault();
            }

            return parsed;

        } catch (error) {

            console.error("Save loading error:", error);

            return this.createDefault();
        }
    },

    createDefault() {

        const data = structuredClone(this.defaultData);

        this.save(data);

        return data;
    },

    save(data) {

        try {

            localStorage.setItem(
                this.KEY,
                JSON.stringify(data)
            );

            return true;

        } catch (error) {

            console.error("Save error:", error);

            return false;
        }
    },

    reset() {

        localStorage.removeItem(this.KEY);

        return this.createDefault();
    }

};
