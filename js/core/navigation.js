
/* =========================================
   AETHEL CHRONICLES
   NAVIGATION SYSTEM
========================================= */

window.AETHEL_NAVIGATION = {

    currentPage: "dashboard",

    labels: {
        dashboard: "VISÃO GERAL",
        collection: "COLEÇÃO",
        deck: "DECK BUILDER",
        campaign: "CAMPANHA",
        battle: "BATALHA"
    },

    init() {

        document.querySelectorAll("[data-page]").forEach(button => {

            button.addEventListener("click", () => {

                this.navigate(button.dataset.page);

            });

        });

        document.querySelectorAll("[data-navigate]").forEach(button => {

            button.addEventListener("click", () => {

                this.navigate(button.dataset.navigate);

            });

        });

    },

    navigate(page) {

        const target = document.getElementById(page);

        if (!target) return;

        document.querySelectorAll(".page").forEach(section => {

            section.classList.remove("active");

        });

        target.classList.add("active");

        document.querySelectorAll(".nav-item").forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.page === page
            );

        });

        this.currentPage = page;

        document.getElementById("currentPageName").textContent =
            this.labels[page] || page.toUpperCase();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

};
