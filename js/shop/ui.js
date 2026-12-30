/* THE PASTRY JUNKIE — SHOP INTERFACE */
(function () {
"use strict";

let C = window.TPJShopCatalog;
let M = window.TPJShopModel;
const D = window.TPJDelivery;

const API = (
    window.TPJShopSettings?.apiBase || ""
).replace(/\/$/, "");



const $ = (selector, root = document) =>
    root.querySelector(selector);

const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];

const esc = value =>
    String(value ?? "").replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character])
    );

const clone = value =>
    JSON.parse(JSON.stringify(value));

const uid = () => crypto.randomUUID();

let cart = window.TPJCart.read();

let availability = {
    revision: 0,
    disabled: [],
    blockedDates: []
};

let online = false;
let clockOffset = 0;
let config = null;
let editing = null;
let returnFocus = null;
let requestKey = null;
let requestBody = null;
const cards=window.TPJShopCards.create(document,{catalog:C,model:M,availability,apiBase:API,collection:()=>new URLSearchParams(location.search).get('collection'),now:()=>now(),openProduct:(...a)=>openProduct(...a),openCustomProduct:(...a)=>openCustomProduct(...a)});


/* =====================================================
   SAVED CART
===================================================== */

function persist(closeReason) {
    window.TPJCart.save(cart,closeReason);
    requestKey = null;
    requestBody = null;

    updateCount();
}

function updateCount() {
    $$(".cart-count").forEach(element => {
        element.textContent = cart.reduce(
            (total, item) =>
                total + (Number(item.quantity) || 1),
            0
        );
    });
}


/* =====================================================
   AVAILABILITY CONNECTION
===================================================== */

async function refreshAvailability() {
    try {
        const response = await fetch(
            API + "/api/shop/availability",
            {
                cache: "no-store"
            }
        );

        if (!response.ok) {
            throw new Error();
        }

        availability = await response.json();
        if(availability.catalog){C=availability.catalog;M=window.TPJShopModel.withCatalog(C);}

        if (
            !Number.isInteger(
                availability.revision
            )
        ) {
            throw new Error();
        }

        online = true;

        clockOffset =
            Date.parse(
                availability.serverTime
            ) - Date.now();

        refreshCards();

        return true;
    } catch {
        online = false;
        return false;
    }
}

const now = () =>
    new Date(
        Date.now() + clockOffset
    );

function isCardAvailable(category,flavor){return cards.isCardAvailable(category,flavor);}
function refreshCards(){cards.set(C,M,availability);cards.refresh();document.dispatchEvent(new Event("tpj-content-rendered"));}

/* =====================================================
   SHARED PRODUCT / CART DIALOG

   Appended outside the existing scaled Shop main.
===================================================== */

const dialog =
    document.createElement("dialog");

dialog.className = "shop-dialog";

dialog.setAttribute(
    "aria-labelledby",
    "shopDialogTitle"
);

document.body.append(dialog);

function openDialog(title, content) {
    window.TPJProductDesign.clear(dialog);
        dialog.classList.remove(
    "shop-product-dialog",
    "tpj-tray-dialog",
    "shop-checkout-dialog"
);
    if (!dialog.open) {
        returnFocus =
            document.activeElement;

        dialog.showModal();
    }

    dialog.innerHTML = `
        <div class="shop-dialog-header">
            <h2 id="shopDialogTitle">
                ${esc(title)}
            </h2>

            <button
                class="shop-close"
                type="button"
                aria-label="Close"
            >×</button>
        </div>

        <div class="shop-dialog-content">
            ${content}
        </div>
    `;

    $(".shop-close", dialog).onclick =
        () => dialog.close();

    dialog.scrollTop = 0;

    $(".shop-close", dialog).focus({
        preventScroll: true
    });
}

dialog.addEventListener(
    "close",
    () => {
        config = null;
        editing = null;

        returnFocus?.focus?.();
    }
);

function safeQuote(item) {
    try {
        return M.quote(
            item,
            availability
        );
    } catch {
        return null;
    }
}

function presentationFor(category,flavor){return cards.presentationFor(category,flavor);}
function presentationImage(path){return cards.presentationImage(path);}
function imageFor(category, flavor) {
    const override=presentationFor(category,flavor).image;if(override)return presentationImage(override);
    const card = $(
        `[data-shop-category="${category}"][data-shop-flavor="${flavor}"]`
    ) || $(`[data-catalog-key="product:${category}:${flavor}"]`);

    const image = $(
        "img",
        card ||
            document.createElement("div")
    );

    return image?.getAttribute("src") || C.newCakeAssets?.[category==='half'?'half':flavor] || null;
}

function displayName(category,flavor){return cards.displayName(category,flavor);}
function radioOptions(
    name,
    entries,
    selected
) {
    return `
        <div class="shop-choice-grid">
            ${entries.map(
                ([value, text]) => `
                    <label class="shop-choice">
                        <input
                            type="radio"
                            name="${name}"
                            value="${esc(value)}"
                            ${
                                String(selected) ===
                                String(value)
                                    ? "checked"
                                    : ""
                            }
                        >
                        ${esc(text)}
                    </label>
                `
            ).join("")}
        </div>
    `;
}

function selectOptions(
    entries,
    selected,
    disabled = () => false
) {
    return (
        '<option value="">Choose…</option>' +

        entries.map(([value, text]) => `
            <option
                value="${esc(value)}"
                ${
                    value === selected
                        ? "selected"
                        : ""
                }
                ${
                    disabled(value)
                        ? "disabled"
                        : ""
                }
            >
                ${esc(text)}${
                    disabled(value)
                        ? " — Unavailable"
                        : ""
                }
            </option>
        `).join("")
    );
}


/* =====================================================
   OPEN PRODUCT FROM ITS EXISTING IMAGE CARD
===================================================== */

function openProduct(
    category,
    flavor,
    item = null
) {
    if(category==='custom'){openCustomProduct(item?.product||flavor,item);return;}
    config = item
        ? clone(item)
        : {
            category,
            flavor,
            quantity: 1,
            size: null,
            layers: null,
            mix: {},
            pieces: [],
            one: "",
            two: ""
        };

    if(category==='half'){config.flavor=item?.halfId||flavor||'half';if(config.flavor!=='half')config.halfId=config.flavor;else delete config.halfId;}
    editing = item?.id || null;

    if (
        category === "chocolate" &&
        !config.flavor
    ) {
        config.flavor = flavor;
    }

    renderProduct();

    const revision =
        availability.revision;

    refreshAvailability().then(() => {
        if (!config) {
            return;
        }

        if (
            availability.revision !==
            revision
        ) {
            renderProduct();
        } else {
            updateProductTotal();
        }
    });
}


/* =====================================================
   PRODUCT PANEL CONTENT
===================================================== */
function productDescription(category,flavor,popup=false){return cards.productDescription(category,flavor,popup);}
function shoppingBagIcon(){return cards.shoppingBagIcon();}
function cheesecakeDrizzle(position) {
    const top = position === "top";

    const file = top
        ? "white-drip-03.png"
        : "white-drip-05.png";

    const path =
        "../images/Shop/Chocolate%20Drip/" + file;

const viewBox = top
    ? "28 155 1996 445"
    : "27 175 1726 621";

    const width = top ? 2048 : 1774;
    const height = top ? 682 : 887;

    return Array.from(
        { length: top ? 4 : 6 },

        () => `
            <svg
                class="shop-icing"
                viewBox="${viewBox}"
                aria-hidden="true"
                focusable="false"
            >
                <image
                    href="${path}"
                    x="0"
                    y="0"
                    width="${width}"
                    height="${height}"
                />
            </svg>
        `
    ).join("");
}

function popupImageFor(category, flavor) {
    const source = imageFor(category, flavor);
    if(presentationFor(category,flavor).image)return source;

    if (
        !source ||
        !["cupcakes", "jars", "apples"].includes(category)
    ) {
        return source;
    }

    const url = new URL(source, document.baseURI);
    if (!url.pathname.includes("/images/")) return source;
    const slash = url.pathname.lastIndexOf("/");

    let filename = decodeURIComponent(
        url.pathname.slice(slash + 1)
    );

filename = filename.replace(
    /\.(webp|png|jpe?g)$/i,
    ".webp"
);

    if (!filename.startsWith("1")) {
        filename = "1" + filename;
    }

    url.pathname =
        url.pathname.slice(0, slash + 1) +
        encodeURIComponent(filename);

    url.search = "";
    url.hash = "";

    return url.href;
}

function renderDessertAbout() {
    const root = $("#shopAboutContent", dialog);

    if (!root || !config) {
        return;
    }

    const P = window.TPJShopProductInfo;

if (!P?.care || typeof P.combine !== "function") {
    root.innerHTML = `
        <p>
            Please contact The Pastry Junkie for storage
            and allergen information before ordering.
        </p>
    `;

    return;
}
    const x = config;

    const category = x.category === "half"
        ? "cakes"
        : x.category;

    let selected;

    if (x.category === "half") {
        selected = [x.one, x.two].filter(Boolean);

    } else if (
        ["cupcakes", "jars", "apples"].includes(x.category) &&
        x.mixing
    ) {
        selected = Object.keys(x.mix || {}).filter(
            id => Number(x.mix[id]) > 0
        );

    } else if (
        x.category === "chocolate" &&
        x.mixing
    ) {
        selected = (x.pieces || [])
            .map(piece => piece.type)
            .filter(Boolean);

    } else {
        selected = [x.flavor];
    }

    selected = [...new Set(selected)].filter(
        id => P.care[category]?.[id]
    );

    const name = id => {
        if (category === "cakes") {
            return M.cakeName(id);
        }

        if (category === "chocolate") {
            return C.chocolate.treats[id].name;
        }

        return M.productName(category,id);
    };

    const allergenLabels = ids =>
        ids.map(id => P.labels[id] || id).join(", ");

    const combined = P.resolve(x, availability.profiles || {});

    const storage = selected.map(id => `
        <div class="shop-care-item">
            ${
                selected.length > 1 ||
                x.category === "half"
                    ? `<h4>${esc(name(id))}</h4>`
                    : ""
            }

            <p>
                <strong>Storage:</strong>
                ${esc(P.care[category][id].storage)}
            </p>
        </div>
    `).join("");

    const build = x.category === "cakes" ? `
        <p><strong>Signature finish:</strong></p>

        <ul>
            ${
                (C.builds[x.flavor] || []).map(
                    text => `<li>${esc(text)}</li>`
                ).join("")
            }
        </ul>

        <p>
            For custom designs, use the
            <a href="cake-builder.html">Cake Builder</a>.
        </p>
    ` : "";

    const refrigeration =
        x.category === "chocolate" &&
        selected.includes("strawberry") &&
        selected.length > 1

            ? `
                <p>
                    <strong>Mixed-box storage:</strong>
                    Keep a box containing fresh strawberries
                    refrigerated. The cool, dry storage
                    instructions for other treat types apply
                    when those treats are stored separately.
                </p>
            `
            : "";

    root.innerHTML = `
        ${
            selected.length
                ? storage
                : `
                    <p>
                        Choose your flavors or treat types
                        to see their storage and allergen
                        information.
                    </p>
                `
        }

        ${
            x.category === "half" && selected.length < 2
                ? `
                    <p>
                        Choose both flavors to see the complete
                        combined allergen information.
                    </p>
                `
                : ""
        }

        ${refrigeration}
        ${build}

        ${
            combined.contains.length
                ? `
                    <p>
                        <strong>
                            ${
                                x.category === "chocolate"
                                    ? "Base Allergens"
                                    : "Allergens"
                            }:
                        </strong>

                        Contains
                        ${esc(
                            allergenLabels(combined.contains)
                        )}.
                    </p>
                `
                : ""
        }

        ${
            combined.mayContain.length
                ? `
                    <p>
                        May contain
                        ${esc(
                            allergenLabels(combined.mayContain)
                        )}.
                    </p>
                `
                : ""
        }

        ${
            combined.notes.map(
                note => `<p>${esc(note)}</p>`
            ).join("")
        }

        ${
            combined.missing.length
                ? `
                    <p>
                        <strong>Ingredient information:</strong>
                        ${esc(combined.missing.length ? 'Ingredient information needs review for: '+combined.missing.join(', ')+'. Please contact us before ordering.' : '')}
                    </p>
                `
                : ""
        }


    `;
    const nutritionKeys=x.category==='half'?[x.halfId||'half']:x.category==='chocolate'?[...new Set((x.pieces||[]).map(p=>p.type).filter(Boolean))]:['cupcakes','jars','apples'].includes(x.category)?Object.keys(x.mix||{}).filter(id=>Number(x.mix[id])>0):[x.flavor];
    for(const id of nutritionKeys){const info=presentationFor(x.category,id).nutrition;if(!info)continue;const content=window.TPJItemNutrition?.display(info);if(content){const heading=document.createElement('h4');heading.textContent=displayName(x.category,id)||id;root.append(heading,content);}}
}

function customerDetails(item) {
    return item.details.filter(
        detail =>
            !detail.includes("% box discount:")
    );
}
function chocolatePieceArt(id,piece){return cards.chocolatePieceArt(id,piece);}
function renderDesktopTray() {
    const compactTray = !matchMedia(
        '(min-width: 1200px) and (hover: hover) and (pointer: fine)'
    ).matches;

    const x = config;
    const category = x.category;

    const pack = [
        'cupcakes', 'jars', 'apples'
    ].includes(category);

    const treats = category === 'chocolate';
    const cake = category === 'cakes' || category === 'half';

    if (!pack && !treats && !cake) return false;

    const body = $('.shop-dialog-content', dialog);
    const about = $('.shop-about', body);
    const add = $('#shopAdd', body);
    const error = $('#shopConfigError', body);
    const drip = $('.shop-drizzle-top', body);

    const host = document.createElement('div');
    host.className = 'tpj-tray-builder';

    dialog.classList.add('tpj-tray-dialog');
    dialog.dataset.trayKind = cake
    ? 'cake'
    : treats
        ? 'treats'
        : 'pack';
    body.replaceChildren(host);

    const copy = value => JSON.parse(JSON.stringify(value));

    const blank = () => ({
        type: '',
        base: '',
        topping: ''
    });

    const complete = piece => Boolean(
        piece &&
        C.chocolate.treats[piece.type] &&
        C.chocolate.bases[piece.base] &&
        C.chocolate.toppings[piece.topping]
    );

    const enabled = key => M.enabled(availability, key);

    const allowed = id => treats
        ? enabled('category:chocolate') &&
          enabled('treat:' + id)
        : M.available(category, id, availability);

    const label = id => treats
        ? C.chocolate.treats[id]?.name || ''
        : M.productName(category==='half'?'cakes':category,id) || '';

    const ids = treats
        ? Object.keys(C.chocolate.treats)
        : C.categories[
            category === 'half' ? 'cakes' : category
        ].flavors;

    const prices = treats
        ? C.chocolate.discounts
        : category === 'half'
            ? C.half.prices
            : C.categories[category].prices;
    function starterItem() {
        if (!ids.includes(x.flavor) || !allowed(x.flavor)) {
            return treats ? blank() : null;
        }

        if (!treats) return x.flavor;

        return enabled('base:white') &&
            enabled('topping:none') &&
            enabled('flavor:none')
            ? { type: x.flavor, base: 'white', topping: 'none' }
            : blank();
    }

    function isStarter(item) {
        return treats
            ? item?.type === x.flavor &&
                item?.base === 'white' &&
                item?.topping === 'none'
            : item === x.flavor;
    }
    const name = pack || treats ? 'Build Your Box' : category === 'half' ? displayName('half',x.halfId||'half') : 'Signature Cake';

    $('#shopDialogTitle', dialog).textContent = name;

    let selected = null;
    let draft = null;
    let message = '';
    let slots = [];

    if (pack) {
        const counts = {};
        const saved = x.traySlots;

        if (Array.isArray(saved)) {
            saved.filter(Boolean).forEach(id => {
                counts[id] = (counts[id] || 0) + 1;
            });
        }

        const same = (
            Array.isArray(saved) &&
            saved.length === Number(x.size) &&
            saved.every(id => id === null || ids.includes(id)) &&
            ids.every(id =>
                (counts[id] || 0) === Number(x.mix?.[id] || 0)
            )
        );

        slots = same
            ? saved.slice()
            : ids.flatMap(id =>
                Array(Number(x.mix?.[id] || 0)).fill(id)
            );

        while (slots.length < Number(x.size || 0)) {
            slots.push(null);
        }

        x.mixing = true;
    }

    if (treats) {
        x.pieces = x.pieces || [];
        x.mixing = true;
    }

    function sync() {
        if (!pack) return;

        x.mix = {};

        slots.filter(Boolean).forEach(id => {
            x.mix[id] = (x.mix[id] || 0) + 1;
        });

        x.traySlots = slots.slice();
    }

function art(cat, id, piece = null) {
    if (cat === 'chocolate') {
        const image = chocolatePieceArt(id, piece);
        if (!image) return '<span class="tpj-art-fallback">Choose a treat</span>';
const {src} = image;

        return `
            <img
                src="${esc(src)}"
                alt=""
                loading="lazy"
            >

        `;
    }

    const src = popupImageFor(cat, id) || imageFor(cat, id);

    if (src) {
        return `
            <img
                src="${esc(src)}"
                alt=""
                loading="lazy"
            >
        `;
    }

    const fallback = cat === 'half'
        ? 'Half & Half'
        : cat === 'cakes'
            ? M.cakeName(id)
            : label(id);

    return `
        <span class="tpj-art-fallback">
            ${esc(fallback)}
        </span>
    `;
}

    function choice(action, value, text, active, disabled = false) {
        return `
            <button
                type="button"
                data-action="${action}"
                data-value="${esc(value)}"
                aria-pressed="${Boolean(active)}"
                ${disabled ? 'disabled' : ''}
            >${esc(text)}</button>
        `;
    }

    function select(field, title, entries, value, unavailable) {
        return `
            <label class="tpj-tray-field">
                ${esc(title)}

                <select data-field="${field}">
                    <option value="">Choose…</option>

                    ${entries.map(([id, text]) => `
                        <option
                            value="${esc(id)}"
                            ${id === value ? 'selected' : ''}
                            ${unavailable(id) ? 'disabled' : ''}
                        >
                            ${esc(text)}
                            ${unavailable(id) ? ' — Unavailable' : ''}
                        </option>
                    `).join('')}
                </select>
            </label>
        `;
    }

    function editor() {
if (selected === null) {
    return '';
}

        return `
            <section class="tpj-piece-editor">
                <h3>Treat #${selected + 1}</h3>
                <div class="tpj-piece-preview">
    ${draft.type
        ? art('chocolate', draft.type, draft)
        : ''
    }
</div>

<p>
    You can change just the chocolate, just the topping, or both.
    To keep the same treat, leave Treat type as it is.
    When you're done, select Save this spot.
</p>

                ${select(
                    'type',
                    'Treat type',
                    Object.entries(C.chocolate.treats).map(
                        ([id, item]) => [id, item.name]
                    ),
                    draft.type,
                    id => !allowed(id)
                )}

                ${select(
                    'base',
                    'Chocolate',
                    Object.entries(C.chocolate.bases),
                    draft.base,
                    id => !enabled('base:' + id)
                )}

                ${select(
                    'topping',
                    'Topping',
                    Object.entries(C.chocolate.toppings),
                    draft.topping,
                    id =>
                        !enabled('topping:' + id) ||
                        !enabled('flavor:' + id)
                )}

                <button
                    class="tpj-tray-save"
                    type="button"
                    data-action="save"
                >Save this spot</button>

                <button
                    type="button"
                    data-action="cancel"
                >Cancel editing</button>
            </section>
        `;
    }
function sizeButtons() {
    return `
        <div
            class="tpj-tray-sizes"
            role="group"
            aria-label="${cake ? 'Cake layers' : 'Pack size'}"
        >
            ${Object.keys(prices).map(number =>
                choice(
                    'size',
                    number,
                    number + (cake ? ' layers' : ''),
                    Number(cake ? x.layers : x.size) ===
                        Number(number)
                )
            ).join('')}
        </div>
    `;
}
    function draw(focus = '') {
        sync();

        const items = treats ? x.pieces : slots;

        const count = pack
            ? slots.filter(Boolean).length
            : treats
                ? x.pieces.filter(complete).length
                : 0;

        let main = '';

        if (cake) {
            const options = C.categories.cakes.flavors.map(
                id => [id, M.cakeName(id)]
            );

            main = `
                <div class="tpj-cake-choices">
                    <figure>
                        ${art(category, x.flavor)}

${category === 'half' ? '<figcaption>Example appearance.</figcaption>' : ''}
                    </figure>

<div>
    ${sizeButtons()}

    ${category === 'half'
                            ? select(
                                'one',
                                'Flavor one',
                                options,
                                x.one,
                                id => !M.available(
                                    'cakes', id, availability
                                )
                            ) + select(
                                'two',
                                'Flavor two',
                                options,
                                x.two,
                                id =>
                                    id === x.one ||
                                    !M.available(
                                        'cakes', id, availability
                                    )
                            )
: `
                                <div class="tpj-fixed-cake-flavor">
                                    <span>Cake flavor</span>
                                    <strong>${esc(M.cakeName(x.flavor))}</strong>
                                </div>
                            `
                        }

                        <p class="tpj-tray-hint">
                            6-inch round.
                            ${category === 'half'
                                ? 'Every layer is split evenly between two different flavors.'
                                : 'Flavor-matched Signature design.'
                            }
                        </p>
                    </div>
                </div>
            `;
        } else {
            const columns = x.size;

            const tray = !x.size
                ? `
                    <img
    src="../images/Shop/Boxes/white-bakery-box-open.png"
    alt="Empty open bakery box"
    style="display:block;width:min(420px,85%);height:auto;margin:24px auto;"
>
                `
                : `
                    <div class="tpj-box-scroll" tabindex="0" aria-label="Your box — scroll to see all spots"><div
                        class="tpj-tray-slots tpj-real-box ${
                            treats ? 'tpj-treat-slots' : ''
                        }"
                        style="--tray-columns:${columns}"
                    >
                        ${items.map((item, index) => {
                            const filled = treats
                                ? complete(item)
                                : Boolean(item);

                            const title = filled
                                ? treats
                                    ? [
                                        label(item.type),
                                        C.chocolate.bases[item.base],
                                        C.chocolate.toppings[item.topping]
                                    ].join(' · ')
                                    : label(item)
                                : 'Choose a flavor';

                            return `
                                <div
                                    class="tpj-tray-slot ${
                                        selected === index
                                            ? 'is-active'
                                            : ''
                                    }"
                                    data-slot="${index}"
                                >
                                    <button
                                        class="tpj-slot-open"
                                        type="button"
                                        data-action="slot"
                                        data-value="${index}"
                                        aria-label="Spot ${index + 1}: ${
                                            esc(
                                                filled
                                                    ? title
                                                    : treats
                                                        ? 'Choose a treat'
                                                        : title
                                            )
                                        }"
                                    >
                                        <span class="tpj-slot-number">
                                            ${index + 1}
                                        </span>

                                        ${filled
? art(
    category,
    treats ? item.type : item,
    treats ? item : null
)
                                            : `
                                                <span class="tpj-slot-plus">
                                                    +
                                                </span>
                                            `
                                        }

                                        <span>
                                            ${esc(
                                                filled
                                                    ? title
                                                    : treats
                                                        ? 'Choose a treat'
                                                        : title
                                            )}
                                        </span>
                                    </button>

                                    ${filled ? `
                                        <button
                                            class="tpj-slot-remove"
                                            type="button"
                                            data-action="remove"
                                            data-value="${index}"
                                            aria-label="Remove ${
                                                esc(title)
                                            } from spot ${index + 1}"
                                        >×</button>
                                    ` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div></div>
                `;

            const treatPlural = {
                pretzel: 'pretzels',
                oreo: 'Oreos',
                strawberry: 'strawberries',
                rice: 'Rice Krispie treats'
            }[x.flavor] || 'treats';

            const hint = !x.size
                ? 'Choose a box size to get started.'
                : treats
                    ? complete(starterItem())
                        ? 'Your box starts with white chocolate ' + treatPlural +
                           ' with no topping. Tap any treat in the box to change just its chocolate or topping. You can also swap it for a different treat.'
                        : 'Tap a spot, then use the options below to choose its treat, chocolate, or topping.'
                    : starterItem()
                        ? 'Your box starts with the flavor you picked. Tap any ' +
                            C.categories[category].singular + ' in the box to swap its flavor.'
                        : 'Tap a spot and choose an available flavor.';

            const palette = `
                <section class="tpj-tray-palette">
                    <h3>Mix &amp; match</h3>
                    <p>${esc(hint)}</p>

<div
    class="tpj-tray-picks ${
        category === 'jars'
            ? 'tpj-jar-picks'
            : category === 'apples'
                ? 'tpj-apple-picks'
                : ''
    }"
    style="--pick-columns:${treats ? 4 : 5}"
>
                        ${ids.map(id => `
                            <button
                                type="button"
                                class="tpj-tray-pick"
                                draggable="${
                                Boolean(!compactTray && x.size && allowed(id))    
                                }"
                                data-action="pick"
                                data-value="${id}"
                                ${!x.size || !allowed(id)
                                    ? 'disabled'
                                    : ''
                                }
                            >
                                ${art(category, id)}

                                <span>
                                    ${esc(label(id))}
                                    ${allowed(id)
                                        ? ''
                                        : ' — Unavailable'
                                    }
                                </span>
                            </button>
                        `).join('')}
                    </div>
                </section>
            `;

            main = `
                <p
                    class="tpj-tray-count"
                    id="${
                        treats
                            ? 'shopChocolateCount'
                            : 'shopPackCount'
                    }"
                    aria-live="polite"
                >
                    ${count} of ${x.size || '—'} selected
                </p>

                <div class="${
                    treats
                        ? 'tpj-treat-layout'
                        : 'tpj-pack-layout'
                }">
                    <div>${tray}${palette}</div>
                    ${treats ? editor() : ''}
                </div>
            `;
        }

        host.innerHTML = `
<header class="tpj-tray-heading">
    <div>
        <p>THE PASTRY JUNKIE</p>
        <h2>${esc(name)}</h2>
    </div>

    ${cake ? '' : sizeButtons()}
</header>

            <p
                class="tpj-tray-message"
                role="status"
                aria-live="polite"
            >${esc(message)}</p>

            ${main}

            <div id="shopConfigurableModifiers" class="tpj-tray-modifiers"></div>
            <div class="tpj-tray-about"></div>

            <footer class="tpj-tray-footer">
                <div class="tpj-tray-errors"></div>
                <div class="tpj-tray-add"></div>
            </footer>
        `;

        if (drip) host.prepend(drip);
        if (about) $('.tpj-tray-about', host).append(about);

        $('.tpj-tray-errors', host).append(error);
        $('.tpj-tray-add', host).append(add);

        add.className = 'shop-button tpj-tray-add-button';

        add.innerHTML = `
            ${editing ? 'Save Changes' : 'Add to Cart'} ·
            <span id="shopLivePrice"></span>
        `;

        updateProductTotal();
        const originalFlavor=x.flavor||x.halfId||'half',styleKey=category==='chocolate'?'treat:'+originalFlavor:category==='half'?'product:cakes:'+(x.halfId||'half'):'product:'+category+':'+originalFlavor;
        window.TPJProductDesign.apply(dialog,C,'popup',styleKey,presentationFor(category,originalFlavor).category||(category==='half'?'cakes':category),'menu',window.TPJProductDesign.campaignFor(availability,category,x.layers||x.size||undefined));

        if (treats && selected !== null) {
            add.disabled = true;
            error.textContent =
                'Save or cancel the open treat before adding your box.';
        }

        if (focus) {
            const target = [
                ...host.querySelectorAll(
                    '[data-action], [data-field]'
                )
            ].find(element =>
                `${
                    element.dataset.action || 'field'
                }:${
                    element.dataset.value ||
                    element.dataset.field ||
                    ''
                }` === focus
            );

            (
                target ||
                host.querySelector(
                    '[data-action="slot"], [data-action="size"]'
                )
            )?.focus({ preventScroll: true });
        }
    }

    function editSpot(index, type) {
        if (
            selected !== null &&
            selected !== index &&
            JSON.stringify(draft) !==
                JSON.stringify(x.pieces[selected])
        ) {
            message =
                'Save or cancel your current treat before opening another spot.';

            draw('save:');
            return;
        }

        selected = index;
        draft = copy(x.pieces[index] || blank());

        if (type) draft.type = type;

        draw(treats ? 'field:type' : '');
                if (compactTray && treats) {
            $('.tpj-piece-editor', host)?.scrollIntoView({
                block: 'nearest',
                behavior: 'smooth'
            });
        }
    }

    function pick(id, target = null) {
        if (
            !x.size ||
            !ids.includes(id) ||
            !allowed(id)
        ) return;

        const items = treats ? x.pieces : slots;

        const index = target ??
            selected ??
            items.findIndex(item =>
                treats ? !complete(item) : !item
            );

        if (index < 0 || index >= Number(x.size)) {
            message =
                'Your box is full. Remove an item or select a spot to edit.';

            draw('pick:' + id);
            return;
        }

        if (treats) return editSpot(index, id);

        slots[index] = id;
        selected = null;

        message =
            label(id) + ' added to spot ' + (index + 1) + '.';

        draw('pick:' + id);
    }

    host.onclick = event => {
        const button = event.target.closest('[data-action]');

        if (!button || button.disabled) return;

        const action = button.dataset.action;
        const value = button.dataset.value;

        message = '';

        if (action === 'size') {
            const number = Number(value);

            if (cake) {
                x.layers = number;
            } else if (number !== Number(x.size)) {
                if (
                    treats &&
                    selected !== null &&
                    JSON.stringify(draft) !==
                        JSON.stringify(x.pieces[selected])
                ) {
                    message =
                        'Save or cancel the open treat before changing pack size.';

                    draw('save:');
                    return;
                }

                let kept = (treats ? x.pieces : slots).slice();

                if (kept.length > number) {
                    kept = kept.filter(item => treats
                        ? Boolean(item?.type || item?.base || item?.topping)
                        : Boolean(item));

                    let overflow = kept.length - number;
                    kept = kept.filter(item => {
                        if (overflow > 0 && isStarter(item)) {
                            overflow--;
                            return false;
                        }
                        return true;
                    });

                    if (kept.length > number) {
                        message = 'Remove ' + (kept.length - number) +
                            ' customized item(s) before choosing this smaller pack.';
                        draw('size:' + value);
                        return;
                    }
                }

                x.size = number;

                const resized = Array.from({ length: number }, (_, index) =>
                    index < kept.length ? kept[index] : starterItem()
                );

                if (treats) {
                    x.pieces = resized;
                } else {
                    slots = resized;
                }

                selected = null;
                draft = null;
            }
        } else if (action === 'pick') {
            return pick(value);
        } else if (action === 'slot') {
            if (treats) return editSpot(Number(value));

            selected = Number(value);

            message =
                'Choose a flavor for spot ' +
                (selected + 1) +
                '.';
        } else if (action === 'remove') {
            if (treats) {
                x.pieces[Number(value)] = blank();
            } else {
                slots[Number(value)] = null;
            }

            selected = null;
            draft = null;

            message =
                'Spot ' + (Number(value) + 1) + ' cleared.';
        } else if (action === 'cancel') {
            selected = null;
            draft = null;
        } else if (action === 'save') {
            if (
                !complete(draft) ||
                !allowed(draft.type) ||
                !enabled('base:' + draft.base) ||
                !enabled('topping:' + draft.topping) ||
                !enabled('flavor:' + draft.topping)
            ) {
                message =
                    'Choose an available treat type, chocolate, and topping.';

                draw('field:type');
                return;
            }

            x.pieces[selected] = copy(draft);

            message =
                'Treat #' + (selected + 1) + ' saved.';

            selected = null;
            draft = null;
        }

        draw(action + ':' + (value || ''));

        if (action === 'slot' && pack) {
            $('.tpj-tray-pick:not(:disabled)', host)
                ?.focus({ preventScroll: true });
        }
    };

    host.onchange = event => {
        const field = event.target.dataset.field;

        if (!field) return;

if (treats) {
    draft[field] = event.target.value;

    const preview = $('.tpj-piece-preview', host);

    if (preview) {
        preview.innerHTML = draft.type
            ? art('chocolate', draft.type, draft)
            : '';
    }

    return;
}

        x[field] = event.target.value;

        if (field === 'one' && x.one === x.two) {
            x.two = '';
        }

        draw('field:' + field);
    };

    host.ondragstart = event => {
        const item = event.target.closest('.tpj-tray-pick');

        if (!item || item.disabled) {
            event.preventDefault();
            return;
        }

        event.dataTransfer.setData(
            'application/x-tpj-dessert',
            category + ':' + item.dataset.value
        );

        event.dataTransfer.effectAllowed = 'copy';
    };

    host.ondragover = event => {
        const slot = event.target.closest('[data-slot]');

        if (
            slot &&
            [...event.dataTransfer.types].includes(
                'application/x-tpj-dessert'
            )
        ) {
            event.preventDefault();
            event.dataTransfer.dropEffect = 'copy';
        }
    };

    host.ondrop = event => {
        const slot = event.target.closest('[data-slot]');

        if (!slot) return;

        event.preventDefault();

        const [cat, id] = event.dataTransfer.getData(
            'application/x-tpj-dessert'
        ).split(':');

        if (cat !== category || !ids.includes(id)) return;

        const index = Number(slot.dataset.slot);

        const filled = treats
            ? complete(x.pieces[index])
            : Boolean(slots[index]);

        if (filled) {
            message =
                'That spot is filled. Click it to edit, or remove its item first.';

            draw('slot:' + index);
            return;
        }

        pick(id, index);
    };

    host.addEventListener('error', event => {
        if (event.target.tagName === 'IMG') {
            event.target.hidden = true;
        }
    }, true);

    draw();
    return true;
}

matchMedia(
    '(min-width: 1200px) and (hover: hover) and (pointer: fine)'
).addEventListener('change', () => {
    if (
        config &&
        dialog.open &&
        dialog.classList.contains('shop-product-dialog')
    ) {
        renderProduct();
    }
});
function renderProduct() {
    const x = config;
    const category = x.category;
    const flavor = x.flavor;

    const source = popupImageFor(category, flavor);
    const name = displayName(category, flavor);

    const splitDetails = category === "half" ? `
        <div class="shop-split-explanation">
            <p>
                This is a true split cake. Every layer is
                half Flavor One and half Flavor Two, so your
                two flavors run through the entire cake
                from top to bottom.
            </p>
        </div>
    ` : "";

    openDialog(name, `
        <div class="shop-drizzle-top">
            ${cheesecakeDrizzle("top")}
        </div>

        <div class="shop-product-layout">
            <div class="shop-product-visual ${
                source ? "" : "shop-no-image"
            }">
                ${
                    source
                        ? `
                            <img
                                src="${esc(source)}"
                                alt="${esc(name)}"
                            >
                        `
                        : ""
                }
            </div>

            <div class="shop-product-panel">
                <div class="shop-product-intro">
                    <h3 class="shop-product-name">
                        ${esc(name)}
                    </h3>

                    <p>
                        ${esc(
                            productDescription(
                                category,
                                flavor,
                                true
                            )
                        )}
                    </p>
                </div>

                ${splitDetails}

                <div id="shopProductOptions"></div><div id="shopConfigurableModifiers"></div>

                <div class="shop-product-information">
                    <details class="shop-about">
                        <summary>About this dessert</summary>

                        <div id="shopAboutContent"></div>
                    </details>
                </div>
            </div>
        </div>

        <div class="shop-dialog-footer shop-product-footer">
            <div
                class="shop-error"
                id="shopConfigError"
                role="status"
                aria-live="polite"
            ></div>

            <button
                type="button"
                class="shop-button shop-add-dessert"
                id="shopAdd"
            >
                <span class="shop-button-drizzle">
                    ${cheesecakeDrizzle("button")}
                </span>

                <span class="shop-add-content">
                    <span>
                        ${editing ? "Save Changes" : "Add to Cart"}
                        <span aria-hidden="true"> · </span>
                        <strong id="shopLivePrice"></strong>
                    </span>

                    <span aria-hidden="true">›</span>
                </span>
            </button>
        </div>
    `);

    dialog.classList.add("shop-product-dialog");
    const studioKey=category==='chocolate'?'treat:'+flavor:category==='half'?'product:cakes:'+(flavor||'half'):'product:'+category+':'+flavor;
    window.TPJProductDesign.apply(dialog,C,'popup',studioKey,presentationFor(category,flavor).category||(category==='half'?'cakes':category),'menu',window.TPJProductDesign.campaignFor(availability,category,config.layers||config.size||undefined));

    const options = $("#shopProductOptions", dialog);



    if (["cupcakes", "jars", "apples"].includes(category)) {
        options.innerHTML = `
            <label class="shop-field">
                Choose Quantity

                <select id="shopPackSize">
                    <option value="">Choose a quantity…</option>

                    ${
                        Object.entries(
                            C.categories[category].prices
                        ).map(([number, price]) => `
                            <option
                                value="${number}"
                                ${
                                    Number(x.size) === Number(number)
                                        ? "selected"
                                        : ""
                                }
                            >
                                ${number}
                                ${C.categories[category].singular}${
                                    Number(number) === 1 ? "" : "s"
                                }
                                — ${M.money(M.packPrice(category,flavor,number,availability))}
                            </option>
                        `).join("")
                    }
                </select>
            </label>

            <div id="shopPackMix"></div>
        `;

        $("#shopPackSize", options).onchange = event => {
            x.size = Number(event.target.value) || null;

            x.mix = x.size
                ? { [flavor]: x.size }
                : {};

            x.mixing = false;

            renderPackMix();
            updateProductTotal();
        };

        x.mixing = x.mixing ??
            Object.keys(x.mix || {}).some(
                key => key !== flavor
            );

        renderPackMix();

    } else if (
        category === "cakes" ||
        category === "half"
    ) {
        options.innerHTML = `
            <fieldset>
                <legend>Choose Your Layers</legend>

                ${
                    radioOptions(
                        "shopLayers",

                        Object.entries(
                            category === "half"
                                ? C.half.prices
                                : C.categories.cakes.prices
                        ).map(([number, price]) => [
                            number,
                            number + " Layers — " + M.money(M.packPrice(category,flavor,number,availability))
                        ]),

                        x.layers
                    )
                }
            </fieldset>
        `;

        $$("[name=shopLayers]", options).forEach(radio => {
            radio.onchange = () => {
                x.layers = Number(radio.value);
                updateProductTotal();
            };
        });

        if (category === "half") {
            options.insertAdjacentHTML("beforeend", `
                <label class="shop-field">
                    Flavor One
                    <select id="shopHalfOne"></select>
                </label>

                <label class="shop-field">
                    Flavor Two
                    <select id="shopHalfTwo"></select>
                </label>

                <p
                    id="shopHalfSummary"
                    aria-live="polite"
                ></p>
            `);

            renderHalfOptions();
        }

    } else if (category === "chocolate") {
        options.innerHTML = `
            <label class="shop-field">
                Chocolate Base

                <select id="shopStartBase">
                    ${
                        selectOptions(
                            Object.entries(C.chocolate.bases),

                            x.startBase || "",

                            id => !M.enabled(
                                availability,
                                "base:" + id
                            )
                        )
                    }
                </select>
            </label>

            <label class="shop-field">
                Topping

                <select id="shopStartTopping">
                    ${
                        selectOptions(
                            Object.entries(C.chocolate.toppings),

                            x.startTopping || "",

                            id =>
                                !M.enabled(
                                    availability,
                                    "topping:" + id
                                ) ||
                                !M.enabled(
                                    availability,
                                    "flavor:" + id
                                )
                        )
                    }
                </select>
            </label>

            <label class="shop-field">
                Choose Box Size

                <select id="shopBoxSize">
                    ${
                        selectOptions(
                            Object.keys(
                                C.chocolate.discounts
                            ).map(number => [
                                number,
                                number + " pieces"
                            ]),

                            x.size ? String(x.size) : ""
                        )
                    }
                </select>
            </label>

            <p
                class="shop-live"
                id="shopChocolateCount"
                aria-live="polite"
            ></p>

            <div id="shopChocolatePieces"></div>
        `;

        $("#shopStartBase", options).onchange = event => {
            x.startBase = event.target.value;

            if (!x.mixing) {
                x.pieces = x.pieces.map(piece => ({
                    ...piece,
                    base: x.startBase
                }));
            }

            renderChocolatePieces();
            updateProductTotal();
        };

        $("#shopStartTopping", options).onchange = event => {
            x.startTopping = event.target.value;

            if (!x.mixing) {
                x.pieces = x.pieces.map(piece => ({
                    ...piece,
                    topping: x.startTopping
                }));
            }

            renderChocolatePieces();
            updateProductTotal();
        };

        $("#shopBoxSize", options).onchange = event => {
            x.size = Number(event.target.value) || null;

            x.pieces = Array.from(
                { length: x.size || 0 },

                () => ({
                    type: flavor,
                    base: x.startBase || "",
                    topping: x.startTopping || ""
                })
            );

            x.mixing = false;

            renderChocolatePieces();
            updateProductTotal();
        };

        renderChocolatePieces();
    }

    $("#shopAdd", dialog).onclick = () => {
        try {
            M.quoteCart([...cart.filter(item=>item.id!==editing),x],availability);
            const quoted = M.quote(x, availability);
            const wasEditing = Boolean(editing);

            const value = {
                ...clone(x),
                id: editing || uid()
            };

            if (editing) {
                cart = cart.map(item =>
                    item.id === editing ? value : item
                );
            } else {
                cart.push(value);
            }

            persist();

            openDialog(
                wasEditing ? "Cart Updated" : "Added to Cart",

                `
                    <p role="status">
                        ${esc(quoted.title)}
                        ${wasEditing ? "updated" : "added"}.
                    </p>

                    <p>${M.money(quoted.totalCents)}</p>

                    <div class="shop-cart-actions">
                        <button
                            type="button"
                            class="shop-button"
                            id="shopViewCart"
                        >View Cart</button>

                        <button
                            type="button"
                            class="shop-button secondary"
                            id="shopKeepShopping"
                        >Keep Shopping</button>
                    </div>
                `
            );

            config = null;
            editing = null;

            $("#shopViewCart", dialog).onclick = openCart;

            $("#shopKeepShopping", dialog).onclick =
                () => dialog.close();

        } catch (error) {
            $("#shopConfigError", dialog).textContent =
                error.message;
        }
    };

    if (renderDesktopTray()) return;

updateProductTotal();
}


/* =====================================================
   OPTIONAL PACK MIXING
===================================================== */

function renderPackMix() {
    const x = config;
    const root = $("#shopPackMix", dialog);
["#shopStartBase", "#shopStartTopping"].forEach(selector => {
    const control = $(selector, dialog);

    if (control) {
        control.disabled = Boolean(x.mixing);
    }
});
    if (!x.size) {
        root.innerHTML = "";
        return;
    }

    function remainingFor(flavor) {
        const otherCount = Object.entries(x.mix).reduce(
            (sum, [key, count]) =>
                sum + (
                    key === flavor
                        ? 0
                        : Math.max(0, Number(count) || 0)
                ),
            0
        );

        return Math.max(0, x.size - otherCount);
    }

    const source = popupImageFor(x.category, x.flavor);

    const thumbnail = source
        ? `<img src="${esc(source)}" alt="">`
        : "";

    root.innerHTML = `
        ${
            x.size > 1
                ? `
                    <fieldset class="shop-mix-picker">
                        <legend>Want to mix flavors?</legend>

                        <div class="shop-mix-choices">
                            <button
                                type="button"
                                class="shop-mix-choice"
                                id="shopKeepFlavor"
                                aria-pressed="${!x.mixing}"
                            >
                                ${thumbnail}

                                <span>
                                    Keep all
                                    <strong>
                                        ${esc(displayName(x.category,x.flavor))}
                                    </strong>
                                </span>
                            </button>

                            <button
                                type="button"
                                class="shop-mix-choice"
                                id="shopMixFlavors"
                                aria-pressed="${!!x.mixing}"
                            >
                                <span
                                    class="shop-mix-thumbnails"
                                    aria-hidden="true"
                                >
                                    ${thumbnail}
                                    ${thumbnail}
                                </span>

                                <span>Mix Flavors</span>
                            </button>
                        </div>
                    </fieldset>
                `
                : ""
        }

        <div
            id="shopFlavorCounts"
            ${x.mixing ? "" : "hidden"}
        >
<p>
    Start with any flavors you like.
    Once your pack is full, decrease a count
    before adding another.
</p>

            ${
                C.categories[x.category].flavors.map(flavor => `
                    <label class="shop-flavor-row">
                        <span>
                            ${esc(displayName(x.category,flavor))}${
                                M.available(
                                    x.category,
                                    flavor,
                                    availability
                                )
                                    ? ""
                                    : " — Unavailable"
                            }
                        </span>

                        <input
                            aria-label="${esc(
                                displayName(x.category,flavor)
                            )} count"
                            data-flavor="${flavor}"
                            type="number"
                            inputmode="numeric"
                            min="0"
                            max="${remainingFor(flavor)}"
                            step="1"
                            value="${x.mix[flavor] || 0}"
                            ${
                                M.available(
                                    x.category,
                                    flavor,
                                    availability
                                )
                                    ? ""
                                    : "disabled"
                            }
                        >
                    </label>
                `).join("")
            }
        </div>

        <p
            id="shopPackCount"
            class="shop-live"
            aria-live="polite"
        ></p>
    `;

    const keep = $("#shopKeepFlavor", root);
    const mix = $("#shopMixFlavors", root);

    if (keep) {
        keep.onclick = () => {
            x.mixing = false;
            x.mix = { [x.flavor]: x.size };

            renderPackMix();
            updateProductTotal();

            $("#shopKeepFlavor", root)?.focus({
                preventScroll: true
            });
        };
    }

if (mix) {
    mix.onclick = () => {
        if (!x.mixing) {
            x.mix = {};
        }

        x.mixing = true;

        renderPackMix();
        updateProductTotal();

        $("#shopMixFlavors", root)?.focus({
            preventScroll: true
        });
    };
}

    const inputs = $$("[data-flavor]", root);

    inputs.forEach(input => {
        input.oninput = () => {
            const entered = Number(input.value);

            const whole = Number.isFinite(entered)
                ? Math.floor(entered)
                : 0;

            x.mix[input.dataset.flavor] = Math.min(
                remainingFor(input.dataset.flavor),
                Math.max(0, whole)
            );

            input.value = String(
                x.mix[input.dataset.flavor]
            );

            inputs.forEach(other => {
                other.max = String(
                    remainingFor(other.dataset.flavor)
                );
            });

            updateProductTotal();
        };
    });
}


/* =====================================================
   HALF & HALF FLAVORS
===================================================== */

function renderHalfOptions() {
    const x = config;

    const entries =
        C.categories.cakes.flavors.map(
            flavor => [
                flavor,
                M.cakeName(flavor)
            ]
        );

    const one = $(
        "#shopHalfOne",
        dialog
    );

    const two = $(
        "#shopHalfTwo",
        dialog
    );

    one.innerHTML =
        selectOptions(
            entries,
            x.one,

            flavor =>
                !M.available(
                    "cakes",
                    flavor,
                    availability
                )
        );

    two.innerHTML =
        selectOptions(
            entries,
            x.two,

            flavor =>
                flavor === x.one ||
                !M.available(
                    "cakes",
                    flavor,
                    availability
                )
        );

    one.onchange = () => {
        x.one = one.value;

        if (x.one === x.two) {
            x.two = "";
        }

        renderHalfOptions();
        updateProductTotal();
    };

    two.onchange = () => {
        x.two = two.value;

        updateProductTotal();
    };
}


/* =====================================================
   CHOCOLATE BOX CONFIGURATION
===================================================== */

function renderChocolatePieces() {
    const x = config;

    const root = $(
        "#shopChocolatePieces",
        dialog
    );

    if (!x.size) {
        root.innerHTML = "";
        return;
    }

    root.innerHTML = `
        <label class="shop-mix-toggle">
            <input
                type="checkbox"
                id="shopChocolateMix"
                ${
                    x.mixing
                        ? "checked"
                        : ""
                }
            >
            Mix Your Box
        </label>

        ${
            x.mixing
                ? `
                    <p>
                        Configure each treat, or duplicate
                        a combination into the next position.
                        Changing a piece keeps all your
                        other choices.
                    </p>

                    ${x.pieces.map(
                        (piece, index) => `
                            <fieldset
                                class="shop-piece"
                                data-piece="${index}"
                            >
                                <legend>
                                    Treat #${index + 1}
                                </legend>

                                <label>
                                    Treat Type

                                    <select data-key="type">
                                        ${selectOptions(
                                            Object.entries(
                                                C.chocolate.treats
                                            ).map(
                                                ([id, treat]) => [
                                                    id,

                                                    treat.name +
                                                    " · " +
                                                    M.money(
                                                        treat.price
                                                    )
                                                ]
                                            ),

                                            piece.type,

                                            id => !M.enabled(
                                                availability,
                                                "treat:" + id
                                            )
                                        )}
                                    </select>
                                </label>

                                <div class="shop-two-col">
                                    <label>
                                        Chocolate Base

                                        <select data-key="base">
                                            ${selectOptions(
                                                Object.entries(
                                                    C.chocolate.bases
                                                ),

                                                piece.base,

                                                id => !M.enabled(
                                                    availability,
                                                    "base:" + id
                                                )
                                            )}
                                        </select>
                                    </label>

                                    <label>
                                        Topping

                                        <select data-key="topping">
                                            ${selectOptions(
                                                Object.entries(
                                                    C.chocolate.toppings
                                                ),

                                                piece.topping,

                                                id =>
                                                    !M.enabled(
                                                        availability,
                                                        "topping:" + id
                                                    ) ||
                                                    !M.enabled(
                                                        availability,
                                                        "flavor:" + id
                                                    )
                                            )}
                                        </select>
                                    </label>
                                </div>

                                <div class="shop-piece-actions">
                                    <button
                                        class="shop-button secondary"
                                        type="button"
                                        data-duplicate="${index}"
                                        ${
                                            index === x.size - 1
                                                ? "disabled"
                                                : ""
                                        }
                                    >
                                        Duplicate to next treat
                                    </button>

                                    ${
                                        index === x.size - 1
                                            ? ""
                                            : `
                                                <small>
                                                    Replaces the next
                                                    treat’s choices.
                                                </small>
                                            `
                                    }
                                </div>
                            </fieldset>
                        `
                    ).join("")}
                `
                : `
                    <p>
                        All ${x.size} treats use your starting
                        treat, chocolate and topping.
                        Turn on Mix Your Box to change
                        individual pieces.
                    </p>
                `
        }
    `;

$("#shopChocolateMix", root).onchange = event => {
    const mixing = event.target.checked;

    if (mixing && !x.mixing) {
        x.pieces = Array.from(
            { length: x.size },

            () => ({
                type: "",
                base: "",
                topping: ""
            })
        );

        x.startBase = "";
        x.startTopping = "";

        const base = $("#shopStartBase", dialog);
        const topping = $("#shopStartTopping", dialog);

        if (base) {
            base.value = "";
        }

        if (topping) {
            topping.value = "";
        }
    }

    x.mixing = mixing;

    if (!x.mixing) {
        x.pieces = Array.from(
            { length: x.size },

            () => ({
                type: x.flavor,
                base: x.startBase || "",
                topping: x.startTopping || ""
            })
        );
    }

    renderChocolatePieces();
    updateProductTotal();
};

    $$(
        "[data-piece]",
        root
    ).forEach(row => {
        $$(
            "select",
            row
        ).forEach(select => {
            select.onchange = () => {
                x.pieces[
                    Number(
                        row.dataset.piece
                    )
                ][
                    select.dataset.key
                ] = select.value;

                updateProductTotal();
            };
        });
    });

    $$(
        "[data-duplicate]",
        root
    ).forEach(button => {
        button.onclick = () => {
            const index =
                Number(
                    button.dataset.duplicate
                );

            x.pieces[index + 1] =
                clone(
                    x.pieces[index]
                );

            renderChocolatePieces();
            updateProductTotal();

            $(
                `[data-piece="${index + 1}"]`,
                root
            )?.scrollIntoView({
                block: "nearest"
            });
        };
    });
}


/* =====================================================
   LIVE PRICE / VALIDATION MESSAGE
===================================================== */

function renderConfigurableModifiers(){
    const root=$('#shopConfigurableModifiers',dialog),x=config;if(!root||!x||x.category==='custom')return;
    let targets=[];
    try{targets=M.catalogUnits(M.quote({...x,modifierSelections:[]},{...availability,catalogModifiers:{}})).map(([key])=>key);}catch{root.replaceChildren();delete root.dataset.signature;return;}
    const projected=availability.catalogModifiers||{},entries=targets.flatMap(key=>(Object.hasOwn(projected,key)?projected[key].groups:[]).map(g=>({target:key,targetLabel:projected[key].label,...g})));
    const signature=JSON.stringify(entries);if(root.dataset.signature===signature)return;
    root.dataset.signature=signature;root.replaceChildren();
    const previous=x.modifierSelections||[];
    const valid=previous.filter(v=>entries.some(g=>g.target===v.target&&g.id===v.id&&g.options.includes(v.option)));
    if(previous.length!==valid.length){const note=document.createElement('p');note.setAttribute('role','status');note.textContent='Some saved options no longer apply. Review your selections before saving.';root.append(note);}
    x.modifierSelections=valid;
    if(!entries.length)return;
    const heading=document.createElement('h3');heading.textContent='Customize selected desserts';root.append(heading);
    const help=document.createElement('p');help.textContent='Each selection applies to every piece of that dessert in this configuration.';root.append(help);
    for(const group of entries){
        const label=document.createElement('label');label.className='shop-field';label.textContent=group.targetLabel+' — '+group.name;
        const select=document.createElement('select');select.dataset.modifierTarget=group.target;select.add(new Option('No selection',''));for(const v of group.options)select.add(new Option(group.prices?.[v]?v+' (+$'+(group.prices[v]/100).toFixed(2)+' per piece)':v,v));
        select.value=valid.find(v=>v.target===group.target&&v.id===group.id)?.option||'';
        select.onchange=()=>{x.modifierSelections=(x.modifierSelections||[]).filter(v=>v.target!==group.target||v.id!==group.id);if(select.value)x.modifierSelections.push({target:group.target,id:group.id,option:select.value});updateProductTotal();};label.append(select);root.append(label);
    }
}

function updateProductTotal() {
        renderDessertAbout();
        renderConfigurableModifiers();
    if (
        !config ||
        !$("#shopAdd", dialog)
    ) {
        return;
    }

    const x = config;

    let quoted = null;
    let error = "";

    try {
        quoted = M.quote(
            x,
            availability
        );
    } catch (problem) {
        error = problem.message;
    }

    $(
        "#shopAdd",
        dialog
    ).disabled = !quoted;

    $(
        "#shopConfigError",
        dialog
    ).textContent = error;

    let partial = 0;

    if (
        x.category === "chocolate"
    ) {
        const complete =
            x.pieces.filter(piece =>
                C.chocolate.treats[
                    piece.type
                ] &&
                C.chocolate.bases[
                    piece.base
                ] &&
                C.chocolate.toppings[
                    piece.topping
                ]
            ).length;

        const count = $(
            "#shopChocolateCount",
            dialog
        );

        if (count) {
            count.textContent =
                complete +
                " of " +
                (x.size || "—") +
                " treats selected";
        }

        partial =
            x.pieces.reduce(
                (total, piece) =>
                    total +
                    (
                        C.chocolate.treats[
                            piece.type
                        ]?.price || 0
                    ),

                0
            ) * (x.quantity || 1);
    }

    if (
        !partial &&
        [
            "cupcakes",
            "jars",
            "apples"
        ].includes(x.category)
    ) {
        partial =
            (
                M.packPrice(x.category,x.flavor,x.size,availability) || 0
            ) *
            (x.quantity || 1);
    }

    if (
        !partial &&
        [
            "cakes",
            "half"
        ].includes(x.category)
    ) {
        partial =
            (
                M.packPrice(x.category,x.flavor,x.layers,availability) || 0
            ) *
            (x.quantity || 1);
    }

    $(
        "#shopLivePrice",
        dialog
    ).textContent =
        quoted
            ? M.money(
                quoted.totalCents
            )
: partial
    ? M.money(partial)
    : "Choose your options";

    const packCount = $(
        "#shopPackCount",
        dialog
    );

    if (packCount) {
        packCount.textContent =
            Object.values(
                x.mix || {}
            ).reduce(
                (total, value) =>
                    total +
                    (Number(value) || 0),

                0
            ) +
" of " +
(x.size || "—") +
" selected";
    }

    const halfSummary = $(
        "#shopHalfSummary",
        dialog
    );

    if (halfSummary) {
        halfSummary.textContent =
            x.one && x.two
                ? M.cakeName(x.one) +
                  " + " +
                  M.cakeName(x.two)
                : "Choose two different Signature flavors.";
    }
}


/* =====================================================
   CART DISPLAY / EDITING
===================================================== */

function customCartImages(item){
    const product=C.customProducts?.[item.product];
    const entries=Array.isArray(item.boxSlots)?item.boxSlots:Array.isArray(item.boxContents)?item.boxContents:[];
    if(!entries.length)return product?.image?'<img src="'+esc(presentationImage(product.image))+'" alt="'+esc(product.name)+'">':'';
    return entries.map(id=>{if(!id)return '<span class="tpj-cart-empty-slot" aria-label="Empty space"></span>';const native=/^product:(cupcakes|jars|apples):(.+)$/.exec(id),p=C.customProducts?.[id];const src=native?popupImageFor(native[1],native[2]):p?.image?presentationImage(p.image):'';const name=native?M.productName(native[1],native[2]):p?.name||'Saved dessert';return src?'<img src="'+esc(src)+'" alt="'+esc(name)+'">':'<span>'+esc(name)+'</span>';}).join('');
}
function cartMarkup() {
    return cart.map(item => {
        const quoted =
            safeQuote(item);

        let error = "";

        if (!quoted) {
            try {
                M.quote(
                    item,
                    availability
                );
            } catch (problem) {
                error =
                    problem.message;
            }
        }

        return `
            <article class="shop-cart-row">
                ${item.category==='custom'?'<div class="tpj-cart-package-art">'+customCartImages(item)+'</div>':''}
                <h3>
                    ${esc(
                        quoted?.title ||
                        "Saved dessert"
                    )}
                </h3>

                ${
                    quoted
                        ? `
                            <ul>
                                ${
                                    customerDetails(
                                        quoted
                                    ).map(detail => `
                                        <li>
                                            ${esc(detail)}
                                        </li>
                                    `).join("")
                                }
                            </ul>

                            <label class="shop-field">
                                Quantity

                                <select
                                    data-cart-quantity="${esc(
                                        item.id
                                    )}"
                                    aria-label="Quantity of ${esc(
                                        quoted.title
                                    )}"
                                >
                                    ${
                                        Array.from(
                                            { length: item.category==='custom'&&C.productOrdering?.[item.product]?.quantity===false?1:99 },

                                            (_, index) =>
                                                index + 1
                                        ).map(number => `
                                            <option
                                                value="${number}"
                                                ${
                                                    number ===
                                                    quoted.quantity
                                                        ? "selected"
                                                        : ""
                                                }
                                            >
                                                ${number}
                                            </option>
                                        `).join("")
                                    }
                                </select>

                                <small>
                                    Each quantity repeats the
                                    exact selection listed above.
                                </small>
                            </label>

                            <p>
                                ${M.money(
                                    quoted.unitCents
                                )} per selection
                                ·
                                <strong>
                                    ${M.money(
                                        quoted.totalCents
                                    )}
                                </strong>
                            </p>
                        `
                        : `
                            <p class="shop-error">
                                ${esc(error)}
                            </p>
                        `
                }

                <div class="shop-cart-actions">
                    <button
                        class="shop-button secondary"
                        data-edit="${esc(item.id)}"
                    >Edit</button>

                    <button
                        class="shop-button secondary"
                        data-remove="${esc(item.id)}"
                    >Remove</button>
                </div>
            </article>
        `;
    }).join("");
}

function subtotal() {
    return cart.reduce(
        (total, item) =>
            total +
            (
                safeQuote(
                    item
                )?.totalCents || 0
            ),

        0
    );
}

function openCart() {
    config = null;
    editing = null;

    openDialog(
        "Your Dessert Cart",

        cart.length
            ? `
                ${cartMarkup()}

                <p class="shop-live">
                    Product subtotal:
                    ${M.money(subtotal())}
                </p>

                <p>
                    Delivery, if selected, is estimated next.
                    This is an order request;
                    no payment is taken here.
                </p>

                <p
                    class="shop-error"
                    id="shopConnectionNotice"
                ></p>

                <button
                    class="shop-button"
                    id="shopCheckout"
                >Continue to Order Request</button>
            `
            : `
                <p>
                    Your cart is empty.
                    Select a dessert to get started.
                </p>
            `
    );

    $$(
        "[data-edit]",
        dialog
    ).forEach(button => {
        button.onclick = () => {
            const item = cart.find(
                entry =>
                    entry.id ===
                    button.dataset.edit
            );

            if (item) {
                openProduct(
                    item.category,
                    item.flavor,
                    item
                );
            }
        };
    });

    $$(
        "[data-remove]",
        dialog
    ).forEach(button => {
        button.onclick = () => {
            cart = cart.filter(
                item =>
                    item.id !==
                    button.dataset.remove
            );

            persist();
            openCart();
        };
    });
$$(
    "[data-cart-quantity]",
    dialog
).forEach(select => {
    select.onchange = () => {
        const item = cart.find(
            entry =>
                entry.id ===
                select.dataset.cartQuantity
        );

        const chosen =
            Number(select.value);

        if (
            !item ||
            !Number.isInteger(chosen) ||
            chosen < 1 ||
            chosen > 99
        ) {
            return;
        }

        try { M.quoteCart(cart.map(entry=>entry.id===item.id?{...entry,quantity:chosen}:entry),availability); } catch(error) { select.value=String(item.quantity); $("#shopConnectionNotice",dialog).textContent=error.message; return; }
        item.quantity = chosen;

        persist();
        openCart();
    };
});
    const next = $(
        "#shopCheckout",
        dialog
    );

    if (next) {
        next.onclick = async () => {
            next.disabled = true;

            const connected =
                await refreshAvailability();

            if (!connected) {
                $(
                    "#shopConnectionNotice",
                    dialog
                ).textContent =
                    "Order requests are temporarily unavailable. Your cart is saved. Please try again later.";

                next.disabled = false;
                return;
            }

            try {
                M.quoteCart(cart, availability);

                openCheckout();

            } catch (error) {
                openCart();

                $(
                    "#shopConnectionNotice",
                    dialog
                ).textContent =
                    error.message;
            }
        };
    }

    refreshAvailability();
}


/* =====================================================
   ORDER REQUEST FORM
===================================================== */

function field(
    name,
    label,
    type = "text",
    extra = ""
) {
    return `
        <label class="shop-field">
            ${label}

            <input
                name="${name}"
                type="${type}"
                ${extra}
            >
        </label>
    `;
}

function selectedAllergensHTML(item) {
    const P = window.TPJShopProductInfo;
    const a = P.resolve(item, availability.profiles || {});
    const names = values => values.map(x=>P.labels[x] || x).join(', ');
    return '<div class="shop-selected-allergens"><strong>'+esc(safeQuote(item)?.title || item.title || 'Selected product')+'</strong>'+
        (a.contains.length?'<p>Contains: '+esc(names(a.contains))+'.</p>':'')+
        (a.mayContain.length?'<p>May contain: '+esc(names(a.mayContain))+'.</p>':'')+
        a.notes.map(n=>'<p>'+esc(n)+'</p>').join('')+
        (a.missing.length?'<p>Ingredient information needs review for '+esc(a.missing.join(', '))+'. Please contact us before ordering.</p>':'')+'</div>';
}

function selectedCareHTML(items) {
    const groups = new Map();
    const allLabels = new Set();
    const missing = [];

    items.forEach(item => {
        const rows = window.TPJShopProductInfo.storageEntries(
            item, availability.profiles || {}
        );

        if (!rows.length) {
            missing.push(safeQuote(item)?.title || item.title || 'Your item');
        }

        rows.forEach(({label, text}) => {
            allLabels.add(label);

            String(text).split(/(?<=[.!?])\s+(?=[A-Z])/).forEach(sentence => {
                sentence = sentence.trim();
                if (!sentence) return;

                if (!groups.has(sentence)) {
                    groups.set(sentence, new Set());
                }

                groups.get(sentence).add(label);
            });
        });
    });

    return [...groups].map(([text, labels]) => {
        const heading = !missing.length && labels.size === allLabels.size
            ? 'All selected desserts'
            : [...labels].join(', ');

        return '<p><strong>' + esc(heading) + ':</strong> ' +
            esc(text) + '</p>';
    }).join('') + (missing.length
        ? '<p><strong>' + esc([...new Set(missing)].join(', ')) +
          ':</strong> Care instructions will be provided with your approval.</p>'
        : '');
}

function checkoutSummary() {
    return cart.map(item => {
        const quoted = safeQuote(item);
        if (!quoted) return '';
        const flavors = item.category === 'half' ? [item.one,item.two] : item.mix && Object.keys(item.mix).length ? Object.entries(item.mix).flatMap(([id,n]) => Array(Math.min(Number(n),12)).fill(id)) : [item.flavor];
        const treatImages = item.category === 'chocolate' ? (quoted.pieces || []).map(piece => chocolatePieceArt(piece.type, piece)).filter(Boolean) : [];
        const images = item.category === 'chocolate'
            ? treatImages.map(image => '<img src="'+esc(image.src)+'" alt="">').join('')
            : item.category === 'custom' ? customCartImages(item) : flavors.filter(Boolean).map(id => {
            const src = popupImageFor(item.category === 'half' ? 'cakes' : item.category,id);
            return src ? '<img src="'+esc(src)+'" alt="">' : '';
        }).join('');
const photoNote = '';
        return '<article class="tpj-summary-item">'+(images?'<div class="tpj-summary-art">'+images+'</div>'+photoNote:'')+'<h4>'+esc(quoted.title)+'</h4><ul>'+customerDetails(quoted).map(text => '<li>'+esc(text)+'</li>').join('')+'</ul><p>Quantity '+quoted.quantity+' <strong>'+M.money(quoted.totalCents)+'</strong></p></article>';
    }).join('');
}

function openCheckout() {
    const first = new Date(now().getTime() + C.preorderHours * 3600000);
    const minDate = M.dateKey(first);
    const maxDate = M.dateKey(new Date(+first + 365 * 86400000));

    openDialog(
        "Review Your Order Request",

        `
            <form id="shopCheckoutForm">
                <div class="tpj-checkout-grid"><div class="tpj-checkout-fields">
                <h3>Your Details</h3>

                <div class="shop-two-col">
                    ${field(
                        "name",
                        "Full Name",
                        "text",
                        'required autocomplete="name" maxlength="100"'
                    )}

                    ${field(
                        "email",
                        "Email Address",
                        "email",
                        'required autocomplete="email" maxlength="254"'
                    )}
                </div>

                ${field(
                    "phone",
                    "Phone Number",
                    "tel",
                    'required autocomplete="tel" maxlength="40"'
                )}

                <fieldset>
                    <legend>
                        Fulfillment Method
                    </legend>

                    ${radioOptions(
                        "method",
                        [
                            ["pickup", "Pickup"],
                            ["delivery", "Delivery"]
                        ],
                        ""
                    )}
                </fieldset>

                <div class="shop-two-col">
                    <label class="shop-field">
                        Requested Fulfillment Date

                        <input name="date" type="date" min="${minDate}" max="${maxDate}" required>
                        <small>Your date is reserved after approval and payment.</small>
                    </label>

                    <div class="shop-field">
                        <label id="shopTimeLabel" for="shopRequestTime">Requested Fulfillment Time</label>
                        ${window.TPJOrderTime.field('shopRequestTime')}
                    </div>
                </div>

                <p id="shopCapacityNotice" class="shop-live" aria-live="polite"></p>
                <fieldset
                    id="shopDeliveryFields"
                    hidden
                    disabled
                >
                    <legend>
                        Delivery Details
                    </legend>

                    ${field(
                        "street",
                        "Street Address",
                        "text",
                        'required autocomplete="street-address" maxlength="200"'
                    )}

                    ${field(
                        "unit",
                        "Apartment / Unit (if applicable)",
                        "text",
                        'autocomplete="address-line2" maxlength="80"'
                    )}

                    <div class="shop-two-col">
                        ${field(
                            "city",
                            "City",
                            "text",
                            'required autocomplete="address-level2" maxlength="80"'
                        )}

                        ${field(
                            "state",
                            "State",
                            "text",
                            'required autocomplete="address-level1" value="TX" maxlength="80"'
                        )}
                    </div>

                    ${field(
                        "zip",
                        "ZIP Code",
                        "text",
                        'required autocomplete="postal-code" inputmode="numeric" pattern="[0-9]{5}(-[0-9]{4})?"'
                    )}

                    <label class="shop-field">
                        Estimated Delivery Miles

                        <input
                            name="miles"
                            type="number"
                            min="0"
                            step="0.1"
                            required
                        >


                    </label>

                    <label class="shop-mix-toggle">
                        <input
                            type="checkbox"
                            id="shopSameCustomer"
                        >
                        Same as customer
                    </label>

                    ${field(
                        "recipientName",
                        "Recipient Name",
                        "text",
                        'required maxlength="100"'
                    )}

                    ${field(
                        "recipientPhone",
                        "Recipient Phone",
                        "tel",
                        'required maxlength="40"'
                    )}

                    <label class="shop-field">
                        Delivery Instructions / Handoff Notes

                        <textarea
                            name="instructions"
                            required
                            maxlength="2000"
                            placeholder="Entry instructions and who will receive your desserts"
                        ></textarea>
                    </label>
                </fieldset>

                <label class="shop-field">
                    Order / Fulfillment Notes (optional)

                    <textarea
                        name="notes"
                        maxlength="3000"
                    ></textarea>

                    <small>
                        Use this space for pickup, delivery,
                        or order-related notes.
                        Design changes are not guaranteed.
                    </small>
                </label>

                <div class="shop-policies">
                    <details open>
                        <summary>
                            Allergens and Cross-Contact
                        </summary>

                        ${cart.map(item => selectedAllergensHTML(item)).join('')}
                    </details>

                    <details>
                        <summary>
                            Handling and Storage
                        </summary>

                        ${selectedCareHTML(cart)}
                        <p>${esc(C.messages.handling)}</p>
                    </details>

                    <details>
                        <summary>
                            Pickup, Delivery and Handoff
                        </summary>

                        <p>
                            ${esc(
                                C.messages.pickup
                            )}
                        </p>

                        <p id="shopDeliveryNotice" hidden>
                            ${esc(
                                C.messages.delivery
                            )}
                        </p>
                    </details>
                </div>



                </div><aside class="tpj-checkout-summary"><h3>Your Order</h3>${checkoutSummary()}
                    <label class="shop-field">Discount code <input name="discountCode" maxlength="24" autocomplete="off"></label><button type="button" class="shop-button secondary" data-apply-discount>Apply code</button><div data-discount-verification></div><p data-discount-status role="status"></p><p id="shopFulfillmentTotal" class="shop-live" aria-live="polite"></p>
                    <p class="shop-notice">${esc(C.messages.request)}</p>
                </aside></div>
                <label
                    class="shop-honeypot"
                    aria-hidden="true"
                >
                    Website

                    <input
                        name="website"
                        tabindex="-1"
                        autocomplete="off"
                    >
                </label>



                <p
                    class="shop-error"
                    id="shopCheckoutError"
                    role="alert"
                ></p>

                <div class="shop-cart-actions">
                    <button
                        type="button"
                        class="shop-button secondary"
                        id="shopBackCart"
                    >Back to Cart</button>

                    <button
                        type="submit"
                        class="shop-button"
                    >Submit Order Request</button>
                </div>
                <p class="tpj-checkout-footer">At least ${C.preorderHours} hours’ notice is required.</p>
            </form>
        `
    );

    dialog.classList.add('shop-checkout-dialog');
    $('.shop-dialog-header', dialog).insertAdjacentHTML('afterbegin','<img class="tpj-checkout-logo" src="../images/brand/TPJMascotNameApron.png" alt="The Pastry Junkie">');
    const form = $(
        "#shopCheckoutForm",
        dialog
    );

    const sync = () => {
        const method =
            form.elements.method.value;

        const delivery = method === "delivery";
        $('#shopDeliveryNotice', form).hidden = !delivery;
        const date = form.elements.date;
        const unavailable = date.value && (
            availability.blockedDates.includes(date.value) ||
            (availability.dateRules || []).some(rule => rule.date === date.value &&
                rule.windows.some(window => window.start === '00:00' && window.end === '24:00'))
        );
        date.setCustomValidity(unavailable ? 'That date is unavailable. Choose another date.' : '');

        $(
            "#shopDeliveryFields",
            form
        ).hidden = !delivery;

        $(
            "#shopDeliveryFields",
            form
        ).disabled = !delivery;

        $(
            "#shopTimeLabel",
            form
        ).textContent =
            delivery
                ? "Requested Delivery Time"
                : "Requested Pickup Time";

        if (
            $(
                "#shopSameCustomer",
                form
            ).checked
        ) {
            form.elements
                .recipientName.value =
                    form.elements.name.value;

            form.elements
                .recipientPhone.value =
                    form.elements.phone.value;
        }

        let fee = 0;

        try {
            if (
                delivery &&
                form.elements.miles.value !== ""
            ) {
                fee = D.calculate(
                    form.elements.miles.value
                ) * 100;
            }
        } catch {
            /* Validation will explain invalid mileage. */
        }

        $(
            "#shopFulfillmentTotal",
            form
        ).textContent =
            "Product subtotal " +
            M.money(subtotal()) +
            "\n" +
            (
                delivery
                    ? "Estimated delivery " +
                      M.money(fee)
                    : "Pickup " +
                      M.money(0)
            ) +
            (appliedDiscount ? "\nDiscount −" + M.money(appliedDiscount.cents) : "") +
            "\nEstimated total " +
            M.money(
                subtotal() + fee - (appliedDiscount?.cents||0)
            );
    };

    let appliedDiscount = null;
    const discountInput = form.elements.discountCode;
    const discountStatus = $("[data-discount-status]", form);
    const applyDiscount = $("[data-apply-discount]", form);
    let discountSequence = 0;
    let discountPending = false;
    let discountFailed = false;
    const identity=window.TPJDiscountVerification?.mount({host:$('[data-discount-verification]',form),email:form.elements.email,scope:'menu',apiBase:API,onChange:()=>refreshDiscount(discountInput.value.trim().toUpperCase())});
    async function refreshDiscount(code = "") {
        const sequence = ++discountSequence;
        discountPending = true;
        discountFailed = false;
        appliedDiscount = null;
        discountStatus.textContent = "Checking eligible discounts…";
        applyDiscount.disabled = true;
        sync();
        try {
            const response = await fetch(API + "/api/shop/discount-preview", {
                method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({code, items:cart,email:form.elements.email.value,discountProof:identity?.get()||undefined})
            });
            const result = await response.json();
            if (sequence !== discountSequence || !form.isConnected) return;
            if (!response.ok) throw Error(result.error || "Discounts could not be checked.");
            appliedDiscount = result.discount;
            discountStatus.textContent = !appliedDiscount ? "" : (appliedDiscount.applicationMode === 'automatic' ? appliedDiscount.name : code) + " applied. Savings: " + M.money(appliedDiscount.cents) + (appliedDiscount.afterTax ? ". Applied after tax on your approved order." : ".");
        } catch (error) {
            if (sequence !== discountSequence || !form.isConnected) return;
            discountFailed = true;
            discountStatus.textContent = error.message;
        } finally {
            if (sequence === discountSequence && form.isConnected) {
                discountPending = false;
                applyDiscount.disabled = false;
                sync();
            }
        }
    }
    discountInput.addEventListener("input", () => {
        ++discountSequence;
        discountPending = false;
        discountFailed = false;
        appliedDiscount = null;
        applyDiscount.disabled = false;
        discountStatus.textContent = "";
        if (!discountInput.value.trim() && availability.automaticDiscounts) refreshDiscount();
        else sync();
    });
    applyDiscount.onclick = () => {
        const code = discountInput.value.trim().toUpperCase();
        if (!code && !availability.automaticDiscounts) { discountStatus.textContent = "Enter a discount code."; return; }
        refreshDiscount(code);
    };


    let capacityWindows=[],capacityHours={},queriedCapacityDate,blocked;
    const capacityNotice = $("#shopCapacityNotice", form);
    function showCapacity() {
        const method = form.elements.method.value;
        let time;
        try {
            time = window.TPJOrderTime.parse($("#shopRequestTime", form).value);
        } catch {
            capacityNotice.textContent = "";
            return;
        }
        const hours = capacityHours[method];
        const outside = Array.isArray(hours) && !hours.some(w=>w.start<=time&&time<w.end);
        const full = capacityWindows.some(window => window.category === "menu_" + method &&
            window.starts <= time && time < window.ends);
        const closed=blocked?.allDay||blocked?.windows?.some(w=>w.start<=time&&time<w.end);
        capacityNotice.textContent = closed ? "That fulfillment date or time is blocked. Choose another date or time." : outside ? "That time is outside the configured " + method + " hours. Choose another date or time." : full ? "That fulfillment window is full. Choose another date or time." : "";
    }
    function syncCheckout() {
        sync();
        const date = form.elements.date.value;
        if (date !== queriedCapacityDate) {
            queriedCapacityDate = date;
            blocked=null; capacityWindows = []; capacityHours = {};
            if (date) {
                fetch(API + "/api/site/bakery-capacity?date=" + encodeURIComponent(date), { cache: "no-store" })
                    .then(response => response.ok ? response.json() : null)
                    .then(result => {
                        if (!result || queriedCapacityDate !== date || !form.isConnected) return;
                        blocked=result.blocked; capacityWindows = result.windows; capacityHours = result.hours || {};
                        showCapacity();
                    }).catch(() => {});
            }
        }
        showCapacity();
    }
    form.oninput = syncCheckout;
    form.onchange = syncCheckout;

    $(
        "#shopBackCart",
        form
    ).onclick = openCart;

    syncCheckout();
    if(availability.automaticDiscounts)refreshDiscount();

    form.onsubmit = event => {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        const values =
            Object.fromEntries(
                new FormData(form)
            );

        try { values.time=window.TPJOrderTime.parse(values.time); }
        catch(error){form.elements.time.setCustomValidity(error.message);form.elements.time.reportValidity();return;}

        const payload = {
            items: clone(cart),

            customer: {
                name: values.name,
                email: values.email,
                phone: values.phone
            },

            fulfillment: {
                method: values.method,
                date: values.date,
                time: values.time,
                miles: values.miles,

                address: {
                    street: values.street,
                    unit: values.unit || "",
                    city: values.city,
                    state: values.state,
                    zip: values.zip
                },

                recipient: {
                    name:
                        values.recipientName,

                    phone:
                        values.recipientPhone
                },

                instructions:
                    values.instructions
            },

            notes: values.notes,


            website:
                values.website || "",

            saleRevision:availability.saleRevision,
            modifierRevision:availability.modifierRevision,
            availabilityRevision:
                availability.revision
        };

        try {
            const validated =
                M.validateOrder(
                    payload,
                    availability,
                    now()
                );

            payload.catalogVersion =
                C.version;

            const enteredCode = discountInput.value.trim().toUpperCase();
            if(discountPending)throw Error('Discounts are being checked. Try again shortly.');
            if(discountFailed)throw Error('Check the discount again before submitting.');
            if(enteredCode && (appliedDiscount?.code!==enteredCode||appliedDiscount.applicationMode==='automatic'))throw Error('Apply the discount code before sending your request.');
            if(appliedDiscount&&appliedDiscount.applicationMode!=='automatic')payload.discountCode=appliedDiscount.code;
            if(identity?.get())payload.discountProof=identity.get();
            payload.expectedTotalCents = validated.totalCents-(appliedDiscount?.cents||0);

            submitOrderRequest(payload, form.querySelector('button[type="submit"]'), $('#shopCheckoutError', form));

        } catch (error) {
            $(
                "#shopCheckoutError",
                form
            ).textContent =
                error.message;
        }
    };
}


/* Submit the editable review form directly; preserve retry idempotency and the existing receipt message. */
async function submitOrderRequest(payload, button, errorElement) {
    if (button.disabled) return;
    button.disabled = true;
    button.textContent = 'Sending Request…';
    errorElement.textContent = '';
        try {
            if (!online) {
                throw new Error(
                    "Order requests are temporarily unavailable. Your cart is saved. Please try again later."
                );
            }

            M.validateOrder(
                payload,
                availability,
                now()
            );

            const fingerprint =
                JSON.stringify(payload);

            if (
                requestBody !== fingerprint
            ) {
                requestKey = uid();

                requestBody =
                    fingerprint;
            }

            const response =
                await fetch(
                    API +
                    "/api/shop/requests",

                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",

                            "Idempotency-Key":
                                requestKey
                        },

                        body: requestBody
                    }
                );

            const result =
                await response.json();

            if (!response.ok) {
                if (
                    result.availability
                ) {
                    availability =
                        result.availability;
                    if(availability.catalog){C=availability.catalog;M=window.TPJShopModel.withCatalog(C);}

                    refreshCards();
                }

                throw new Error(
                    result.error ||
                    "Your request could not be saved. Please try again."
                );
            }

            if (!result.id) {
                throw new Error(
                    "Your request could not be verified. Your cart is saved; please retry."
                );
            }

            cart = [];

            persist('submitted');

            openDialog(
                "Request Received",

                `
                    <p role="status">
                        ${esc(
                            C.messages.confirmation
                        )}
                    </p>

                    <p>
                        Your request ID:

                        <strong>
                            ${esc(result.reference || result.id)}
                        </strong>
                    </p>

                    <p>
                        Save this ID for your records.
                        Watch your email for review
                        and payment instructions.
                    </p>

                    <button
                        class="shop-button"
                        id="shopDone"
                    >Continue Shopping</button>
                `
            );

            $(
                "#shopDone",
                dialog
            ).onclick =
                () => dialog.close();

        } catch (error) {
            errorElement.textContent = error.message;

            button.disabled = false;

            button.textContent =
                "Submit Order Request";
        }
}


/* =====================================================
   RECOGNIZE YOUR EXISTING FLAVOR CARDS

   Their original grid classes and image wrappers remain.
===================================================== */
cards.initialize();

/* =====================================================
   ADD BUTTONS / PRICES TO THE EXISTING CARDS
===================================================== */

$$(
    "[data-shop-category]"
).forEach(card => {
    const category =
        card.dataset.shopCategory;

    const flavor =
        card.dataset.shopFlavor;

    if (
        category === "jars" &&
        $("h3", card)
    ) {
        $(
            "h3",
            card
        ).textContent =
            C.flavors[flavor];
    }

    const asset =
        C.newCakeAssets[flavor];

    if (
        category === "cakes" ||
        category === "half"
    ) {
        const pending = $(
            "[data-shop-art]",
            card
        );

        if (
            pending &&
            asset
        ) {
            pending.innerHTML = `
                <img
                    src="${esc(asset)}"
                    alt="${esc(
                        displayName(
                            category,
                            flavor
                        )
                    )}"
                    class="signature-cake-image"
                >
            `;

            pending.classList.remove(
                "shop-art-pending"
            );
        }
    }

   const copy =
    productDescription(
        category,
        flavor
    );

const price =
    category === "half"
        ? C.half.prices[2]
        : category === "chocolate"
            ? C.chocolate.treats[
                flavor
            ].price
            : C.categories[
                category
            ].prices[
                category === "cakes"
                    ? 2
                    : 1
            ];

const place =
    $(
        ".chocolate-collection-product-copy",
        card
    ) || card;

place.insertAdjacentHTML(
    "beforeend",

    `
        ${
            category === "half"
                ? `
                    <span class="shop-badge">
                        Two Flavors
                    </span>
                `
                : ""
        }

        <p class="shop-card-copy">
            ${esc(copy)}
        </p>

        <div class="shop-card-actions">
            <span class="shop-card-price">
                ${M.money(price)}
            </span>

            <button
                class="shop-select"
                type="button"
                aria-label="Choose options for ${esc(
                    displayName(
                        category,
                        flavor
                    )
                )}"
                title="Choose options"
            >${shoppingBagIcon()}</button>
        </div>
    `
);
    const entry = $(
        '[class$="image-wrap"],.dessert-product-image-wrap,.signature-cake-image-wrap,.chocolate-collection-image-wrap',
        card
    );

    const launch = () => {
        if (
            isCardAvailable(
                category,
                flavor
            )
        ) {
            openProduct(
                category,
                flavor
            );
        }
    };

    $(
        ".shop-select",
        card
    ).onclick = launch;

    if (entry) {
        entry.dataset.shopEntry = "";

        entry.tabIndex = 0;

        entry.setAttribute(
            "role",
            "button"
        );

        entry.setAttribute(
            "aria-label",

            "Select " +
            displayName(
                category,
                flavor
            )
        );

        entry.onclick = launch;

        entry.onkeydown = event => {
            if (
                event.key === "Enter" ||
                event.key === " "
            ) {
                event.preventDefault();

                launch();
            }
        };
    }
});


/* =====================================================
   HEADER CART / CROSS-TAB CART UPDATE
===================================================== */

$$(
    ".cart-button"
).forEach(button => {
    button.addEventListener(
        "click",
        event => {
            event.preventDefault();

            openCart();
        }
    );
});

window.addEventListener("tpj-cart-refresh", event => {
    if (JSON.stringify(cart) === JSON.stringify(event.detail)) return;
    cart = event.detail;
    requestKey = null;
    requestBody = null;
    updateCount();
    if (dialog.open) openCart();
});

updateCount();
// Links from other pages open the saved cart immediately.
if (location.hash === "#cart") openCart();

window.addEventListener("hashchange", () => {
    if (location.hash === "#cart" && !dialog.open) {
        openCart();
    }
});
refreshAvailability();

function openCustomProduct(id,item=null,transition=null){
 config=null;editing=item?.id||null;const p=C.customProducts?.[id];if(!p){openDialog('Product unavailable','<p>This product has been removed from the current menu. Please choose another item.</p>');return;}
 const rules=C.productOrdering?.[id],componentMode=rules&&(rules.box||rules.mix||rules.mode==='assortment');let boxEditor=null;
 const variantCopy=(p.variantFamily?'<div id="customVariantSwitcher"><p><strong>'+esc(p.variantFamily.name)+'</strong> · '+esc(p.variantFamily.options.map(o=>o.name+': '+o.value).join(' · '))+'</p></div>':'');
 const info=(p.included?'<p><strong>Includes:</strong> '+esc(p.included)+'</p>':'')+selectedAllergensHTML({category:'custom',product:id,title:p.name});
 const options=variantCopy+'<p class="shop-live">Price per product/package: '+esc(M.money(p.price))+'</p>'+(p.quantityLimit?'<p>Maximum '+p.quantityLimit+' per order.</p>':'')+(p.preorder?'<p>Pre-orders open '+esc(p.preorder.start)+' through '+esc(p.preorder.end)+' (Central time).</p>':'')+'<div id="customBox"></div><label class="shop-field">Choose Quantity<input id="customQuantity" type="number" min="1" max="'+(p.quantityLimit||99)+'" step="1" required value="'+(item?.quantity||1)+'"></label><div id="customModifiers"></div>';
 openDialog(p.name,window.TPJProductDesign.popup({name:p.name,image:p.image?presentationImage(p.image):'',description:p.description,options,info,editing:!!item?.id,price:M.money(p.price*(item?.quantity||1)),drizzle:cheesecakeDrizzle,packageMode:!!componentMode}));
 dialog.classList.add(componentMode?'tpj-tray-dialog':'shop-product-dialog');if(componentMode)dialog.dataset.trayKind='pack';window.TPJProductDesign.apply(dialog,C,'popup','custom:'+id,p.category,p.channel||'menu');
 const nutrition=window.TPJItemNutrition.display(p.nutrition);
 if(nutrition)$('#customQuantity',dialog).closest('label').before(nutrition);
 const field=$('#customQuantity',dialog),total=$('#customTotal',dialog),button=$('#customAdd',dialog),root=$('#customModifiers',dialog);
 if(rules?.quantity===false){field.value=1;field.closest('label').hidden=true;}else window.TPJProductDesign.quantityStepper(field);
 const groups=rules?.modifiers===false?[]:Object.hasOwn(availability.modifiers||{},id)?availability.modifiers[id]:[];
 const previous=Array.isArray(item?.modifierSelections)?item.modifierSelections:[];
 const controls=[];
 if(groups.length){
   const heading=document.createElement('h3');heading.textContent='Customize your dessert';root.append(heading);
   for(const group of groups){
     const saved=previous.find(x=>x.id===group.id)?.option;
     const picker=window.TPJProductDesign.choiceGroup(document,group.name,[{value:'',label:'No selection'},...group.options.map(option=>({value:option,label:group.prices?.[option]?option+' (+$'+(group.prices[option]/100).toFixed(2)+')':option}))],group.options.includes(saved)?saved:'',()=>update());
     root.append(picker.node);controls.push({id:group.id,picker});
   }
 }
 if(previous.some(x=>!groups.some(g=>g.id===x.id&&g.options.includes(x.option)))){
   const message=document.createElement('p');message.setAttribute('role','status');message.textContent='Some saved options are no longer available. Review your choices before updating this item.';root.prepend(message);
 }
 const value=()=>{const selections=controls.filter(c=>c.picker.value()).map(c=>({id:c.id,option:c.picker.value()}));return {category:'custom',product:id,quantity:Number(field.value),id:editing||uid(),...(boxEditor?{boxContents:boxEditor.value(),...(rules.box?{boxSlots:boxEditor.slots()}: {})}:{}),...(selections.length?{modifierSelections:selections}:{})};};
 if(p.variantFamily){const siblings=Object.entries(C.customProducts||{}).filter(([key,v])=>v.variantFamily?.id===p.variantFamily.id&&v.category===p.category&&(v.channel||'menu')===(p.channel||'menu')&&v.visible!==false&&!C.removed?.includes('custom:'+key));if(siblings.length>1){const picker=window.TPJProductDesign.variantPicker(document,siblings,id,{available:key=>!!M.packageComponent(key,availability,now()),requireAvailable:true,onChange:(next,v)=>{if(next===id)return;const current=value(),nextRules=C.productOrdering?.[next],mode=nextRules&&(nextRules.box||nextRules.mix||nextRules.mode==='assortment'),allowed=new Map((nextRules?.choices||[]).map(c=>[c.product,c])),count=new Map();let dropped=0;const old=current.boxSlots||current.boxContents||[],retained=[];if(mode&&nextRules.mode!=='assortment'){for(const key of old){if(!key){if(nextRules.box&&retained.length<nextRules.slots)retained.push(null);continue;}const n=(count.get(key)||0)+1;if(retained.length>=nextRules.slots||!allowed.has(key)||!M.packageComponent(key,availability,now())||n>Math.min(allowed.get(key).limit,nextRules.repeat?nextRules.slots:1)||!nextRules.mix&&count.size&&!count.has(key)){dropped++;continue;}count.set(key,n);retained.push(key);}}else dropped=old.filter(Boolean).length;const qty=nextRules?.quantity===false?1:Math.max(1,Math.min(v.quantityLimit||99,current.quantity||1));const saved={...current,id:editing||null,product:next,quantity:qty};delete saved.boxContents;delete saved.boxSlots;if(mode&&nextRules.mode!=='assortment'){saved.boxContents=retained.filter(Boolean);if(nextRules.box)saved.boxSlots=Array.from({length:nextRules.slots},(_,i)=>retained[i]||null);}openCustomProduct(next,saved,{dropped,from:current.boxContents?.length||0});}});$('#customVariantSwitcher',dialog).replaceChildren(picker.node);if(transition){const note=document.createElement('p');note.className='tpj-variant-status';note.setAttribute('role','status');note.textContent=transition.dropped?transition.dropped+' selection(s) could not carry over. Review your new package.':'Package updated. Compatible selections retained.';picker.node.after(note);picker.node.querySelector('[aria-pressed=true]')?.focus();}}}
 const update=()=>{try{const x=value();M.quoteCart([...cart.filter(v=>v.id!==editing),x],availability,now());const q=M.quote(x,availability,now());if(boxEditor){const info=dialog.querySelector('.shop-about');const summary=info.querySelector('summary');info.replaceChildren(summary);const content=document.createElement('div');content.innerHTML=selectedAllergensHTML(q);info.append(content);}total.textContent=M.money(q.totalCents);button.disabled=false;$('#customError',dialog).textContent='';}catch(e){button.disabled=true;$('#customError',dialog).textContent=e.message;}};if(componentMode){const components={...C.customProducts};for(const c of rules.choices){if(!c.product.startsWith('product:'))continue;const [,group,flavor]=c.product.split(':');components[c.product]={name:M.productName(group,flavor)+' '+C.categories[group].singular,image:imageFor(group,flavor)};}boxEditor=window.TPJProductDesign.box(document,rules,components,item?.boxContents,{imageURL:presentationImage,available:pid=>!!M.packageComponent(pid,availability,now()),onChange:update,initialSlots:item?.boxSlots});$('#customBox',dialog).append(boxEditor.node);}field.oninput=update;window.TPJProductDesign.apply(dialog,C,'popup','custom:'+id,p.category,p.channel||'menu');
 button.onclick=()=>{try{const x=value();M.quoteCart([...cart.filter(v=>v.id!==editing),x],availability,now());if(editing)cart=cart.map(v=>v.id===editing?x:v);else cart.push(x);persist();openCart();}catch(e){$('#customError',dialog).textContent=e.message;}};update();
}

})();
