/* Shared read-only catalog renderer. Checkout handlers are supplied only by the public shop. */
window.TPJShopCards={create(document,options){
'use strict';
let C=options.catalog,M=options.model,availability=options.availability||{revision:0,disabled:[],blockedDates:[]};
const original=options.catalog,categoryAnchors=new Map(),variantChoices=new Map(),API=options.apiBase||'',now=options.now||(()=>new Date()),openProduct=options.openProduct||(()=>{}),openCustomProduct=options.openCustomProduct||(()=>{});
const $=(selector,root=document)=>root.querySelector(selector),$$=(selector,root=document)=>[...root.querySelectorAll(selector)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function isCardAvailable(category, flavor) {
    if (category === "half") return M.halfAvailable(flavor||'half',availability);

    if (category === "chocolate") {
        return (
            M.enabled(
                availability,
                "category:chocolate"
            ) &&
            M.enabled(
                availability,
                "treat:" + flavor
            )
        );
    }

    return M.available(
        category,
        flavor,
        availability
    );
}

function refreshCards() {
    renderOwnerMenu();
    const promotions = document.getElementById("menu-sale-offers");
    if (promotions) {
        const offers = availability.sales ?? [];
        promotions.hidden = !offers.length;
        const rows = offers.map(sale => {
            const row = document.createElement("li");
            const item = sale.category.startsWith('custom:') ? sale.name : sale.name + " (" + sale.packSize +
                (["cakes", "half"].includes(sale.category) ? " layers)" : " per pack)");
            const dates = sale.fulfillmentFrom ? " · Fulfillment " + sale.fulfillmentFrom + " through " + sale.fulfillmentThrough : "";
            row.textContent = ((sale.offerName||sale.campaignName) ? (sale.offerName||sale.campaignName) + " · " : "") + item + " · " + M.money(sale.priceCents) +
                (sale.kind === "sale" ? " (regularly " + M.money(sale.regularCents) + ")" : "") + dates;
            if(sale.perOrder){const limit=document.createElement("span");limit.textContent=" · Up to "+sale.perOrder+" units per campaign order";row.append(limit);}
            if(sale.offerDescription){const copy=document.createElement("p");copy.textContent=sale.offerDescription;row.append(copy);}
            if(sale.image){
                const photo=document.createElement("img");
                photo.src=presentationImage(sale.image);photo.alt="";photo.width=72;photo.height=72;photo.loading="lazy";
                photo.style.objectFit="cover";row.prepend(photo);
            }
            if(sale.campaignId){const link=document.createElement('a');link.href='shop.html?campaign='+encodeURIComponent(sale.campaignId)+'#'+(C.categories[sale.category==='half'?'cakes':sale.category]?.section||'shopContent');link.textContent='Shop this collection';link.className='shop-campaign-link';row.append(' ',link);}
            return row;
        });
        promotions.querySelector("ul").replaceChildren(...rows);
    }
    for(const [id,category]of Object.entries(C.categories)){const originalCategory=original.categories[id];if(category.name!==originalCategory?.name){const heading=document.getElementById(category.section)?.querySelector('h2');if(heading)heading.textContent=category.name;}}
    if(C.chocolate.name!==original.chocolate.name){const heading=document.getElementById('chocolateTreats')?.querySelector('h2');if(heading)heading.textContent=C.chocolate.name;}
    $$("[data-shop-category]").forEach(card => {
        const category=card.dataset.shopCategory,flavor=card.dataset.shopFlavor;
        const assigned=presentationFor(category,flavor).category;card.style.display=((C.removed||[]).some(k=>k==='product:'+(category==='half'?'cakes':category)+':'+flavor||k==='flavor:'+flavor||k==='treat:'+flavor)||assigned&&!M.enabled(availability,'category:'+assigned))?'none':'';
        const price=category==='half'?M.packPrice('half',flavor||'half',2,availability):category==='chocolate'?C.chocolate.treats[flavor]?.price:M.packPrice(category,flavor,category==='cakes'?2:1,availability);
        const image=card.querySelector('img'),replacement=presentationFor(category,flavor).image;if(image){if(!image.hasAttribute('data-original-menu-src'))image.setAttribute('data-original-menu-src',image.getAttribute('src')||'');const desired=replacement?presentationImage(replacement):image.getAttribute('data-original-menu-src');if(desired&&image.getAttribute('src')!==desired)image.setAttribute('src',desired);}
        const priceNode=card.querySelector('.shop-card-price');if(priceNode&&typeof price==='number')priceNode.textContent=M.money(price);
        const copyNode=card.querySelector('.shop-card-copy');if(copyNode)copyNode.textContent=productDescription(category,flavor);
        const titleNode=card.querySelector('h3');if(titleNode)titleNode.textContent=displayName(category,flavor);
        const available = isCardAvailable(
            card.dataset.shopCategory,
            card.dataset.shopFlavor
        );

        card.classList.toggle(
            "shop-is-unavailable",
            !available
        );

        const button = $(
            ".shop-select",
            card
        );

        if (button) {
            button.disabled = !available;

button.innerHTML = available
    ? shoppingBagIcon()
    : '<span aria-hidden="true">—</span>';

button.setAttribute(
    "aria-label",

    available
        ? "Choose options for " + displayName(
            card.dataset.shopCategory,
            card.dataset.shopFlavor
        )
        : displayName(
            card.dataset.shopCategory,
            card.dataset.shopFlavor
        ) + " — Unavailable"
);

button.title = available
    ? "Choose options"
    : "Unavailable";
        }

        const entry = $(
            "[data-shop-entry]",
            card
        );

        if (entry) {
            entry.setAttribute(
                "aria-disabled",
                String(!available)
            );

            entry.tabIndex = available
                ? 0
                : -1;
        }
    });
    if(window.TPJProductDesign)for(const card of $$('[data-shop-category],[data-catalog-key]')){const cat=card.dataset.shopCategory,flavor=card.dataset.shopFlavor,key=card.dataset.studioKey||card.dataset.catalogKey||(cat==='chocolate'?'treat:'+flavor:cat==='half'?'product:cakes:'+(flavor||'half'):'product:'+cat+':'+flavor);const product=key.startsWith('custom:')?C.customProducts?.[key.slice(7)]:null;const category=product?.category||C.productPresentation?.[key]?.category||(key.startsWith('treat:')?'chocolate':key.split(':')[1]);window.TPJProductDesign.apply(card,C,'card',key,category,product?.channel||'menu',product?null:window.TPJProductDesign.campaignFor(availability,cat|| (key.startsWith('product:')?key.split(':')[1]:'')));}
}


function presentationFor(category,flavor){const key=category==='half'?'product:cakes:'+(flavor||'half'):category==='chocolate'?'treat:'+flavor:'product:'+category+':'+flavor;return C.productPresentation?.[key]||{};}
function presentationImage(path){return path.startsWith('/media/')?API+path:path.startsWith('images/')?'../'+path:path;}
function displayName(category, flavor) {
    if(presentationFor(category,flavor).name)return presentationFor(category,flavor).name;
    if (category === "half") {
        return M.halfName(flavor||'half');
    }

    if (category === "cakes") {
        return M.cakeName(flavor);
    }

    if (category === "chocolate") {
        return C.chocolate.treats[
            flavor
        ]?.name;
    }

    return M.productName(category,flavor);
}

const SHOP_COPY = {
    cupcakes: {
        cookies: [
            "Oreo-packed, creamy, chocolatey goodness.",
            "A jumbo vanilla cookies-and-cream cupcake loaded with Oreo flavor, finished with cookies-and-cream frosting, Oreo crumbs, chocolate drizzle, and cookie pieces."
        ],
        strawberry: [
            "Sweet strawberry flavor with an irresistible crunch.",
            "A jumbo strawberry-inspired cupcake layered with sweet strawberry flavor, creamy frosting, strawberry sauce, and our signature strawberry crunch coating."
        ],
        biscoff: [
            "Warm spiced cookie butter in every bite.",
            "A jumbo cookie-butter cupcake finished with creamy Biscoff frosting, cookie butter drizzle, crushed Biscoff cookies, and plenty of caramelized cookie crunch."
        ],
        chocolate: [
            "Rich chocolate stacked on even more chocolate.",
            "A jumbo chocolate cupcake loaded with rich chocolate flavor, finished with chocolate frosting, silky chocolate drizzle, brownie pieces, and chocolate crumbs."
        ],
        snickers: [
            "Chocolate, caramel, peanuts, and pure indulgence.",
            "A jumbo chocolate cupcake loaded with caramel, chocolate, and peanut flavor, topped with creamy frosting, caramel and chocolate drizzle, chopped peanuts, and Snickers pieces."
        ],
        banana: [
            "Creamy banana pudding meets jumbo cupcake.",
            "A jumbo vanilla-banana cupcake inspired by classic banana pudding, topped with creamy pudding-style frosting, vanilla wafer crumbs, banana pudding, and vanilla wafer pieces."
        ],
        redvelvet: [
            "Velvety cocoa flavor with creamy richness.",
            "A jumbo red velvet cupcake finished with creamy cream-cheese-style frosting, red velvet cake crumbs, a smooth drizzle, and loaded red velvet pieces."
        ],
        birthday: [
            "Sprinkles, vanilla, and birthday-cake nostalgia.",
            "A jumbo funfetti-style cupcake topped with creamy birthday-cake frosting, colorful sprinkles, cake crumbs, white drizzle, and chunks of birthday cake."
        ],
        cinnamon: [
            "Warm cinnamon-sugar flavor, cupcake style.",
            "A jumbo cinnamon-inspired cupcake layered with brown sugar and warm spice, finished with creamy frosting, cinnamon crumble, vanilla glaze, and cinnamon-roll pieces."
        ],
        peach: [
            "Juicy peach flavor with buttery cobbler crunch.",
            "A jumbo peach cobbler cupcake layered with sweet peach filling, creamy frosting, cinnamon-spiced cobbler crumble, peach drizzle, and peach pieces."
        ]
    },

    jars: {
        cookies: [
            "Creamy cheesecake layered with Oreo overload.",
            "A 6 oz layered dessert packed with creamy cheesecake filling, Oreo crumbs, cookies-and-cream layers, chocolate drizzle, and crushed Oreo pieces."
        ],
        strawberry: [
            "Creamy strawberry layers with signature crunch.",
            "A 6 oz layered strawberry cheesecake dessert with creamy filling, strawberry sauce, cake and crumb layers, and our signature strawberry crunch."
        ],
        biscoff: [
            "Cookie butter, cheesecake, and Biscoff crunch.",
            "A 6 oz layered dessert featuring creamy cheesecake filling, Biscoff cookie butter, crushed Biscoff cookies, cake layers, and rich cookie-butter drizzle."
        ],
        chocolate: [
            "Deep chocolate layers for serious chocolate cravings.",
            "A 6 oz chocolate-loaded dessert layered with creamy chocolate filling, chocolate cake or brownie pieces, chocolate sauce, and rich chocolate crumbs."
        ],
        snickers: [
            "Cheesecake layered with caramel, chocolate, and peanuts.",
            "A 6 oz layered Snickers dessert packed with creamy cheesecake filling, chocolate cake, caramel, chocolate sauce, peanuts, and chopped Snickers pieces."
        ],
        banana: [
            "Classic banana pudding with a loaded twist.",
            "A 6 oz layered banana pudding dessert with creamy banana filling, vanilla wafers, soft cake layers, wafer crumbs, and a rich whipped finish."
        ],
        redvelvet: [
            "Red velvet cake layered with creamy cheesecake.",
            "A 6 oz red velvet dessert layered with creamy cheesecake filling, red velvet cake pieces, smooth cream-cheese-style layers, and red velvet crumbs."
        ],
        birthday: [
            "Funfetti layers packed with birthday-cake flavor.",
            "A 6 oz birthday-cake dessert layered with creamy cheesecake filling, funfetti cake, sprinkles, cake crumbs, and sweet vanilla birthday-cake flavor."
        ],
        cinnamon: [
            "Creamy cinnamon layers with warm brown sugar flavor.",
            "A 6 oz cinnamon-roll-inspired dessert layered with creamy filling, cinnamon cake pieces, brown sugar crumble, vanilla glaze, and cinnamon-roll pieces."
        ],
        peach: [
            "Peach cobbler layered with creamy cheesecake.",
            "A 6 oz peach cobbler dessert layered with creamy cheesecake filling, sweet peaches, cake or crumble layers, cinnamon-spiced cobbler topping, and peach sauce."
        ],
        strawberrybanana: [
            "Strawberry and banana pudding in one loaded jar.",
            "A 6 oz layered dessert combining creamy banana pudding with strawberries, vanilla wafers, strawberry sauce, and soft cake and crumb layers."
        ]
    },

    apples: {
        cookies: [
            "Crunchy apple, creamy cheesecake, Oreo everything.",
            "A crisp Granny Smith apple stuffed and loaded with creamy cheesecake filling, coated in cookies-and-cream crunch, drizzled with white chocolate, and topped with cheesecake and Oreo pieces."
        ],
        strawberry: [
            "Strawberry crunch outside, cheesecake chaos inside.",
            "A crisp Granny Smith apple filled with creamy cheesecake, coated in strawberry crunch, finished with strawberry sauce and white drizzle, and crowned with cheesecake and strawberry topping."
        ],
        biscoff: [
            "Tart apple meets rich cookie-butter cheesecake.",
            "A crisp Granny Smith apple loaded with creamy cheesecake, coated in Biscoff crumbs, drizzled with cookie butter, and topped with cheesecake and Biscoff cookies."
        ],
        snickers: [
            "Caramel, chocolate, peanuts, cheesecake, and crunch.",
            "A crisp Granny Smith apple stuffed with cheesecake filling, covered in chocolate-peanut crunch, finished with caramel and chocolate drizzle, and topped with cheesecake and Snickers pieces."
        ],
        banana: [
            "Banana pudding meets cheesecake-stuffed apple.",
            "A crisp Granny Smith apple filled with creamy cheesecake, coated in vanilla wafer crumbs, topped with banana-pudding flavor, cheesecake, wafers, and a creamy vanilla drizzle."
        ],
        redvelvet: [
            "Cheesecake-stuffed apple with red velvet richness.",
            "A crisp Granny Smith apple filled with creamy cheesecake, coated in red velvet crumbs, finished with a sweet cream drizzle, and topped with cheesecake and red velvet cake pieces."
        ],
        birthday: [
            "Sprinkles, cheesecake, and celebration in every bite.",
            "A crisp Granny Smith apple stuffed with creamy cheesecake, coated in birthday-cake crumbs and sprinkles, finished with white drizzle, and topped with cheesecake and colorful cake pieces."
        ]
    },

    cakes: {
        cookies: [
            "Oreo-packed from top to crumb-coated bottom.",
            "A 6-inch Signature Cake with a cookies-and-cream cake profile, Oreo buttercream, rich chocolate drip, Oreo crumb coating, piped swirls, cookie crumbs, and Oreo pieces. Available in 2 or 3 full cake layers."
        ],
        strawberry: [
            "Strawberry sweetness wrapped in signature crunch.",
            "A 6-inch Signature Cake featuring strawberry cake flavor, strawberry buttercream and filling, glossy strawberry drip, strawberry crunch coating, piped swirls, and fresh strawberries. Available in 2 or 3 full cake layers."
        ],
        biscoff: [
            "Cookie butter from the inside out.",
            "A 6-inch Signature Cake featuring Biscoff-flavored cake, cookie-butter buttercream and filling, Biscoff spread drip, cookie crumb coating, piped swirls, and Biscoff cookies. Available in 2 or 3 full cake layers."
        ],
        chocolate: [
            "Chocolate cake pushed all the way overboard.",
            "A 6-inch chocolate Signature Cake layered with chocolate buttercream and ganache, finished with dark chocolate drip, brownie-chocolate crumb coating, chocolate swirls, brownie chunks, and chocolate pieces. Available in 2 or 3 full cake layers."
        ],
        redvelvet: [
            "Classic red velvet with a loaded finish.",
            "A 6-inch red velvet Signature Cake paired with cream-cheese-style frosting, a creamy white drip, red velvet crumb coating, piped swirls, and red velvet cake pieces. Available in 2 or 3 full cake layers."
        ],
        birthday: [
            "Funfetti celebration baked into every layer.",
            "A 6-inch funfetti Signature Cake with birthday-cake buttercream and filling, white vanilla drip, colorful sprinkle coating, piped swirls, rainbow sprinkles, and birthday cake pieces. Available in 2 or 3 full cake layers."
        ],
        banana: [
            "Banana pudding transformed into a loaded cake.",
            "A 6-inch banana-pudding Signature Cake layered with creamy banana-pudding filling and vanilla-banana buttercream, finished with a creamy vanilla drip, vanilla-wafer crumb coating, piped swirls, wafers, banana pudding, and banana garnish. Available in 2 or 3 full cake layers."
        ]
    },

    half: {
        half: [
            "Two Signature flavors. One seriously loaded cake.",
            "Can't choose just one? Pick two Signature flavors and get both in one 6-inch cake. Every cake layer is split evenly between your two selections, while each half of the exterior receives its own matching frosting, drip, crunch, and toppings."
        ]
    },

    chocolate: {
        strawberry: [
            "Fresh strawberries dressed for dessert.",
            "Fresh strawberries dipped in your choice of milk, white, or dark chocolate, then finished with your choice of Strawberry Crunch, Biscoff Cookie Butter, Cookies & Cream, or Birthday Cake topping—or choose No Topping."
        ],
        oreo: [
            "Classic Oreos dipped, drizzled, and loaded.",
            "Oreo cookies coated in your choice of milk, white, or dark chocolate and finished with your choice of Strawberry Crunch, Biscoff Cookie Butter, Cookies & Cream, or Birthday Cake topping—or choose No Topping."
        ],
        pretzel: [
            "Salty crunch covered in loaded chocolate.",
            "Crisp pretzel rods dipped in your choice of milk, white, or dark chocolate and finished with your choice of Strawberry Crunch, Biscoff Cookie Butter, Cookies & Cream, or Birthday Cake topping—or choose No Topping."
        ],
        rice: [
            "Crispy, chewy, chocolate-covered goodness.",
            "Classic crispy marshmallow treats coated in your choice of milk, white, or dark chocolate and finished with your choice of Strawberry Crunch, Biscoff Cookie Butter, Cookies & Cream, or Birthday Cake topping—or choose No Topping."
        ]
    }
};

function productDescription(category, flavor, popup = false) {
    const override=presentationFor(category,flavor).description;if(override)return override;
    if(Object.hasOwn(C.ownerDescriptions||{},category))return C.ownerDescriptions[category];
    const key = category === "half" ? "half" : flavor;

    return SHOP_COPY[category]?.[key]?.[popup ? 1 : 0] || "";
}

function shoppingBagIcon() {
    return `
        <svg
            class="shop-bag-icon"
            viewBox="0 0 32 36"
            fill="none"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="M6 11h20l2 21H4L6 11Z"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linejoin="round"
            />
            <path
                d="M11 13V8a5 5 0 0 1 10 0v5"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
            />
            <path
                d="M16 19v8m-4-4h8"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
            />
        </svg>
    `;
}

function ensureSignatureCards() {
    const grid = $(
        "#signatureCakes .signature-cake-grid"
    );

    if (!grid) {
        return;
    }

    const definitions = [
        {
            category: "cakes",
            flavor: "banana",
            name: "Banana Pudding"
        },
        {
            category: "half",
            flavor: "half",
            name: C.half.name
        }
    ];

    definitions.forEach(item => {
        let card = $$("article", grid).find(article =>
            article.dataset.shopFlavor === item.flavor ||
            $("h3", article)?.textContent.trim() === item.name
        );

        if (!card) {
            card = document.createElement("article");
        }

        card.classList.add("signature-cake-product");

        card.dataset.shopCategory = item.category;
        card.dataset.shopFlavor = item.flavor;

        card.innerHTML = `
            <div
                class="signature-cake-image-wrap"
                data-shop-art
            >
                <img
                    src="${esc(
                        C.newCakeAssets[item.flavor]
                    )}"
                    alt="${esc(item.name)} Signature Cake"
                    class="signature-cake-image"
                >
            </div>

            <h3>${esc(item.name)}</h3>
        `;

        grid.append(card);
    });
}

function chocolatePieceArt(id, piece) {
    const kinds = {
        pretzel: 'Pretzel',
        oreo: 'Oreo',
        strawberry: 'Strawberries',
        rice: 'Rice-Krispy'
    };

    const flavors = {
        birthday: 'Birthday',
        biscoff: 'Biscoff',
        cookies: 'Oreo',
        strawberry: 'Strawberry'
    };

    const bases = {
        white: 'White',
        milk: 'Milk',
        dark: 'Dark'
    };

    const kind = kinds[C.chocolate.treats[id]?.baseTreat || id];
    if (!kind) return null;

    const base = bases[piece?.base]
        ? piece.base
        : 'white';

    const finishedFlavor =
        flavors[piece?.topping] || null;

    const variant = finishedFlavor
        ? (base === 'white'
            ? finishedFlavor
            : bases[base] + '-' + finishedFlavor)
        : bases[base];

    return {
        src: encodeURI(
            '../images/Shop/Chocolate Treats/' +
            'Chocolate-' + variant + '-' + kind + '.png'
        ),
        finishedFlavor,
        noTopping: piece?.topping === 'none'
    };
}

function renderOwnerMenu(){
 for(const [card,anchor]of categoryAnchors){if(anchor.isConnected)anchor.after(card);}
 $$('[data-owner-menu]').forEach(n=>n.remove());
 const collection=options.collection();
 const selected=['seasonal','sale'].includes(collection)?collection:'menu';
 const published=(id,p)=>!!p.category&&p.visible!==false&&!C.removed?.includes('custom:'+id)&&M.enabled(availability,'category:'+p.category);
 const orderable=(id,p)=>published(id,p)&&M.enabled(availability,'custom:'+id)&&(!p.preorder||(p.preorder.start<=M.dateKey(now())&&p.preorder.end>=M.dateKey(now())));
 const inCollection=(p)=>(p.channel||'menu')===selected;
 const parent=document.getElementById('shopContent');
 if(!parent)return;
 const collectionLinks=document.createElement('nav');collectionLinks.dataset.ownerMenu='';collectionLinks.className='dessert-section-inner tpj-collection-links';collectionLinks.setAttribute('aria-label','Dessert collections');
 for(const [id,label] of [['menu','Menu'],['seasonal','Seasonal Items'],['sale','Sale Items']]){if(id===selected||id==='menu'&&selected==='menu'||id!=='menu'&&!Object.entries(C.customProducts||{}).some(([key,p])=>p.channel===id&&orderable(key,p)))continue;const a=document.createElement('a');a.className='shop-button';a.href=id==='menu'?'shop.html':'shop.html?collection='+id;a.textContent=label;collectionLinks.append(a);}
 if(collectionLinks.childElementCount)parent.prepend(collectionLinks);

 for(const [id,definition]of Object.entries(C.categories)){const section=document.getElementById(definition.section),removed=(C.removed||[]).includes('category:'+id);if(section)section.style.display=removed||selected!=='menu'?'none':'';document.querySelectorAll('a[href="#'+definition.section+'"]').forEach(a=>a.style.display=removed||selected!=='menu'?'none':'');}
 const chocolate=document.getElementById('chocolateTreats');if(chocolate)chocolate.style.display=(C.removed||[]).includes('category:chocolate')||selected!=='menu'?'none':'';
 const sections = C.menuSections || {};
 for(const [id,name] of Object.entries(sections)){
   if(selected!=='menu')continue;
   if(C.removed?.includes('category:'+id)||!M.enabled(availability,'category:'+id))continue;
   if(!Object.entries(C.customProducts||{}).some(([key,item])=>item.category===id && inCollection(item) && published(key,item))&&!Object.values(C.productPresentation||{}).some(item=>item.category===id)) continue;
   const section=document.createElement('section');
   section.id=id; section.dataset.ownerMenu=''; section.className='dessert-section';
   const heading=document.createElement('h2');
   heading.className='dessert-section-title';
   const label=document.createElement('span'); label.textContent=name; heading.append(label);
   const grid=document.createElement('div'); grid.className='dessert-product-grid';
   const inner=document.createElement('div'); inner.className='dessert-section-inner';
   inner.append(heading,grid); section.append(inner);
   document.getElementById('shopContent').append(section);
 }
 const gridFor=category=>document.getElementById(category==='chocolate'?'chocolateTreats':Object.hasOwn(sections,category)?category:C.categories[category]?.section)?.querySelector('.dessert-product-grid,.signature-cake-grid,.chocolate-collection-grid');
 if(selected==='menu')for(const card of $$('[data-shop-category]')){const {shopCategory,shopFlavor}=card.dataset;const assigned=presentationFor(shopCategory,shopFlavor).category;const grid=assigned&&gridFor(assigned);if(!grid||grid===card.parentElement||!M.enabled(availability,'category:'+assigned))continue;if(!categoryAnchors.has(card)){const anchor=document.createComment('original item position');card.before(anchor);categoryAnchors.set(card,anchor);}grid.append(card);}
 let collectionGrid=null;
 if(selected!=='menu'){
   const section=document.createElement('section');section.dataset.ownerMenu='';section.className='dessert-section';const inner=document.createElement('div');inner.className='dessert-section-inner';const title=document.createElement('h2');title.className='dessert-section-title';title.textContent=selected==='seasonal'?'Seasonal Items':'Sale Items';collectionGrid=document.createElement('div');collectionGrid.className='dessert-product-grid';inner.append(title,collectionGrid);section.append(inner);parent.append(section);
 }
 function cardFor(category,title,image,description,price,onChoose,featured=false,unavailableLabel='Sold Out') {
   const sectionId=category==='chocolate'?'chocolateTreats':Object.hasOwn(sections,category)?category:C.categories[category]?.section;
   const grid=collectionGrid||document.getElementById(sectionId)?.querySelector('.dessert-product-grid,.signature-cake-grid,.chocolate-collection-grid');
   if(!grid)return null;
   const card=window.TPJProductDesign.card(document,{category,title,image:image?presentationImage(image):'',description,price:M.money(price),choose:onChoose,featured,unavailableLabel,bag:shoppingBagIcon()});
   card.dataset.ownerMenu='';grid.append(card);return card;
 }
 const families=new Map();
 for(const [id,p] of Object.entries(C.customProducts||{})){
   if(!published(id,p)||!inCollection(p))continue;
   if(p.variantFamily){const key=JSON.stringify([p.variantFamily.id,p.category,p.channel||'menu']);if(!families.has(key))families.set(key,[]);families.get(key).push([id,p]);continue;}
   const choose=orderable(id,p)?()=>openCustomProduct(id):null;
   const ordering=p.preorder?'Pre-orders open '+p.preorder.start+' through '+p.preorder.end+' (Central time).':'';
   const card=cardFor(p.category,p.name,p.image,[p.description,ordering].filter(Boolean).join(' '),p.price,choose,p.featured,p.preorder&&M.dateKey()<p.preorder.start?'Ordering opens '+p.preorder.start:p.preorder&&M.dateKey()>p.preorder.end?'Ordering closed':'Sold Out');if(card)card.dataset.catalogKey='custom:'+id;
 }
 for(const [familyKey,variants] of families){
   const rank=id=>{const i=(C.itemOrder||[]).indexOf('custom:'+id);return i<0?10000:i;};variants.sort((a,b)=>rank(a[0])-rank(b[0]));const [firstId,first]=variants[0];const initial=variants.find(([id])=>id===variantChoices.get(familyKey))||variants.find(([id,p])=>orderable(id,p))||variants[0];const [id,p]=initial;
   const card=cardFor(first.category,first.variantFamily.name,p.image,p.description,p.price,()=>openCustomProduct(id),variants.some(([,v])=>v.featured));if(!card)continue;card.dataset.catalogKey='custom:'+firstId;
   const picker=window.TPJProductDesign.variantPicker(document,variants,id,{available:orderable,onChange:(key,v)=>{variantChoices.set(familyKey,key);update(key,v);}});card.querySelector('.shop-card-actions').before(picker.node);
   function update(key,v){const available=orderable(key,v);card.querySelector('.shop-card-copy').textContent=[v.description,v.preorder?'Pre-orders '+v.preorder.start+' through '+v.preorder.end:''].filter(Boolean).join(' ');card.querySelector('.shop-card-price').textContent=M.money(v.price);const img=card.querySelector('img');img.hidden=!v.image;if(v.image){img.alt=v.name;img.src=presentationImage(v.image);}window.TPJProductDesign.setAction(card,available?()=>openCustomProduct(key):null,first.variantFamily.name,shoppingBagIcon(),'Unavailable');card.dataset.studioKey='custom:'+key;window.TPJProductDesign.apply(card,C,'card','custom:'+key,v.category,v.channel||'menu');}
   update(id,p);
 }
 if(collectionGrid&&!collectionGrid.childElementCount){const empty=document.createElement('p');empty.textContent='No items are currently listed in this collection.';collectionGrid.append(empty);}
 if(selected==='menu')for(const [id,p]of Object.entries(C.ownerExtraFlavors||{}))for(const category of p.categories){
   const key='product:'+category+':'+id,details=presentationFor(category,id),assigned=details.category||category;
   if((C.removed||[]).some(k=>k===key||k==='flavor:'+id)||!M.enabled(availability,'category:'+category)||!M.enabled(availability,'category:'+assigned))continue;
   const choose=M.available(category,id,availability)?()=>openProduct(category,id):null;
   const card=cardFor(assigned,displayName(category,id),details.image||p.image,details.description||C.categories[category].description,M.packPrice(category,id,Object.keys(C.categories[category].prices)[0],availability),choose);if(card)card.dataset.catalogKey=key;
 }
 if(selected==='menu')for(const [id,p]of Object.entries(C.extraHalves||{})){
   const key='product:cakes:'+id,details=presentationFor('half',id),category=details.category||'cakes';
   if((C.removed||[]).includes(key)||!M.enabled(availability,'category:cakes')||!M.enabled(availability,'category:'+category))continue;
   const choose=M.halfAvailable(id,availability)?()=>openProduct('half',id):null;
   const card=cardFor(category,displayName('half',id),details.image||C.newCakeAssets.half,productDescription('half',id),M.packPrice('half',id,2,availability),choose);if(card)card.dataset.catalogKey=key;
 }
 if(selected==='menu')for(const [id,treat] of Object.entries(C.chocolate.treats)){
   if(!treat.baseTreat||(C.removed||[]).includes('treat:'+id)||!M.enabled(availability,'category:chocolate'))continue;
   const details=presentationFor('chocolate',id),category=details.category||'chocolate';
   if(!M.enabled(availability,'category:'+category))continue;
   const photo=details.image||chocolatePieceArt(id)?.src||'';
   const choose=M.enabled(availability,'treat:'+id)?()=>openProduct('chocolate',id):null;
   const card=cardFor(category,treat.name,photo,details.description||'',treat.price,choose);if(card)card.dataset.catalogKey='treat:'+id;
 }
 if(C.itemOrder?.length){
   const rank=new Map(C.itemOrder.map((key,i)=>[key,i]));
   for(const grid of parent.querySelectorAll('.dessert-product-grid,.signature-cake-grid,.chocolate-collection-grid')){
    const keyed=[...grid.children].map((n,i)=>{const cat=n.dataset.shopCategory,flavor=n.dataset.shopFlavor;const key=n.dataset.catalogKey||(cat==='chocolate'?'treat:'+flavor:cat==='half'?'product:cakes:'+(flavor||'half'):cat&&flavor?'product:'+cat+':'+flavor:null);return {n,i,key};}).filter(x=>x.key);const order=[...keyed].sort((a,b)=>(rank.get(a.key)??10000+a.i)-(rank.get(b.key)??10000+b.i));const slots=keyed.map(x=>{const slot=document.createComment('item order');x.n.before(slot);return slot;});slots.forEach((slot,i)=>slot.replaceWith(order[i].n));
   }
 }
 if(selected==='menu'&&C.categoryOrder?.length){
   const parent=document.getElementById('shopContent');
   const nodes=C.categoryOrder.map(id=>document.getElementById(id==='chocolate'?'chocolateTreats':C.categories[id]?.section||id)).filter(n=>n?.parentElement===parent);
   const selected=new Set(nodes);const slots=[...parent.children].filter(n=>selected.has(n)).map(n=>{const slot=document.createComment('category');n.before(slot);return slot;});
   slots.forEach((slot,i)=>slot.replaceWith(nodes[i]));
 }
}

function initialize(){
ensureSignatureCards();

for (
    const [category, definition]
    of Object.entries(
        C.categories
    )
) {
    const section =
        document.getElementById(
            definition.section
        );

    if (!section) {
        continue;
    }

    $$(
        "article",
        section
    ).forEach(card => {
        if (
            card.dataset.shopCategory
        ) {
            return;
        }

        const name = $(
            "h3",
            card
        )?.textContent.trim();

        const flavor =
            Object.keys(
                C.flavors
            ).find(
                id =>
                    C.flavors[id] === name
            ) ||
            C.cardAliases[name];

        if (
            flavor &&
            definition.flavors
                .includes(flavor)
        ) {
            card.dataset.shopCategory =
                category;

            card.dataset.shopFlavor =
                flavor;
        }
    });
}

const treatCards = {
    Strawberries: "strawberry",
    Oreos: "oreo",
    "Pretzel Rods": "pretzel",
    "Rice Krispy Treats": "rice",
    "Rice Krispie Treats": "rice"
};

$$(
    "#chocolateTreats article"
).forEach(card => {
    const flavor = treatCards[
        $(
            "h3",
            card
        )?.textContent.trim()
    ];

    if (flavor) {
        card.dataset.shopCategory =
            "chocolate";

        card.dataset.shopFlavor =
            flavor;
    }
});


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
        ? M.packPrice('half',flavor||'half',2,availability)
        : category === "chocolate"
            ? C.chocolate.treats[
                flavor
            ].price
            : M.packPrice(category,flavor,category==='cakes'?2:1,availability);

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



}
return {initialize,refresh:refreshCards,set(c,m,a){C=c;M=m;availability=a;},presentationFor,presentationImage,displayName,productDescription,chocolatePieceArt,isCardAvailable,shoppingBagIcon};
}};

/* One allowlisted appearance renderer for the public Menu and the owner preview.
 * Styling never writes catalog prices, checkout rules or historical order data. */
window.TPJProductDesign=(()=>{
 const fonts={poppins:'Poppins, sans-serif',lilita:'"Lilita One", cursive',caveat:'Caveat, cursive',chewy:'Chewy, cursive',serif:'Georgia, serif',sans:'Arial, sans-serif'};
 const properties={font:'font-family',size:'font-size',weight:'font-weight',italic:'font-style',spacing:'letter-spacing',lineHeight:'line-height',casing:'text-transform',decoration:'text-decoration-line',effect:'text-shadow',align:'text-align',color:'color',background:'background',radius:'border-radius',gap:'gap',padding:'padding',imageScale:'scale',fit:'object-fit'};
 const selectors={card:{title:'h3',description:'.shop-card-copy',price:'.shop-card-price',bag:'.shop-select',image:'img',surface:null},popup:{title:'.shop-product-name,.tpj-tray-heading h2',description:'.shop-product-intro p,.tpj-package-description',price:'#shopLivePrice,#customTotal',action:'.shop-add-dessert,.tpj-tray-add-button',image:'.shop-product-visual img,.tpj-tray-slot .tpj-slot-open img',surface:null}};
 const originals=new WeakMap(),structures=new WeakMap();
 const textEffects={none:'none',soft:'0 2px 6px #421a1226',lift:'0 3px 0 #f6c6da',outline:'1px 0 #421a12,-1px 0 #421a12,0 1px #421a12,0 -1px #421a12'};
 function typeface(doc,value){
   const name=({poppins:'Poppins',lilita:'Lilita One',caveat:'Caveat',chewy:'Chewy'})[value]||value;
   if(Object.hasOwn(window.TPJFontFiles,name)){
     window.TPJLoadTypeface(doc,name).catch(()=>{});
     return '"'+name+'", Georgia, serif';
   }
   return fonts[value]||'';
 }

 const layers=['image','title','description','actions'];
 const layerSelectors={image:'.dessert-product-image-wrap',title:'h3,.shop-badge',description:'.shop-card-copy',actions:'.tpj-variant-picker,.shop-card-actions,.tpj-sold-out-copy'};
 function restoreLayers(root){const structure=structures.get(root);if(!structure)return;for(const [parent,children]of structure)for(const child of children)if(root.contains(child))parent.append(child);structures.delete(root);root.removeAttribute('data-tpj-layer-order');}
 function orderLayers(root,order){if(!Array.isArray(order)||order.length!==layers.length||new Set(order).size!==layers.length||order.some(x=>!layers.includes(x)))return;const wrap=root.querySelector(':scope > .chocolate-collection-product-copy');const parents=wrap?[root,wrap]:[root],groups={};for(const key of layers)groups[key]=[...root.querySelectorAll(layerSelectors[key])].filter(n=>parents.includes(n.parentElement));structures.set(root,parents.map(n=>[n,[...n.children]]));for(const key of order)for(const node of groups[key])root.append(node);root.dataset.tpjLayerOrder=order.join(' ');}

 function reset(node){const map=originals.get(node);if(!map)return;for(const [key,[value,priority]]of map){if(value)node.style.setProperty(key,value,priority);else node.style.removeProperty(key);}originals.delete(node);}
 function clear(root){restoreLayers(root);reset(root);root.removeAttribute('data-tpj-design-layout');root.querySelectorAll('*').forEach(reset);}
 function resolved(config,view,key,category,channel,campaign){const out={};for(const scope of ['menu','category:'+category,'collection:'+channel,...(campaign?['campaign:'+campaign]:[]),'item:'+key])for(const [element,values]of Object.entries(config.productStudio?.published?.[scope]?.[view]||{}))out[element]={...out[element],...values};return out;}
 function apply(root,config,view,key,category,channel,campaign){clear(root);const design=resolved(config,view,key,category,channel,campaign);if(design.surface?.layout)root.dataset.tpjDesignLayout=design.surface.layout;if(view==='card'&&design.surface?.layerOrder)orderLayers(root,design.surface.layerOrder);for(const [element,values] of Object.entries(design)){if(!Object.hasOwn(selectors[view],element))continue;const selector=selectors[view][element],nodes=selector?[...root.querySelectorAll(selector)]:[root];for(const node of nodes){const original=new Map();for(const [name,value]of Object.entries(values)){const css=properties[name];if(!css)continue;let val=name==='font'?typeface(node.ownerDocument,value):name==='effect'?textEffects[value]:name==='italic'?(value?'italic':'normal'):['size','spacing','radius','gap','padding'].includes(name)?`calc(${Number(value)}px * var(--shop-control-scale, 1))`:name==='imageScale'?String(value/100):String(value);if(!val||!CSS.supports(css,val))continue;original.set(css,[node.style.getPropertyValue(css),node.style.getPropertyPriority(css)]);node.style.setProperty(css,val,'important');}if(original.size)originals.set(node,original);}}}
 const el=(doc,tag,cls,text)=>{const n=doc.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
 // Semantic choice groups use stable option nodes, not a recreated dropdown per edit.
 function choiceGroup(doc,label,entries,initial,onChange=()=>{}){
  const root=el(doc,'fieldset','tpj-choice-group');root.append(el(doc,'legend','',label));const options=el(doc,'div','tpj-choice-options');root.append(options);let current=initial;const nodes=new Map();
  function set(value){current=value;for(const [key,b]of nodes){b.setAttribute('aria-pressed',String(key===current));b.tabIndex=key===current?0:-1;}}
  function pick(value,focus=false){const b=nodes.get(value);if(!b||b.disabled)return;set(value);onChange(value);if(focus)b.focus();}
  for(const item of entries){const b=el(doc,'button','tpj-choice-tile');b.type='button';b.append(el(doc,'span','',item.label));if(item.note)b.append(el(doc,'small','',item.note));b.disabled=!!item.disabled;b.setAttribute('aria-label',label+': '+item.label);b.onclick=()=>pick(item.value);b.onkeydown=e=>{const enabled=[...nodes].filter(([,b])=>!b.disabled).map(([k])=>k),i=enabled.indexOf(item.value);const offset={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(offset!==undefined){e.preventDefault();pick(enabled[(i+offset+enabled.length)%enabled.length],true);}else if(e.key==='Home'||e.key==='End'){e.preventDefault();pick(e.key==='Home'?enabled[0]:enabled.at(-1),true);}};nodes.set(item.value,b);options.append(b);}
  set(nodes.has(initial)&&!nodes.get(initial).disabled?initial:[...nodes].find(([,b])=>!b.disabled)?.[0]);return {node:root,value:()=>current,set};
 }
 function variantPicker(doc,variants,initial,{available=()=>true,onChange=()=>{},requireAvailable=false}={}){
  const root=el(doc,'div','tpj-variant-picker'),status=el(doc,'p','tpj-variant-status');status.setAttribute('role','status');let selected=variants.find(([id])=>id===initial)||variants[0];const groups=[];
  const dimensions=selected[1].variantFamily.options.map(o=>o.name);for(const [i,label]of dimensions.entries()){
   const values=[...new Set(variants.map(([,v])=>v.variantFamily.options[i].value))];const group=choiceGroup(doc,label,values.map(value=>({value,label:value,disabled:requireAvailable&&!variants.some(([id,v])=>v.variantFamily.options[i].value===value&&available(id,v))})),selected[1].variantFamily.options[i].value,value=>{const candidates=variants.filter(([id,v])=>v.variantFamily.options[i].value===value&&(!requireAvailable||available(id,v)));const score=v=>v.variantFamily.options.reduce((n,o,k)=>n+(k!==i&&o.value===selected[1].variantFamily.options[k].value?1:0),0);candidates.sort((a,b)=>score(b[1])-score(a[1])||Number(available(b[0],b[1]))-Number(available(a[0],a[1])));if(candidates.length)select(candidates[0][0]);});groups.push(group);root.append(group.node);
  }
  root.append(status);function select(id,emit=true){const variant=variants.find(([k])=>k===id);if(!variant)return;selected=variant;groups.forEach((g,i)=>g.set(selected[1].variantFamily.options[i].value));status.textContent=available(...selected)?'Available':'Unavailable · choose another option';status.dataset.available=String(available(...selected));if(emit)onChange(...selected);}
  select(selected[0],false);return {node:root,value:()=>selected[0],select};
 }
 function setAction(card,choose,title,bag,unavailable='Sold Out'){
   const button=card.querySelector('.shop-select'),entry=card.querySelector('[data-shop-entry]');const active=typeof choose==='function';
   button.disabled=!active;button.innerHTML=active?bag:'<span aria-hidden="true">—</span>';button.setAttribute('aria-label',active?'Choose options for '+title:title+' — '+unavailable);button.title=active?'Choose options':unavailable;button.onclick=active?choose:null;
   entry.tabIndex=active?0:-1;entry.setAttribute('aria-disabled',String(!active));entry.setAttribute('aria-label','Select '+title);entry.onclick=active?choose:null;entry.onkeydown=e=>{if(active&&['Enter',' '].includes(e.key)){e.preventDefault();choose();}};
   card.classList.toggle('shop-is-unavailable',!active);const note=card.querySelector('.tpj-sold-out-copy');note.hidden=active;note.textContent=unavailable==='Sold Out'?'Sold out. Gone too fast!':unavailable;
 }
 function card(doc,{category,title,image,description,price,choose,featured,unavailableLabel='Sold Out',bag}){
   const node=el(doc,'article','dessert-product tpj-owner-product');node.dataset.tpjProduct='';
   const type=category==='jars'?'jar':category==='apples'?'apple':category==='cakes'?'signature-cake':category==='chocolate'?'chocolate-collection':'';
   if(type)node.classList.add(type+'-product');
   const imageClass=category==='cakes'?'signature-cake':category==='chocolate'?'chocolate-collection':type?type+'-product':'';const wrap=el(doc,'div','dessert-product-image-wrap'+(imageClass?' '+imageClass+'-image-wrap':''));wrap.dataset.shopEntry='';wrap.setAttribute('role','button');const img=el(doc,'img','dessert-product-image'+(imageClass?' '+imageClass+'-image':''));img.alt=title;img.loading='eager';img.hidden=!image;if(image)img.src=image;wrap.append(img);node.append(wrap);
   const copy=category==='chocolate'?el(doc,'div','chocolate-collection-product-copy'):node;if(copy!==node)node.append(copy);
   copy.append(el(doc,'h3','',title));if(featured)copy.append(el(doc,'span','shop-badge','Featured'));copy.append(el(doc,'p','shop-card-copy',description));const actions=el(doc,'div','shop-card-actions');actions.append(el(doc,'span','shop-card-price',price));const btn=el(doc,'button','shop-select');btn.type='button';actions.append(btn);copy.append(actions,el(doc,'small','tpj-sold-out-copy'));setAction(node,choose,title,bag,unavailableLabel);return node;
 }
 const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function popup({name,image,description,options='',info='',editing=false,price='',drizzle=()=>'',packageMode=false}){if(packageMode)return `<div class="tpj-tray-builder tpj-custom-package-builder"><div class="shop-drizzle-top">${drizzle('top')}</div><header class="tpj-tray-heading"><div><p>THE PASTRY JUNKIE</p><h2 class="shop-product-name">${escape(name)}</h2></div></header><p class="tpj-package-description">${escape(description)}</p><div id="shopProductOptions">${options}</div><div class="tpj-tray-about shop-product-information"><details class="shop-about"><summary>About this dessert</summary>${info}</details></div><footer class="tpj-tray-footer"><div class="tpj-tray-errors shop-error" id="customError" role="alert"></div><div class="tpj-tray-add"><button type="button" id="customAdd" class="shop-button tpj-tray-add-button">${editing?'Save Changes':'Add to Cart'} · <strong id="customTotal">${escape(price)}</strong></button></div></footer></div>`;return `<div class="shop-drizzle-top">${drizzle('top')}</div><div class="shop-product-layout"><div class="shop-product-visual ${image?'':'shop-no-image'}">${image?`<img src="${escape(image)}" alt="${escape(name)}">`:''}</div><div class="shop-product-panel"><div class="shop-product-intro"><h3 class="shop-product-name">${escape(name)}</h3><p>${escape(description)}</p></div><div id="shopProductOptions">${options}</div><div class="shop-product-information"><details class="shop-about"><summary>About this dessert</summary>${info}</details></div></div></div><div class="shop-dialog-footer shop-product-footer"><div class="shop-error" id="customError" role="alert"></div><button type="button" id="customAdd" class="shop-button shop-add-dessert"><span class="shop-button-drizzle">${drizzle('button')}</span><span class="shop-add-content"><span>${editing?'Save Changes':'Add to Cart'} · <strong id="customTotal">${escape(price)}</strong></span><span aria-hidden="true">›</span></span></button></div>`;}
 // Stable, slot-based package editor. Native tray styling and artwork are shared with
 // the existing Menu. The saved order model remains authoritative for price/stock.
 function autoPositions(count){const cols=Math.ceil(Math.sqrt(count)),rows=Math.ceil(count/cols);return Array.from({length:count},(_,i)=>({x:Math.round((i%cols+.5)*100/cols),y:Math.round((Math.floor(i/cols)+.5)*100/rows)}));}
 function box(doc,rules,products,initial,{imageURL=x=>x,available=()=>true,onChange=()=>{},preview=false,onPosition=()=>{},onMovePosition=()=>{},initialSlots=null}={}){
   const fixed=rules.mode==='assortment',visual=rules.box,root=el(doc,'section','tpj-configured-package tpj-tray-builder');
   const allowed=new Map(rules.choices.map(c=>[c.product,c]));const capacity=rules.slots;
   const initialValues=fixed?rules.choices.flatMap(c=>Array(c.quantity).fill(c.product)):Array.isArray(initialSlots)&&initialSlots.length===capacity?initialSlots:Array.isArray(initial)?initial:[];
   let slots=Array.from({length:capacity},(_,i)=>allowed.has(initialValues[i])?initialValues[i]:null),active=Math.max(0,slots.indexOf(null)),history=[],drag=null;
   const title=el(doc,'h3','',fixed?'Your assortment':rules.mix?'Mix & Match':'Choose your dessert');
   const status=el(doc,'p','tpj-tray-count');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
   const message=el(doc,'p','tpj-tray-hint');message.setAttribute('aria-live','polite');
   const progress=el(doc,'progress','tpj-package-progress');progress.max=capacity;progress.setAttribute('aria-label','Package selections');
   const scroll=el(doc,'div','tpj-box-scroll');scroll.tabIndex=0;scroll.setAttribute('aria-label','Your bakery box');
   const tray=el(doc,'div','tpj-box-tray tpj-tray-slots tpj-real-box tpj-dynamic-tray');const positions=rules.positions||autoPositions(capacity);
   const auto=JSON.stringify(positions)===JSON.stringify(autoPositions(capacity));const positioned=!!rules.artwork||!auto;
   tray.classList.toggle('tpj-positioned-tray',positioned);tray.style.setProperty('--tray-columns',Math.min(capacity,4));tray.style.setProperty('--tray-ratio',String(Math.max(1.25,Math.min(3,Math.ceil(Math.sqrt(capacity))/Math.ceil(capacity/Math.ceil(Math.sqrt(capacity)))*1.5))));
   if(rules.artwork){const art=el(doc,'img','tpj-box-art');art.alt='';art.onload=()=>{if(art.naturalWidth&&art.naturalHeight)tray.style.setProperty('--tray-ratio',String(art.naturalWidth/art.naturalHeight));};art.src=imageURL(rules.artwork);tray.append(art);tray.classList.add('tpj-custom-tray-art');}
   scroll.append(tray);const palette=el(doc,'section','tpj-tray-palette');const options=el(doc,'div','tpj-tray-picks tpj-box-choices');palette.append(el(doc,'h3','',fixed?'Included desserts':'Available desserts'),options);
   const actions=el(doc,'div','tpj-package-actions');const undo=el(doc,'button','', 'Undo selection'),reset=el(doc,'button','','Clear box');undo.type=reset.type='button';actions.append(undo,reset);
   root.append(title,status,progress,message);if(visual)root.append(scroll);root.append(palette);if(!fixed&&!preview)root.append(actions);
   const values=()=>slots.filter(Boolean),count=(id,arr=slots)=>arr.filter(x=>x===id).length;
   function remember(){history.push(slots.slice());if(history.length>50)history.shift();}
   function legal(arr){const chosen=arr.filter(Boolean);if(chosen.length>capacity||!rules.mix&&new Set(chosen).size>1)return false;return chosen.every(id=>allowed.has(id)&&available(id)&&count(id,arr)<=Math.min(allowed.get(id).limit,rules.repeat?capacity:1));}
   function proposal(id,index=active){if(!allowed.has(id)||!available(id))return null;const next=slots.slice();if(!rules.mix){const n=Math.min(capacity,allowed.get(id).limit,rules.repeat?capacity:1);next.fill(null);for(let i=0;i<n;i++)next[i]=id;}else{let target=visual?index:next.indexOf(null);if(target<0)return null;next[target]=id;}return legal(next)?next:null;}
   function change(next,nextActive){if(!next||fixed||preview)return false;remember();slots=next;active=nextActive??(slots.indexOf(null)>=0?slots.indexOf(null):active);refresh();onChange(values(),slots.slice());return true;}
   function choose(id,index=active){const next=proposal(id,index);if(!next){message.textContent='That selection is unavailable for this space.';return false;}return change(next);}
   function remove(index){const next=slots.slice();next[index]=null;return change(next,index);}
   function setActive(index){active=index;refresh();}
   function move(from,to){if(from===to||fixed||preview)return;const next=slots.slice();[next[from],next[to]]=[next[to],next[from]];if(legal(next))change(next,to);}
   function photo(path,name){const n=el(doc,'img');n.alt=name;if(path)n.src=imageURL(path);else n.hidden=true;return n;}
   const slotNodes=[];for(let i=0;i<capacity;i++){
      const wrap=el(doc,'div','tpj-tray-slot');wrap.dataset.slot=String(i);if(positioned){wrap.style.left=positions[i].x+'%';wrap.style.top=positions[i].y+'%';wrap.style.setProperty('--slot-size',Math.min(30,85/Math.ceil(Math.sqrt(capacity)))+'%');}
      const open=el(doc,'button','tpj-slot-open tpj-box-slot');open.type='button';const number=el(doc,'span','tpj-slot-number',String(i+1)),pic=photo('',''),plus=el(doc,'span','tpj-slot-plus','+'),name=el(doc,'span','');open.append(number,pic,plus,name);
      const removeBtn=el(doc,'button','tpj-slot-remove','×');removeBtn.type='button';removeBtn.onclick=()=>{remove(i);open.focus();};wrap.append(open,removeBtn);tray.append(wrap);slotNodes.push({wrap,open,pic,plus,name,removeBtn});
      open.onclick=()=>{if(preview){onPosition(i);return;}if(!fixed)setActive(i);};
      open.onkeydown=e=>{if(preview||fixed)return;const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-Math.min(capacity,4),ArrowDown:Math.min(capacity,4)}[e.key];if(offset!=null){e.preventDefault();const target=Math.max(0,Math.min(capacity-1,i+offset));if(e.shiftKey&&slots[i])move(i,target);else setActive(target);slotNodes[target].open.focus();}else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();remove(i);}};
      open.ondragstart=e=>{if(!slots[i]||fixed||preview){e.preventDefault();return;}drag={from:i};e.dataTransfer.setData('text/plain','slot:'+i);e.dataTransfer.effectAllowed='move';};
      wrap.ondragover=e=>{if(!fixed&&!preview&&drag){e.preventDefault();wrap.classList.add('is-drop-target');}};
      wrap.ondragleave=()=>wrap.classList.remove('is-drop-target');wrap.ondrop=e=>{e.preventDefault();wrap.classList.remove('is-drop-target');if(!drag)return;if(drag.from!=null)move(drag.from,i);else if(drag.id)choose(drag.id,i);drag=null;};
      // Owner can position a slot directly on artwork. The existing percentage fields
      // remain the exact keyboard alternative; no customer ordering rule is changed.
      if(preview&&positioned){let start=null;open.onpointerdown=e=>{if(e.button!==0)return;start={x:e.clientX,y:e.clientY};open.setPointerCapture(e.pointerId);};open.onpointermove=e=>{if(!start||Math.hypot(e.clientX-start.x,e.clientY-start.y)<5)return;const rect=tray.getBoundingClientRect();wrap.style.left=Math.max(0,Math.min(100,(e.clientX-rect.left)*100/rect.width))+'%';wrap.style.top=Math.max(0,Math.min(100,(e.clientY-rect.top)*100/rect.height))+'%';};open.onpointerup=e=>{if(!start)return;const moved=Math.hypot(e.clientX-start.x,e.clientY-start.y)>=5;start=null;if(moved){const rect=tray.getBoundingClientRect();onMovePosition(i,{x:Math.round(Math.max(0,Math.min(100,(e.clientX-rect.left)*100/rect.width))),y:Math.round(Math.max(0,Math.min(100,(e.clientY-rect.top)*100/rect.height)))});}};open.onpointercancel=()=>{start=null;wrap.style.left=positions[i].x+'%';wrap.style.top=positions[i].y+'%';};}
   }
   const picks=[];for(const c of rules.choices){const p=products[c.product];if(!p)continue;const wrap=el(doc,'div','tpj-box-option');const pick=el(doc,'button','tpj-tray-pick');pick.type='button';pick.setAttribute('aria-label','Add '+p.name);if(p.image)pick.append(photo(p.image,p.name));pick.append(el(doc,'span','',p.name));if(c.extraCents)pick.append(el(doc,'small','',new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(c.extraCents/100)+' extra each'));const badge=el(doc,'small','tpj-pick-count');pick.append(badge);pick.onclick=()=>choose(c.product);pick.ondragstart=e=>{if(pick.disabled){e.preventDefault();return;}drag={id:c.product};e.dataTransfer.setData('text/plain','dessert:'+c.product);e.dataTransfer.effectAllowed='copy';};const minus=el(doc,'button','tpj-pick-remove','−');minus.type='button';minus.setAttribute('aria-label','Remove '+p.name);minus.onclick=()=>remove(slots.lastIndexOf(c.product));wrap.append(pick);if(!fixed&&!preview&&!visual)wrap.append(minus);options.append(wrap);picks.push({c,p,pick,badge,minus});}
   root.addEventListener('dragend',()=>{drag=null;for(const {wrap}of slotNodes)wrap.classList.remove('is-drop-target');});
   undo.onclick=()=>{if(!history.length)return;slots=history.pop();active=Math.max(0,slots.indexOf(null));refresh();onChange(values(),slots.slice());};reset.onclick=()=>change(Array(capacity).fill(null),0);
   function refresh(){const n=values().length;status.textContent=n+' of '+capacity+' selected';progress.value=n;message.textContent=fixed?'This assortment is preselected.':preview?'Select a space to edit its placement.':!rules.mix?'Choose one flavor for your package.':visual?'Select any space, then tap a dessert or drag it into the box.':`Choose at least ${rules.full?capacity:rules.minimum} desserts.`;undo.disabled=!history.length;reset.disabled=!n;
     slotNodes.forEach(({wrap,open,pic,plus,name,removeBtn},i)=>{const p=products[slots[i]];wrap.classList.toggle('is-active',!fixed&&i===active);open.setAttribute('aria-label',preview?'Select box space '+(i+1):'Spot '+(i+1)+': '+(p?.name||'Choose a dessert'));open.setAttribute('aria-pressed',String(!fixed&&i===active));open.draggable=!!p&&!fixed&&!preview;open.disabled=fixed&&!preview;pic.hidden=!p?.image;if(p?.image&&pic.getAttribute('src')!==imageURL(p.image))pic.src=imageURL(p.image);pic.alt=p?.name||'';plus.hidden=!!p?.image;plus.textContent=p?'•':'+';name.textContent=p?.name||'Choose a dessert';removeBtn.hidden=!p||fixed||preview;removeBtn.setAttribute('aria-label','Remove '+(p?.name||'dessert')+' from spot '+(i+1));});
     for(const {c,p,pick,badge,minus}of picks){const n=count(c.product);pick.disabled=fixed||preview||!proposal(c.product);pick.draggable=!pick.disabled;pick.setAttribute('aria-pressed',String(n>0));badge.textContent=n?n+' selected':available(c.product)?'':'Unavailable';minus.disabled=!n;}
   }
   refresh();return {node:root,value:values,slots:()=>slots.slice()};
 }
 function quantityStepper(input){const doc=input.ownerDocument,root=el(doc,'span','tpj-quantity-stepper'),minus=el(doc,'button','','−'),plus=el(doc,'button','','+');minus.type=plus.type='button';minus.setAttribute('aria-label','Decrease quantity');plus.setAttribute('aria-label','Increase quantity');input.before(root);root.append(minus,input,plus);const sync=()=>{minus.disabled=input.disabled||Number(input.value)<=Number(input.min||1);plus.disabled=input.disabled||Number(input.value)>=Number(input.max||99);};const step=amount=>{input.value=String(Math.max(Number(input.min||1),Math.min(Number(input.max||99),(Number(input.value)||1)+amount)));input.dispatchEvent(new Event('input',{bubbles:true}));sync();};minus.onclick=()=>step(-1);plus.onclick=()=>step(1);input.addEventListener('input',sync);sync();return root;}
 function campaignFor(availability,category,size){const requested=new URL(document.baseURI).searchParams.get('campaign');return requested&&(availability.sales||[]).some(s=>s.campaignId===requested&&s.category===category&&(size==null||s.packSize===size))?requested:null;}
 return {fonts,typeface,selectors,card,setAction,apply,clear,resolved,popup,box,autoPositions,campaignFor,choiceGroup,variantPicker,layers,layerSelectors,quantityStepper};
})();
