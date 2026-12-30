document.addEventListener("DOMContentLoaded", () => {
    const mobileMenuButton = document.getElementById("mobileMenuButton");
    const mainNavigation = document.getElementById("mainNavigation");
    const currentYear = document.getElementById("currentYear");
    

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    if (mobileMenuButton && mainNavigation) {
        const closeMobileMenu = () => {
            mainNavigation.classList.remove("is-open");
            mobileMenuButton.classList.remove("is-active");
            mobileMenuButton.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        };

        mobileMenuButton.addEventListener("click", () => {
            const menuIsOpen = mainNavigation.classList.toggle("is-open");

            mobileMenuButton.classList.toggle("is-active", menuIsOpen);

            mobileMenuButton.setAttribute(
                "aria-expanded",
                String(menuIsOpen)
            );

            document.body.classList.toggle("menu-open", menuIsOpen);
        });

        mainNavigation.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 980) {
                closeMobileMenu();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });
    }

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("is-visible");
        });
    }


});
document.addEventListener("DOMContentLoaded", () => {
    const footer = document.querySelector(".site-footer");
    if (!footer || footer.querySelector("[data-tpj-contact]")) return;

    const contact = document.createElement("div");
    contact.className = "footer-contact";
    contact.dataset.tpjContact = "";
    contact.innerHTML = `
        <a href="mailto:baked@thepastryjunkie.com">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3" y="5" width="18" height="14" rx="2"/>
                <path d="m3 7 9 6 9-6"/>
            </svg>
            <span>baked@thepastryjunkie.com</span>
        </a>
        <a href="tel:+16823738842">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a12 12 0 0 1-6-6l2-2-2-5Z"/>
            </svg>
            <span>(682) 373-8842</span>
        </a>`;

    const bottom = footer.querySelector(".footer-bottom");
    if (bottom) bottom.before(contact);
    else footer.append(contact);
});
/* Draft dessert carts expire 24 hours after their last edit. */
window.TPJCart = (() => {
    const key = "tpj.shop.cart.v1";
    const lifetime = 24 * 60 * 60 * 1000;
    let timer;
    let memory;
    let memoryOnly = false;
    function save(items, closeReason = 'emptied') {
        let prior=memory;
        try { if(!memoryOnly) prior=JSON.parse(localStorage.getItem(key)); } catch {}
        const tracking=window.TPJTraffic;
        const record = { status: "Draft Cart", items, expiresAt: Date.now() + lifetime };
        if(tracking?.enabled && items.length){record.analyticsId=prior?.expiresAt>Date.now()&&typeof prior.analyticsId==='string'?prior.analyticsId:tracking.id();tracking.cart('cart',record.analyticsId);}
        else if(tracking?.enabled&&!items.length&&prior?.analyticsId&&prior.expiresAt>Date.now()&&closeReason!=='expired')tracking.cart(closeReason,prior.analyticsId);
        memory = record;
        try {
            if (items.length) localStorage.setItem(key, JSON.stringify(record));
            else localStorage.removeItem(key);
        } catch { memoryOnly = true; }
        schedule(record);
    }
    function schedule(record) {
        clearTimeout(timer);
        if (record?.items.length) {
            timer = setTimeout(refresh, Math.max(0, record.expiresAt - Date.now()));
        }
    }
    function read() {
        let record = memory;
        try { if (!memoryOnly) record = JSON.parse(localStorage.getItem(key)); }
        catch { /* Fall back to this tab. */ }
        if (!Array.isArray(record?.items) || !record.items.length) return [];
        if (!Number.isFinite(record.expiresAt)) save(record.items);
        else if (record.expiresAt <= Date.now()) { save([],'expired'); return []; }
        else schedule(record);
        return record.items;
    }
    function refresh() {
        const items = read();
        window.dispatchEvent(new CustomEvent("tpj-cart-refresh", {detail: items}));
    }
    window.addEventListener("storage", e => { if (!e.key || e.key === key) refresh(); });
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
    return {read, save};
})();

/* Shared header and saved cart */
(() => {
    const root = new URL("../", document.currentScript.src);
    const url = path => new URL(path, root).href;
    document.addEventListener("DOMContentLoaded", () => {
        const basics = document.getElementById("basicsSiteHeader");
        const header = basics || document.querySelector("header");

        // Give the policy and FAQ pages the full site header.
        if (header && !header.querySelector(".header-inner")) {
            header.className = "site-header";

            header.innerHTML = `
                <div class="header-inner">
                    <button
                        class="mobile-menu-button"
                        id="mobileMenuButton"
                        type="button"
                        aria-label="Open navigation menu"
                        aria-controls="mainNavigation"
                        aria-expanded="false"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <a
                        class="header-logo-link"
                        href="${url("index.html")}"
                        aria-label="The Pastry Junkie homepage"
                    >
                        <img
                            class="header-logo"
                            src="${url(basics ? "images/brand/The Pastry Junkie Primary Wordmark Straight.png" : "images/brand/TPJ-Wordmark-Light1.png")}"
                            alt="The Pastry Junkie"
                        >
                    </a>

                    <nav
                        class="main-navigation"
                        id="mainNavigation"
                        aria-label="Main navigation"
                    >
                        <a href="${url("index.html")}">Home</a>
                        <a href="${url("pages/shop.html")}">Menu</a>
                        <a href="${url("pages/cake-builder.html")}">
                            Custom Cakes
                        </a>
                        <a href="${url("pages/gallery.html")}">Gallery</a>
                        <a href="${url("pages/about.html")}">About</a>
                        <a href="${url("pages/contact.html")}">Contact</a>
                    </nav>

                    <div class="header-actions">
                        <a
                            href="${url("pages/shop.html#cart")}"
                            class="header-icon-button cart-button"
                            aria-label="Shopping cart"
                        >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 7H6"></path>
                                <circle cx="10" cy="20" r="1"></circle>
                                <circle cx="18" cy="20" r="1"></circle>
                            </svg>

                            <span class="cart-count"></span>
                        </a>
                    </div>
                </div>
            `;

            const button = header.querySelector(".mobile-menu-button");
            const nav = header.querySelector(".main-navigation");

            const closeMenu = () => {
                nav.classList.remove("is-open");
                button.classList.remove("is-active");
                button.setAttribute("aria-expanded", "false");
                document.body.classList.remove("menu-open");
            };

            button.addEventListener("click", () => {
                const open = nav.classList.toggle("is-open");

                button.classList.toggle("is-active", open);
                button.setAttribute("aria-expanded", String(open));
                document.body.classList.toggle("menu-open", open);
            });

            nav.querySelectorAll("a").forEach(link => {
                link.addEventListener("click", closeMenu);
            });

            document.addEventListener("keydown", event => {
                if (event.key === "Escape") closeMenu();
            });

            window.addEventListener("resize", () => {
                if (window.innerWidth > 980) closeMenu();
            });
        }

        // Remove the decorative search and account links.
        document.querySelectorAll(
            ".site-header .search-button, .site-header .account-button"
        ).forEach(element => element.remove());

        if (basics) {
            const current = basics.querySelector('a[href$="/cake-builder.html"]');
            current.classList.add("active-nav-link");
            current.setAttribute("aria-current", "page");
        }
        document.querySelectorAll(".site-header .cart-button").forEach(button => {
            if (!button.querySelector(".cart-count")) {
                const badge = document.createElement("span");
                badge.className = "cart-count";
                button.append(badge);
            }
        });

        const isShop = [...document.scripts].some(script =>
            new URL(script.src || location.href)
                .pathname.endsWith("/js/shop/ui.js")
        );

        // The Shop already controls its own cart.
        if (isShop) return;

        let dialog;
        let model;
        let livePrices = false;
        let loading;

        const readCart = window.TPJCart.read;

        function updateCount() {
            const total = readCart().reduce(
                (sum, item) => sum + (Number(item.quantity) || 1),
                0
            );

            document.querySelectorAll(".cart-count").forEach(element => {
                element.textContent = total;
            });
        }

        updateCount();

        window.addEventListener("tpj-cart-refresh", () => {
            updateCount();
            if (dialog?.open) drawCart();
        });

        function loadScript(path, globalName) {
            if (window[globalName]) return Promise.resolve();

            return new Promise((resolve, reject) => {
                const script = document.createElement("script");

                script.src = url(path);
                script.onload = resolve;

                script.onerror = () => {
                    script.remove();
                    reject(new Error("Script unavailable"));
                };

                document.head.append(script);
            });
        }

        function loadCartTools() {
            if (!loading) {
                loading = (async () => {
                    await loadScript("js/delivery.js", "TPJDelivery");

                    await loadScript(
                        "js/shop/catalog.js",
                        "TPJShopCatalog"
                    );

                    await loadScript(
                        "js/shop/model.js",
                        "TPJShopModel"
                    );

                    await loadScript(
                        "js/shop/settings.js",
                        "TPJShopSettings"
                    );
                })().catch(error => {
                    loading = null;
                    throw error;
                });
            }

            return loading;
        }

        function add(parent, tag, text) {
            const element = document.createElement(tag);

            if (text !== undefined) element.textContent = text;

            parent.append(element);
            return element;
        }

        function drawCart() {
            dialog.replaceChildren();

            const close = add(dialog, "button", "Close ×");

            close.type = "button";
            close.className = "tpj-cart-close";
            close.addEventListener("click", () => dialog.close());

            const title = add(dialog, "h2", "Your Dessert Cart");

            title.id = "tpjSiteCartTitle";

            const items = readCart();

            if (!items.length) {
                add(
                    dialog,
                    "p",
                    "Your cart is empty. Ready for something sweet?"
                );
            }

            let subtotal = 0;
            let allPriced = livePrices;

            items.forEach(item => {
                let quoted;

                try {
                    quoted = model?.quote(item);
                } catch {
                    allPriced = false;
                }

                const row = add(dialog, "article");

                row.className = "tpj-cart-item";

                const catalog = window.TPJShopCatalog;

                const fallback = item.category === "half"
                    ? "Half & Half Signature Cake"
                    : catalog?.categories?.[item.category]?.name
                        || "Saved dessert";

                add(row, "h3", quoted?.title || fallback);

                add(
                    row,
                    "p",
                    "Quantity: " + (Number(item.quantity) || 1)
                );

                if (quoted) {
                    const list = add(row, "ul");

                    quoted.details
                        .filter(detail =>
                            !detail.includes("% box discount:")
                        )
                        .forEach(detail => add(list, "li", detail));

                    subtotal += quoted.totalCents;

                    if (livePrices) {
                        add(
                            row,
                            "p",
                            model.money(quoted.totalCents)
                        );
                    }
                } else {
                    const flavor = catalog?.flavors?.[item.flavor];

                    if (flavor) add(row, "p", flavor);

                    add(
                        row,
                        "p",
                        "Open the Cart to review this saved item's details and availability."
                    );
                }

                const remove = add(row, "button", "Remove");

                remove.type = "button";

                remove.setAttribute(
                    "aria-label",
                    "Remove " + (quoted?.title || fallback)
                );

                remove.addEventListener("click", () => {
                    const saved = readCart();

                    const position = saved.findIndex(entry => entry.id === item.id);
                    if (position >= 0) saved.splice(position, 1);

                    try {
                        window.TPJCart.save(saved);

                        updateCount();
                        drawCart();

                        dialog.querySelector(".tpj-cart-close").focus();
                    } catch {
                        add(
                            row,
                            "p",
                            "Your browser could not save this change. Please try again."
                        );
                    }
                });
            });

            if (items.length) {
                if (allPriced) {
                    add(
                        dialog,
                        "p",
                        "Product subtotal: " + model.money(subtotal)
                    );
                }

                add(
                    dialog,
                    "p",
                    "Final pricing, availability and pickup or delivery are reviewed in the Dessert Menu."
                );
            }

            const shop = add(
                dialog,
                "a",
                items.length
                    ? "Edit cart or continue your order"
                    : "Browse desserts"
            );

            shop.className = "tpj-cart-continue";

            shop.href = url(
                items.length
                    ? "pages/shop.html#cart"
                    : "pages/shop.html"
            );
        }

        document.querySelectorAll(".cart-button").forEach(button => {
            button.addEventListener("click", async event => {
                event.preventDefault();

                if (!dialog) {
                    dialog = document.createElement("dialog");
                    dialog.id = "tpjSiteCart";

                    dialog.setAttribute(
                        "aria-labelledby",
                        "tpjSiteCartTitle"
                    );

                    document.body.append(dialog);
                }

                drawCart();

                if (!dialog.open) dialog.showModal();

                try {
                    await loadCartTools();

                    model = window.TPJShopModel;
                    livePrices = false;

                    try {
                        const response = await fetch(
                            window.TPJShopSettings.apiBase
                                .replace(/\/$/, "")
                                + "/api/shop/availability",
                            { cache: "no-store" }
                        );

                        if (response.ok) {
                            const availability = await response.json();

                            if (availability.catalog) {
                                model = model.withCatalog(
                                    availability.catalog
                                );
                            }

                            livePrices = true;
                        }
                    } catch {
                        // Saved items remain visible offline.
                    }
                } catch {
                    // Keep the saved cart visible if loading fails.
                }

                if (dialog.open) drawCart();
            });
        });
    });
})();