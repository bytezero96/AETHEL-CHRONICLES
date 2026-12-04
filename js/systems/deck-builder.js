
/* =========================================
   AETHEL CHRONICLES
   DECK BUILDER SYSTEM
========================================= */

window.AETHEL_DECK_BUILDER = {

    MAX_CARDS: 30,
    MAX_COPIES: 3,

    selectedDeckId: null,

    init() {

        this.normalizeDecks();

        document
            .getElementById("createDeckBtn")
            .addEventListener("click", () => this.createDeck());

        document
            .getElementById("deleteDeckBtn")
            .addEventListener("click", () => this.deleteDeck());

        document
            .getElementById("deckNameInput")
            .addEventListener("input", event => {
                this.renameDeck(event.target.value);
            });

        document
            .getElementById("deckSearch")
            .addEventListener("input", () => this.renderAvailableCards());

        document
            .getElementById("deckElementFilter")
            .addEventListener("change", () => this.renderAvailableCards());

        document
            .getElementById("deckRarityFilter")
            .addEventListener("change", () => this.renderAvailableCards());

        document
            .getElementById("deckList")
            .addEventListener("click", event => {

                const button = event.target.closest("[data-deck-id]");

                if (!button) return;

                this.selectDeck(button.dataset.deckId);

            });

        document
            .getElementById("availableDeckCards")
            .addEventListener("click", event => {

                const button = event.target.closest("[data-add-card]");

                if (!button) return;

                this.addCard(button.dataset.addCard);

            });

        document
            .getElementById("selectedDeckCards")
            .addEventListener("click", event => {

                const button = event.target.closest("[data-remove-card]");

                if (!button) return;

                this.removeCard(button.dataset.removeCard);

            });

        if (window.AETHEL_GAME.save.decks.length > 0) {

            this.selectedDeckId =
                window.AETHEL_GAME.save.decks[0].id;

        }

        this.render();

    },

    normalizeDecks() {

        const save = window.AETHEL_GAME.save;

        if (!Array.isArray(save.decks)) {
            save.decks = [];
        }

        save.decks = save.decks.filter(deck => {
            return deck && typeof deck.id === "string";
        }).map(deck => ({
            id: deck.id,
            name: String(deck.name || "Novo Deck").slice(0, 30),
            cards: Array.isArray(deck.cards)
                ? deck.cards.filter(id =>
                    window.AETHEL_CARDS.some(card => card.id === id)
                )
                : []
        }));

        window.AETHEL_GAME.persist();

    },

    getSelectedDeck() {

        return window.AETHEL_GAME.save.decks.find(deck => {
            return deck.id === this.selectedDeckId;
        }) || null;

    },

    getOwnedCards() {

        const collection = window.AETHEL_GAME.save.collection;

        return window.AETHEL_CARDS.filter(card => {
            return collection.includes(card.id);
        });

    },

    getOwnedQuantity(cardId) {

        return window.AETHEL_GAME.save.collection.filter(id => {
            return id === cardId;
        }).length;

    },

    createDeck() {

        const decks = window.AETHEL_GAME.save.decks;

        if (decks.length >= 20) {
            alert("Você atingiu o limite de 20 decks.");
            return;
        }

        const deck = {
            id: "deck_" + Date.now() + "_" +
                Math.random().toString(36).slice(2, 7),
            name: "Novo Deck",
            cards: []
        };

        decks.push(deck);

        this.selectedDeckId = deck.id;

        this.persistAndRender();

        document.getElementById("deckNameInput").focus();
        document.getElementById("deckNameInput").select();

    },

    selectDeck(id) {

        const exists = window.AETHEL_GAME.save.decks.some(deck => {
            return deck.id === id;
        });

        if (!exists) return;

        this.selectedDeckId = id;

        this.render();

    },

    renameDeck(name) {

        const deck = this.getSelectedDeck();

        if (!deck) return;

        deck.name = name.slice(0, 30);

        this.persist();

        this.renderDeckList();

    },

    deleteDeck() {

        const deck = this.getSelectedDeck();

        if (!deck) return;

        const confirmed = confirm(
            `Deseja realmente excluir o deck "${deck.name}"?`
        );

        if (!confirmed) return;

        const decks = window.AETHEL_GAME.save.decks;

        window.AETHEL_GAME.save.decks = decks.filter(item => {
            return item.id !== deck.id;
        });

        this.selectedDeckId =
            window.AETHEL_GAME.save.decks[0]?.id || null;

        this.persistAndRender();

    },

    addCard(cardId) {

        const deck = this.getSelectedDeck();

        if (!deck) {
            alert("Crie um deck antes de adicionar cartas.");
            return;
        }

        const card = window.AETHEL_CARDS.find(item => {
            return item.id === cardId;
        });

        if (!card) return;

        if (deck.cards.length >= this.MAX_CARDS) {
            alert("Seu deck já atingiu o limite de 30 cartas.");
            return;
        }

        const currentCopies = deck.cards.filter(id => {
            return id === cardId;
        }).length;

        const ownedQuantity = this.getOwnedQuantity(cardId);

        const allowedCopies = Math.min(
            this.MAX_COPIES,
            ownedQuantity
        );

        if (currentCopies >= allowedCopies) {
            alert("Você não possui mais cópias disponíveis desta carta.");
            return;
        }

        deck.cards.push(cardId);

        this.persistAndRender();

    },

    removeCard(cardId) {

        const deck = this.getSelectedDeck();

        if (!deck) return;

        const index = deck.cards.lastIndexOf(cardId);

        if (index === -1) return;

        deck.cards.splice(index, 1);

        this.persistAndRender();

    },

    persist() {

        window.AETHEL_GAME.persist();

    },

    persistAndRender() {

        this.persist();
        this.render();

    },

    render() {

        this.renderDeckList();
        this.renderEditor();
        this.renderAvailableCards();

    },

    renderDeckList() {

        const decks = window.AETHEL_GAME.save.decks;

        const container = document.getElementById("deckList");

        document.getElementById("deckListCount").textContent =
            decks.length.toString().padStart(2, "0");

        if (!decks.length) {

            container.innerHTML = `
                <div class="deck-no-decks">
                    Nenhum deck criado.<br>
                    Utilize o botão NOVO DECK para começar.
                </div>
            `;

            return;

        }

        container.innerHTML = decks.map(deck => {

            const active = deck.id === this.selectedDeckId
                ? "active"
                : "";

            return `
                <button
                    class="deck-list-item ${active}"
                    data-deck-id="${deck.id}"
                >
                    <div>
                        <strong>${this.escapeHTML(deck.name || "Novo Deck")}</strong>
                        <small>${deck.cards.length} cartas</small>
                    </div>

                    <span>♜</span>
                </button>
            `;

        }).join("");

    },

    renderEditor() {

        const deck = this.getSelectedDeck();

        const nameInput = document.getElementById("deckNameInput");
        const deleteButton = document.getElementById("deleteDeckBtn");

        if (!deck) {

            nameInput.value = "";
            nameInput.disabled = true;

            deleteButton.disabled = true;

            document.getElementById("deckCardCount").textContent =
                "00 / 30";

            document.getElementById("deckProgressFill").style.width =
                "0%";

            document.getElementById("selectedDeckCards").innerHTML = "";

            document.getElementById("deckUniqueCount").textContent =
                "0 tipos";

            document.getElementById("emptyDeck").classList.remove("hidden");

            return;

        }

        nameInput.disabled = false;
        deleteButton.disabled = false;

        if (document.activeElement !== nameInput) {
            nameInput.value = deck.name;
        }

        const total = deck.cards.length;

        const unique = [...new Set(deck.cards)].length;

        document.getElementById("deckCardCount").textContent =
            `${total.toString().padStart(2, "0")} / ${this.MAX_CARDS}`;

        document.getElementById("deckUniqueCount").textContent =
            `${unique} tipos`;

        document.getElementById("deckProgressFill").style.width =
            `${Math.min((total / this.MAX_CARDS) * 100, 100)}%`;

        this.renderSelectedCards();

    },

    renderSelectedCards() {

        const deck = this.getSelectedDeck();

        const container = document.getElementById("selectedDeckCards");

        const empty = document.getElementById("emptyDeck");

        if (!deck || deck.cards.length === 0) {

            container.innerHTML = "";
            empty.classList.remove("hidden");

            return;

        }

        empty.classList.add("hidden");

        const grouped = {};

        deck.cards.forEach(id => {
            grouped[id] = (grouped[id] || 0) + 1;
        });

        container.innerHTML = Object.entries(grouped).map(([id, quantity]) => {

            const card = window.AETHEL_CARDS.find(item => {
                return item.id === id;
            });

            if (!card) return "";

            return `
                <div class="deck-card-row">

                    <div class="deck-card-element">
                        ${card.elementIcon}
                    </div>

                    <div class="deck-card-info">
                        <strong>${this.escapeHTML(card.name)}</strong>
                        <small>
                            ${card.elementName} · ${card.rarityName}
                        </small>
                    </div>

                    <div class="deck-card-stats">
                        ATK ${card.atk} · DEF ${card.def}
                    </div>

                    <button
                        class="deck-card-remove"
                        data-remove-card="${card.id}"
                        title="Remover uma cópia"
                    >−</button>

                    <span class="deck-card-quantity">${quantity}</span>

                </div>
            `;

        }).join("");

    },

    renderAvailableCards() {

        const container = document.getElementById("availableDeckCards");

        const search = document
            .getElementById("deckSearch")
            .value.trim().toLowerCase();

        const element = document
            .getElementById("deckElementFilter")
            .value;

        const rarity = document
            .getElementById("deckRarityFilter")
            .value;

        const deck = this.getSelectedDeck();

        const ownedCards = this.getOwnedCards();

        document.getElementById("availableCardCount").textContent =
            `${ownedCards.length.toString().padStart(2, "0")} CARTAS`;

        const filtered = ownedCards.filter(card => {

            const matchesName = card.name.toLowerCase().includes(search);

            const matchesElement =
                element === "all" || card.element === element;

            const matchesRarity =
                rarity === "all" || card.rarity === rarity;

            return matchesName && matchesElement && matchesRarity;

        });

        document.getElementById("emptyDeckCollection")
            .classList.toggle("hidden", filtered.length > 0);

        container.innerHTML = filtered.map(card => {

            const currentCopies = deck
                ? deck.cards.filter(id => id === card.id).length
                : 0;

            const owned = this.getOwnedQuantity(card.id);

            const unavailable =
                !deck ||
                deck.cards.length >= this.MAX_CARDS ||
                currentCopies >= Math.min(this.MAX_COPIES, owned);

            return `
                <div class="available-card">

                    <div class="deck-card-element">
                        ${card.elementIcon}
                    </div>

                    <div class="available-card-info">
                        <strong>${this.escapeHTML(card.name)}</strong>
                        <small>
                            ${card.rarityName} · ATK ${card.atk}
                            · ${currentCopies}/${Math.min(this.MAX_COPIES, owned)}
                        </small>
                    </div>

                    <button
                        data-add-card="${card.id}"
                        ${unavailable ? "disabled" : ""}
                        title="Adicionar carta"
                    >+</button>

                </div>
            `;

        }).join("");

    },

    escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);

    }

};
