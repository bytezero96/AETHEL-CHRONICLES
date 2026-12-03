
/* =========================================
   AETHEL CHRONICLES
   COLLECTION SYSTEM
========================================= */

window.AETHEL_COLLECTION = {

    init() {

        this.render();

        document
            .getElementById("cardSearch")
            .addEventListener("input", () => this.render());

        document
            .getElementById("rarityFilter")
            .addEventListener("change", () => this.render());

        document
            .getElementById("elementFilter")
            .addEventListener("change", () => this.render());

        document
            .getElementById("collectionGrid")
            .addEventListener("click", event => {

                const cardElement = event.target.closest(".card");

                if (!cardElement) return;

                this.openCard(cardElement.dataset.id);

            });

        document
            .getElementById("featuredCards")
            .addEventListener("click", event => {

                const cardElement = event.target.closest(".card");

                if (!cardElement) return;

                this.openCard(cardElement.dataset.id);

            });

        document
            .getElementById("closeModal")
            .addEventListener("click", () => this.closeCard());

        document
            .getElementById("cardModal")
            .addEventListener("click", event => {

                if (event.target.id === "cardModal") {
                    this.closeCard();
                }

            });

    },

    getOwnedCards() {

        const save = window.AETHEL_GAME.save;

        return window.AETHEL_CARDS.filter(card => {

            return save.collection.includes(card.id);

        });

    },

    render() {

        const search = document
            .getElementById("cardSearch")
            .value.toLowerCase();

        const rarity = document
            .getElementById("rarityFilter")
            .value;

        const element = document
            .getElementById("elementFilter")
            .value;

        const cards = this.getOwnedCards();

        const filtered = cards.filter(card => {

            const matchesName =
                card.name.toLowerCase().includes(search);

            const matchesRarity =
                rarity === "all" || card.rarity === rarity;

            const matchesElement =
                element === "all" || card.element === element;

            return matchesName && matchesRarity && matchesElement;

        });

        const grid = document.getElementById("collectionGrid");

        grid.innerHTML = filtered.map(card => {

            return window.renderCardMarkup(card);

        }).join("");

        document.getElementById("emptyCollection")
            .classList.toggle("hidden", filtered.length > 0);

        document.getElementById("collectionTotal").textContent =
            cards.length.toString().padStart(2, "0");

        document.getElementById("collectedCount").textContent =
            cards.length.toString().padStart(2, "0");

    },

    renderFeatured() {

        const cards = this.getOwnedCards().slice(0, 3);

        document.getElementById("featuredCards").innerHTML =
            cards.map(card => window.renderCardMarkup(card)).join("");

    },

    openCard(id) {

        const card = window.AETHEL_CARDS.find(item => item.id === id);

        if (!card) return;

        document.getElementById("modalCardContent").innerHTML = `
            <div class="card-modal-view">
                ${window.renderCardMarkup(card)}
            </div>
        `;

        document.getElementById("cardModal").classList.remove("hidden");

    },

    closeCard() {

        document.getElementById("cardModal").classList.add("hidden");

    }

};
