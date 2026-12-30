/*
 * Shared delivery pricing for the Shop and Cake Builder.
 * Prices are in dollars.
 */
(function (root, factory) {
    const api = factory();

    root.TPJDelivery = api;
})(
    typeof globalThis !== "undefined"
        ? globalThis
        : this,

    function () {
        const tiers = Object.freeze([
            { through: 5, fee: 10 },
            { through: 10, fee: 15 },
            { through: 15, fee: 20 },
            { through: 20, fee: 25 },
            { through: 25, fee: 30 },
            { through: Infinity, fee: 35 }
        ]);

        function calculate(
            miles,
            method = "delivery"
        ) {
            if (
                String(method).toLowerCase() ===
                "pickup"
            ) {
                return 0;
            }

            if (
                !Number.isFinite(Number(miles)) ||
                Number(miles) < 0 ||
                String(miles).trim() === ""
            ) {
                throw new Error(
                    "Enter valid estimated delivery miles."
                );
            }

            return tiers.find(
                tier =>
                    Number(miles) <= tier.through
            ).fee;
        }

        return Object.freeze({
            tiers,
            calculate
        });
    }
);



/*
 * THE PASTRY JUNKIE — SHOP CATALOG
 *
 * All prices are stored in cents.
 *
 * Examples:
 * 900 = $9.00
 * 8500 = $85.00
 *
 * This same catalog is used by the browser
 * and the Shop backend.
 */
(function (root, factory) {
    const data = factory();

    root.TPJShopCatalog = data;
})(
    typeof globalThis !== "undefined"
        ? globalThis
        : this,

    function () {
        const flavors = {
            cookies: "Cookies & Cream",
            strawberry: "Strawberry Crunch",
            biscoff: "Biscoff Cookie Butter",
            chocolate: "Triple Chocolate",
            snickers: "Snickers",
            banana: "Banana Pudding",
            redvelvet: "Red Velvet",
            birthday: "Birthday Cake",
            cinnamon: "Cinnamon Roll",
            peach: "Peach Cobbler",
            strawberrybanana:
                "Strawberry Banana Pudding"
        };

        const regular = [
            "cookies",
            "strawberry",
            "biscoff",
            "chocolate",
            "snickers",
            "banana",
            "redvelvet",
            "birthday",
            "cinnamon",
            "peach"
        ];

        const cakeFlavors = [
            "cookies",
            "strawberry",
            "biscoff",
            "chocolate",
            "redvelvet",
            "birthday",
            "banana"
        ];

        const categories = {
            cupcakes: {
                name: "Loaded Jumbo Cupcakes",

                singular: "cupcake",

                section: "loadedCupcakes",

                flavors: regular,

                prices: {
                    1: 900,
                    2: 1700,
                    4: 3300,
                    6: 4800
                },

                description:
                    "Jumbo cupcakes. Choose one or mix your favorites."
            },

            jars: {
                name: "Loaded Cheesecake Jars",

                singular: "jar",

                section: "cheesecakeJars",

                flavors: [
                    ...regular,
                    "strawberrybanana"
                ],

                prices: {
                    1: 1000,
                    2: 1900,
                    4: 3700,
                    6: 5400
                },

                description:
                    "6 oz of loaded cheesecake. Keep Refrigerated."
            },

            apples: {
                name: "Loaded Cheesecake Apples",

                singular: "apple",

                section: "cheesecakeApples",

                flavors: [
                    "cookies",
                    "strawberry",
                    "biscoff",
                    "snickers",
                    "banana",
                    "redvelvet",
                    "birthday"
                ],

                prices: {
                    1: 1500,
                    2: 2900,
                    4: 5600
                },

                description:
                    "Cheesecake-stuffed apples. Keep Refrigerated."
            },

            cakes: {
                name: "Signature Cakes",

                singular: "cake",

                section: "signatureCakes",

                flavors: cakeFlavors,

                prices: {
                    2: 8500,
                    3: 11500
                },

                description:
                    "6-inch round. A fixed, flavor-matched Signature design."
            }
        };

        const half = {
            name: "Half & Half Signature Cake",

            prices: {
                2: 10000,
                3: 13500
            },

            explanation:
                "Two Signature flavors. One cake. Every layer is split evenly between your selected flavors, and each side of the finished cake is decorated to match its flavor."
        };

        const treats = {
            pretzel: {
                name: "Pretzel Rod",
                price: 325
            },

            oreo: {
                name: "Chocolate-Covered Oreo",
                price: 350
            },

            strawberry: {
                name: "Chocolate-Covered Strawberry",
                price: 425
            },

            rice: {
                name:
                    "Chocolate-Covered Rice Krispie Treat",

                price: 450
            }
        };

        const chocolate = {
            name: "Loaded Chocolate Treats",

            treats,

            bases: {
                milk: "Milk Chocolate",
                white: "White Chocolate",
                dark: "Dark Chocolate"
            },

            toppings: {
                none: "No Topping",
                strawberry: "Strawberry Crunch",
                biscoff: "Biscoff Cookie Butter",
                cookies: "Cookies & Cream",
                birthday: "Birthday Cake"
            },

            /*
             * Discount percentages by box size.
             *
             * 4 pieces: 0%
             * 6 pieces: 5%
             * 12 pieces: 8%
             */
            discounts: {
                4: 0,
                6: 5,
                12: 8
            }
        };

        const builds = {
            cookies: [
                "Vanilla/cookies-and-cream cake profile",
                "Cookies-and-cream buttercream",
                "Dark chocolate drip",
                "Oreo crumb coating",
                "Buttercream swirls",
                "Oreo pieces",
                "Cookie crumbs"
            ],

            strawberry: [
                "Vanilla/strawberry cake profile",
                "Strawberry buttercream",
                "Strawberry filling",
                "Glossy strawberry drip",
                "Strawberry crunch coating",
                "Buttercream swirls",
                "Fresh strawberries"
            ],

            biscoff: [
                "Vanilla cake with cookie-butter flavor",
                "Cookie-butter buttercream/filling",
                "Biscoff spread drip",
                "Biscoff crumb coating",
                "Buttercream swirls",
                "Biscoff cookies"
            ],

            chocolate: [
                "Chocolate cake",
                "Chocolate buttercream",
                "Chocolate filling/ganache",
                "Dark chocolate drip",
                "Brownie crumb/chocolate coating",
                "Chocolate swirls",
                "Brownie chunks",
                "Chocolate pieces"
            ],

            redvelvet: [
                "Red velvet cake",
                "Cream-cheese-style frosting",
                "Cream/white drip",
                "Red velvet crumb coating",
                "Cream-cheese-style swirls",
                "Red velvet cake pieces"
            ],

            birthday: [
                "Vanilla/funfetti cake",
                "Birthday-cake buttercream",
                "Birthday-style filling",
                "White vanilla/white-chocolate drip",
                "Sprinkle coating",
                "Buttercream swirls",
                "Rainbow sprinkles",
                "Birthday cake pieces"
            ],

            banana: [
                "Vanilla/banana cake profile",
                "Banana-pudding filling",
                "Vanilla/banana-pudding buttercream",
                "Creamy vanilla/white drip",
                "Vanilla-wafer crumb coating",
                "Buttercream swirls",
                "Vanilla wafers",
                "Banana-pudding elements",
                "Banana garnish where appropriate"
            ]
        };

        const statusLabels = {
            draft: "Draft Cart",

            submitted:
                "Order Request Submitted",

            review: "Under Review",

            approved:
                "Approved – Awaiting Payment",

            paid: "Paid / Confirmed",

            production: "In Production",

            ready: "Ready for Pickup",

            delivery: "Out for Delivery",

            completed: "Completed",

            declined: "Declined",

            cancelled: "Cancelled"
        };

        const messages = {
            confirmation:
                "Your order request has been received! Please allow 24–48 hours for The Pastry Junkie to review availability and fulfillment details. Your order is not confirmed until it has been approved and payment has been received.",

            request:
                "Submitting this form sends an order request. Your order is not confirmed until The Pastry Junkie approves your request and payment is received.",

            allergens:
                "Menu items may contain or come into contact with milk, eggs, wheat, soy, peanuts, and tree nuts or nut-containing ingredients. Snickers items contain peanuts. Shared equipment and preparation areas create a risk of cross-contact. We cannot guarantee allergen-free products.",

            handling:
                "Keep desserts level, protected from heat, and refrigerated when required. After handoff, you are responsible for proper transport, storage and handling. The Pastry Junkie is not responsible for damage caused by tilting, dropping, heat exposure, improper refrigeration, transportation or handling.",

            delivery:
                "Someone must be available to receive delicate or temperature-sensitive desserts. If unavailable, we may attempt contact; another delivery attempt may require another fee. Delivery fees are non-refundable once the trip begins. Customer-caused delays do not automatically qualify for refunds. Address changes require review and may change the fee.",

            pickup:
                "Requested dates and times are confirmed after approval and payment. Pickup details are provided with your approval."
        };

        /*
         * Matches older labels already present
         * on your existing menu cards.
         */
        const cardAliases = {
            Strawberry: "strawberry",

            Biscoff: "biscoff",

            "Chocolate Brownie": "chocolate",

            "Triple Chocolate Brownie":
                "chocolate"
        };

        /*
         * We will insert your actual image paths
         * when the two new assets are ready.
         *
         * Leave these as null for now.
         */
const newCakeAssets = {
    banana:
        "../images/Shop/Signature Cakes/Bananna Pudding Cake.webp",

    half:
        "../images/Shop/Signature Cakes/Half-Half Cake.webp"
};

        return {
            version: 1,

            currency: "USD",

            timeZone: "America/Chicago",

            preorderHours: 72,

            flavors,
            categories,
            builds,
            half,
            chocolate,
            statusLabels,
            messages,
            newCakeAssets,
            cardAliases
        };
    }
);


/*
 * THE PASTRY JUNKIE — SHOP PRICING AND VALIDATION
 *
 * Uses:
 * js/shop/catalog.js
 * js/delivery.js
 *
 * Prices are calculated in integer cents.
 */
(function (root, factory) {
    root.TPJShopModel = factory(
        root.TPJShopCatalog,
        root.TPJDelivery
    );
})(
    typeof globalThis !== "undefined"
        ? globalThis
        : this,

    function buildModel(C, D) {
        function money(cents) {
            return new Intl.NumberFormat(
                "en-US",
                {
                    style: "currency",
                    currency: "USD"
                }
            ).format(cents / 100);
        }

        function fail(message) {
            throw new Error(message);
        }

        function integer(
            value,
            minimum,
            maximum,
            message
        ) {
            if (
                !Number.isInteger(value) ||
                value < minimum ||
                value > maximum
            ) {
                fail(message);
            }

            return value;
        }

        function enabled(
            availability,
            key
        ) {
            const disabled=availability?.disabled||[];
            const assigned=C.productPresentation?.[key]?.category;
            const categoryOpen=id=>{const seen=new Set();while(id&&!seen.has(id)){seen.add(id);if(disabled.includes('category:'+id))return false;id=C.categoryParents?.[id];}return !id;};
            return !disabled.includes(key)&&(!key.startsWith('category:')||categoryOpen(key.slice(9)))&&(!assigned||categoryOpen(assigned));
        }

        function available(
            category,
            flavor,
            availability = {}
        ) {
            return (
                enabled(
                    availability,
                    "category:" + category
                ) &&
                enabled(
                    availability,
                    "product:" +
                        category +
                        ":" +
                        flavor
                ) &&
                enabled(
                    availability,
                    "flavor:" + flavor
                )
            );
        }

        function productName(category,id){return C.productPresentation?.['product:'+category+':'+id]?.name||C.flavors[id];}
        function cakeName(id) {return productName('cakes',id);}
        function halfName(id='half'){return id==='half'?C.half.name:Object.hasOwn(C.extraHalves||{},id)?C.extraHalves[id].name:undefined;}
        function halfKey(id='half'){return 'product:cakes:'+id;}
        function halfAvailable(id='half',availability={}){return !!halfName(id)&&enabled(availability,'category:cakes')&&enabled(availability,halfKey(id));}
        function packPrice(category,flavor,size,availability={}){
            const group=category==='half'?C.half:C.categories[category],base=group?.prices?.[size];
            if((availability.sales||[]).some(s=>s.category===category&&s.packSize===Number(size)))return base;
            return C.productPresentation?.['product:'+(category==='half'?'cakes:'+(flavor||'half'):category+':'+flavor)]?.packPrices?.[size]??base;
        }

        /*
         * Validate and price one cart line.
         *
         * quantity = number of packs, boxes,
         * cakes, or individual-product orders.
         *
         * size = number of pieces within
         * each pack or chocolate box.
         */
        // Reusable selections are optional, single-choice per assigned catalog item.
        // Canonical labels come from the current published availability, never customer input.
        function reusableSelections(item, availability) {
            const selections = item.modifierSelections === undefined ? [] : item.modifierSelections;
            if (!Array.isArray(selections) || selections.length > 50) fail('Review your product options.');
            if(item.category!=='custom'){
                const units=new Map(catalogUnits(item)),groups=availability.catalogModifiers||{},seen=new Set(),result=[];
                for(const selection of selections){
                    if(!selection||typeof selection.id!=='string'||typeof selection.target!=='string'||typeof selection.option!=='string'||!units.has(selection.target))fail('Choose a valid product option for a selected dessert.');
                    const key=selection.target+'|'+selection.id;
                    const entry=Object.hasOwn(groups,selection.target)?groups[selection.target]:null;
                    const group=entry?.groups?.find(g=>g.id===selection.id);
                    if(seen.has(key)||!group?.options.includes(selection.option))fail('Product options changed. Edit this item in your cart.');
                    seen.add(key);result.push({target:selection.target,targetLabel:entry.label,id:group.id,name:group.name,option:selection.option,...(group.prices?.[selection.option]>0?{extraCents:group.prices[selection.option]*(units.get(selection.target)/item.quantity)}:{})});
                }
                for(const [target,entry] of Object.entries(groups)){
                    if(!units.has(target)||!Array.isArray(entry?.groups))continue;
                    for(const group of entry.groups){
                        if(group.required===true&&!seen.has(target+'|'+group.id))fail('Choose '+group.name+' for '+entry.label+'.');
                    }
                }
                return result.sort((a,b)=>a.target.localeCompare(b.target)||a.id.localeCompare(b.id));
            }
            const groups = Object.hasOwn(availability.modifiers || {}, item.product)
                ? availability.modifiers[item.product] : [];
            const seen = new Set();
            const choices = new Map();
            for (const selection of selections) {
                if (!selection || typeof selection.id !== 'string' || typeof selection.option !== 'string' || seen.has(selection.id)) fail('Choose one valid option per modifier.');
                const group = groups.find(g => g.id === selection.id);
                if (!group || !group.options.includes(selection.option)) fail('Product options changed. Edit this item in your cart.');
                seen.add(selection.id);
                choices.set(selection.id, selection.option);
            }
            for(const group of groups){
                if(group.required===true&&!choices.has(group.id))fail('Choose '+group.name+'.');
            }
            return groups.filter(g => choices.has(g.id)).map(g => ({id:g.id, name:g.name, option:choices.get(g.id),...(g.prices?.[choices.get(g.id)]>0?{extraCents:g.prices[choices.get(g.id)]}:{})}));
        }

        // Native single-piece flavors and custom desserts share stable catalog component identities.
        function packageComponent(id,availability={},now=new Date()){
            const match=typeof id==='string'&&/^product:(cupcakes|jars|apples):([a-z][a-z0-9_-]{1,60})$/.exec(id);
            if(match){const [,group,flavor]=match;if(!C.categories[group]?.flavors.includes(flavor)||!available(group,flavor,availability))return null;const rule=C.productRules?.[id];if(rule?.preorder&&(dateKey(now)<rule.preorder.start||dateKey(now)>rule.preorder.end))return null;return {key:id,name:productName(group,flavor)+' '+C.categories[group].singular,quantityLimit:rule?.quantityLimit??null};}
            const p=C.customProducts?.[id];if(!p||!p.category||p.visible===false||!enabled(availability,'custom:'+id)||!enabled(availability,'category:'+p.category)||p.preorder&&(dateKey(now)<p.preorder.start||dateKey(now)>p.preorder.end))return null;return {key:'custom:'+id,name:p.name,quantityLimit:p.quantityLimit};
        }

        function quote(
            item,
            availability = {},
            now = new Date()
        ) {
            if (
                !item ||
                typeof item !== "object"
            ) {
                fail("Choose a product.");
            }

            const count = integer(
                item.quantity,
                1,
                99,
                "Choose a quantity between 1 and 99."
            );

            const category = item.category;
            if(category==='custom'){
                const p=C.customProducts?.[item.product];
                if(!p||!p.category||p.visible===false||!enabled(availability,'custom:'+item.product)||!enabled(availability,'category:'+p.category))fail('This product is no longer available.');
                if(p.quantityLimit!=null && count>p.quantityLimit)fail('Maximum '+p.quantityLimit+' per order for '+p.name+'.');
                const quantityRule=p.quantityRule;
                if(quantityRule&&(count<quantityRule.minimum||count>quantityRule.maximum||(count-quantityRule.minimum)%quantityRule.increment))fail('Choose a quantity between '+quantityRule.minimum+' and '+quantityRule.maximum+' in increments of '+quantityRule.increment+'.');
                const matrixPrice=quantityRule?.matrix?.find(row=>row.quantity===count)?.unitCents;
                if(quantityRule?.matrix?.length&&!matrixPrice)fail('Choose a quantity with a configured price.');
                if(p.preorder && (dateKey(now)<p.preorder.start || dateKey(now)>p.preorder.end))fail('Pre-orders for '+p.name+' are open '+p.preorder.start+' through '+p.preorder.end+' (Central time).');
                const rules=C.productOrdering?.[item.product];
                if(rules?.quantity===false&&count!==1)fail('Only one package per order is available for '+p.name+'.');
                if(rules?.modifiers===false&&item.modifierSelections?.length)fail('This product does not offer customizations.');
                const componentMode=rules&&(rules.box||rules.mix||rules.mode==='assortment');
                const basePrice=matrixPrice??p.price;
                let box=null;
                if(componentMode){
                    const allowed=new Map(rules.choices.map(c=>[c.product,c]));
                    const fixed=rules.mode==='assortment';
                    const expected=fixed?rules.choices.flatMap(c=>Array(c.quantity).fill(c.product)):null;
                    const chosen=fixed?(item.boxContents??expected):item.boxContents;
                    if(!Array.isArray(chosen)||chosen.length>(rules.slots)||chosen.length<(rules.full||fixed?rules.slots:rules.minimum)||chosen.some(id=>typeof id!=='string'||!allowed.has(id)))fail('Choose the required desserts for this package.');
                    if(fixed&&JSON.stringify(chosen)!==JSON.stringify(expected))fail('This fixed assortment cannot be changed.');
                    const positioned=item.boxSlots;
                    if(positioned!==undefined&&(!rules.box||!Array.isArray(positioned)||positioned.length!==rules.slots||positioned.some(id=>id!==null&&typeof id!=='string')||JSON.stringify(positioned.filter(id=>id!==null))!==JSON.stringify(chosen)))fail('The saved box positions do not match its contents.');
                    if(!fixed&&!rules.mix&&new Set(chosen).size>1)fail('Choose one flavor for the entire package.');
                    const counts=new Map();for(const id of chosen)counts.set(id,(counts.get(id)||0)+1);
                    let premium=0;const components=[],weights={};
                    for(const [id,n]of counts){const child=packageComponent(id,availability,now),choice=allowed.get(id);if(!child)fail('A selected dessert is no longer available.');if(n>choice.limit||!rules.repeat&&n>1||child.quantityLimit!=null&&n*count>child.quantityLimit)fail('Too many selections of '+child.name+'.');premium+=choice.extraCents*n;components.push({product:id,key:child.key,name:child.name,count:n,extraCents:choice.extraCents});weights[child.key]=(basePrice+choice.extraCents*chosen.length)*n;}
                    const unit=basePrice+premium;if(!Number.isSafeInteger(unit)||unit>5000000)fail('The package price exceeds the supported amount.');
                    box={boxContents:[...chosen],...(positioned!==undefined?{boxSlots:[...positioned]}:{}),boxComponents:components,boxCapacity:rules.slots,boxMode:rules.mode,catalogPriceWeights:weights,unit,details:components.map(c=>c.count+' × '+c.name+(c.extraCents?' (+'+money(c.extraCents)+' each)':''))};
                }else if(item.boxContents!==undefined||item.boxSlots!==undefined)fail('The package options have changed. Edit this dessert in your cart.');
                const selections = reusableSelections(item, availability),unit=(box?.unit??basePrice)+selections.reduce((n,g)=>n+(g.extraCents||0),0);
                if(!Number.isSafeInteger(unit)||unit>5000000)fail('Review the configured dessert price.');
                return {id:typeof item.id==='string'?item.id:undefined,category:'custom',product:item.product,...(p.channel&&p.channel!=='menu'?{channel:p.channel}:{}),quantity:count,title:p.name,...(p.variantFamily?{variantFamily:structuredClone(p.variantFamily)}:{}),...(box?{boxContents:box.boxContents,...(box.boxSlots?{boxSlots:box.boxSlots}:{}),boxComponents:box.boxComponents,boxCapacity:box.boxCapacity,boxMode:box.boxMode,catalogPriceWeights:box.catalogPriceWeights}:{}),details:[p.description,p.included&&"Includes: "+p.included,...(p.variantFamily?.options||[]).map(o=>o.name+': '+o.value),...(box?.details||[]),...selections.map(g=>g.name+': '+g.option)].filter(Boolean),...(selections.length?{modifierSelections:selections}:{}),unitCents:unit,totalCents:unit*count};
            }

            let unit = 0;
            let title = "";
            let details = [];
            let config = {};

            /*
             * CUPCAKES, JARS AND APPLES
             */
            if (
                [
                    "cupcakes",
                    "jars",
                    "apples"
                ].includes(category)
            ) {
                const cat =
                    C.categories[category];

                if (
                    !Object.hasOwn(
                        cat.prices,
                        item.size
                    )
                ) {
                    fail(
                        "Choose a pack quantity."
                    );
                }

                if (
                    !available(
                        category,
                        item.flavor,
                        availability
                    )
                ) {
                    fail(
                        "Your starting flavor is unavailable. Choose another item."
                    );
                }

                if (
                    !cat.flavors.includes(
                        item.flavor
                    )
                ) {
                    fail(
                        "Choose a valid starting flavor."
                    );
                }

                const mix = item.mix;

                if (
                    !mix ||
                    typeof mix !== "object" ||
                    Array.isArray(mix)
                ) {
                    fail(
                        "Choose your flavors."
                    );
                }

                let sum = 0;

                const normalized = {};

                for (
                    const [flavor, amount]
                    of Object.entries(mix)
                ) {
                    if (
                        !cat.flavors.includes(
                            flavor
                        )
                    ) {
                        fail(
                            "Choose valid " +
                            cat.singular +
                            " flavors."
                        );
                    }

                    integer(
                        amount,
                        0,
                        Number(item.size),
                        "Enter whole flavor quantities within your pack size."
                    );

                    if (
                        amount &&
                        !available(
                            category,
                            flavor,
                            availability
                        )
                    ) {
                        fail(
                            productName(category,flavor) +
                            " is unavailable."
                        );
                    }

                    if (amount) {
                        normalized[flavor] =
                            amount;

                        sum += amount;

                        details.push(
                            amount +
                            " × " +
                            productName(category,flavor)
                        );
                    }
                }

                const missing =
                    Number(item.size) - sum;

                if (missing > 0) {
                    fail(
                        "Choose " +
                        missing +
                        " more " +
                        cat.singular +
                        (
                            missing === 1
                                ? ""
                                : "s"
                        ) +
                        " to complete your " +
                        item.size +
                        "-pack."
                    );
                }

                if (missing < 0) {
                    fail(
                        "Remove " +
                        (-missing) +
                        " " +
                        cat.singular +
                        (
                            missing === -1
                                ? ""
                                : "s"
                        ) +
                        " to complete your " +
                        item.size +
                        "-pack."
                    );
                }

                // Price each flavor at its full-pack equivalent, weighted by physical pieces.
                // Round the completed pack once, not each piece. Scheduled pack offers take priority.
                unit = Math.round(Object.entries(normalized).reduce((total,[flavor,n])=>total+packPrice(category,flavor,item.size,availability)*n,0)/Number(item.size));

                title =
                    (
                        Number(item.size) === 1
                            ? "1 "
                            : item.size + "-Pack "
                    ) +
                    cat.name;

                config = {
                    flavor: item.flavor,
                    size: Number(item.size),
                    mix: normalized,
                    catalogPriceWeights:Object.fromEntries(Object.entries(normalized).map(([flavor,n])=>['product:'+category+':'+flavor,packPrice(category,flavor,item.size,availability)*n]))
                };

            /*
             * STANDARD SIGNATURE CAKES
             */
            } else if (
                category === "cakes"
            ) {
                if (
                    !C.categories.cakes.flavors
                        .includes(item.flavor) ||
                    !available(
                        "cakes",
                        item.flavor,
                        availability
                    )
                ) {
                    fail(
                        "This Signature Cake is unavailable."
                    );
                }

                if (
                    !Object.hasOwn(
                        C.categories.cakes.prices,
                        item.layers
                    )
                ) {
                    fail(
                        "Choose 2 or 3 cake layers."
                    );
                }

                unit = packPrice('cakes',item.flavor,item.layers,availability);

                title =
                    cakeName(item.flavor) +
                    " Signature Cake";

                details = [
                    "6-inch round",

                    item.layers + " Layers",

                    "Fixed flavor-matched Signature design"
                ];

                config = {
                    flavor: item.flavor,
                    layers: Number(item.layers)
                };

            /*
             * HALF & HALF SIGNATURE CAKE
             */
            } else if (
                category === "half"
            ) {
                const halfId=item.halfId??'half';
                if(typeof halfId!=='string'||!halfAvailable(halfId,availability))fail('Half & Half is unavailable.');

                if (
                    !Object.hasOwn(
                        C.half.prices,
                        item.layers
                    )
                ) {
                    fail(
                        "Choose 2 or 3 cake layers."
                    );
                }

                if (
                    !C.categories.cakes.flavors
                        .includes(item.one) ||
                    !C.categories.cakes.flavors
                        .includes(item.two)
                ) {
                    fail(
                        "Choose both Half & Half flavors."
                    );
                }

                if (
                    item.one === item.two
                ) {
                    fail(
                        "Your two Half & Half flavors must be different."
                    );
                }

                for (
                    const flavor of [
                        item.one,
                        item.two
                    ]
                ) {
                    if (
                        !available(
                            "cakes",
                            flavor,
                            availability
                        )
                    ) {
                        fail(
                            cakeName(flavor) +
                            " is unavailable."
                        );
                    }
                }

                unit = packPrice('half',halfId,item.layers,availability);

                title = halfName(halfId);

                details = [
                    "6-inch round",

                    item.layers + " Layers",

                    "Flavor One: " +
                        cakeName(item.one),

                    "Flavor Two: " +
                        cakeName(item.two),

                    "Every layer and the exterior are split evenly by flavor."
                ];

                config = {
                    ...(halfId!=='half'?{halfId}:{}),
                    layers: Number(item.layers),
                    one: item.one,
                    two: item.two
                };

            /*
             * LOADED CHOCOLATE BOXES
             */
            } else if (
                category === "chocolate"
            ) {
                if (
                    !enabled(
                        availability,
                        "category:chocolate"
                    )
                ) {
                    fail(
                        "Chocolate Treats are unavailable."
                    );
                }

                if (
                    !Object.hasOwn(
                        C.chocolate.discounts,
                        item.size
                    )
                ) {
                    fail(
                        "Choose a 4, 6 or 12-piece box."
                    );
                }

                if (
                    !Array.isArray(
                        item.pieces
                    ) ||
                    item.pieces.length !==
                        Number(item.size)
                ) {
                    fail(
                        "Complete all " +
                        item.size +
                        " treats in your box."
                    );
                }

                let base = 0;

                const pieces =
                    item.pieces.map(
                        function (piece, index) {
                            const number =
                                index + 1;

                            if (
                                !piece ||
                                !Object.hasOwn(
                                    C.chocolate.treats,
                                    piece.type
                                )
                            ) {
                                fail(
                                    "Select a treat type for Treat #" +
                                    number +
                                    "."
                                );
                            }

                            if (
                                !Object.hasOwn(
                                    C.chocolate.bases,
                                    piece.base
                                )
                            ) {
                                fail(
                                    "Select a chocolate base for Treat #" +
                                    number +
                                    "."
                                );
                            }

                            if (
                                !Object.hasOwn(
                                    C.chocolate.toppings,
                                    piece.topping
                                )
                            ) {
                                fail(
                                    "Select a topping for Treat #" +
                                    number +
                                    "."
                                );
                            }

                            if (
                                !enabled(
                                    availability,
                                    "treat:" +
                                        piece.type
                                ) ||
                                !enabled(
                                    availability,
                                    "base:" +
                                        piece.base
                                ) ||
                                !enabled(
                                    availability,
                                    "topping:" +
                                        piece.topping
                                ) ||
                                !enabled(
                                    availability,
                                    "flavor:" +
                                        piece.topping
                                )
                            ) {
                                fail(
                                    "Treat #" +
                                    number +
                                    " contains an unavailable selection."
                                );
                            }

                            base +=
                                C.chocolate.treats[
                                    piece.type
                                ].price;

                            /*
                             * Preserve every
                             * individual piece.
                             */
                            return {
                                type: piece.type,
                                base: piece.base,
                                topping:
                                    piece.topping
                            };
                        }
                    );

                const discount =
                    C.chocolate.discounts[
                        item.size
                    ];

                /*
                 * Round once, to the nearest cent,
                 * after applying the box discount.
                 */
                unit = Math.round(
                    base *
                    (100 - discount) /
                    100
                );

                title =
                    item.size +
                    "-Piece Loaded Chocolate Box";

                /*
                 * Group matching pieces only
                 * for the readable summary.
                 *
                 * The full pieces array is
                 * still retained below.
                 */
                const groups = new Map();

                for (
                    const piece of pieces
                ) {
                    const key =
                        JSON.stringify(piece);

                    groups.set(
                        key,
                        (
                            groups.get(key) || 0
                        ) + 1
                    );
                }

                for (
                    const [key, amount]
                    of groups
                ) {
                    const piece =
                        JSON.parse(key);

                    details.push(
                        amount +
                        " × " +
                        C.chocolate.treats[
                            piece.type
                        ].name +
                        " · " +
                        C.chocolate.bases[
                            piece.base
                        ] +
                        " · " +
                        C.chocolate.toppings[
                            piece.topping
                        ]
                    );
                }

                if (discount) {
                    details.push(
                        discount +
                        "% box discount: −" +
                        money(base - unit)
                    );
                }

                config = {
                    size: Number(item.size),
                    pieces,
                    catalogPriceWeights:pieces.reduce((weights,p)=>{const key='treat:'+p.type;weights[key]=(weights[key]||0)+C.chocolate.treats[p.type].price;return weights;},{})
                };

            } else {
                fail(
                    "Choose a valid Dessert category."
                );
            }

            enforceCatalogRules([{category,quantity:count,...config}],now);
            const selections=reusableSelections({category,quantity:count,...config,modifierSelections:item.modifierSelections},availability);
            unit+=selections.reduce((n,g)=>n+(g.extraCents||0),0);
            if(!Number.isSafeInteger(unit)||unit>5000000)fail('Review the configured dessert price.');
            details.push(...selections.map(g=>g.targetLabel+' — '+g.name+': '+g.option));
            return {
                id:
                    typeof item.id === "string"
                        ? item.id
                        : undefined,

                category,

                quantity: count,

                ...config,
                ...(selections.length?{modifierSelections:selections}:{}),

                title,
                details,

                unitCents: unit,

                totalCents:
                    unit * count
            };
        }

        /*
         * Calendar date in the business's
         * America/Chicago timezone.
         */
        function dateKey(
            date = new Date()
        ) {
            return new Intl.DateTimeFormat(
                "en-CA",
                {
                    timeZone: C.timeZone,
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit"
                }
            ).format(date);
        }

        /*
         * Convert a requested Dallas date/time
         * into a real timestamp.
         *
         * Reject nonexistent spring-forward
         * daylight-saving times.
         */
        function localInstant(
            date,
            time
        ) {
            if (
                !/^\d{4}-\d{2}-\d{2}$/
                    .test(date || "") ||
                !/^([01]\d|2[0-3]):[0-5]\d$/
                    .test(time || "")
            ) {
                fail(
                    "Choose a requested date and time."
                );
            }

            const desired =
                new Date(
                    date +
                    "T" +
                    time +
                    ":00Z"
                );

            if (
                !Number.isFinite(
                    +desired
                ) ||
                desired.toISOString()
                    .slice(0, 10) !== date
            ) {
                fail(
                    "Choose a valid requested date."
                );
            }

            let stamp = +desired;

            for (
                let attempt = 0;
                attempt < 4;
                attempt++
            ) {
                const formatter =
                    new Intl.DateTimeFormat(
                        "en-CA",
                        {
                            timeZone:
                                C.timeZone,

                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                            hourCycle: "h23"
                        }
                    );

                const parts =
                    Object.fromEntries(
                        formatter
                            .formatToParts(
                                new Date(stamp)
                            )
                            .map(
                                part => [
                                    part.type,
                                    part.value
                                ]
                            )
                    );

                const represented =
                    Date.UTC(
                        +parts.year,
                        +parts.month - 1,
                        +parts.day,
                        +parts.hour,
                        +parts.minute,
                        +parts.second
                    );

                const delta =
                    +desired - represented;

                if (!delta) {
                    return new Date(stamp);
                }

                stamp += delta;
            }

            fail(
                "That local time does not exist because of daylight saving time. Choose another requested time."
            );
        }

        function clean(
            value,
            label,
            maximum = 200,
            required = true
        ) {
            if (
                typeof value !== "string" ||
                value.length > maximum ||
                (
                    required &&
                    !value.trim()
                )
            ) {
                fail(
                    "Complete " +
                    label +
                    "."
                );
            }

            return value.trim();
        }

        /*
         * Validate the full order request.
         *
         * The backend also calls this function.
         * Browser-provided prices are not trusted.
         */
        // Canonical physical catalog units, derived only from validated product configurations.
        // Mixed packs count each flavor piece, not the number of packs. A half cake is one separate product.
        function catalogUnits(item) {
            const count=item.quantity;
            if (!Number.isSafeInteger(count)||count<1||count>99) fail('Invalid catalog quantity.');
            const units=new Map();
            const add=(key,n)=>{if(!Number.isSafeInteger(n)||n<1||n>100000)fail('Invalid catalog unit quantity.');units.set(key,(units.get(key)||0)+n);};
            if(item.category==='custom' && typeof item.product==='string' && item.product){if(item.boxContents!==undefined){if(!Array.isArray(item.boxContents)||!item.boxContents.length||item.boxContents.length>24||item.boxContents.some(id=>typeof id!=='string'||!(/^[a-z][a-z0-9_-]{1,60}$/.test(id)||/^product:(cupcakes|jars|apples):[a-z][a-z0-9_-]{1,60}$/.test(id))))fail('Invalid saved box contents.');for(const id of item.boxContents)add(id.startsWith('product:')?id:'custom:'+id,count);}else add('custom:'+item.product,count);}
            else if(['cupcakes','jars','apples'].includes(item.category)) {
                if(!item.mix||Array.isArray(item.mix)||!Number.isSafeInteger(item.size)||item.size<1)fail('Missing pack configuration.');
                let pieces=0;
                for(const [flavor,n] of Object.entries(item.mix)){if(!Number.isSafeInteger(n)||n<1)fail('Invalid pack configuration.');pieces+=n;add('product:'+item.category+':'+flavor,n*count);}
                if(pieces!==item.size)fail('Invalid pack size.');
            } else if(item.category==='cakes' && typeof item.flavor==='string' && [2,3].includes(item.layers)) add('product:cakes:'+item.flavor,count);
            else if(item.category==='half' && typeof item.one==='string' && typeof item.two==='string' && item.one!==item.two && [2,3].includes(item.layers)){const id=item.halfId??'half';if(typeof id!=='string'||!/^[a-z][a-z0-9_-]{1,60}$/.test(id))fail('Invalid Half & Half identity.');add(halfKey(id),count);}
            else if(item.category==='chocolate' && Array.isArray(item.pieces)&&item.pieces.length===item.size&&item.pieces.length) {
                for(const piece of item.pieces){if(!piece||typeof piece.type!=='string'||!piece.type)fail('Invalid treat configuration.');add('treat:'+piece.type,count);}
            } else fail('Unsupported catalog configuration.');
            return [...units];
        }
        // Targeted discounts allocate the configured pack price proportionally by selected physical pieces.
        // Round down once per pack; a discount cannot consume non-targeted pieces or the final cent of a priced pack.
        function discountBasis(item,price,targets){
            if(!Number.isSafeInteger(price)||price<=0)return {unit:0,quantity:0,capacity:0};
            if(!targets?.length)return {unit:price,quantity:item.quantity,capacity:price-1};
            if(item.category==='custom'&&item.boxContents&&targets.includes('custom:'+item.product))return {unit:price,quantity:item.quantity,capacity:price-1};
            const units=catalogUnits(item),all=units.reduce((n,[,v])=>n+v,0),selected=units.reduce((n,[k,v])=>n+(targets.includes(k)?v:0),0);
            if(!selected||!all)return {unit:0,quantity:0,capacity:0};
            // New order snapshots carry canonical, server-generated price weights. Older snapshots retain piece-based eligibility.
            const weights=item.catalogPriceWeights;
            let numerator=selected,denominator=all;
            if(weights&&units.every(([key])=>Number.isSafeInteger(weights[key])&&weights[key]>0)){
                denominator=units.reduce((n,[key])=>n+weights[key],0);
                numerator=units.reduce((n,[key])=>n+(targets.includes(key)?weights[key]:0),0);
            }
            const unit=Math.floor(price*numerator/denominator);
            return {unit,quantity:selected,capacity:Math.min(unit,price-1)};
        }
        function enforceCatalogRules(items,now) {
            const totals=new Map();
            for(const item of items)for(const [key,n] of catalogUnits(item)){
                if(key.startsWith('custom:'))continue; // existing fixed-price rules retain their behavior
                const rule=C.productRules?.[key];if(!rule)continue;
                const total=(totals.get(key)||0)+n;totals.set(key,total);
                const [,group,variant]=key.split(':');
                const name=key.startsWith('treat:')?C.chocolate.treats[group]?.name:group==='cakes'&&halfName(variant)?halfName(variant):(C.flavors[variant]||variant)+' '+(C.categories[group]?.singular||'');
                if(rule.quantityLimit!=null&&total>rule.quantityLimit)fail('Maximum '+rule.quantityLimit+' per order for '+name+'.');
                if(rule.preorder&&(dateKey(now)<rule.preorder.start||dateKey(now)>rule.preorder.end))fail('Pre-orders for '+name+' are open '+rule.preorder.start+' through '+rule.preorder.end+' (Central time).');
            }
        }
        function quoteCart(rawItems, availability = {}, now = new Date()) {
            const items=rawItems.map(item=>quote(item,availability,now));
            const totals=new Map();
            for(const item of items){
                if(item.category!=='custom')continue;
                const add=(id,count)=>{const p=C.customProducts[id],total=(totals.get(id)||0)+count;totals.set(id,total);const limit=C.productOrdering?.[id]?.quantity===false?1:p.quantityLimit;if(limit!=null&&total>limit)fail('Maximum '+limit+' per order for '+p.name+'.');};
                add(item.product,item.quantity);for(const id of item.boxContents||[])if(!id.startsWith('product:'))add(id,item.quantity);
            }
            enforceCatalogRules(items,now);
            return items;
        }

        function validateOrder(
            body,
            availability = {},
            now = new Date()
        ) {
            if (
                !body ||
                !Array.isArray(body.items) ||
                !body.items.length
            ) {
                fail(
                    "Add at least one item to your cart."
                );
            }

            if (
                body.items.length > 100
            ) {
                fail(
                    "Your cart has too many items."
                );
            }

            const items = quoteCart(body.items, availability, now);

            const customer = {
                name: clean(
                    body.customer?.name,
                    "your full name",
                    100
                ),

                email: clean(
                    body.customer?.email,
                    "your email address",
                    254
                ),

                phone: clean(
                    body.customer?.phone,
                    "your phone number",
                    40
                )
            };

            if (
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/
                    .test(customer.email)
            ) {
                fail(
                    "Enter a valid email address."
                );
            }

            if (
                customer.phone
                    .replace(/\D/g, "")
                    .length < 10
            ) {
                fail(
                    "Enter a phone number with at least 10 digits."
                );
            }

            const f =
                body.fulfillment || {};

            if (
                ![
                    "pickup",
                    "delivery"
                ].includes(f.method)
            ) {
                fail(
                    "Choose Pickup or Delivery."
                );
            }

            if(C.productFulfillment)for(const item of items){
                const keys=new Set(catalogUnits(item).map(([key])=>key));
                if(item.category==='custom')keys.add('custom:'+item.product);
                for(const key of keys){
                    const allowed=C.productFulfillment[key];
                    if(allowed&&allowed!==f.method)fail(item.title+' requires '+allowed+'. Review the fulfillment method for your cart.');
                }
            }
            const when =
                localInstant(
                    f.date,
                    f.time
                );

            if (
                +when <
                +now +
                C.preorderHours *
                    3600000
            ) {
                fail(
                    "Choose a requested date and time at least " + C.preorderHours + " hours from now."
                );
            }

            if (
                (
                    availability.blockedDates ||
                    []
                ).includes(f.date) ||
                (availability.dateRules||[]).some(r=>r.date===f.date && (r.windows||[]).some(w=>f.time>=w.start&&f.time<w.end))
            ) {
                fail(
                    "That requested date is unavailable. Choose another date."
                );
            }

            const fulfillment = {
                method: f.method,
                date: f.date,
                time: f.time,

                timeZone:
                    C.timeZone,

                requestedAt:
                    when.toISOString()
            };

            let deliveryCents = 0;

            if (
                f.method === "delivery"
            ) {
                const address = {};

                const requiredAddressFields = [
                    [
                        "street",
                        "street address"
                    ],
                    [
                        "city",
                        "city"
                    ],
                    [
                        "state",
                        "state"
                    ],
                    [
                        "zip",
                        "ZIP code"
                    ]
                ];

                for (
                    const [key, label]
                    of requiredAddressFields
                ) {
                    address[key] = clean(
                        f.address?.[key],

                        "the delivery " +
                            label,

                        key === "street"
                            ? 200
                            : 80
                    );
                }

                if(!['TX','TEXAS'].includes(address.state.trim().toUpperCase()))fail('Texas delivery only. We do not ship or deliver outside Texas.');
                address.state='TX';
                if(!/^(733\d{2}|73960|7[5-9]\d{3}|885\d{2})(-\d{4})?$/.test(address.zip))fail('Enter a delivery ZIP code consistent with Texas. We do not ship or deliver outside Texas.');

                address.unit = clean(
                    f.address?.unit || "",
                    "apartment/unit",
                    80,
                    false
                );

                if (
                    !/^\d{5}(-\d{4})?$/
                        .test(address.zip)
                ) {
                    fail(
                        "Enter a valid delivery ZIP code."
                    );
                }

                const recipient = {
                    name: clean(
                        f.recipient?.name,
                        "the recipient name",
                        100
                    ),

                    phone: clean(
                        f.recipient?.phone,
                        "the recipient phone",
                        40
                    )
                };

                if (
                    recipient.phone
                        .replace(/\D/g, "")
                        .length < 10
                ) {
                    fail(
                        "Enter a valid recipient phone number."
                    );
                }

                if (
                    f.miles === "" ||
                    f.miles === null ||
                    typeof f.miles ===
                        "undefined" ||
                    !Number.isFinite(
                        Number(f.miles)
                    ) ||
                    Number(f.miles) < 0
                ) {
                    fail(
                        "Enter valid estimated delivery miles."
                    );
                }

                fulfillment.address =
                    address;

                fulfillment.recipient =
                    recipient;

                fulfillment.miles =
                    Number(f.miles);

                fulfillment.instructions =
                    clean(
                        f.instructions,
                        "delivery instructions / handoff notes",
                        2000
                    );

                /*
                 * Reuse the shared delivery
                 * calculation from delivery.js.
                 */
                deliveryCents =
                    Math.round(
                        D.calculate(
                            fulfillment.miles
                        ) * 100
                    );
            }

const subtotalCents =
                items.reduce(
                    (sum, item) =>
                        sum +
                        item.totalCents,

                    0
                );

            if (
                !Number.isSafeInteger(
                    subtotalCents
                ) ||
                subtotalCents > 100000000
            ) {
                fail(
                    "Please contact The Pastry Junkie for this order."
                );
            }

            return {
                customer,
                items,
                fulfillment,

                notes: clean(
                    body.notes || "",
                    "order notes",
                    3000,
                    false
                ),

                acknowledged: false,

                subtotalCents,

                deliveryCents,

                totalCents:
                    subtotalCents +
                    deliveryCents
            };
        }

        /*
         * Build admin availability controls
         * from the same central catalog.
         */
        function availabilityTargets() {
            const targets = [];

            for (
                const [id, category]
                of Object.entries(
                    C.categories
                )
            ) {
                targets.push([
                    "category:" + id,
                    category.name
                ]);

                for (
                    const flavor
                    of category.flavors
                ) {
                    targets.push([
                        "product:" +
                            id +
                            ":" +
                            flavor,

                        category.name +
                            " — " +
                            (
                                id === "cakes"
                                    ? cakeName(
                                        flavor
                                    )
                                    : productName(id,flavor)
                            )
                    ]);
                }
            }

            for(const [id,p]of Object.entries(C.extraHalves||{}))targets.push([halfKey(id),p.name]);
            for(const [id,p]of Object.entries(C.customProducts||{}))targets.push(['custom:'+id,p.name]);
            for(const [id,name]of Object.entries(C.menuSections||{}))targets.push(['category:'+id,name]);
            targets.push(
                [
                    "product:cakes:half",
                    C.half.name
                ],
                [
                    "category:chocolate",
                    C.chocolate.name
                ]
            );

            for (
                const [id, name]
                of Object.entries(
                    C.flavors
                )
            ) {
                targets.push([
                    "flavor:" + id,
                    name + " — all products"
                ]);
            }

            for (
                const [id, treat]
                of Object.entries(
                    C.chocolate.treats
                )
            ) {
                targets.push([
                    "treat:" + id,
                    treat.name
                ]);
            }

            for (
                const [id, name]
                of Object.entries(
                    C.chocolate.bases
                )
            ) {
                targets.push([
                    "base:" + id,
                    name
                ]);
            }

            for (
                const [id, name]
                of Object.entries(
                    C.chocolate.toppings
                )
            ) {
                if (id !== "none") targets.push([
                    "topping:" + id,
                    name + " topping"
                ]);
            }

            return targets;
        }

        return {
            money,
            enabled,
            available,
            quote,
            quoteCart,
            catalogUnits,
            packageComponent,
            discountBasis,
            dateKey,
            localInstant,
            validateOrder,
            cakeName,
            productName,halfName,halfAvailable,
            packPrice,
            availabilityTargets,
            withCatalog: catalog => buildModel(catalog, D)
        };
    }
);
/* TPJ ORDERS API — PROCESSING V1
   Goes after delivery.js, catalog.js and model.js.
*/

const TPJ_C = globalThis.TPJShopCatalog;
const TPJ_M = globalThis.TPJShopModel;

const TPJ_TABLES = [
  "tpj_settings",
  "tpj_requests",
  "tpj_submission_keys",
  "tpj_request_events",
  "tpj_files",
  "tpj_notifications",
  "tpj_rate_limits"
];

const TPJ_ENCODER = new TextEncoder();

function tpjError(message, status = 400, extra = {}) {
  return Object.assign(
    new Error(message),
    { status, extra }
  );
}

function tpjJSON(data, status = 200) {
  return new Response(
    JSON.stringify(data, null, 2),
    {
      status,

      headers: {
        "Content-Type":
          "application/json; charset=utf-8",

        "Cache-Control":
          "no-store",

        "X-Content-Type-Options":
          "nosniff",

        "Referrer-Policy":
          "no-referrer"
      }
    }
  );
}

function tpjStable(value) {
  if (Array.isArray(value)) {
    return "[" +
      value.map(tpjStable).join(",") +
      "]";
  }

  if (value && typeof value === "object") {
    return "{" +
      Object.keys(value)
        .sort()
        .map(
          key =>
            JSON.stringify(key) +
            ":" +
            tpjStable(value[key])
        )
        .join(",") +
      "}";
  }

  return JSON.stringify(value);
}

async function tpjHash(value, secret = "") {
  const bytes = TPJ_ENCODER.encode(value);

  const result = secret
    ? await crypto.subtle.sign(
        "HMAC",

        await crypto.subtle.importKey(
          "raw",
          TPJ_ENCODER.encode(secret),
          {
            name: "HMAC",
            hash: "SHA-256"
          },
          false,
          ["sign"]
        ),

        bytes
      )
    : await crypto.subtle.digest(
        "SHA-256",
        bytes
      );

  return Array.from(
    new Uint8Array(result)
  )
    .map(
      byte =>
        byte.toString(16).padStart(2, "0")
    )
    .join("");
}

async function tpjAdmin(request, env) {
  const supplied =
    request.headers.get("Authorization") || "";

  if (
    String(env.ADMIN_TOKEN || "").length < 40 ||
    !supplied.startsWith("Bearer ") ||
    await tpjHash(supplied.slice(7)) !==
      await tpjHash(env.ADMIN_TOKEN)
  ) {
    throw tpjError(
      "Sign in to the private dashboard.",
      401
    );
  }
}

async function tpjReadJSON(
  request,
  maximum = 1024 * 1024,
  rawText = false
) {
  if (
    Number(
      request.headers.get("Content-Length") || 0
    ) > maximum
  ) {
    throw tpjError(
      "This request is too large.",
      413
    );
  }

  const reader =
    request.body?.getReader();

  if (!reader) {
    throw tpjError(
      "No request data was received."
    );
  }

  let size = 0;
  const parts = [];

  try {
    for (;;) {
      const { done, value } =
        await reader.read();

      if (done) break;

      size += value.byteLength;

      if (size > maximum) {
        await reader.cancel();

        throw tpjError(
          "This request is too large.",
          413
        );
      }

      parts.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(size);
  let offset = 0;

  for (const part of parts) {
    bytes.set(part, offset);
    offset += part.length;
  }

  if(rawText)return new TextDecoder().decode(bytes);
  let value;

  try {
    value = JSON.parse(
      new TextDecoder().decode(bytes)
    );
  } catch {
    throw tpjError(
      "The request data is invalid."
    );
  }

  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value)
  ) {
    throw tpjError(
      "The request data is invalid."
    );
  }

  return value;
}

async function tpjSetting(
  env,
  key,
  fallback
) {
  const row =
    await env.DB.prepare(
      "SELECT value_json " +
      "FROM tpj_settings " +
      "WHERE key = ?"
    )
      .bind(key)
      .first();

  return row
    ? JSON.parse(row.value_json)
    : fallback;
}

async function tpjModifierDisclosureSnapshot(env,revision,selections){
 if(!selections.length)return {disclosures:[],recipes:[]};
 const row=await env.DB.prepare('SELECT version,groups_json FROM tpj_modifier_config WHERE id=1').first();
 if(!row||row.version!==revision)throw tpjError('Product options changed. Review your selections again.',409);
 const groups=JSON.parse(row.groups_json);
 const recipes=[];
 const disclosures=selections.map(choice=>{
  const group=groups.find(g=>g.id===choice.id),target=choice.target;
  if(!group?.items.includes(target)||!group.options.includes(choice.option))throw tpjError('Product options changed. Review your selections again.',409);
  const byOption=group.disclosures&&Object.hasOwn(group.disclosures,target)?group.disclosures[target]:null,profile=byOption&&Object.hasOwn(byOption,choice.option)?byOption[choice.option]:null;
  const recipe=group.inventory?.[target]?.[choice.option];recipes.push({id:group.id,target,option:choice.option,lines:Array.isArray(recipe)?recipe:null});
  return {id:group.id,name:group.name,target,option:choice.option,reviewed:profile?.reviewed===true,contains:profile?.contains||[],additionalInfo:profile?.additionalInfo||'',refrigerated:profile?.refrigerated===true};
 });
 return {disclosures,recipes};
}

function tpjExpandHiddenCategories(config){const disabled=new Set([...(config.disabled||[]),...(config.removed||[])]);let changed=true;while(changed){changed=false;for(const [child,parent] of Object.entries(config.categoryParents||{})){if(disabled.has('category:'+parent)&&!disabled.has('category:'+child)){disabled.add('category:'+child);changed=true;}}}return [...disabled];}
async function tpjAvailability(env) {
  const state=await TPJBusiness.load(env),legacy=await tpjSetting(env,'availability',{}),catalog=TPJBusiness.catalog(state);
  const disabled=tpjExpandHiddenCategories(state.config);
  const sales=await tpjActiveMenuSales(env,catalog,disabled);
  const modifierRow=await env.DB.prepare('SELECT version,groups_json FROM tpj_modifier_config WHERE id=1').first();
  const modifierGroups=modifierRow?JSON.parse(modifierRow.groups_json):[];
  return {automaticDiscounts:(state.config.discountCodes||[]).some(o=>o.enabled&&(o.scope||'menu')==='menu'&&o.applicationMode==='automatic'),disabled,blockedDates:state.config.blockedDates,dateRules:state.config.dateRules||[],
    revision:state.version+(Number.isInteger(legacy.revision)?legacy.revision:1),
    catalog,sales,saleRevision:sales.map(s=>s.id).join(':'),modifierRevision:modifierRow?.version||0,catalogVersion:state.version+1,
    modifiers:tpjPublicModifiers(state,catalog,modifierGroups),
    catalogModifiers:tpjConfigurableModifiers(state,catalog,modifierGroups),
    serverTime:new Date().toISOString(),profiles:state.config.profiles,
    business:state.config.settings};
}

async function tpjAccepting(env) {
  const state=await TPJBusiness.load(env);
  const enabled=state.version>0?(state.config.settings.acceptShop||state.config.settings.acceptCake):await tpjSetting(env,'accepting_requests',false)===true;
  return enabled && await tpjSetting(env,'google_bridge_verified',false)===true;
}
async function tpjRateLimit(request, env) {
  const now = Date.now();

  const windowStart =
    Math.floor(now / 600000);

  const ip =
    request.headers.get(
      "CF-Connecting-IP"
    ) || "unknown";

  const key =
    await tpjHash(
      ip + "|" + windowStart,
      env.GOOGLE_BRIDGE_SECRET
    );

  const row =
    await env.DB.prepare(
      "INSERT INTO tpj_rate_limits " +
      "(bucket_key, hits, expires_at) " +
      "VALUES (?, 1, ?) " +

      "ON CONFLICT(bucket_key) " +
      "DO UPDATE SET hits = hits + 1 " +

      "RETURNING hits"
    )
      .bind(
        key,
        (windowStart + 1) * 600000
      )
      .first();

  if (row.hits > 20) {
    throw tpjError(
      "Too many submission attempts. " +
      "Please wait a few minutes and try again.",
      429
    );
  }

  await env.DB.prepare(
    "DELETE FROM tpj_rate_limits " +
    "WHERE expires_at < ?"
  )
    .bind(now - 3600000)
    .run();
}

function tpjCommerceSaleMatches(sale,item){return item.category==='custom'?sale.category==='custom:'+item.product:item.category===sale.category&&Number(item.layers??item.size)===Number(sale.packSize);}
async function tpjPreviewMenuDiscount(request,env){
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const input=await tpjReadJSON(request,24000),business=await TPJBusiness.load(env),availability=await tpjAvailability(env);
 if(!Array.isArray(input.items)||!input.items.length||input.items.length>50)throw tpjError('Add Menu products first.',422);
 let items;try{items=TPJ_M.withCatalog(availability.catalog).quoteCart(input.items,availability);}catch(error){throw tpjError(error.message,422);}
 const email=await tpjDiscountVerifiedEmail(env,'menu',input.email,input.discountProof);
 const discount=tpjMenuDiscount(business.config,input.code,items,new Date(),availability.sales.some(s=>items.some(i=>tpjCommerceSaleMatches(s,i))),email);
 if(!discount)return tpjJSON({ok:true,discount:null});
 const {allocations,unitDiscounts,...summary}=discount;return tpjJSON({ok:true,discount:summary});
}

async function tpjSaveShop(request, env) {
  const business=await TPJBusiness.load(env);
  if (!await tpjAccepting(env) || !business.config.settings.acceptShop) {
    throw tpjError(
      "Order requests are temporarily unavailable. " +
      "Your cart is saved.",
      503
    );
  }

  await tpjRateLimit(request, env);

  const body =
    await tpjReadJSON(request);

  if (
    String(body.website || "").trim()
  ) {
    throw tpjError(
      "Unable to accept this request."
    );
  }

  const key =
    request.headers.get(
      "Idempotency-Key"
    ) || "";

  if (
    !/^[A-Za-z0-9_-]{16,128}$/
      .test(key)
  ) {
    throw tpjError(
      "Please reopen your order review " +
      "and try again."
    );
  }

  const hash =
    await tpjHash(
      tpjStable(body),
      env.GOOGLE_BRIDGE_SECRET
    );

  if(await env.DB.prepare("SELECT 1 FROM tpj_deleted_submissions WHERE source='shop' AND submission_key=?").bind(key).first())throw tpjError('This order was deleted. Start a new order request.',410);

  const previous =
    await env.DB.prepare(
      "SELECT request_id, payload_hash " +
      "FROM tpj_submission_keys " +
      "WHERE source = 'shop' " +
      "AND submission_key = ?"
    )
      .bind(key)
      .first();

  if (previous) {
    if (
      previous.payload_hash !== hash
    ) {
      throw tpjError(
        "This submission changed. " +
        "Reopen your order review.",
        409
      );
    }

    return tpjJSON({
      ok: true,
      id: previous.request_id,
      duplicate: true
    });
  }

  const availability =
    await tpjAvailability(env);

  // Use the same effective prices that the customer reviewed, including current campaigns.
  const catalog=availability.catalog,model=TPJ_M.withCatalog(catalog);
  if (
    body.catalogVersion !==
      catalog.version ||

    (body.saleRevision!==undefined && body.saleRevision!==availability.saleRevision) ||
    (body.modifierRevision!==undefined && body.modifierRevision!==availability.modifierRevision) ||
    body.availabilityRevision !==
      availability.revision
  ) {
    throw tpjError(
      "The menu changed. " +
      "Please review your order again.",
      409,
      { availability }
    );
  }

  let order;

  try {
    order =
      model.validateOrder(
        body,
        availability
      );
  } catch (error) {
    throw tpjError(
      error.message,
      422,
      { availability }
    );
  }

  const verifiedEmail=await tpjDiscountVerifiedEmail(env,'menu',order.customer.email,body.discountProof);
  const discount=tpjMenuDiscount(business.config,body.discountCode,order.items,new Date(),availability.sales.some(s=>order.items.some(i=>tpjCommerceSaleMatches(s,i))),verifiedEmail);
  let sourceIndices=order.items.map((_,i)=>i);
  if(discount){
    if(discount.afterTax){delete discount.allocations;delete discount.unitDiscounts;}
    else if(discount.allocations){const lines=[],indices=[];
     for(const [i,item] of order.items.entries()){const {unit,extra}=discount.allocations[i];const append=(quantity,reduction)=>{if(quantity){const unitCents=item.unitCents-reduction;lines.push({...item,quantity,unitCents,totalCents:unitCents*quantity});indices.push(i);}};append(extra,unit+1);append(item.quantity-extra,unit);}
     if(lines.length>100)throw tpjError('Reduce the number of cart rows.',422);order.items=lines;sourceIndices=indices;delete discount.allocations;
    }else{for(const [i,item] of order.items.entries()){item.unitCents-=discount.unitDiscounts[i];item.totalCents=item.unitCents*item.quantity;}delete discount.unitDiscounts;}
    if(!discount.afterTax)order.subtotalCents-=discount.cents;order.totalCents-=discount.cents;order.discount=discount;
  }
  if (
    body.expectedTotalCents !==
      order.totalCents
  ) {
    throw tpjError(
      "Your estimated total changed. " +
      "Please review your order again.",
      409,
      { availability }
    );
  }

  // Patch 6: derive immutable campaign claims from the server-validated cart.
  // Browser campaign identifiers and prices are never authoritative.
  const db=env.DB;
  const saleClaims=[];
  for(const item of order.items){
    const category=item.category==='custom'?('custom:'+item.product):item.category;
    const packSize=item.category==='half'?item.layers:item.category==='cakes'?item.layers:item.size||1;
    const sale=(availability.sales||[]).find(s=>s.category===category&&Number(s.packSize)===Number(packSize));
    if(!sale)continue;
    if(sale.fulfillmentFrom&&(order.fulfillment.date<sale.fulfillmentFrom||order.fulfillment.date>sale.fulfillmentThrough))
      throw tpjError('This Menu sale applies to fulfillment from '+sale.fulfillmentFrom+' through '+sale.fulfillmentThrough+'.',422,{availability});
    if(sale.perOrder!=null&&item.quantity>sale.perOrder)throw tpjError('The campaign limit is '+sale.perOrder+' units per order.',422);
    const existing=saleClaims.find(c=>c.id===sale.id);
    if(existing)existing.packs+=item.quantity;else saleClaims.push({
      id:sale.id,category:sale.category,packSize:sale.packSize,packs:item.quantity,
      kind:sale.kind,campaignId:sale.campaignId||null,campaignName:sale.campaignName||sale.offerName||null,
      offerName:sale.offerName||sale.name||null,priceCents:sale.priceCents
    });
  }
  for(const claim of saleClaims){
    const sale=await db.prepare('SELECT s.*,c.id AS campaign_id,c.state AS campaign_state FROM tpj_menu_sales s LEFT JOIN tpj_menu_campaigns c ON c.id=s.campaign_id WHERE s.id=?').bind(claim.id).first();
    if(!sale||sale.closed_at||sale.archived_at||sale.campaign_id&&sale.campaign_state!=='published')throw tpjError('A promotional offer changed. Review your order again.',409);
    let rule={};
    if(sale.campaign_id){
      const metadata=await db.prepare("SELECT value_json FROM tpj_settings WHERE key=?").bind('campaign-rule:'+sale.campaign_id).first();
      if(metadata?.value_json)rule=JSON.parse(metadata.value_json);
    }
    if(rule.perOrder!=null&&claim.packs>rule.perOrder)throw tpjError('The campaign limit is '+rule.perOrder+' units per order.',422);
    if(sale.pack_limit!=null){
      const used=await db.prepare('SELECT COALESCE(SUM(packs-restored_packs),0) used FROM tpj_menu_sale_claims WHERE sale_id=?').bind(claim.id).first();
      if(used.used+claim.packs>sale.pack_limit)throw tpjError('This promotional offer has reached its unit limit.',409);
    }
    if(sale.campaign_id&&rule.orderLimit!=null){
      const used=await db.prepare(`SELECT COUNT(DISTINCT c.request_id) used FROM tpj_menu_sale_claims c JOIN tpj_menu_sales s ON s.id=c.sale_id WHERE s.campaign_id=? AND c.state IN ('active','partially_restored')`).bind(sale.campaign_id).first();
      if(used.used>=rule.orderLimit)throw tpjError('This campaign has reached its order limit.',409);
    }
    if(sale.campaign_id&&rule.valueLimit!=null){
      const used=await db.prepare(`SELECT COALESCE(SUM((c.packs-c.restored_packs)*x.price_cents),0) used FROM tpj_menu_sale_claims c JOIN tpj_menu_sales x ON x.id=c.sale_id WHERE x.campaign_id=? AND c.state IN ('active','partially_restored')`).bind(sale.campaign_id).first();
      if(used.used+claim.packs*sale.price_cents>rule.valueLimit)throw tpjError('This campaign has reached its promotional value limit.',409);
    }
  }

  order.customer.email =
    order.customer.email.toLowerCase();

  for (const item of order.items) {
    delete item.id;
  }

  const configuration =
    order.items.map((item, index) => {
      const {
        title,
        details,
        unitCents,
        totalCents,
        ...selection
      } = item;

      const slots =
        body.items[sourceIndices[index]].traySlots;

      if (
        item.mix &&
        Array.isArray(slots) &&
        slots.length === item.size &&
        slots.every(
          flavor =>
            typeof flavor === "string" &&
            Object.hasOwn(item.mix, flavor)
        )
      ) {
        const counts = {};

        for (const flavor of slots) {
          counts[flavor] =
            (counts[flavor] || 0) + 1;
        }

        if (
          tpjStable(counts) ===
            tpjStable(item.mix)
        ) {
          selection.traySlots =
            slots.slice();
        }
      }

      return selection;
    });

  await tpjCheckBakeryCapacity(env,{source:'shop',...order.fulfillment});

  const meaningful = {
    customer:
      order.customer,

    fulfillment:
      order.fulfillment,

    notes:
      order.notes,

    items:
      order.items.map(item => {
        const {
          id,
          ...configuration
        } = item;

        return configuration;
      })
  };

  const fingerprint =
    await tpjHash(
      tpjStable(meaningful),
      env.GOOGLE_BRIDGE_SECRET
    );

  const id =
    "TPJ-" + crypto.randomUUID();

  const now =
    new Date().toISOString();

  const {disclosures:modifierDisclosures,recipes:modifierRecipeEvidence}=await tpjModifierDisclosureSnapshot(
    env,availability.modifierRevision,order.items.flatMap(item=>(item.modifierSelections||[]).map(choice=>({...choice,target:choice.target||'custom:'+item.product}))));
  const payload =
    JSON.stringify({
      order,
      modifierDisclosures,modifierRecipeEvidence,modifierRevision:availability.modifierRevision,
      configuration,
      saleClaims,
      orderAttribution:{
        channels:[...new Set([...saleClaims.map(c=>c.kind==='limited-drop'?'limited-drop':c.campaignId?'seasonal':'sale')])],
        campaigns:saleClaims.filter(c=>c.campaignId).map(c=>({id:c.campaignId,name:c.campaignName,frozen:true}))
      },
      catalogVersion: catalog.version
    });

  const notification =
    JSON.stringify({
      source: "shop",
      event: "received",
      customer: order.customer,
      order,
      businessName: env.BUSINESS_NAME,
      ownerEmail: env.OWNER_EMAIL
    });

  await db.batch([
    db.prepare(
      "INSERT OR IGNORE INTO tpj_requests " +

      "(id, source, fingerprint, " +
      "customer_name, customer_email, " +
      "customer_phone, fulfillment_date, " +
      "fulfillment_method, payload_json, " +
      "estimated_total_cents, " +
      "created_at, updated_at) " +

      "SELECT ?, 'shop', ?, ?, ?, ?, " +
      "?, ?, ?, ?, ?, ? " +

      "WHERE NOT EXISTS (" +
      "SELECT 1 FROM tpj_submission_keys " +
      "WHERE source = 'shop' " +
      "AND submission_key = ?)"
    ).bind(
      id,
      fingerprint,
      order.customer.name,
      order.customer.email,
      order.customer.phone,
      order.fulfillment.date,
      order.fulfillment.method,
      payload,
      order.totalCents,
      now,
      now,
      key
    ),

    db.prepare(
      "INSERT OR IGNORE " +
      "INTO tpj_submission_keys " +

      "(source, submission_key, " +
      "payload_hash, request_id, created_at) " +

      "SELECT 'shop', ?, ?, id, ? " +
      "FROM tpj_requests " +

      "WHERE source = 'shop' " +
      "AND fingerprint = ?"
    ).bind(
      key,
      hash,
      now,
      fingerprint
    ),

    ...saleClaims.map(claim =>
      db.prepare(
        "INSERT INTO tpj_menu_sale_claims (sale_id,request_id,packs,state,restored_packs) " +
        "SELECT ?,k.request_id,?,'active',0 FROM tpj_submission_keys k " +
        "WHERE k.source='shop' AND k.submission_key=? AND k.payload_hash=?"
      ).bind(claim.id, claim.packs, key, hash)
    ),

    db.prepare(
      "INSERT INTO tpj_request_events " +

      "(request_id, event_type, " +
      "details_json, created_at) " +

      "SELECT r.id, 'received', '{}', ? " +
      "FROM tpj_requests r " +

      "JOIN tpj_submission_keys k " +
      "ON k.request_id = r.id " +

      "WHERE k.source = 'shop' " +
      "AND k.submission_key = ? " +
      "AND k.payload_hash = ? " +

      "AND NOT EXISTS (" +
      "SELECT 1 FROM tpj_request_events e " +
      "WHERE e.request_id = r.id " +
      "AND e.event_type = 'received')"
    ).bind(
      now,
      key,
      hash
    ),

    ...["customer"].map(
      recipient =>
        db.prepare(
          "INSERT OR IGNORE " +
          "INTO tpj_notifications " +

          "(id, request_id, event_key, " +
          "recipient_type, payload_json, " +
          "next_attempt_at, created_at) " +

          "SELECT ?, r.id, 'received', ?, " +
          "json_set(?, '$.requestId', r.id), " +
          "?, ? " +

          "FROM tpj_requests r " +

          "JOIN tpj_submission_keys k " +
          "ON k.request_id = r.id " +

          "WHERE k.source = 'shop' " +
          "AND k.submission_key = ? " +
          "AND k.payload_hash = ?"
        ).bind(
          crypto.randomUUID(),
          recipient,
          notification,
          now,
          now,
          key,
          hash
        )
    ),
    ...TPJDisplay.newRequest(env, id, now)
  ]);

  const saved =
    await db.prepare(
      "SELECT request_id, payload_hash " +
      "FROM tpj_submission_keys " +
      "WHERE source = 'shop' " +
      "AND submission_key = ?"
    )
      .bind(key)
      .first();

  if (
    !saved ||
    saved.payload_hash !== hash
  ) {
    throw tpjError(
      "This submission changed. " +
      "Reopen your order review.",
      409
    );
  }

  return tpjJSON(
    {
      ok: true,

      id:
        saved.request_id,

      duplicate:
        saved.request_id !== id,

      notificationStatus:
        "queued"
    },

    saved.request_id === id
      ? 201
      : 200
  );
}

async function tpjHealth(env) {
  const result =
    await env.DB.prepare(
      "SELECT name FROM sqlite_master " +
      "WHERE type = 'table'"
    ).all();

  const names = new Set(
    result.results.map(
      row => row.name
    )
  );

  const missingTables =
    TPJ_TABLES.filter(
      name => !names.has(name)
    );

  const schemaVersion =
    names.has("tpj_settings")
      ? await tpjSetting(
          env,
          "schema_version",
          null
        )
      : null;

  const modelsLoaded =
    Boolean(
      TPJ_C?.version &&
      TPJ_M?.validateOrder
    );

  const settingsConfigured =
    String(
      env.ADMIN_TOKEN || ""
    ).length >= 40 &&

    String(
      env.GOOGLE_BRIDGE_SECRET || ""
    ).length >= 40 &&

    Boolean(
      env.GOOGLE_SCRIPT_URL &&
      env.OWNER_EMAIL &&
      env.BUSINESS_NAME
    );

  const ok =
    !missingTables.length &&
    schemaVersion === 1 &&
    modelsLoaded &&
    settingsConfigured;

  return tpjJSON(
    {
      ok,

      service:
        "The Pastry Junkie Orders API",

      stage:
        "processing-installed",

      schemaVersion,

      modelsLoaded,

      catalogVersion:
        TPJ_C?.version || null,

      settingsConfigured,

      missingTables,

      googleBridgeVerified:
        names.has("tpj_settings")
          ? await tpjSetting(
              env,
              "google_bridge_verified",
              false
            ) === true
          : false,

      acceptingRequests:
        names.has("tpj_settings")
          ? await tpjAccepting(env)
          : false
    },

    ok ? 200 : 503
  );
}

function tpjRecord(row) {
  return {
    id:
      row.id,

    source:
      row.source,

    status:
      row.status,

    customerName:
      row.customer_name,

    customerEmail:
      row.customer_email,

    customerPhone:
      row.customer_phone,

    fulfillmentDate:
      row.fulfillment_date,

    fulfillmentMethod:
      row.fulfillment_method,

    estimatedTotalCents:
      row.estimated_total_cents,

    approvedTotalCents:
      row.approved_total_cents,

    approval:
      row.approval_json
        ? JSON.parse(row.approval_json)
        : null,

    internalNotes:
      row.internal_notes,

    version:
      row.version,

    createdAt:
      row.created_at,

    updatedAt:
      row.updated_at,

    details:
      JSON.parse(row.payload_json)
  };
}

function tpjTexasFulfillment(f){
 if(!['pickup','delivery'].includes(f?.method))throw tpjError('Only Texas pickup or personal delivery is offered. No shipping.');
 if(f.method==='delivery'&&(!['TX','TEXAS'].includes(String(f.address?.state||'').trim().toUpperCase())||!/^(733\d{2}|73960|7[5-9]\d{3}|885\d{2})(-\d{4})?$/.test(String(f.address?.zip||'').trim())))throw tpjError('Texas delivery only. Enter a Texas delivery state and ZIP code. We do not ship or deliver outside Texas.');
}

async function tpjPublicMediaRoute(request, env, id) {
  if (!/^[a-f0-9-]{36}$/.test(id) || !env.DB || !env.SITE_MEDIA) throw tpjError("Image not found.", 404);
  if (request.method !== "GET") throw tpjError("Method not allowed.", 405);
  const media = await env.DB.prepare(`
    SELECT media.content_type FROM tpj_site_media media
    WHERE media.id = ? AND media.archived_at IS NULL AND media.existing_src IS NULL
      AND (EXISTS (
        SELECT 1 FROM tpj_site_live_pages page JOIN json_each(page.content, '$.photos') photo
        WHERE page.template = 'gallery' AND json_extract(photo.value, '$.assetId') = media.id
          AND COALESCE(json_extract(photo.value, '$.hidden'), 0) = 0
        UNION ALL
        SELECT 1 FROM tpj_site_live_pages page WHERE json_extract(page.content, '$.presentation.assetId') = media.id
          AND COALESCE(json_extract(page.content, '$.presentation.audience'), 'public') = 'public'
        UNION ALL SELECT 1 FROM tpj_site_live_pages page JOIN json_each(page.content,'$.presentation.blocks') b
          WHERE (json_extract(b.value,'$.assetId')=media.id OR EXISTS(
            SELECT 1 FROM json_each(b.value,'$.elements') layer WHERE json_extract(layer.value,'$.assetId')=media.id
          )) AND COALESCE(json_extract(b.value,'$.visible'),1)=1 AND COALESCE(json_extract(page.content,'$.presentation.audience'),'public')='public'
        UNION ALL SELECT 1 FROM tpj_site_live_pages page WHERE page.id='site-copy' AND json_extract(page.content,'$.values.homeShareImage')='/media/'||media.id
      ) OR EXISTS (
        SELECT 1 FROM tpj_existing_page_designs p JOIN tpj_existing_page_design_revisions r ON r.page_key=p.page_key AND r.revision=CASE WHEN p.scheduled_at<=strftime('%Y-%m-%dT%H:%M:%fZ','now') THEN p.scheduled_revision ELSE p.published_revision END JOIN json_each(r.design_json,'$.sections') s WHERE json_extract(s.value,'$.assetId')=media.id AND COALESCE(json_extract(s.value,'$.hidden'),0)=0
        UNION ALL SELECT 1 FROM tpj_existing_page_designs p JOIN tpj_existing_page_design_revisions r ON r.page_key=p.page_key AND r.revision=CASE WHEN p.scheduled_at<=strftime('%Y-%m-%dT%H:%M:%fZ','now') THEN p.scheduled_revision ELSE p.published_revision END JOIN json_each(r.design_json,'$.blocks') b
          WHERE (json_extract(b.value,'$.assetId')=media.id OR EXISTS(
            SELECT 1 FROM json_each(b.value,'$.elements') layer WHERE json_extract(layer.value,'$.assetId')=media.id
          )) AND COALESCE(json_extract(b.value,'$.visible'),1)=1
        UNION ALL SELECT 1 WHERE EXISTS(SELECT 1 FROM (${tpjCatalogImageReferences}) WHERE src='/media/'||media.id) OR EXISTS(SELECT 1 FROM tpj_business_config c,json_each(c.config_json,'$.productOrdering.published') r WHERE json_extract(r.value,'$.artwork')='/media/'||media.id)
      ))
  `).bind(id).first();
  if (!media) throw tpjError("Image not found.", 404);
  const object = await env.SITE_MEDIA.get(id);
  if (!object) throw tpjError("Image not found.", 404);
  return new Response(object.body, { headers: {
    "Content-Type": media.content_type, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff"
  } });
}

function tpjPageResponse(html, status = 200, track = false) {

  if(track)html=html.replace("</body>",`<script src="${TPJ_SITE_ORIGIN}/js/traffic.js" defer></script></body>`);
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Security-Policy": `default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src data: https://fonts.gstatic.com; img-src 'self' ${TPJ_SITE_ORIGIN}; form-action 'self'; base-uri 'none'; frame-ancestors 'none'${track?`; script-src ${TPJ_SITE_ORIGIN}; connect-src https://tpj-orders-api.business-c3f.workers.dev`:''}`,
      "X-Content-Type-Options": "nosniff"
    }
  });
}


function tpjPageFormValues(config,data){const fields=[];for(const f of config.fields){if(data.getAll(f.id).length>1)throw tpjError('Submit each form field once.');const v=(data.get(f.id)||'').trim(),max=f.type==='textarea'?2000:254;if(f.required&&!v||v.length>max||v&&f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||v&&f.type==='date'&&(!/^\d{4}-\d\d-\d\d$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v)||v&&f.type==='number'&&(!/^-?\d+(?:\.\d+)?$/.test(v)||!Number.isFinite(Number(v)))||v&&f.type==='select'&&!f.options.includes(v)||v&&f.type==='checkbox'&&v!=='yes')throw tpjError('Check '+f.label+'.');fields.push({id:f.id,label:f.label,type:f.type,value:v});}if([...data.keys()].some(k=>!['submission','revision'].includes(k)&&!config.fields.some(f=>f.id===k)))throw tpjError('This form has changed. Reopen before sending.',409);return fields;}
async function tpjWebsiteMessage(request,env,kind,key,section){
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const origin=request.headers.get('Origin');
 if(!origin||kind==='authored'&&origin!==new URL(request.url).origin)throw tpjError('Open this form on the website.',403);
 if(request.headers.get('Content-Type')?.split(';')[0]!=='application/x-www-form-urlencoded')throw tpjError('Use the published form.',415);
 const data=new URLSearchParams(await tpjReadJSON(request,32000,true)),id=data.get('submission'),revision=Number(data.get('revision'));
 if(!tpj21UUID(id)||!tpj21UUID(section)||data.getAll('submission').length!==1||data.getAll('revision').length!==1||!Number.isSafeInteger(revision)||revision<1)throw tpjError('Invalid form reference.');
 await tpjRateLimit(request,env);
 const db=env.DB;
 const query=kind==='authored'?
  `SELECT p.revision,p.content FROM tpj_site_live_pages p JOIN tpj_site_page_routes r ON r.page_id=p.id WHERE r.slug=? AND r.canonical=1`:
  `SELECT r.revision,r.design_json content FROM tpj_existing_page_designs p JOIN tpj_existing_page_design_revisions r
   ON r.page_key=p.page_key AND r.revision=CASE WHEN p.scheduled_at<=strftime('%Y-%m-%dT%H:%M:%fZ','now') THEN p.scheduled_revision ELSE p.published_revision END WHERE p.page_key=?`;
 const page=await db.prepare(query).bind(key).first();
 const content=page&&JSON.parse(page.content),design=kind==='authored'?content?.presentation:content;
 const block=design?.blocks?.find(b=>b.id===section&&b.visible===true&&b.type==='form');
 if(!block||page.revision!==revision||(design.audience??'public')!=='public')throw tpjError('This form changed. Reopen the page before sending.',409);
 const config=tpjPageFormConfig(block.form),fields=JSON.stringify(tpjPageFormValues(config,data));
 const result=await db.prepare(`INSERT INTO tpj_website_messages(id,page_kind,page_key,revision,section_id,heading,destination,fields_json,confirmation,received_at)
 SELECT ?,?,?,?,?,?,?,?,?,? FROM (${query}) current WHERE current.revision=? ON CONFLICT(id) DO NOTHING`)
 .bind(id,kind,key,revision,section,block.heading,config.destination,fields,config.confirmation,new Date().toISOString(),key,revision).run();
 if(!result.meta.changes){
  const same=await db.prepare('SELECT 1 FROM tpj_website_messages WHERE id=? AND page_kind=? AND page_key=? AND revision=? AND section_id=? AND fields_json=?').bind(id,kind,key,revision,section,fields).first();
  if(!same)throw tpjError('Form changed or submission reference already used. Reopen the page.',409);
 }
 return tpjPageResponse(tpjRenderPublicPage({title:'Message received',body:config.confirmation}));
}

async function tpjWebsiteInbox(request,env){
 const db=env.DB;
 if(request.method==='GET'){
  const q=new URL(request.url).searchParams,offset=Number(q.get('offset')||0),destination=q.get('destination')||'';
  if(!Number.isSafeInteger(offset)||offset<0||!['','events','orders','contact'].includes(destination))throw tpjError('Invalid inbox filters.');
  const {results}=await db.prepare(`SELECT * FROM tpj_website_messages WHERE (?='' OR destination=?) ORDER BY received_at DESC,id LIMIT 26 OFFSET ?`).bind(destination,destination,offset).all();
  return tpjJSON({ok:true,more:results.length>25,messages:results.slice(0,25).map(({fields_json,confirmation,...r})=>({...r,fields:JSON.parse(fields_json)}))});
 }
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const {id,reviewed}=await tpjReadJSON(request,1000);
 if(!tpj21UUID(id)||typeof reviewed!=='boolean')throw tpjError('Select a message.');
 const updated=await db.prepare('UPDATE tpj_website_messages SET reviewed_at=? WHERE id=? AND (reviewed_at IS NULL)=?').bind(reviewed?new Date().toISOString():null,id,Number(reviewed)).run();
 if(!updated.meta.changes)throw tpjError('Message changed. Refresh the inbox.',409);
 return tpjJSON({ok:true});
}

async function tpjPublishedAnnouncements(request, env) {
  if (request.method !== "GET") throw tpjError("Method not allowed.", 405);
  const { results } = await env.DB.prepare(`
    SELECT page.content, route.slug, page.revision FROM tpj_site_live_pages page
    JOIN tpj_site_page_routes route ON route.page_id = page.id AND route.canonical = 1
    WHERE page.template = 'announcement' AND json_extract(page.content, '$.presentation.placement') IN ('banner', 'modal')
      AND COALESCE(json_extract(page.content, '$.presentation.audience'), 'public') = 'public'
    ORDER BY page.id LIMIT 40
  `).all();
  return tpjJSON({ ok: true, announcements: await Promise.all(results.map(async row => {
    const { title, body, presentation } = JSON.parse(row.content);
    const cover = await tpjPageCover(env.DB, presentation);
    return { placement: cover.placement, scope: cover.scope, slug: row.slug, revision: row.revision,
      html: tpjRenderAnnouncement({ title, body, presentation: cover, slug: row.slug }) };
  })) });
}


async function tpjPublishedPage(request,env,slug){
 if(request.method!=='GET')throw tpjError('Method not allowed.',405);
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||slug.length>100)throw tpjError('Page not found.',404);
 const page=await env.DB.prepare(`SELECT canonical.slug,p.template,p.revision,p.content
   FROM tpj_site_page_routes route JOIN tpj_site_live_pages p ON p.id=route.page_id
   JOIN tpj_site_page_routes canonical ON canonical.page_id=p.id AND canonical.canonical=1
   WHERE route.slug=?`).bind(slug).first();
 if(!page||!['about','contact','events','sale','seasonal-preorder','limited-drop','announcement'].includes(page.template))throw tpjError('Page not found.',404);
 const content=JSON.parse(page.content);
 if((content.presentation?.audience??'public')!=='public')throw tpjError('Page not found.',404);
 if(slug!==page.slug)return new Response(null,{status:302,headers:{Location:TPJ_PUBLIC_PAGE_PREFIX+encodeURIComponent(page.slug),'Cache-Control':'no-store'}});
 const presentation=await tpjPageCover(env.DB,content.presentation);
 return tpjPageResponse(tpjRenderPublicPage({title:content.title,body:content.body,template:page.template,presentation,formSlug:slug,formRevision:page.revision}),200,true);
}

async function tpjRoute(request, env) {
  const ownerPath = new URL(request.url).pathname;
  if(ownerPath==='/api/site/announcements')return tpjPublishedAnnouncements(request,env);
  if(['/events','/events/','/sale','/sale/'].includes(ownerPath)){if(request.method!=='GET')throw tpjError('Method not allowed.',405);const event=ownerPath.startsWith('/events');return tpjPageResponse(await tpjListingHTML(env,{template:event?'events':'sale',title:event?'Events':'Sale',empty:event?'There are no upcoming events listed.':'There are no sales listed.'}),200,true);}
  if(ownerPath==='/api/site/traffic')return tpjTraffic(request,env);
  const formRoute=ownerPath.match(/^\/api\/site\/(existing-)?page-response\/([a-z0-9-]{1,100})\/([a-f0-9-]{36})$/);
  if(formRoute)return tpjWebsiteMessage(request,env,formRoute[1]?'existing':'authored',formRoute[2],formRoute[3]);
  if(ownerPath.startsWith(TPJ_PUBLIC_PAGE_PREFIX))return tpjPublishedPage(request,env,ownerPath.slice(TPJ_PUBLIC_PAGE_PREFIX.length));
  if(ownerPath.startsWith('/media/'))return tpjPublicMediaRoute(request,env,ownerPath.slice(7));
  if(ownerPath.startsWith('/api/site/existing-page-design/'))return tpjExistingPageDesign(request,env,ownerPath.slice('/api/site/existing-page-design/'.length),true);
  if (ownerPath.startsWith('/api/admin/site/') || ['/api/admin/business/transactions','/api/admin/business/independent-cash','/api/admin/business/payment-breakdown'].includes(ownerPath)) {
    await tpjAdmin(request,env);
    return ownerRoute(request,env,ownerPath);
  }
  const changeResponse=await TPJChanges.route(request,env);if(changeResponse)return changeResponse;
  const managementResponse=await TPJOrderManagement.route(request,env);if(managementResponse)return managementResponse;
  const businessResponse = await TPJBusiness.route(request, env);
  if (businessResponse) return businessResponse;
  const workflowResponse = await tpjWorkflowRoute(request, env);
  if (workflowResponse) return workflowResponse;

  const squareTestPath =
    new URL(request.url).pathname;

  if (
    squareTestPath === "/api/admin/square/test-config" ||
    squareTestPath === "/api/admin/square/test-payment"
  ) {
    await tpjAdmin(request, env);

    if (!env.DB) {
      throw tpjError(
        "The database is not connected.",
        503
      );
    }

    if (
      request.method === "GET" &&
      squareTestPath.endsWith("/test-config")
    ) {
      return tpjSquareTestConfig(env);
    }

    if (
      request.method === "POST" &&
      squareTestPath.endsWith("/test-payment")
    ) {
      return tpjSquareTestPayment(request, env);
    }

    throw tpjError("Method not allowed.", 405);
  }
  if (
    request.method === "GET" &&
    new URL(request.url).pathname === "/api/admin/square/status"
  ) {
    await tpjAdmin(request, env);
    return tpjSquareSandboxStatus(env);
  }
  const url =
    new URL(request.url);

  const path =
    url.pathname;

  if (!env.DB) {
    throw tpjError(
      "The order database is not connected.",
      503
    );
  }

  if (!TPJ_C || !TPJ_M) {
    throw tpjError(
      "The pricing files are missing.",
      503
    );
  }

  if (
    request.method === "POST" &&
    path === "/api/bridge"
  ) {
    return tpjBridge(request, env);
  }

  if (
    request.method === "GET" &&
    path === "/api/cake/receipt"
  ) {
    return tpjCakeReceipt(request, env, url);
  }

  if (
    request.method === "GET" &&
    ["/", "/health"].includes(path)
  ) {
    return tpjHealth(env);
  }

  if(path==='/api/site/discount-verification/start')return tpjDiscountIdentity(request,env,'start');
  if(path==='/api/site/discount-verification/verify')return tpjDiscountIdentity(request,env,'verify');
  if(path==='/api/shop/discount-preview')return tpjPreviewMenuDiscount(request,env);
  if(path==='/api/site/bakery-capacity')return tpjCapacityRoute(request,env,false);
  if(path==='/api/site/cake-builder')return tpjBuilderPriceRoute(request,env,false);
  if(path==='/api/site/cake-builder/verify'){
    if(request.method!=='POST')throw tpjError('Method not allowed.',405);
    const {state,pricing,date,email,discountProof}=await tpjReadJSON(request,64000);
    TPJWorkflow.plan.dateMS(date);
    const config=await tpjBuilderPrices(env),total=tpjVerifyBuilderEstimate(config,state,pricing,date);
    const components=tpjComputeBuilderEstimate(config,state,date).discountComponents;
    const promotion=await tpjBuilderPromotion(env,state,pricing,new Date(),components,await tpjDiscountVerifiedEmail(env,'cake_builder',email,discountProof));
    return tpjJSON({ok:true,estimatedTotalCents:total,estimatedAfterDiscountCents:total-(promotion?.cents||0),promotion:promotion?{name:promotion.name,cents:promotion.cents,afterTax:promotion.afterTax,applicationMode:promotion.applicationMode,fingerprint:promotion.fingerprint}:null});
  }

  if (
    request.method === "GET" &&
    path === "/api/shop/availability"
  ) {
    return tpjJSON({
      ...await tpjAvailability(env),

      acceptingRequests:
        await tpjAccepting(env) && (await TPJBusiness.load(env)).config.settings.acceptShop
    });
  }

  if (
    request.method === "POST" &&
    path === "/api/shop/requests"
  ) {
    return tpjSaveShop(
      request,
      env
    );
  }

  if (
    path.startsWith("/api/admin/")
  ) {
    await tpjAdmin(
      request,
      env
    );

      const internalMatch = path.match(
      /^\/api\/admin\/orders\/(TPJ-[A-Za-z0-9-]+)$/
    );

    if (
      request.method === "PATCH" &&
      internalMatch
    ) {
      return tpjUpdateInternalRequest(
        request,
        env,
        internalMatch[1]
      );
    }

    if (
      request.method !== "GET"
    ) {
      throw tpjError(
        "This dashboard action is not installed yet.",
        405
      );
    }

    if (
      path === "/api/admin/orders"
    ) {
      const source =
        url.searchParams.get("source") || "";

      if (
        source &&
        ![
          "shop",
          "cake_builder"
        ].includes(source)
      ) {
        throw tpjError(
          "Choose a valid request type."
        );
      }

      const offset =
        Math.max(
          0,

          Math.min(
            Number.parseInt(
              url.searchParams.get("offset") || "0",
              10
            ) || 0,

            1000000
          )
        );

      const rows =
        await env.DB.prepare(
          "SELECT * FROM tpj_requests " +
          "WHERE (? = '' OR source = ?) " +
          "ORDER BY created_at DESC, id DESC " +
          "LIMIT 51 OFFSET ?"
        )
          .bind(
            source,
            source,
            offset
          )
          .all();

      return tpjJSON({
        orders:
          rows.results
            .slice(0, 50)
            .map(tpjRecord),

        nextOffset:
          rows.results.length > 50
            ? offset + 50
            : null
      });
    }

    const match =
      path.match(
        /^\/api\/admin\/orders\/(TPJ-[A-Za-z0-9-]+)$/
      );

    if (match) {
      const row =
        await env.DB.prepare(
          "SELECT * FROM tpj_requests " +
          "WHERE id = ?"
        )
          .bind(match[1])
          .first();

      if (!row) {
        throw tpjError(
          "Request not found.",
          404
        );
      }

      const events =
        await env.DB.prepare(
          "SELECT event_type, " +
          "details_json, created_at " +
          "FROM tpj_request_events " +
          "WHERE request_id = ? " +
          "ORDER BY id"
        )
          .bind(row.id)
          .all();

      const files =
        await env.DB.prepare(
          "SELECT role, name, mime_type, " +
          "size_bytes, private_url " +
          "FROM tpj_files " +
          "WHERE request_id = ?"
        )
          .bind(row.id)
          .all();

      return tpjJSON({
        order:
          tpjRecord(row),

        events:
          events.results,

        files:
          files.results
      });
    }

    if (
      path === "/api/admin/notifications"
    ) {
      const filters=new URL(request.url).searchParams,{offset,q,from,to}=tpjOwnerRecordFilters(filters),state=filters.get('state')||'',recipient=filters.get('recipient')||'';
      if(state&&!['pending','processing','sent','failed','uncertain','canceled'].includes(state)||recipient&&!['customer','owner'].includes(recipient))throw tpjError('Invalid notification filter.',422);
      const rows=await env.DB.prepare(`SELECT id,request_id,recipient_type,state,attempts,last_error,created_at,sent_at FROM tpj_notifications WHERE (?='' OR state=?) AND (?='' OR recipient_type=?) AND (?='' OR instr(lower(request_id||' '||COALESCE(last_error,'')),?)>0) AND (?='' OR substr(created_at,1,10)>=?) AND (?='' OR substr(created_at,1,10)<=?) ORDER BY created_at DESC,id LIMIT 101 OFFSET ?`).bind(state,state,recipient,recipient,q,q,from,from,to,to,offset).all();
      return tpjJSON({notifications:rows.results.slice(0,100),more:rows.results.length>100});
    }

    if (
      path === "/api/admin/availability"
    ) {
      return tpjJSON(
        await tpjAvailability(env)
      );
    }
  }

  throw tpjError(
    "Not found.",
    404
  );
}

export default {
  async fetch(request, env) {
    const origin =
      request.headers.get("Origin");

    const allowed =
      String(
        env.ALLOWED_ORIGINS || ""
      )
        .split(",")
        .map(
          value => value.trim()
        );

    let response;

    try {
      if (
        origin &&
        !allowed.includes(origin) &&
        origin !==
          new URL(request.url).origin
      ) {
        throw tpjError(
          "This website is not allowed " +
          "to use this connection.",
          403
        );
      }

      response =
        request.method === "OPTIONS"
          ? new Response(
              null,
              { status: 204 }
            )
          : await tpjRoute(
              request,
              env
            );

    } catch (error) {
      const saleUnavailable =
        !error.status &&
        /MENU_SALE_UNAVAILABLE/.test(
          String(error?.message || error)
        );

      if (!error.status && !saleUnavailable) {
        console.error(
          "TPJ backend error",
          error.name
        );
      }

      response = tpjJSON(
        {
          ok: false,

          error:
            error.status
              ? error.message
              : saleUnavailable
                ? "This promotional offer has reached its limit. Review your order again."
              : "The service is temporarily unavailable.",

          ...(error.extra || {})
        },

        error.status || (saleUnavailable ? 409 : 503)
      );
    }
    response = await TPJDisplay.decorate(response, env);
    const headers =
      new Headers(
        response.headers
      );

    if (
      origin &&
      (
        allowed.includes(origin) ||
        origin ===
          new URL(request.url).origin
      )
    ) {
      headers.set(
        "Access-Control-Allow-Origin",
        origin
      );

      headers.set(
        "Vary",
        "Origin"
      );

      headers.set(
        "Access-Control-Allow-Methods",
        "GET, POST, PATCH, PUT, OPTIONS"
      );

      headers.set(
        "Access-Control-Allow-Headers",
        "Content-Type, Idempotency-Key, Authorization"
      );
    }

    return new Response(
      response.body,
      {
        status:
          response.status,

        headers
      }
    );
  }
};

/* TPJ GOOGLE BRIDGE — V1 */

async function tpjBridge(request, env) {
  const envelope = await tpjReadJSON(request);

  if (
    String(env.GOOGLE_BRIDGE_SECRET || "").length < 40 ||
    !Number.isSafeInteger(envelope.timestamp) ||
    Math.abs(Date.now() - envelope.timestamp) > 300000 ||
    typeof envelope.payload !== "string" ||
    !/^[a-f0-9]{64}$/.test(envelope.signature || "")
  ) {
    throw tpjError("Invalid bridge request.", 401);
  }

  const expected = await tpjHash(
    envelope.timestamp + "\n" + envelope.payload,
    env.GOOGLE_BRIDGE_SECRET
  );

  if (
    await tpjHash(expected) !==
    await tpjHash(envelope.signature)
  ) {
    throw tpjError("Invalid bridge signature.", 401);
  }

  let command;

  try {
    command = JSON.parse(envelope.payload);
  } catch {
    throw tpjError("Invalid bridge data.");
  }

  if (command.action === "workflow_tick") {
    return tpjWorkflowTick(env);
  }

  if (command.action === "signed_document_ack") return TPJSigning.documentAck(env, command.data || {});
  const data = command.data || {};
  const now = new Date().toISOString();

  if (command.action === "connect") {
    await env.DB.prepare(
      "INSERT INTO tpj_settings " +
      "VALUES ('google_bridge_verified', 'true', ?) " +
      "ON CONFLICT(key) DO UPDATE SET " +
      "value_json='true', updated_at=excluded.updated_at"
    ).bind(now).run();

    return tpjJSON({
      ok: true,
      verified: true
    });
  }

  if (command.action === "mail_claim") {
    await env.DB.prepare("UPDATE tpj_notifications SET state='failed',last_error='Owner email disabled; manage this event in the dashboard.',lease_until=NULL WHERE recipient_type='owner' AND event_key!='owner_new_request' AND state IN ('pending','processing')").run();
    await env.DB.prepare(
      "UPDATE tpj_notifications SET state='failed', " +
      "last_error='Retry limit reached; review this notification.' " +
      "WHERE state='processing' " +
      "AND lease_until < ? AND attempts >= 8"
    ).bind(now).run();

    const lease =
      new Date(Date.now() + 600000).toISOString();

    const rows = await env.DB.prepare(
      "UPDATE tpj_notifications SET " +
      "state='processing', attempts=attempts+1, lease_until=? " +

      "WHERE id IN (" +
      "SELECT id FROM tpj_notifications " +
      "WHERE attempts < 8 AND (" +
      "(state='pending' AND next_attempt_at <= ?) OR " +
      "(state='processing' AND lease_until < ?)) " +
      "ORDER BY created_at LIMIT 5) " +

      "RETURNING *"
    ).bind(lease, now, now).all();

    const businessContact=(await TPJBusiness.load(env)).config.settings;
    return tpjJSON({
      ok: true,

      jobs: rows.results.map(row => ({
        id: row.id,
        leaseUntil: row.lease_until,
        recipientType: row.recipient_type,
        data: {...JSON.parse(row.payload_json),businessContact}
      }))
    });
  }

  if (command.action === "mail_ack") {
    const row = await env.DB.prepare(
      "SELECT * FROM tpj_notifications " +
      "WHERE id=? AND state='processing' AND lease_until=?"
    ).bind(
      String(data.id || ""),
      String(data.leaseUntil || "")
    ).first();

    if (!row) {
      throw tpjError(
        "This email lease has expired.",
        409
      );
    }

    const sent = data.success === true;

    const state = sent
      ? "sent"
      : (
          data.uncertain === true ||
          row.attempts >= 8
            ? "failed"
            : "pending"
        );

    await env.DB.prepare(
      "UPDATE tpj_notifications SET " +
      "state=?, sent_at=?, last_error=?, " +
      "lease_until=NULL, next_attempt_at=? " +
      "WHERE id=? AND lease_until=?"
    ).bind(
      state,
      sent ? now : null,

      sent
        ? null
        : String(
            data.error || "Email delivery failed."
          ).slice(0, 400),

      new Date(Date.now() + 300000).toISOString(),
      row.id,
      row.lease_until
    ).run();

    return tpjJSON({
      ok: true,
      state
    });
  }

  if (command.action === "cake_import") {
    return tpjImportCake(data, env);
  }

  throw tpjError("Unknown bridge action.");
}

async function tpjImportCake(data, env) {
  const key =
    String(data.submissionKey || "");

  const receiptHash =
    String(data.receiptHash || "");

  if (
    !/^[A-Za-z0-9_-]{16,128}$/.test(key) ||
    !/^[a-f0-9]{64}$/.test(receiptHash)
  ) {
    throw tpjError("Invalid inquiry reference.");
  }

  const customer = {
    name:
      String(data.customer?.name || "")
        .trim()
        .slice(0, 100),

    email:
      String(data.customer?.email || "")
        .trim()
        .toLowerCase()
        .slice(0, 254),

    phone:
      String(data.customer?.phone || "")
        .trim()
        .slice(0, 40)
  };

  if (
    !customer.name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email) ||
    customer.phone.replace(/\D/g, "").length < 10
  ) {
    throw tpjError(
      "Valid customer contact details are required."
    );
  }

  const fulfillment =
    data.fulfillment || {};

  if (
    !["pickup", "delivery"].includes(
      fulfillment.method
    )
  ) {
    throw tpjError("Choose Pickup or Delivery.");
  }

  TPJ_M.localInstant(
    fulfillment.date,
    "12:00"
  );

  for (
    const name of [
      "inquiryOnly",
      "estimatedPrice",
      "depositRequired",
      "termsAccepted"
    ]
  ) {
    if (
      data.acknowledgments?.[name] !== true
    ) {
      throw tpjError(
        "All inquiry acknowledgments are required."
      );
    }
  }

  const summary = Object.fromEntries(
    Object.entries(
      data.inquirySummary || {}
    )
      .filter(
        ([label, value]) =>
          label &&
          typeof value === "string"
      )
      .slice(0, 100)
      .map(
        ([label, value]) => [
          label.slice(0, 150),
          value.slice(0, 10000)
        ]
      )
  );

  if (!Object.keys(summary).length) {
    throw tpjError(
      "The inquiry summary is missing."
    );
  }

  const files = data.files;

  if (
    !Array.isArray(files) ||
    files.length > 12
  ) {
    throw tpjError("Invalid inquiry files.");
  }

  const driveFolder =
    String(data.driveFolder || "");

  if (
    !/^https:\/\/drive\.google\.com\/drive\/folders\/[A-Za-z0-9_-]+$/
      .test(driveFolder)
  ) {
    throw tpjError(
      "The saved Drive folder is missing."
    );
  }

  let totalBytes = 0;

  for (const file of files) {
    if (
      !/^[A-Za-z0-9_-]{10,150}$/
        .test(file.driveFileId || "") ||

      !/^[a-f0-9]{64}$/
        .test(file.sha256 || "") ||

      !Number.isSafeInteger(file.size) ||
      file.size < 0 ||
      file.size > 15728640 ||

      !/^https:\/\/drive\.google\.com\//
        .test(file.url || "")
    ) {
      throw tpjError(
        "An inquiry file is invalid."
      );
    }

    totalBytes += file.size;
  }

  if (totalBytes > 31457280) {
    throw tpjError(
      "The combined files are too large."
    );
  }

  const dollars =
    Number(data.pricing?.estimatedTotal);

  if (
    !Number.isFinite(dollars) ||
    dollars < 0 ||
    dollars > 1000000
  ) {
    throw tpjError(
      "The cake estimate is invalid."
    );
  }

  const estimated =
    Math.round(dollars * 100);

  const meaningful = {
    customer,
    fulfillment,
    summary,

    edibleLayout:
      data.edibleLayout || null,

    files:
      files
        .filter(
          file =>
            file.role !==
              "Cake Builder Preview"
        )
        .map(
          file => ({
            role: file.role,
            name: file.name,
            sha256: file.sha256
          })
        )
  };

  const fingerprint =
    await tpjHash(
      tpjStable(meaningful),
      env.GOOGLE_BRIDGE_SECRET
    );

  const combinedHash =
    receiptHash + "." + fingerprint;

  if(await env.DB.prepare("SELECT 1 FROM tpj_deleted_submissions WHERE source='cake_builder' AND submission_key=?").bind(key).first())throw tpjError('This inquiry was deleted.',410);

  const existingKey =
    await env.DB.prepare(
      "SELECT request_id, payload_hash " +
      "FROM tpj_submission_keys " +
      "WHERE source='cake_builder' " +
      "AND submission_key=?"
    ).bind(key).first();

  if (
    existingKey &&
    existingKey.payload_hash !== combinedHash
  ) {
    throw tpjError(
      "This inquiry reference was already " +
      "used for different details.",
      409
    );
  }

  if (existingKey) {
    return tpjJSON({
      ok: true,
      id: existingKey.request_id,
      duplicate: true
    });
  }

  if (
    fulfillment.date < TPJ_M.dateKey()
  ) {
    throw tpjError(
      "The requested fulfillment date has passed."
    );
  }

  if(!await tpjAccepting(env) || !(await TPJBusiness.load(env)).config.settings.acceptCake)throw tpjError('Custom cake inquiries are temporarily paused. Your selections are saved.',503);

  tpjTexasFulfillment(fulfillment);

  let modifierEvidence={disclosures:[],recipes:[]},builderDiscount=null,builderDiscountComponents=null;
  if(data.builderState?.publishedPricingVersion!==undefined){
    const builder=await tpjBuilderPrices(env);
    tpjVerifyBuilderEstimate(builder,data.builderState,data.pricing,fulfillment.date);
    builderDiscountComponents=tpjComputeBuilderEstimate(builder,data.builderState,fulfillment.date).discountComponents;
    builderDiscount=await tpjBuilderPromotion(env,data.builderState,data.pricing,new Date(),builderDiscountComponents,await tpjDiscountVerifiedEmail(env,'cake_builder',customer.email,data.discountBridgeProof,true));
    if((builderDiscount?.fingerprint||'')!==(data.builderState.builderDiscountFingerprint||''))throw tpjError('The promotion changed. Review the Cake Builder estimate again.',409);
    const choices=tpjVerifyBuilderModifiers(builder,data.builderState);
    modifierEvidence=await tpjModifierDisclosureSnapshot(env,builder.modifierRevision,choices.map(choice=>({...choice,target:choice.target||'builder:'+data.builderState.cakeProductId})));
    data.builderState.builderModifierSelections=choices;
    if(choices.length)summary['Cake modifiers']=choices.map(x=>x.name+' - '+x.option).join('\n');
  }else if(data.builderState?.builderModifierSelections?.length){
    throw tpjError('Review the current Cake Builder options before sending.',409);
  }
  if(fulfillment.time){
    const days=(TPJWorkflow.plan.dateMS(fulfillment.date)-TPJWorkflow.plan.dateMS(TPJWorkflow.plan.day()))/86400000;
    await tpjCheckBakeryCapacity(env,{source:'cake_builder',...fulfillment,rush:days<=7});
  }
  const availability =
    await tpjAvailability(env);

  if (
    TPJMenuTools.blocked(availability,fulfillment.date,fulfillment.time)
  ) {
    throw tpjError(
      "The requested fulfillment date is unavailable."
    );
  }

  const id =
    "TPJ-" + crypto.randomUUID();

  const now =
    new Date().toISOString();

  const savedData = {
    ...data,
    modifierDisclosures:modifierEvidence.disclosures,
    modifierRecipeEvidence:modifierEvidence.recipes,
    builderDiscount,builderDiscountComponents,
    customer,
    inquirySummary: summary
  };

  delete savedData.receiptHash;
  delete savedData.submissionKey;
  delete savedData.discountBridgeProof;
  delete savedData.discountProof;

  const message =
    JSON.stringify({
      source: "cake_builder",
      event: "received",
      customer,
      fulfillment,
      inquirySummary: summary,
      cupcakePreviews: files.filter(file => file.role === "Cupcake Design Preview").map(file => ({url:file.url, name:file.name, driveFileId:file.driveFileId})),
      estimatedTotalCents: estimated,
      driveFolder,
      businessName: env.BUSINESS_NAME,
      ownerEmail: env.OWNER_EMAIL
    });

  const db = env.DB;

  await db.batch([
    db.prepare(
      "INSERT OR IGNORE INTO tpj_requests " +

      "(id,source,fingerprint,customer_name," +
      "customer_email,customer_phone," +
      "fulfillment_date,fulfillment_method," +
      "payload_json,estimated_total_cents," +
      "created_at,updated_at) " +

      "SELECT ?,'cake_builder',?,?,?,?,?,?,?,?,?,? " +

      "WHERE NOT EXISTS (" +
      "SELECT 1 FROM tpj_submission_keys " +
      "WHERE source='cake_builder' " +
      "AND submission_key=?)"
    ).bind(
      id,
      fingerprint,
      customer.name,
      customer.email,
      customer.phone,
      fulfillment.date,
      fulfillment.method,
      JSON.stringify(savedData),
      estimated,
      now,
      now,
      key
    ),

    db.prepare(
      "INSERT OR IGNORE INTO tpj_submission_keys " +
      "SELECT 'cake_builder',?,?,id,? " +
      "FROM tpj_requests " +
      "WHERE source='cake_builder' " +
      "AND fingerprint=?"
    ).bind(
      key,
      combinedHash,
      now,
      fingerprint
    ),

    db.prepare(
      "INSERT INTO tpj_request_events " +
      "(request_id,event_type,details_json,created_at) " +

      "SELECT r.id,'received','{}',? " +
      "FROM tpj_requests r " +

      "JOIN tpj_submission_keys k " +
      "ON k.request_id=r.id " +

      "WHERE k.source='cake_builder' " +
      "AND k.submission_key=? " +
      "AND k.payload_hash=? " +

      "AND NOT EXISTS (" +
      "SELECT 1 FROM tpj_request_events e " +
      "WHERE e.request_id=r.id " +
      "AND e.event_type='received')"
    ).bind(
      now,
      key,
      combinedHash
    ),

    ...files.map(
      file =>
        db.prepare(
          "INSERT OR IGNORE INTO tpj_files " +

          "(id,request_id,role,name,mime_type," +
          "size_bytes,drive_file_id,private_url,created_at) " +

          "SELECT ?,r.id,?,?,?,?,?,?,? " +
          "FROM tpj_requests r " +

          "JOIN tpj_submission_keys k " +
          "ON k.request_id=r.id " +

          "WHERE r.id=? " +
          "AND k.source='cake_builder' " +
          "AND k.submission_key=? " +
          "AND k.payload_hash=?"
        ).bind(
          crypto.randomUUID(),
          file.role,
          file.name,
          file.mimeType,
          file.size,
          file.driveFileId,
          file.url,
          now,
          id,
          key,
          combinedHash
        )
    ),

    ...["customer"].map(
      recipient =>
        db.prepare(
          "INSERT OR IGNORE INTO tpj_notifications " +

          "(id,request_id,event_key,recipient_type," +
          "payload_json,next_attempt_at,created_at) " +

          "SELECT ?,r.id,'received',?," +
          "json_set(?,'$.requestId',r.id),?,? " +
          "FROM tpj_requests r " +

          "JOIN tpj_submission_keys k " +
          "ON k.request_id=r.id " +

          "WHERE k.source='cake_builder' " +
          "AND k.submission_key=? " +
          "AND k.payload_hash=?"
        ).bind(
          crypto.randomUUID(),
          recipient,
          message,
          now,
          now,
          key,
          combinedHash
        )
    ),
    ...TPJDisplay.newRequest(env, id, now)
  ]);

  const saved =
    await db.prepare(
      "SELECT request_id,payload_hash " +
      "FROM tpj_submission_keys " +
      "WHERE source='cake_builder' " +
      "AND submission_key=?"
    ).bind(key).first();

  if (
    !saved ||
    saved.payload_hash !== combinedHash
  ) {
    throw tpjError(
      "This inquiry reference changed.",
      409
    );
  }

  return tpjJSON({
    ok: true,
    id: saved.request_id,
    duplicate: saved.request_id !== id
  });
}

async function tpjCakeReceipt(
  request,
  env,
  url
) {
  const key =
    url.searchParams.get("key") || "";

  const token =
    (
      request.headers.get("Authorization") || ""
    ).replace(/^Bearer /, "");

  if (
    !/^[A-Za-z0-9_-]{16,128}$/.test(key) ||
    !/^[a-f0-9]{64}$/.test(token)
  ) {
    throw tpjError(
      "Invalid inquiry receipt."
    );
  }

  const row =
    await env.DB.prepare(
      "SELECT request_id,payload_hash " +
      "FROM tpj_submission_keys " +
      "WHERE source='cake_builder' " +
      "AND submission_key=?"
    ).bind(key).first();

  if (
    row &&
    row.payload_hash.split(".")[0] ===
      await tpjHash(token)
  ) {
    return tpjJSON({
      ok: true,
      id: row.request_id
    });
  }

  return tpjJSON(
    {
      ok: false,
      pending: true
    },
    202
  );
}
/* TPJ INTERNAL REQUEST MANAGEMENT */
async function tpjUpdateInternalRequest(request, env, id) {
  const body = await tpjReadJSON(request);

  const statuses = [
    "submitted",
    "reviewing",
    "awaiting_customer",
    "awaiting_payment",
    "confirmed",
    "preparing",
    "ready",
    "completed",
    "declined",
    "cancelled"
  ];
  statuses.push("awaiting_contract", "payment_review", "cancellation_requested", "sandbox_test");

  if (
    !Number.isSafeInteger(body.version) ||
    body.version < 1 ||
    !statuses.includes(body.status) ||
    typeof body.internalNotes !== "string" ||
    body.internalNotes.length > 10000
  ) {
    throw tpjError(
      "Choose a valid status and keep notes under 10,000 characters.",
      422
    );
  }

  const current = await env.DB.prepare(
    "SELECT * FROM tpj_requests WHERE id = ?"
  ).bind(id).first();

  if (!current) {
    throw tpjError("Request not found.", 404);
  }

  if (current.version !== body.version) {
    throw tpjError(
      "This request changed in another window. Reload it before saving.",
      409
    );
  }

  if(body.status!==current.status)throw tpjError('Use Accept inquiry, Cancel order or the fulfillment form to change an order stage. This action saves private notes only.',422);

  const notes = body.internalNotes.trim();

  if (
    current.status === body.status &&
    current.internal_notes === notes
  ) {
    return tpjJSON({
      ok: true,
      order: tpjRecord(current)
    });
  }

  const now = new Date().toISOString();

  const result = await env.DB.batch([
    env.DB.prepare(
      "UPDATE tpj_requests SET status = ?, internal_notes = ?, " +
      "version = version + 1, updated_at = ? " +
      "WHERE id = ? AND version = ? RETURNING id"
    ).bind(
      body.status,
      notes,
      now,
      id,
      body.version
    ),

    env.DB.prepare(
      "INSERT INTO tpj_request_events " +
      "(request_id,event_type,details_json,created_at) " +
      "SELECT ?,'internal_updated',?,? WHERE changes() = 1"
    ).bind(
      id,
      JSON.stringify({
        previousStatus: current.status,
        status: body.status,
        notesChanged: current.internal_notes !== notes,
        previousVersion: body.version,
        version: body.version + 1
      }),
      now
    )
  ]);

  if (!result[0].results?.length) {
    throw tpjError(
      "This request changed in another window. Reload it before saving.",
      409
    );
  }

  const updated = await env.DB.prepare(
    "SELECT * FROM tpj_requests WHERE id = ?"
  ).bind(id).first();

  return tpjJSON({
    ok: true,
    order: tpjRecord(updated)
  });
}
/* TPJ SQUARE SANDBOX CONNECTION CHECK */
async function tpjSquareSandboxStatus(env) {
  const checks = {
    sandboxSelected:
      String(env.SQUARE_ENVIRONMENT || "")
        .trim()
        .toLowerCase() === "sandbox",

    applicationIdConfigured:
      Boolean(
        String(env.SQUARE_APPLICATION_ID || "").trim()
      ),

    accessTokenConfigured:
      Boolean(
        String(env.SQUARE_ACCESS_TOKEN || "").trim()
      ),

    locationIdConfigured:
      Boolean(
        String(env.SQUARE_LOCATION_ID || "").trim()
      ),

    squareReachable: false,
    tokenAccepted: false,
    locationFound: false,
    locationActive: false,
    locationInUS: false,
    locationUsesUSD: false,
    cardProcessingSupported: false
  };

  const reply = message => tpjJSON({
    ok: Object.values(checks).every(Boolean),
    stage: "square-sandbox-connection",
    paymentsEnabled: false,
    checks,
    message
  });

  if (
    !checks.sandboxSelected ||
    !checks.applicationIdConfigured ||
    !checks.accessTokenConfigured ||
    !checks.locationIdConfigured
  ) {
    return reply(
      "Check the four Square Sandbox settings in Cloudflare."
    );
  }

  const controller = new AbortController();

  const timer = setTimeout(
    () => controller.abort(),
    15000
  );

  try {
    const response = await fetch(
      "https://connect.squareupsandbox.com/v2/locations",
      {
        method: "GET",
        redirect: "manual",

        headers: {
          Authorization:
            "Bearer " +
            String(env.SQUARE_ACCESS_TOKEN).trim(),

          "Square-Version": "2026-09-16",
          Accept: "application/json"
        },

        signal: controller.signal
      }
    );

    checks.squareReachable = true;

    if (!response.ok) {
      return reply(
        response.status === 401 ||
        response.status === 403
          ? "Square did not accept this Sandbox access token. Check its environment and permissions."
          : "Square returned HTTP " +
            response.status +
            ". Try again shortly."
      );
    }

    const data = await response.json();

    checks.tokenAccepted = true;

    const location = Array.isArray(data.locations)
      ? data.locations.find(
          item =>
            item.id ===
            String(env.SQUARE_LOCATION_ID).trim()
        )
      : null;

    checks.locationFound = Boolean(location);

    checks.locationActive =
      location?.status === "ACTIVE";

    checks.locationInUS =
      location?.country === "US";

    checks.locationUsesUSD =
      location?.currency === "USD";

    checks.cardProcessingSupported =
      Array.isArray(location?.capabilities) &&
      location.capabilities.includes(
        "CREDIT_CARD_PROCESSING"
      );

    return reply(
      Object.values(checks).every(Boolean)
        ? "Sandbox token and location verified. Application ID is configured; card-entry testing comes next."
        : "The token connected. Check the location settings marked false."
    );

  } catch (error) {
    return reply(
      error.name === "AbortError"
        ? "Square's connection check timed out. Try again."
        : "The Square Sandbox check could not be completed. Try again."
    );

  } finally {
    clearTimeout(timer);
  }
}
/* TPJ SANDBOX CARD TEST — NO CUSTOMER ORDERS */

function tpjRequireSquareSandbox(env) {
  if (
    String(env.SQUARE_ENVIRONMENT || "")
      .trim()
      .toLowerCase() !== "sandbox"
  ) {
    throw tpjError(
      "This test is available only in Sandbox.",
      409
    );
  }

  for (const name of [
    "SQUARE_ACCESS_TOKEN",
    "SQUARE_APPLICATION_ID",
    "SQUARE_LOCATION_ID"
  ]) {
    if (!String(env[name] || "").trim()) {
      throw tpjError(
        "A Square Sandbox setting is missing.",
        503
      );
    }
  }
}

async function tpjSquareTestConfig(env) {
  tpjRequireSquareSandbox(env);

  await env.DB.prepare(
    "SELECT test_key " +
    "FROM tpj_square_sandbox_tests LIMIT 1"
  ).all();

  const response =
    await tpjSquareSandboxStatus(env);

  const status = await response.json();

  if (!status.ok) {
    throw tpjError(status.message, 503);
  }

  return tpjJSON({
    ok: true,
    environment: "sandbox",
    amountCents: 100,
    currency: "USD",

    applicationId:
      String(env.SQUARE_APPLICATION_ID).trim(),

    locationId:
      String(env.SQUARE_LOCATION_ID).trim()
  });
}

async function tpjSquareSandboxCall(
  env,
  path,
  body
) {
  tpjRequireSquareSandbox(env);

  const controller = new AbortController();

  const timer = setTimeout(
    () => controller.abort(),
    15000
  );

  try {
    const response = await fetch(
      "https://connect.squareupsandbox.com/v2" + path,
      {
        method: body ? "POST" : "GET",
        redirect: "manual",

        headers: {
          Authorization:
            "Bearer " +
            String(env.SQUARE_ACCESS_TOKEN).trim(),

          "Square-Version": "2026-09-16",
          "Content-Type": "application/json",
          Accept: "application/json"
        },

        ...(body
          ? { body: JSON.stringify(body) }
          : {}),

        signal: controller.signal
      }
    );

    let data = null;

    try {
      data = await response.json();
    } catch {}

    return {
      ok: response.ok,
      status: response.status,
      data
    };

  } catch {
    throw tpjError(
      "Square did not return a confirmed result. Retry the same test.",
      503
    );

  } finally {
    clearTimeout(timer);
  }
}

async function tpjSquareTestPayment(
  request,
  env
) {
  tpjRequireSquareSandbox(env);

  const body = await tpjReadJSON(request);

  if (
    !/^[A-Za-z0-9_-]{16,45}$/.test(
      body.testKey || ""
    ) ||
    typeof body.sourceId !== "string" ||
    !/^cnon:[A-Za-z0-9:_-]{1,4000}$/.test(
      body.sourceId
    )
  ) {
    throw tpjError(
      "A valid test reference and Square card token are required.",
      422
    );
  }

  const key = body.testKey;

  const location =
    String(env.SQUARE_LOCATION_ID).trim();

  const hash = await tpjHash(body.sourceId);
  const now = new Date().toISOString();

  await env.DB.prepare(
    "INSERT OR IGNORE INTO tpj_square_sandbox_tests " +
    "(test_key,source_hash,location_id,created_at,updated_at) " +
    "VALUES (?,?,?,?,?)"
  ).bind(
    key,
    hash,
    location,
    now,
    now
  ).run();

  const previous = await env.DB.prepare(
    "SELECT * FROM tpj_square_sandbox_tests " +
    "WHERE test_key = ?"
  ).bind(key).first();

  if (
    previous.source_hash !== hash ||
    previous.location_id !== location
  ) {
    throw tpjError(
      "This test reference belongs to a different attempt.",
      409
    );
  }

  const success = id => tpjJSON({
    ok: true,
    environment: "sandbox",
    paymentId: id,
    amountCents: 100,
    currency: "USD",
    saved: true
  });

  if (previous.status === "COMPLETED") {
    return success(previous.square_payment_id);
  }

  if (previous.status === "FAILED") {
    return tpjJSON({
      ok: false,
      retryable: false,
      error:
        "This test failed. Start a new card attempt."
    }, 422);
  }

  const result = previous.square_payment_id
    ? await tpjSquareSandboxCall(
        env,
        "/payments/" +
        encodeURIComponent(
          previous.square_payment_id
        )
      )
    : await tpjSquareSandboxCall(
        env,
        "/payments",
        {
          source_id: body.sourceId,
          idempotency_key: key,
          location_id: location,

          amount_money: {
            amount: 100,
            currency: "USD"
          },

          autocomplete: true,
          accept_partial_authorization: false,
          reference_id: "TPJ-SANDBOX-TEST",

          note:
            "TPJ Sandbox integration test — no customer order"
        }
      );

  if (!result.ok) {
    const codes =
      Array.isArray(result.data?.errors)
        ? result.data.errors
            .map(error => error.code)
            .filter(code =>
              typeof code === "string" &&
              /^[A-Z0-9_]{1,80}$/.test(code)
            )
        : [];

    if (
      result.status >= 400 &&
      result.status < 500 &&
      ![401, 403, 408, 429].includes(
        result.status
      )
    ) {
      await env.DB.prepare(
        "UPDATE tpj_square_sandbox_tests " +
        "SET status='FAILED'," +
        "error_codes_json=?,updated_at=? " +
        "WHERE test_key=? " +
        "AND status='PENDING' " +
        "AND square_payment_id IS NULL"
      ).bind(
        JSON.stringify(codes),
        new Date().toISOString(),
        key
      ).run();

      return tpjJSON({
        ok: false,
        retryable: false,

        error:
          "Square rejected the test: " +
          (
            codes.join(", ") ||
            "payment declined"
          )
      }, 422);
    }

    throw tpjError(
      "Square returned HTTP " +
      result.status +
      ". Retry the same test after checking the connection.",
      503
    );
  }

  const payment = result.data?.payment;

  if (
    !payment?.id ||
    payment.location_id !== location ||
    payment.amount_money?.amount !== 100 ||
    payment.amount_money?.currency !== "USD" ||
    payment.source_type !== "CARD"
  ) {
    throw tpjError(
      "Square returned an unexpected test result. Retry the same test.",
      503
    );
  }

  const state =
    payment.status === "COMPLETED"
      ? "COMPLETED"
      : ["FAILED", "CANCELED"].includes(
          payment.status
        )
        ? "FAILED"
        : "PENDING";

  await env.DB.prepare(
    "UPDATE tpj_square_sandbox_tests " +
    "SET square_payment_id=?,status=?,updated_at=? " +
    "WHERE test_key=? AND status='PENDING'"
  ).bind(
    payment.id,
    state,
    new Date().toISOString(),
    key
  ).run();

  const saved = await env.DB.prepare(
    "SELECT * FROM tpj_square_sandbox_tests " +
    "WHERE test_key=?"
  ).bind(key).first();

  if (saved.status === "COMPLETED") {
    return success(saved.square_payment_id);
  }

  return tpjJSON({
    ok: false,
    retryable: saved.status === "PENDING",

    error:
      saved.status === "PENDING"
        ? "Square is still processing the test. Retry the same test."
        : "The test payment failed. Start a new card attempt."

  }, saved.status === "PENDING" ? 202 : 422);
}

/* TPJ ORDER WORKFLOW — append after the existing Worker */
const TPJWorkflow = (() => {
 const SITE='https://www.thepastryjunkie.com';
 const API='https://tpj-orders-api.business-c3f.workers.dev';
 const TABLES=['tpj_offers','tpj_payment_intents','tpj_payment_attempts','tpj_square_events','tpj_cancellation_requests','tpj_store_credits','tpj_payment_disputes','tpj_credit_uses'];
 const now=()=>new Date().toISOString();
 const uuid=()=>crypto.randomUUID();
 const validID=x=>typeof x==='string' && /^[A-Za-z0-9_-]{16,80}$/.test(x);
 const error=(m,s=422)=>tpjError(m,s);
 const get=(env,sql,...v)=>env.DB.prepare(sql).bind(...v).first();
 const all=async(env,sql,...v)=>(await env.DB.prepare(sql).bind(...v).all()).results;
 const run=(env,sql,...v)=>env.DB.prepare(sql).bind(...v).run();
 const stmt=(env,sql,...v)=>env.DB.prepare(sql).bind(...v);
 const dollars=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n/100);
 function day(ms=Date.now()){
  const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(ms);
  const f=k=>p.find(x=>x.type===k).value;return f('year')+'-'+f('month')+'-'+f('day');
 }
 function dateMS(s){
  if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))throw error('Choose a valid date.');
  const n=Date.parse(s+'T00:00:00Z');if(!Number.isFinite(n)||new Date(n).toISOString().slice(0,10)!==s)throw error('Choose a valid date.');return n;
 }
 function localMS(d,t='00:00'){
  dateMS(d);if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(t))throw error('Choose a valid Central time.');
  const target=Date.parse(d+'T'+t+':00Z');let value=target;
  for(let i=0;i<4;i++){
   const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(value);
   const f=k=>p.find(x=>x.type===k).value;
   const actual=Date.parse(f('year')+'-'+f('month')+'-'+f('day')+'T'+f('hour')+':'+f('minute')+':00Z');
   if(actual===target)return value;value+=target-actual;
  }throw error('This time does not exist in Central time. Choose another time.');
 }
 const shiftDay=(d,n)=>new Date(dateMS(d)+n*86400000).toISOString().slice(0,10);
 const envName=env=>{
  const name=String(env.SQUARE_ENVIRONMENT||'').trim().toLowerCase();
  if(!['sandbox','production'].includes(name))throw error('Square environment is not configured.',503);return name;
 };
 function enabled(env){
  if(String(env.PAYMENTS_ENABLED||'').trim()!=='true')throw error('Payment requests are not enabled yet.',503);
  envName(env);
  for(const k of ['SQUARE_ACCESS_TOKEN','SQUARE_APPLICATION_ID','SQUARE_LOCATION_ID','SQUARE_WEBHOOK_SIGNATURE_KEY'])if(!String(env[k]||'').trim())throw error('A required Square setting is missing.',503);
  if(String(env.SQUARE_WEBHOOK_URL||'')!==API+'/api/square/webhook')throw error('Check SQUARE_WEBHOOK_URL in Cloudflare.',503);
 }
 async function square(env,path,body){
  const environment=envName(env),controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
  try{
   const response=await fetch((environment==='sandbox'?'https://connect.squareupsandbox.com':'https://connect.squareup.com')+'/v2'+path,{
    method:body?'POST':'GET',redirect:'manual',signal:controller.signal,
    headers:{Authorization:'Bearer '+String(env.SQUARE_ACCESS_TOKEN).trim(),'Square-Version':'2026-09-16','Content-Type':'application/json',Accept:'application/json'},
    ...(body?{body:JSON.stringify(body)}:{})
   });
   let data;try{data=await response.json();}catch{data={};}
   return {ok:response.ok,status:response.status,data};
  }catch{throw error('Square did not return a verified result. Retry the same payment; do not start another payment.',503);}
  finally{clearTimeout(timer);}
 }
 async function link(env,o){
  const token=await tpjHash('TPJ-WORKFLOW-LINK:'+o.id,env.GOOGLE_BRIDGE_SECRET);
  return SITE+'/pages/order.html#'+o.id+'.'+token;
 }
 async function loadOffer(env,id){
  const o=await get(env,'SELECT * FROM tpj_offers WHERE id=?',id);if(!o)throw error('Order link not found.',404);await TPJOrderManagement.guard(env,o.request_id);return o;
 }
 async function customerAuth(request,env,id){
  const token=(request.headers.get('Authorization')||'').replace(/^Bearer /,'');
  if(!/^[a-f0-9]{64}$/.test(token))throw error('This private order link is invalid.',401);
  const o=await loadOffer(env,id);
  if(await tpjHash(token)!==o.token_hash)throw error('This private order link is invalid.',401);return o;
 }
 function audit(env,requestID,type,details){
  return stmt(env,'INSERT INTO tpj_request_events (request_id,event_type,details_json,created_at) VALUES (?,?,?,?)',requestID,type,JSON.stringify(details),now());
 }
 async function mail(env,o,eventKey,title,message,recipients=['customer'],extras={}){
  if((await env.DB.prepare('SELECT purging FROM tpj_order_management WHERE request_id=?').bind(o.request_id).first())?.purging)return [];
  recipients=recipients.filter(x=>x==='customer');
  if(!recipients.length)return [stmt(env,"INSERT INTO tpj_request_events(request_id,event_type,details_json,created_at) SELECT ?,'workflow_alert',?,? WHERE NOT EXISTS(SELECT 1 FROM tpj_request_events WHERE request_id=? AND event_type='workflow_alert' AND json_extract(details_json,'$.eventKey')=?)",o.request_id,JSON.stringify({eventKey,title,message}),now(),o.request_id,eventKey)];
  const paymentRow=await get(env,'SELECT COALESCE(SUM(paid_cents),0) total FROM tpj_payment_intents WHERE offer_id=?',o.id);
  const record=await get(env,'SELECT evidence_json,evidence_hash FROM tpj_signed_records WHERE offer_id=?',o.id);
  const snap=JSON.parse(o.snapshot_json);
  const data={workflowVersion:2,snapshot:snap,offerId:o.id,eventKey,paidTotalCents:paymentRow.total,record:record?{evidence:JSON.parse(record.evidence_json),hash:record.evidence_hash}:null,event:'workflow',source:snap.source,requestId:o.request_id,customer:snap.customer,businessName:env.BUSINESS_NAME,ownerEmail:env.OWNER_EMAIL,
   sandbox:o.environment==='sandbox',title,message,orderURL:await link(env,o),initialCents:o.initial_cents,balanceDueDate:o.balance_due_date,totalCents:o.total_cents,fulfillmentDate:o.fulfillment_date,fulfillmentTime:o.fulfillment_time,...extras};
  const when=now();return recipients.map(recipient=>stmt(env,
   'INSERT OR IGNORE INTO tpj_notifications (id,request_id,event_key,recipient_type,payload_json,next_attempt_at,created_at) VALUES (?,?,?,?,?,?,?)',
   uuid(),o.request_id,'wf:'+eventKey,recipient,JSON.stringify(data),when,when));
 }
 async function view(env,o,admin=false){
  const intents=await all(env,'SELECT id,phase,amount_cents,status,paid_cents,paid_at FROM tpj_payment_intents WHERE offer_id=? ORDER BY phase DESC',o.id);
  const attempts=admin?await all(env,'SELECT a.id,a.intent_id,a.square_payment_id,a.status,a.refunded_cents,a.error_codes_json,a.created_at FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id WHERE i.offer_id=? ORDER BY a.created_at DESC',o.id):undefined;
  const cancel=await get(env,'SELECT reason,within_credit_window,received_at FROM tpj_cancellation_requests WHERE offer_id=?',o.id);
  const credits=await all(env,'SELECT id,code,environment,amount_cents,remaining_cents,conditions,expires_on,created_at FROM tpj_store_credits WHERE request_id=? AND environment=?',o.request_id,o.environment);
  const initial=intents.find(x=>x.phase==='initial');
  const snapshot=JSON.parse(o.snapshot_json),orderTotals=await TPJChanges.summary(env,o);
  return {change:snapshot.change||null,orderTotals,businessContact:(await TPJBusiness.load(env)).config.settings,id:o.id,requestId:o.request_id,environment:o.environment,status:o.status,totalCents:o.total_cents,initialCents:o.initial_cents,rushFeeCents:o.rush_fee_cents,
   fulfillmentDate:o.fulfillment_date,fulfillmentTime:o.fulfillment_time,balanceDueDate:o.balance_due_date,contractRequired:!!o.contract_required,
   terms:JSON.parse(o.terms_json),termsHash:await tpjHash(o.terms_json),snapshot:JSON.parse(o.snapshot_json),signature:o.signature_json?JSON.parse(o.signature_json):null,
   signingVersion:2,documentRecord:await get(env,'SELECT evidence_hash,pdf_sha256,archived_at FROM tpj_signed_records WHERE offer_id=?',o.id),expiresAt:o.expires_at,expired:!initial?.paid_at&&Date.parse(o.expires_at)<=Date.now()&&!(snapshot.change&&o.status==='SIGNED'),confirmedAt:o.confirmed_at,paymentReview:orderTotals.paymentReview,intents,cancellation:cancel,credits,
   ...(admin?{attempts,orderURL:await link(env,o),signingRecord:await get(env,'SELECT * FROM tpj_signed_records WHERE offer_id=?',o.id)}:{}),
   canPay:o.status==='SIGNED'&&!orderTotals.paymentReview&&Date.parse(o.fulfillment_at)>Date.now()&&o.environment===envName(env)&&String(env.PAYMENTS_ENABLED)==='true',
   applicationId:o.environment===envName(env)?String(env.SQUARE_APPLICATION_ID||'').trim():null,locationId:String(env.SQUARE_LOCATION_ID||'').trim()};
 }
 async function status(env){
  const names=await all(env,"SELECT name FROM sqlite_master WHERE type='table'");const have=new Set(names.map(x=>x.name));
  let environment;try{environment=envName(env);}catch{environment='not configured';}
  const missing=[...TABLES,'tpj_signing_challenges','tpj_signed_records'].filter(x=>!have.has(x));
  let locationVerified=false;
  if(['sandbox','production'].includes(environment)&&env.SQUARE_ACCESS_TOKEN&&env.SQUARE_LOCATION_ID){try{const r=await square(env,'/locations');locationVerified=r.ok&&Array.isArray(r.data.locations)&&r.data.locations.some(x=>x.id===String(env.SQUARE_LOCATION_ID).trim()&&x.status==='ACTIVE'&&x.currency==='USD'&&x.country==='US'&&x.capabilities?.includes('CREDIT_CARD_PROCESSING'));}catch{}}
  const lastWebhook=missing.length?null:await get(env,'SELECT event_type,processed_at FROM tpj_square_events WHERE environment=? ORDER BY processed_at DESC LIMIT 1',environment);
  return tpjJSON({ok:missing.length===0,environment,locationVerified,lastWebhook,missingTables:missing,paymentsEnabled:String(env.PAYMENTS_ENABLED)==='true',
   webhookConfigured:Boolean(env.SQUARE_WEBHOOK_SIGNATURE_KEY)&&env.SQUARE_WEBHOOK_URL===API+'/api/square/webhook',
   testEmailConfigured:!!String(env.PAYMENT_TEST_EMAIL||'').trim(),ownerDashboard:SITE+'/pages/orders-admin.html'});
 }
 async function issue(request,env,id){
  enabled(env);const b=await tpjReadJSON(request),environment=envName(env);
  const configuration=await (await status(env)).json();
  if(!configuration.ok||!configuration.locationVerified||!configuration.webhookConfigured||!configuration.lastWebhook)throw error('Verify the Square location and send a signed webhook test for this environment before issuing approvals.',503);
  if(!validID(b.operationKey)||!Number.isSafeInteger(b.version))throw error('Reload the request and try again.');
  if(!Number.isSafeInteger(b.totalCents)||b.totalCents<1||b.totalCents>5000000||!Number.isSafeInteger(b.rushFeeCents)||b.rushFeeCents<0||b.rushFeeCents>=b.totalCents)throw error('Enter valid final prices. The final total must already include any rush fee.');
  const row=await get(env,'SELECT * FROM tpj_requests WHERE id=?',id);if(!row)throw error('Request not found.',404);
  const existingID=await get(env,'SELECT * FROM tpj_offers WHERE id=?',b.operationKey);
  if(existingID){const snapshot=JSON.parse(existingID.snapshot_json);if(b.quote&&(snapshot.manualQuoteHash?snapshot.manualQuoteHash!==await tpjHash(tpjStable(b.quote),env.GOOGLE_BRIDGE_SECRET):JSON.stringify(snapshot.quote)!==JSON.stringify(TPJBusiness.quote(b))))throw error('This approval reference was already used with a different itemized quote.',409);if(existingID.total_cents!==b.totalCents||existingID.rush_fee_cents!==b.rushFeeCents||existingID.fulfillment_date!==b.fulfillmentDate||existingID.fulfillment_time!==b.fulfillmentTime||existingID.terms_json!==JSON.stringify(b.terms))throw error('This approval reference was already used with different details.',409);if(existingID.request_id!==id)throw error('Approval reference conflict.',409);return tpjJSON({ok:true,offer:await view(env,existingID,true)});}
  if(await get(env,"SELECT i.id FROM tpj_payment_intents i JOIN tpj_offers o ON o.id=i.offer_id WHERE o.request_id=? AND i.paid_cents>0 LIMIT 1",id))throw error('This request already has a recorded payment. Keep its existing agreement and resolve any changes with the customer; do not issue a second payment schedule.',409);
  if(row.version!==b.version)throw error('This request changed. Reload it before issuing an approval.',409);
  if(['completed','cancelled','declined'].includes(row.status))throw error('Reopen the request before issuing an approval.');
  if(await get(env,"SELECT id FROM tpj_offers WHERE request_id=? AND status!='CLOSED'",id))throw error('An approval already exists. Open it or close it before issuing another.',409);
  const customer={name:row.customer_name,email:row.customer_email,phone:row.customer_phone};
  if(environment==='sandbox'){
   const test=String(env.PAYMENT_TEST_EMAIL||'').trim().toLowerCase();
   if(!test||![test,String(env.OWNER_EMAIL||'').toLowerCase()].includes(customer.email.toLowerCase()))throw error('Sandbox approvals may be sent only to PAYMENT_TEST_EMAIL or your owner email. Use your own test inquiry.');
  }
  const terms=b.terms;
  if(!terms||typeof terms.version!=='string'||typeof terms.title!=='string'||!Array.isArray(terms.sections)||terms.sections.length!==(row.source==='cake_builder'?20:11)||JSON.stringify(terms).length>100000)throw error('The complete order terms are required.');
  if(!terms.sections.every(x=>x&&typeof x.title==='string'&&typeof x.text==='string'&&x.text.trim()))throw error('A terms section is empty.');
  if(row.source==='cake_builder' && JSON.stringify(terms.initialSectionIndexes)!=='[3,4,5]')throw error('Reload the dashboard to load the current cake initials requirements.');
  const businessConfig=(await TPJBusiness.load(env)).config,sourceDetails=JSON.parse(row.payload_json),promotion=row.source==='cake_builder'?sourceDetails.builderDiscount:null;
  const manualContext=b.quote?.manualDiscount||sourceDetails.order?.discount?.afterTax||promotion?{offer:promotion?promotion.rule:(businessConfig.discountCodes||[]).find(x=>x.code===b.quote?.manualDiscount?.code),order:{source:row.source,customerEmail:row.customer_email,details:sourceDetails},now:promotion?new Date(promotion.evaluatedAt):new Date()}:null;
  const itemized=TPJBusiness.quote(b,manualContext),businessInfo=businessConfig.settings,manualQuoteHash=manualContext?await tpjHash(tpjStable(b.quote),env.GOOGLE_BRIDGE_SECRET):null;
  if(b.businessConsent!==true||String(b.businessSigner||'').trim().length<2)throw error('Confirm your business signature before sending the agreement.');
  if(b.priceConfirmed!==true && b.termsReviewed!==true)throw error('Confirm the final price and fulfillment details before issuing the approval.');
  const fulfillment=localMS(b.fulfillmentDate,b.fulfillmentTime);
  if(fulfillment<=Date.now())throw error('The approved fulfillment time must be in the future.');
  if(TPJMenuTools.blocked(await tpjAvailability(env),b.fulfillmentDate,b.fulfillmentTime))throw error('That fulfillment date/time is blocked. Choose an available time before issuing approval.');
  const days=(dateMS(b.fulfillmentDate)-dateMS(day()))/86400000,cake=row.source==='cake_builder';
  const rush=cake&&(days<=7||b.rushOrder===true);
  await tpjCheckBakeryCapacity(env,{source:row.source,method:row.fulfillment_method,date:b.fulfillmentDate,time:b.fulfillmentTime,rush});
  // The owner may adjust or waive the proposed rush fee before approval.
  if(!rush&&b.rushFeeCents!==0)throw error('Select cake rush order before entering a rush fee.');
  const initial=!cake||days<=7?b.totalCents:Math.ceil(b.totalCents/2);
  const due=initial<b.totalCents?shiftDay(b.fulfillmentDate,-7):null;
  const expires=Math.min(Date.now()+86400000,fulfillment,due?localMS(due):Infinity);
  if(expires<=Date.now()+60000)throw error('The payment deadline is too close. Review the fulfillment date and price before approving.');
  const details=JSON.parse(row.payload_json),order=details.order||{};tpjTexasFulfillment(order.fulfillment||details.fulfillment);
  const snapshot={quote:itemized,...(manualQuoteHash?{manualQuoteHash}:{}),business:businessInfo,businessAcceptance:{name:String(b.businessSigner).trim().slice(0,150),consent:true,signedAt:now()},source:row.source,customer,fulfillment:{...(order.fulfillment||details.fulfillment||{}),date:b.fulfillmentDate,time:b.fulfillmentTime},items:itemized.lines,inquirySummary:details.inquirySummary||{},
   approvedDescription:String(b.approvedDescription||'').trim().slice(0,10000),customerNotes:order.notes||''};
  const created=now(),token=await tpjHash('TPJ-WORKFLOW-LINK:'+b.operationKey,env.GOOGLE_BRIDGE_SECRET);
  const o={id:b.operationKey,request_id:id,environment,status:'OPEN',token_hash:await tpjHash(token),total_cents:b.totalCents,initial_cents:initial,rush_fee_cents:b.rushFeeCents,
   fulfillment_date:b.fulfillmentDate,fulfillment_time:b.fulfillmentTime,fulfillment_at:new Date(fulfillment).toISOString(),balance_due_date:due,
   contract_required:cake?1:0,terms_json:JSON.stringify(terms),snapshot_json:JSON.stringify(snapshot),expires_at:new Date(expires).toISOString(),created_at:created,updated_at:created};
  const notification=await mail(env,o,o.id+':offer','Your order is ready for review',
   cake?'Review your approved cake details, initial the three marked sections and sign the complete agreement before paying. Your date is secured only after the required initial payment is verified.':'Review your approved Shop order and terms, then pay in full to confirm.');
  const fields=Object.keys(o),values=Object.values(o);
  const initialID=uuid(),balanceID=uuid();
  const inventoryPlan=await tpjPaidInventoryPlan(env,row,itemized,o.id,created,{confirmBuilderInventory:b.confirmBuilderInventory===true,builderRecipeMode:b.builderRecipeMode??'whole',orderInventory:b.orderInventory});
  const capacityArgs=[o.fulfillment_date,new Date(o.fulfillment_date+'T12:00:00Z').getUTCDay(),o.fulfillment_date,
    cake?'cake_builder':'menu_'+snapshot.fulfillment.method,Number(rush),o.fulfillment_time,o.fulfillment_time,environment,o.fulfillment_date];
  try{
  await env.DB.batch([
   stmt(env,'UPDATE tpj_requests SET version=CASE WHEN version=? AND '+TPJ_CAPACITY_AVAILABLE+' AND NOT EXISTS(SELECT 1 FROM tpj_payment_intents i JOIN tpj_offers o ON o.id=i.offer_id WHERE o.request_id=tpj_requests.id AND i.paid_cents>0) THEN version+1 ELSE NULL END,approval_json=?,approved_total_cents=?,status=?,updated_at=? WHERE id=?',b.version,...capacityArgs,JSON.stringify({stage:'issued',offerId:o.id}),o.total_cents,cake?'awaiting_contract':'awaiting_payment',created,id),
   stmt(env,'INSERT INTO tpj_offers ('+fields.join(',')+') SELECT '+fields.map(()=>'?').join(',')+' WHERE changes()=1',...values),
   stmt(env,"INSERT INTO tpj_payment_intents (id,offer_id,phase,amount_cents,created_at,updated_at) SELECT ?,?,'initial',?,?,? WHERE EXISTS(SELECT 1 FROM tpj_offers WHERE id=?)",initialID,o.id,initial,created,created,o.id),
   stmt(env,"INSERT INTO tpj_payment_intents (id,offer_id,phase,amount_cents,created_at,updated_at) SELECT ?,?,'balance',?,?,? WHERE ?>0 AND EXISTS(SELECT 1 FROM tpj_offers WHERE id=?)",balanceID,o.id,b.totalCents-initial,created,created,b.totalCents-initial,o.id),
   ...(inventoryPlan?[inventoryPlan]:[]),
   audit(env,id,'approval_issued',{offerId:o.id,environment,totalCents:b.totalCents,initialCents:initial,balanceDueDate:due,termsVersion:terms.version}),...notification
  ]);
  }catch(e){
    await tpjCheckBakeryCapacity(env,{source:row.source,...snapshot.fulfillment,rush});
    throw e;
  }
  return tpjJSON({ok:true,offer:await view(env,await loadOffer(env,o.id),true)});
 }
 async function accept(request,env,o){
  if(o.status==='CLOSED')throw error('This approval has been closed.',409);
  if(Date.parse(o.expires_at)<=Date.now())throw error('This approval has expired. Ask The Pastry Junkie to review and reissue it.',409);
  const b=await tpjReadJSON(request),terms=JSON.parse(o.terms_json);
  if(b.termsHash!==await tpjHash(o.terms_json)||b.agree!==true||b.electronicConsent!==true||b.authorized!==true)throw error('Review the complete current terms and check all acknowledgments.');
  const name=String(b.name||'').trim();if(name.length<2||name.length>150)throw error('Enter your full name.');
  const initials=o.contract_required?b.initials:[];
  const initialSections=terms.initialSectionIndexes || terms.sections.map((_,i)=>i);
  if(o.contract_required&&(!Array.isArray(initials)||initials.length!==terms.sections.length||!initials.every((x,i)=>initialSections.includes(i)?typeof x==='string'&&/^[A-Za-z]{1,6}$/.test(x):x==='')))throw error('Initial each marked contract section using letters only.');
  const signed={name,initials,termsHash:b.termsHash,termsVersion:terms.version,electronicConsent:true,authorized:true,signedAt:now(),userAgent:String(request.headers.get('User-Agent')||'').slice(0,300),signingIP:String(request.headers.get('CF-Connecting-IP')||'').slice(0,60)};
  if(o.status==='SIGNED')return tpjJSON({ok:true,offer:await view(env,o)});
  const prepared=await TPJSigning.prepare(request,env,o,b,signed);
  const email=await mail(env,o,o.id+':signed',o.contract_required?'Your cake agreement is signed':'Your Shop agreement is accepted','Your signed agreement is attached for your records. Complete the required payment to secure your order.',['customer'],{record:{evidence:prepared.evidence,hash:prepared.hash},attachAgreement:true});
  await env.DB.batch([
   ...prepared.queries,
   stmt(env,"UPDATE tpj_offers SET status='SIGNED',signature_json=?,accepted_at=?,updated_at=? WHERE id=? AND status='OPEN'",JSON.stringify(signed),signed.signedAt,signed.signedAt,o.id),
   ...TPJChanges.acceptQueries(env,o,signed),
   stmt(env,"INSERT INTO tpj_request_events (request_id,event_type,details_json,created_at) SELECT ?,'terms_accepted',?,? WHERE EXISTS(SELECT 1 FROM tpj_offers WHERE id=? AND signature_json=?)",o.request_id,JSON.stringify({offerId:o.id,termsVersion:terms.version,signer:name}),now(),o.id,JSON.stringify(signed)),...email
  ]);
  return tpjJSON({ok:true,offer:await view(env,await loadOffer(env,o.id))});
 }
 async function reconcile(env,a,payment){
  const intent=await get(env,'SELECT * FROM tpj_payment_intents WHERE id=?',a.intent_id),o=await loadOffer(env,intent.offer_id);
  if(o.environment!==envName(env))throw error('Payment environment mismatch.',409);
  if(!payment||payment.reference_id!==a.id||payment.location_id!==String(env.SQUARE_LOCATION_ID).trim()||payment.amount_money?.currency!=='USD'||payment.amount_money?.amount!==intent.amount_cents||payment.source_type!=='CARD')throw error('Square payment details could not be verified.',503);
  const refunded=Math.max(a.refunded_cents||0,Number(payment.refunded_money?.amount??0));
  if(!Number.isSafeInteger(refunded)||refunded<0||refunded>intent.amount_cents)throw error('Unexpected refunded amount.',503);
  const badDispute=await get(env,"SELECT d.id FROM tpj_payment_disputes d JOIN tpj_payment_attempts a ON a.id=d.attempt_id JOIN tpj_payment_intents i ON i.id=a.intent_id WHERE i.offer_id=? AND d.state NOT IN ('WON','INQUIRY_CLOSED') LIMIT 1",o.id);
  const otherRefund=await get(env,'SELECT a.id FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id WHERE i.offer_id=? AND a.id!=? AND a.refunded_cents>0 LIMIT 1',o.id,a.id);
  const review=refunded>0||!!badDispute||!!otherRefund||o.status==='CLOSED';
  const paid=payment.status==='COMPLETED'&&!review;
  const state=paid?'COMPLETED':review?'REVIEW':['FAILED','CANCELED'].includes(payment.status)?'FAILED':'PENDING';
  const timestamp=now(),paidAt=payment.updated_at||timestamp;
  const queries=[
   stmt(env,`UPDATE tpj_payment_attempts SET square_payment_id=?,status=?,refunded_cents=MAX(refunded_cents,?),updated_at=?,
     verified_cents=CASE WHEN ? AND verified_cents=0 AND status<>'COMPLETED' THEN ? ELSE verified_cents END,
     verified_at=CASE WHEN ? AND verified_cents=0 AND status<>'COMPLETED' THEN ? ELSE verified_at END
     WHERE id=?`,payment.id,state,refunded,timestamp,Number(paid),intent.amount_cents,Number(paid),paidAt,a.id)
  ];
  if(paid){
   queries.push(stmt(env,'UPDATE tpj_offers SET payment_review=0,updated_at=? WHERE id=?',timestamp,o.id));
   queries.push(stmt(env,"UPDATE tpj_payment_intents SET status='PAID',paid_cents=amount_cents,paid_at=COALESCE(paid_at,?),updated_at=? WHERE id=?",paidAt,timestamp,intent.id));
   if(intent.phase==='initial')queries.push(stmt(env,'UPDATE tpj_offers SET confirmed_at=COALESCE(confirmed_at,?),updated_at=? WHERE id=?',paidAt,timestamp,o.id));
   queries.push(stmt(env,"UPDATE tpj_requests SET status=CASE WHEN status IN ('submitted','reviewing','awaiting_payment','awaiting_contract','payment_review','sandbox_test') THEN ? ELSE status END,version=version+1,updated_at=? WHERE id=? AND status NOT IN ('cancelled','declined') AND NOT EXISTS(SELECT 1 FROM tpj_request_events WHERE request_id=? AND event_type='payment_verified' AND json_extract(details_json,'$.paymentId')=?)",o.environment==='sandbox'?'sandbox_test':'confirmed',timestamp,o.request_id,o.request_id,payment.id));
   queries.push(stmt(env,"INSERT INTO tpj_request_events (request_id,event_type,details_json,created_at) SELECT ?,'payment_verified',?,? WHERE NOT EXISTS(SELECT 1 FROM tpj_request_events WHERE request_id=? AND event_type='payment_verified' AND json_extract(details_json,'$.paymentId')=?)",o.request_id,JSON.stringify({offerId:o.id,paymentId:payment.id,phase:intent.phase,amountCents:intent.amount_cents,environment:o.environment}),timestamp,o.request_id,payment.id));
   const summary=await TPJChanges.summary(env,o),remaining=Math.max(0,summary.outstandingCents-(intent.status==='PAID'?0:intent.amount_cents));const message='Your '+(JSON.parse(o.snapshot_json).change?'additional payment':intent.phase==='initial'&&o.initial_cents<o.total_cents?'deposit':'payment')+' of '+dollars(intent.amount_cents)+' is verified. '+(remaining?'The current order has '+dollars(remaining)+' remaining. View your private order page for each payment and its due date.':'All accepted order charges are paid. Thank you!');
   queries.push(...await mail(env,o,o.id+':paid:'+intent.phase,'Payment received',message,['customer','owner'],{paymentId:payment.id,paidCents:intent.amount_cents,paidTotalCents:(await get(env,'SELECT COALESCE(SUM(paid_cents),0) total FROM tpj_payment_intents WHERE offer_id=?',o.id)).total+(intent.status==='PAID'?0:intent.amount_cents)}));
  }else if(review){
   queries.push(stmt(env,"UPDATE tpj_payment_intents SET status='REVIEW',paid_cents=?,updated_at=? WHERE id=?",Math.max(0,intent.amount_cents-refunded),timestamp,intent.id));
   queries.push(stmt(env,'UPDATE tpj_offers SET payment_review=1,updated_at=? WHERE id=?',timestamp,o.id));
   queries.push(stmt(env,"UPDATE tpj_requests SET status='payment_review',version=version+1,updated_at=? WHERE id=? AND status!='cancelled'",timestamp,o.request_id));
   queries.push(...await mail(env,o,o.id+':review:'+payment.id+':'+refunded,'Payment requires review','A refund, dispute or payment on a closed order requires your review in Square. No additional customer charge was created.',['owner']));
  }else if(state==='FAILED'){
   queries.push(stmt(env,"UPDATE tpj_payment_intents SET status='READY',updated_at=? WHERE id=? AND status='PROCESSING'",timestamp,intent.id));
  }
  await env.DB.batch(queries);
  if(paid&&o.environment==='production')await tpjApplyPaidInventory(env,o.id,paidAt);
  return {paid,state,paymentId:payment.id};
 }
 async function charge(request,env,o){
  tpjTexasFulfillment(JSON.parse(o.snapshot_json).fulfillment);
  const isChange=!!JSON.parse(o.snapshot_json).change;if((await TPJChanges.summary(env,o)).paymentReview)throw error('Resolve payment review for this order before any further payment.',409);if(Date.parse(o.fulfillment_at)<=Date.now())throw error('The fulfillment deadline has passed. Contact the business before paying.',409);
  enabled(env);const b=await tpjReadJSON(request);
  if(!['initial','balance'].includes(b.phase)||!validID(b.attemptKey)||b.attemptKey.length>45||typeof b.sourceId!=='string'||!/^cnon:[A-Za-z0-9:_-]{1,4000}$/.test(b.sourceId))throw error('Valid payment details and an attempt reference are required.');
  if(o.environment!==envName(env))throw error('This link belongs to a different payment environment.',409);
  const intent=await get(env,'SELECT * FROM tpj_payment_intents WHERE offer_id=? AND phase=?',o.id,b.phase);if(!intent)throw error('This payment is not due.',409);
  if(intent.status==='PAID')return tpjJSON({ok:true,paid:true,offer:await view(env,o)});
  const hash=await tpjHash(b.sourceId);
  let a=await get(env,'SELECT * FROM tpj_payment_attempts WHERE idempotency_key=?',b.attemptKey);
  if(a&&(a.intent_id!==intent.id||a.source_hash!==hash))throw error('This attempt reference belongs to a different payment.',409);
  if(!a){
   if(o.status!=='SIGNED'||o.payment_review)throw error('The current agreement must be accepted and payment review resolved before paying.',409);
   if(b.phase==='initial'&&!isChange&&Date.parse(o.expires_at)<=Date.now())throw error('This approval expired before payment. Ask the business to reissue it.',409);
   if(b.phase==='balance'){
    const initial=await get(env,"SELECT status FROM tpj_payment_intents WHERE offer_id=? AND phase='initial'",o.id);if(initial?.status!=='PAID')throw error('The initial payment must be verified first.',409);
   }
   const timestamp=now(),id=uuid();
   await env.DB.batch([
    stmt(env,"UPDATE tpj_payment_intents SET status='PROCESSING',updated_at=? WHERE id=? AND status='READY' AND NOT EXISTS(SELECT 1 FROM tpj_order_management m WHERE m.request_id=(SELECT request_id FROM tpj_offers WHERE id=tpj_payment_intents.offer_id) AND m.purging=1) AND EXISTS(SELECT 1 FROM tpj_offers WHERE id=? AND status='SIGNED' AND payment_review=0 AND (?='balance' OR ?=1 OR expires_at>?))",timestamp,intent.id,o.id,b.phase,isChange?1:0,timestamp),
    stmt(env,"INSERT INTO tpj_payment_attempts (id,intent_id,idempotency_key,source_hash,created_at,updated_at) SELECT ?,?,?,?,?,? WHERE changes()=1",id,intent.id,b.attemptKey,hash,timestamp,timestamp)
   ]);
   a=await get(env,'SELECT * FROM tpj_payment_attempts WHERE idempotency_key=?',b.attemptKey);
   if(!a)throw error('Another payment attempt is processing. Retry that same attempt or contact the business.',409);
  }
  if(a.status==='FAILED')return tpjJSON({ok:false,retryable:false,error:'This card attempt failed. Try again with updated card details.'},422);
  if(a.status==='REVIEW')throw error('This payment requires the business to review it in Square.',409);
  if(!a.square_payment_id&&b.phase==='initial'&&!isChange&&Date.parse(o.expires_at)<=Date.now())throw error('This approval expired while the result was unresolved. Contact the business to check Square before starting another payment.',409);
  const result=a.square_payment_id?await square(env,'/payments/'+encodeURIComponent(a.square_payment_id)):await square(env,'/payments',{
   source_id:b.sourceId,idempotency_key:a.idempotency_key,location_id:String(env.SQUARE_LOCATION_ID).trim(),amount_money:{amount:intent.amount_cents,currency:'USD'},autocomplete:true,accept_partial_authorization:false,
   reference_id:a.id,note:'TPJ '+o.request_id+' '+intent.phase,buyer_email_address:JSON.parse(o.snapshot_json).customer.email
  });
  if(!result.ok){
   const codes=(result.data.errors||[]).map(x=>x.code).filter(x=>typeof x==='string'&&/^[A-Z0-9_]{1,80}$/.test(x));
   if(result.status>=400&&result.status<500&&![401,403,408,409,429].includes(result.status)){
    await env.DB.batch([
     stmt(env,"UPDATE tpj_payment_attempts SET status='FAILED',error_codes_json=?,updated_at=? WHERE id=? AND status='PENDING'",JSON.stringify(codes),now(),a.id),
     stmt(env,"UPDATE tpj_payment_intents SET status='READY',updated_at=? WHERE id=? AND status='PROCESSING' AND EXISTS(SELECT 1 FROM tpj_payment_attempts WHERE id=? AND status='FAILED')",now(),intent.id,a.id)
    ]);
    return tpjJSON({ok:false,retryable:false,error:'Square declined this attempt: '+(codes.join(', ')||'payment rejected')},422);
   }throw error('Square returned HTTP '+result.status+'. Retry the same attempt after checking the connection.',503);
  }
  const outcome=await reconcile(env,a,result.data.payment);
  if(!outcome.paid)return tpjJSON({ok:false,retryable:outcome.state==='PENDING',error:outcome.state==='PENDING'?'The payment is still processing. Retry this same attempt.':'The payment needs review. Contact the business.'},outcome.state==='PENDING'?202:409);
  return tpjJSON({ok:true,paid:true,paymentId:outcome.paymentId,offer:await view(env,await loadOffer(env,o.id))});
 }
 async function cancellation(request,env,o){
  if(JSON.parse(o.snapshot_json).change)return TPJChanges.cancelRequest(request,env,o);
  const b=await tpjReadJSON(request),reason=String(b.reason||'').trim();if(reason.length<3||reason.length>2000)throw error('Enter a cancellation reason between 3 and 2,000 characters.');
  const prior=await get(env,'SELECT * FROM tpj_cancellation_requests WHERE offer_id=?',o.id);if(prior)return tpjJSON({ok:true,received:true});
  const paid=Date.parse(o.confirmed_at||''),within=JSON.parse(o.snapshot_json).source==='shop'&&Number.isFinite(paid)&&Date.now()<=paid+86400000&&Date.parse(o.fulfillment_at)-Date.now()>=48*3600000;
  const timestamp=now();
  await env.DB.batch([
   stmt(env,'INSERT OR IGNORE INTO tpj_cancellation_requests (id,offer_id,reason,within_credit_window,received_at) VALUES (?,?,?,?,?)',uuid(),o.id,reason,within?1:0,timestamp),
   stmt(env,"UPDATE tpj_requests SET status='cancellation_requested',version=version+1,updated_at=? WHERE id=? AND status NOT IN ('cancelled','completed')",timestamp,o.request_id),
   audit(env,o.request_id,'cancellation_requested',{offerId:o.id,reason,withinShopCreditWindow:within}),
   ...await mail(env,o,o.id+':cancel-request','Cancellation request received','Your cancellation request has been received for review. No refund or store credit has been promised or issued. The business will confirm the outcome in writing.')
  ]);return tpjJSON({ok:true,received:true});
 }
 async function close(request,env,o){
  if(JSON.parse(o.snapshot_json).change)return TPJChanges.close(request,env,o);
  if(await get(env,"SELECT a.id FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id JOIN tpj_order_changes c ON c.offer_id=i.offer_id WHERE c.parent_offer_id=? AND a.status='PENDING' LIMIT 1",o.id))throw error('Reconcile the pending additional payment before canceling the order.',409);
  const b=await tpjReadJSON(request),reason=String(b.reason||'').trim();if(reason.length<3||reason.length>2000||b.acknowledged!==true)throw error('Enter a reason and acknowledge that this action does not issue a refund.');
  const pending=await get(env,"SELECT a.id FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id WHERE i.offer_id=? AND a.status='PENDING' LIMIT 1",o.id);
  if(pending)throw error('A payment is still processing. Reconcile it before closing this order.',409);
  if(o.status==='CLOSED')return tpjJSON({ok:true});
  await env.DB.batch([
   stmt(env,"UPDATE tpj_offers SET status=CASE WHEN NOT EXISTS(SELECT 1 FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id WHERE i.offer_id=tpj_offers.id AND a.status='PENDING') THEN 'CLOSED' ELSE NULL END,updated_at=? WHERE id=?",now(),o.id),
   stmt(env,"UPDATE tpj_requests SET status='cancelled',version=version+1,updated_at=? WHERE id=?",now(),o.request_id),
   stmt(env,"UPDATE tpj_offers SET status='CLOSED',updated_at=? WHERE id IN (SELECT offer_id FROM tpj_order_changes WHERE parent_offer_id=?)",now(),o.id),
   audit(env,o.request_id,'approval_closed',{offerId:o.id,reason}),
   stmt(env,"INSERT INTO tpj_order_management(request_id,manual_stage,updated_at) VALUES(?,'canceled',?) ON CONFLICT(request_id) DO UPDATE SET manual_stage='canceled',updated_at=excluded.updated_at",o.request_id,now()),
   ...await mail(env,o,o.id+':closed','Order canceled',reason+' Any agreed financial resolution will be confirmed separately.')
  ]);return tpjJSON({ok:true});
 }
 async function credit(request,env,o){
  if((await TPJChanges.summary(env,o)).paymentReview)throw error('Resolve payment review before issuing credit.',409);
  const b=await tpjReadJSON(request);
  if(!validID(b.operationKey)||!Number.isSafeInteger(b.amountCents)||b.amountCents<1||String(b.conditions||'').trim().length<3||String(b.conditions).length>3000)throw error('Enter a credit amount, written conditions and a valid reference.');
  if(b.expiresOn){dateMS(b.expiresOn);if(b.expiresOn<day())throw error('Credit expiration cannot be in the past.');}
  const old=await get(env,'SELECT * FROM tpj_store_credits WHERE id=?',b.operationKey);if(old){if(old.request_id!==o.request_id||old.amount_cents!==b.amountCents||old.conditions!==String(b.conditions).trim()||(old.expires_on||'')!==(b.expiresOn||''))throw error('This credit reference was already used with different details.',409);return tpjJSON({ok:true,code:old.code});}
  const paid=await get(env,'SELECT COALESCE(SUM(i.paid_cents),0) total FROM tpj_payment_intents i JOIN tpj_offers p ON p.id=i.offer_id WHERE p.request_id=? AND p.environment=?',o.request_id,o.environment),issued=await get(env,'SELECT COALESCE(SUM(amount_cents),0) total FROM tpj_store_credits WHERE request_id=? AND environment=?',o.request_id,o.environment);
  if(b.amountCents>paid.total-issued.total)throw error('The credit exceeds the uncredited recorded payment. Review the payment records.');
  const customer=JSON.parse(o.snapshot_json).customer,code='TPJ-'+uuid().slice(0,8).toUpperCase(),timestamp=now();
  await env.DB.batch([
   stmt(env,'INSERT INTO tpj_store_credits (id,request_id,environment,code,customer_email,amount_cents,remaining_cents,conditions,expires_on,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)',b.operationKey,o.request_id,o.environment,code,customer.email,b.amountCents,b.amountCents,String(b.conditions).trim(),b.expiresOn||null,timestamp,timestamp),
   audit(env,o.request_id,'store_credit_issued',{code,amountCents:b.amountCents,conditions:b.conditions,expiresOn:b.expiresOn||null}),
   ...await mail(env,o,o.id+':credit:'+b.operationKey,'Store credit issued','Store credit '+code+' for '+dollars(b.amountCents)+' has been issued. '+b.conditions+(b.expiresOn?' Expires '+b.expiresOn+'.':'')+' Contact the business before placing an order to arrange its use.')
  ]);return tpjJSON({ok:true,code});
 }
 async function useCredit(request,env,id){
  const b=await tpjReadJSON(request);if(!validID(b.operationKey)||!Number.isSafeInteger(b.amountCents)||b.amountCents<1||String(b.reference||'').trim().length<3||String(b.reference).length>500)throw error('Enter the amount used and a written order reference.');
  const c=await get(env,'SELECT * FROM tpj_store_credits WHERE id=?',id);if(!c)throw error('Credit not found.',404);
  const prior=await get(env,'SELECT * FROM tpj_credit_uses WHERE id=?',b.operationKey);if(prior){if(prior.credit_id!==id||prior.amount_cents!==b.amountCents||prior.reference!==String(b.reference).trim())throw error('This redemption reference belongs to different details.',409);return tpjJSON({ok:true});}
  if(b.amountCents>c.remaining_cents)throw error('The credit balance is insufficient. Reload the record.',409);
  if(c.environment!==envName(env))throw error('This credit belongs to a different environment.');
  if(await get(env,'SELECT id FROM tpj_offers WHERE request_id=? AND environment=? AND payment_review=1 LIMIT 1',c.request_id,c.environment))throw error('Resolve the original payment review before recording credit use.',409);
  if(c.expires_on&&c.expires_on<day())throw error('This credit has expired.');
  const r=await env.DB.batch([
   stmt(env,'INSERT INTO tpj_credit_uses (id,credit_id,amount_cents,reference,created_at) VALUES (?,?,?,?,?)',b.operationKey,id,b.amountCents,String(b.reference).trim(),now()),
   stmt(env,'UPDATE tpj_store_credits SET remaining_cents=CASE WHEN remaining_cents>=? AND NOT EXISTS(SELECT 1 FROM tpj_offers o WHERE o.request_id=tpj_store_credits.request_id AND o.environment=tpj_store_credits.environment AND o.payment_review=1) THEN remaining_cents-? ELSE NULL END,updated_at=? WHERE id=? RETURNING id',b.amountCents,b.amountCents,now(),id),
   stmt(env,"INSERT INTO tpj_request_events (request_id,event_type,details_json,created_at) SELECT ?,'store_credit_used',?,? WHERE changes()=1",c.request_id,JSON.stringify({creditCode:c.code,amountCents:b.amountCents,reference:b.reference}),now())
  ]);if(!r[1].results?.length)throw error('Credit balance changed or is insufficient. Reload it.',409);return tpjJSON({ok:true});
 }
 async function verifyPayment(env,id){
  const result=await square(env,'/payments/'+encodeURIComponent(id));if(!result.ok)throw error('Square payment verification failed. Try again.',503);
  const p=result.data.payment;if(!p?.reference_id)return false;
  const a=await get(env,'SELECT * FROM tpj_payment_attempts WHERE id=?',p.reference_id);if(!a)return false;
  await reconcile(env,a,p);return true;
 }
 async function webhook(request,env){
  if(request.method!=='POST')throw error('Method not allowed.',405);
  const secret=String(env.SQUARE_WEBHOOK_SIGNATURE_KEY||''),url=String(env.SQUARE_WEBHOOK_URL||'');
  if(!secret||url!==API+'/api/square/webhook')throw error('Webhook verification is not configured.',503);
  const reader=request.body?.getReader();if(!reader)throw error('Missing webhook body.',400);
  const chunks=[];let length=0;
  while(true){const part=await reader.read();if(part.done)break;length+=part.value.length;if(length>262144){await reader.cancel();throw error('Webhook body too large.',413);}chunks.push(part.value);}
  const bytes=new Uint8Array(length);let at=0;for(const chunk of chunks){bytes.set(chunk,at);at+=chunk.length;}const raw=new TextDecoder().decode(bytes);
  let valid=false;
  try{
   const header=request.headers.get('x-square-hmacsha256-signature')||'';
   const signature=Uint8Array.from(atob(header),c=>c.charCodeAt(0));
   const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify']);
   valid=await crypto.subtle.verify('HMAC',key,signature,new TextEncoder().encode(url+raw));
  }catch{}
  if(!valid)throw error('Invalid Square signature.',403);
  let event;try{event=JSON.parse(raw);}catch{throw error('Invalid webhook JSON.',400);}
  if(typeof event.event_id!=='string'||event.event_id.length>200)throw error('Invalid event reference.',400);
  const eventKey=envName(env)+':'+event.event_id;
  if(await get(env,'SELECT id FROM tpj_square_events WHERE id=?',eventKey))return tpjJSON({ok:true,duplicate:true});
  const object=event.data?.object||{};
  if(['payment.created','payment.updated'].includes(event.type)&&object.payment?.id)await verifyPayment(env,object.payment.id);
  if(['refund.created','refund.updated'].includes(event.type)&&object.refund?.id){
   const r=await square(env,'/refunds/'+encodeURIComponent(object.refund.id));if(!r.ok)throw error('Refund verification failed.',503);
   if(r.data.refund?.payment_id)await verifyPayment(env,r.data.refund.payment_id);
  }
  if(['dispute.created','dispute.state.updated'].includes(event.type)&&object.dispute?.id){
   const r=await square(env,'/disputes/'+encodeURIComponent(object.dispute.id));if(!r.ok)throw error('Dispute verification failed.',503);
   const d=r.data.dispute,pid=d?.disputed_payment?.payment_id;
   if(pid){
    const p=await square(env,'/payments/'+encodeURIComponent(pid));if(!p.ok)throw error('Disputed payment verification failed.',503);
    const a=await get(env,'SELECT * FROM tpj_payment_attempts WHERE id=?',p.data.payment?.reference_id||'');
    if(a){
     await run(env,'INSERT INTO tpj_payment_disputes (id,attempt_id,state,updated_at) VALUES (?,?,?,?) ON CONFLICT(id) DO UPDATE SET state=excluded.state,updated_at=excluded.updated_at',d.id,a.id,d.state,now());
     await reconcile(env,a,p.data.payment);
    }
   }
  }
  await run(env,'INSERT OR IGNORE INTO tpj_square_events (id,event_type,environment,processed_at) VALUES (?,?,?,?)',eventKey,String(event.type||''),envName(env),now());
  return tpjJSON({ok:true});
 }
 async function tick(env){
  if(String(env.PAYMENTS_ENABLED)!=='true')return tpjJSON({ok:true,disabled:true});
  const timestamp=now();let reconciled=0;
  const pending=await all(env,"SELECT a.* FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id JOIN tpj_offers o ON o.id=i.offer_id WHERE a.status='PENDING' AND o.environment=? ORDER BY a.updated_at LIMIT 5",envName(env));
  for(const a of pending){
   try{
    if(a.square_payment_id){await verifyPayment(env,a.square_payment_id);reconciled++;}
    else if(Date.parse(a.created_at)<Date.now()-15*60000){
     const i=await get(env,'SELECT offer_id FROM tpj_payment_intents WHERE id=?',a.intent_id),o=await loadOffer(env,i.offer_id);
     await env.DB.batch(await mail(env,o,'unresolved:'+a.id,'Unresolved payment attempt','A payment attempt has no verified result yet. Check Square before asking for a new payment. Use Reconcile payment with the Square payment ID if one exists.',['owner']));
    }
   }catch{ /* Leave unresolved work for the next trigger and Square webhooks. */ }
  }
  const offers=await all(env,"SELECT o.* FROM tpj_offers o JOIN tpj_payment_intents i ON i.offer_id=o.id AND i.phase='balance' WHERE o.status='SIGNED' AND o.payment_review=0 AND o.environment=? AND o.confirmed_at IS NOT NULL AND (i.status!='PAID' OR EXISTS(SELECT 1 FROM tpj_order_changes c JOIN tpj_payment_intents ci ON ci.offer_id=c.offer_id JOIN tpj_offers co ON co.id=c.offer_id WHERE c.parent_offer_id=o.id AND c.voided_at IS NULL AND co.status='SIGNED' AND ci.status!='PAID')) AND NOT EXISTS(SELECT 1 FROM tpj_cancellation_requests c WHERE c.offer_id=o.id) AND NOT EXISTS(SELECT 1 FROM tpj_requests r WHERE r.id=o.request_id AND r.status IN ('cancelled','completed','declined')) ORDER BY o.balance_due_date LIMIT 100",envName(env));
  const today=day();let reminders=0;
  for(const o of offers){
   if(!o.balance_due_date)continue;
   if(today===shiftDay(o.balance_due_date,-7)||today===shiftDay(o.balance_due_date,-1)){
    await env.DB.batch(await mail(env,o,o.id+':balance:'+today,'Cake balance reminder','Your remaining cake balance is due '+o.balance_due_date+'. Please use your private order page to pay. No card will be charged automatically.'));reminders++;
   }else if(today>o.balance_due_date){
    await env.DB.batch(await mail(env,o,o.id+':overdue','Cake balance overdue','The remaining balance is overdue. Review this order before preparation or handoff. No late fee or cancellation was applied automatically.',['owner']));
   }
  }
  return tpjJSON({ok:true,reconciled,reminders,checkedAt:timestamp});
 }
 async function adminDetail(env,id){
  const offers=await all(env,"SELECT * FROM tpj_offers WHERE request_id=? ORDER BY CASE WHEN json_extract(snapshot_json,'$.change') IS NOT NULL THEN 1 ELSE 0 END,created_at DESC",id);
  return tpjJSON({ok:true,offers:await Promise.all(offers.map(o=>view(env,o,true)))});
 }
 async function route(request,env){
  const path=new URL(request.url).pathname;
  if(path==='/api/square/webhook')return webhook(request,env);
  if(path==='/api/admin/workflow/status'){await tpjAdmin(request,env);if(request.method!=='GET')throw error('Method not allowed.',405);return status(env);}
  const admin=path.match(/^\/api\/admin\/workflow\/(requests|offers|credits)\/([A-Za-z0-9_-]+)(?:\/(issue|close|remind|reconcile|credit|use))?$/);
  if(admin){
   await tpjAdmin(request,env);const [,kind,id,action]=admin;
   if(kind==='requests'&&!action&&request.method==='GET')return adminDetail(env,id);
   if(request.method!=='POST')throw error('Method not allowed.',405);
   if(kind==='requests'&&action==='issue')return issue(request,env,id);
   if(kind==='credits'&&action==='use')return useCredit(request,env,id);
   if(kind==='offers'){
    const o=await loadOffer(env,id);
    if(action==='close')return close(request,env,o);
    if(action==='credit')return credit(request,env,o);
    if(action==='remind'){
     const b=await tpjReadJSON(request);if(!validID(b.operationKey))throw error('Invalid reminder reference.');
     await env.DB.batch(await mail(env,o,o.id+':manual:'+b.operationKey,'Order reminder','Please review the current details and payment status on your private order page. If you have questions, reply to this email.'));return tpjJSON({ok:true});
    }
    if(action==='reconcile'){
     const b=await tpjReadJSON(request);
     if(typeof b.paymentId!=='string'||!/^[A-Za-z0-9_-]{5,150}$/.test(b.paymentId))throw error('Enter the Square payment ID.');
     const p=await square(env,'/payments/'+encodeURIComponent(b.paymentId));if(!p.ok)throw error('Square payment could not be retrieved.',503);
     const a=await get(env,'SELECT a.* FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id WHERE a.id=? AND i.offer_id=?',p.data.payment?.reference_id||'',o.id);
     if(!a)throw error('That Square payment does not belong to this approval.');await reconcile(env,a,p.data.payment);return tpjJSON({ok:true});
    }
   }throw error('Action not found.',404);
  }
  const publicMatch=path.match(/^\/api\/workflow\/offers\/([A-Za-z0-9_-]+)(?:\/(accept|pay|cancel|verification-start|verification-check|evidence))?$/);
  if(publicMatch){
   const o=await customerAuth(request,env,publicMatch[1]),action=publicMatch[2];
   if(action==='evidence'&&request.method==='GET')return TPJSigning.evidence(env,o);
   if(!action&&request.method==='GET')return tpjJSON({ok:true,offer:await view(env,o)});
   if(request.method!=='POST')throw error('Method not allowed.',405);
   if(action==='verification-start')return TPJSigning.start(request,env,o);
   if(action==='verification-check')return TPJSigning.verify(request,env,o);
   if(action==='accept')return accept(request,env,o);
   if(action==='pay')return charge(request,env,o);
   if(action==='cancel')return cancellation(request,env,o);
  }
  return null;
 }
 return {route,tick,plan:{day,dateMS,localMS,shiftDay},internal:{enabled,view,loadOffer,link,mail,audit,status}};
})();
async function tpjWorkflowRoute(request,env){return TPJWorkflow.route(request,env);}
async function tpjWorkflowTick(env){return TPJWorkflow.tick(env);}

/* TPJ signing verification. No card data or ID photographs are collected. */
const TPJSigning = (() => {
 const iso=()=>new Date().toISOString(), enc=new TextEncoder();
 const get=(e,s,...v)=>e.DB.prepare(s).bind(...v).first();
 const st=(e,s,...v)=>e.DB.prepare(s).bind(...v);
 const err=(s,c=422)=>tpjError(s,c);
 const hex=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
 async function limit(e,key,max,period){
  const slot=Math.floor(Date.now()/period),bucket=await tpjHash('signing:'+key+':'+slot,e.GOOGLE_BRIDGE_SECRET);
  const r=await st(e,'INSERT INTO tpj_rate_limits(bucket_key,hits,expires_at) VALUES (?,1,?) ON CONFLICT(bucket_key) DO UPDATE SET hits=hits+1 RETURNING hits',bucket,(slot+1)*period).first();
  if(r.hits>max)throw err('Please wait before requesting or trying another verification code.',429);
 }
 async function google(e,data){
  const timestamp=Date.now(),payload=JSON.stringify(data),signature=await tpjHash(timestamp+'\n'+payload,e.GOOGLE_BRIDGE_SECRET);
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
  try{
   let r=await fetch(e.GOOGLE_SCRIPT_URL,{method:'POST',redirect:'manual',signal:controller.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({signingDelivery:2,timestamp,payload,signature})});
   if([301,302,303].includes(r.status)){
    const target=new URL(r.headers.get('Location')||'');
    if(target.origin!=='https://script.googleusercontent.com')throw Error('Unexpected Google redirect');
    r=await fetch(target.href,{method:'GET',redirect:'manual',signal:controller.signal});
   }
   const result=await r.json();if(!r.ok||!result.ok)throw Error('Email delivery not confirmed');return result;
  }catch{throw err('The verification email could not be confirmed. Wait one minute, then request a new code.',503);}
  finally{clearTimeout(timer);}
 }
 async function start(request,e,o){
  if(o.status!=='OPEN'||Date.parse(o.expires_at)<=Date.now())throw err('This approval is already signed, closed or expired.',409);
  if(o.environment!==String(e.SQUARE_ENVIRONMENT).trim().toLowerCase())throw err('This approval belongs to another environment.',409);
  await limit(e,'ip:'+String(request.headers.get('CF-Connecting-IP')||'unknown'),10,3600000);
  await limit(e,'offer:'+o.id,3,3600000);
  await limit(e,'minute:'+o.id,1,60000);
  const last=await get(e,'SELECT created_at FROM tpj_signing_challenges WHERE offer_id=? ORDER BY created_at DESC LIMIT 1',o.id);
  if(last&&Date.parse(last.created_at)>Date.now()-60000)throw err('Wait one minute before requesting another code.',429);
  const id=crypto.randomUUID();let number;
  do{number=crypto.getRandomValues(new Uint32Array(1))[0];}while(number>=4294000000);
  const code=String(number%1000000).padStart(6,'0'),termsHash=await tpjHash(o.terms_json),expires=new Date(Date.now()+600000).toISOString();
  await e.DB.batch([
   st(e,'UPDATE tpj_signing_challenges SET expires_at=? WHERE offer_id=? AND consumed_at IS NULL',iso(),o.id),
   st(e,'INSERT INTO tpj_signing_challenges(id,offer_id,code_hash,terms_hash,created_at,expires_at) VALUES(?,?,?,?,?,?)',id,o.id,await tpjHash(id+':'+code,e.GOOGLE_BRIDGE_SECRET),termsHash,iso(),expires)
  ]);
  const customer=JSON.parse(o.snapshot_json).customer;
  await google(e,{action:'signing_code',businessContact:(await TPJBusiness.load(e)).config.settings,id,offerId:o.id,requestId:o.request_id,customer,code,expiresAt:expires,sandbox:o.environment==='sandbox'});
  await st(e,'UPDATE tpj_signing_challenges SET delivered=1 WHERE id=?',id).run();
  await st(e,"INSERT INTO tpj_request_events(request_id,event_type,details_json,created_at) VALUES(?,'verification_code_sent',?,?)",o.request_id,JSON.stringify({offerId:o.id,challengeId:id}),iso()).run();
  const parts=customer.email.split('@');return tpjJSON({ok:true,challengeId:id,expiresAt:expires,emailHint:parts[0].slice(0,2)+'…@'+parts[1]});
 }
 async function verify(request,e,o){
  const b=await tpjReadJSON(request);
  if(!/^[A-Za-z0-9_-]{16,80}$/.test(b.challengeId||'')||!/^\d{6}$/.test(b.code||''))throw err('Enter the six-digit code.');
  await limit(e,'verify:'+o.id,15,3600000);
  const row=await get(e,'SELECT * FROM tpj_signing_challenges WHERE id=? AND offer_id=?',b.challengeId,o.id);
  if(!row||!row.delivered||row.consumed_at||row.verified_at||Date.parse(row.expires_at)<=Date.now()||row.attempts>=5)throw err('This code has expired or was used. Request a new code.',409);
  const latest=await get(e,'SELECT id FROM tpj_signing_challenges WHERE offer_id=? ORDER BY created_at DESC,id DESC LIMIT 1',o.id);
  if(latest.id!==row.id)throw err('Use the most recent verification code.',409);
  const hit=await st(e,'UPDATE tpj_signing_challenges SET attempts=attempts+1 WHERE id=? AND attempts<5 AND verified_at IS NULL AND consumed_at IS NULL AND expires_at>? RETURNING id',row.id,iso()).first();
  if(!hit)throw err('Request a new verification code.',409);
  if(await tpjHash(await tpjHash(row.id+':'+b.code,e.GOOGLE_BRIDGE_SECRET))!==await tpjHash(row.code_hash))throw err('That code does not match. Check your email and try again.');
  const proof=hex(),time=iso();const r=await st(e,'UPDATE tpj_signing_challenges SET verified_at=?,proof_hash=? WHERE id=? AND verified_at IS NULL AND expires_at>? RETURNING id',time,await tpjHash(proof),row.id,time).first();
  if(!r)throw err('This verification was already used. Request another code.',409);
  return tpjJSON({ok:true,verificationId:row.id,verificationProof:proof,verifiedAt:time});
 }
 function signature(b){
  const method=b.signatureMethod;
  if(method==='typed')return {method,displayName:String(b.name).trim()};
  if(method!=='drawn')throw err('Choose a typed or drawn signature.');
  const png=String(b.signaturePNG||'');
  if(!/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(png)||png.length>100000)throw err('Draw a smaller signature and try again.');
  let bytes;try{bytes=Uint8Array.from(atob(png.split(',')[1]),c=>c.charCodeAt(0));}catch{throw err('Invalid signature image.');}
  if(bytes.length<100||bytes.slice(0,8).join(',')!=='137,80,78,71,13,10,26,10')throw err('Invalid signature image.');
  const dv=new DataView(bytes.buffer);if(dv.getUint32(16)!==900||dv.getUint32(20)!==300)throw err('Please redraw your signature in the signing box.');
  return {method,png};
 }
 async function prepare(request,e,o,b,signed){
  const v=await get(e,'SELECT * FROM tpj_signing_challenges WHERE id=? AND offer_id=?',String(b.verificationId||''),o.id);
  if(!v||!v.verified_at||v.consumed_at||Date.parse(v.expires_at)<=Date.now()||!v.proof_hash||v.terms_hash!==signed.termsHash||await tpjHash(String(b.verificationProof||''))!==v.proof_hash)throw err('Verify your email before signing. If verification expired, request a new code.',409);
  signed.verification={id:v.id,email:JSON.parse(o.snapshot_json).customer.email,verifiedAt:v.verified_at,method:'email-code'};
  signed.signature=signature(b);
  const evidence={version:2,offerId:o.id,requestId:o.request_id,environment:o.environment,order:JSON.parse(o.snapshot_json),terms:JSON.parse(o.terms_json),totalCents:o.total_cents,initialCents:o.initial_cents,rushFeeCents:o.rush_fee_cents,fulfillmentDate:o.fulfillment_date,fulfillmentTime:o.fulfillment_time,balanceDueDate:o.balance_due_date,signature:signed};
  const raw=JSON.stringify(evidence),hash=await tpjHash(raw);
  const conditions='verified_at IS NOT NULL AND consumed_at IS NULL AND proof_hash=? AND expires_at>?';
  return {evidence,hash,queries:[
   // The signed-record trigger rejects an expired/consumed challenge and rolls back the batch.
   st(e,'UPDATE tpj_signing_challenges SET consumed_at=CASE WHEN '+conditions+' THEN ? ELSE NULL END WHERE id=?',v.proof_hash,iso(),signed.signedAt,v.id),
   st(e,'INSERT INTO tpj_signed_records(offer_id,evidence_json,evidence_hash,created_at) VALUES(?,?,?,?)',o.id,raw,hash,signed.signedAt)
  ]};
 }
 async function documentAck(e,b){
  if(!/^[A-Za-z0-9_-]{10,150}$/.test(b.fileId||'')||!/^[a-f0-9]{64}$/.test(b.pdfHash||'')||!/^[a-f0-9]{64}$/.test(b.evidenceHash||''))throw err('Invalid signed document acknowledgment.');
  const row=await get(e,'SELECT * FROM tpj_signed_records WHERE offer_id=?',b.offerId);
  if(!row||row.evidence_hash!==b.evidenceHash)throw err('Signed evidence does not match.',409);
  if(row.drive_file_id&&(row.drive_file_id!==b.fileId||row.pdf_sha256!==b.pdfHash))throw err('The signed PDF is already archived with different details.',409);
  await st(e,'UPDATE tpj_signed_records SET drive_file_id=?,pdf_sha256=?,archived_at=COALESCE(archived_at,?) WHERE offer_id=?',b.fileId,b.pdfHash,iso(),b.offerId).run();return tpjJSON({ok:true});
 }
 async function evidence(e,o){const row=await get(e,'SELECT * FROM tpj_signed_records WHERE offer_id=?',o.id);if(!row)throw err('No enhanced signing record is available for this agreement.',404);return tpjJSON({ok:true,evidence:JSON.parse(row.evidence_json),evidenceHash:row.evidence_hash,pdfSHA256:row.pdf_sha256,archivedAt:row.archived_at});}
 return {start,verify,prepare,documentAck,evidence,limit,google};
})();
/* TPJ DISPLAY REFERENCES — internal IDs and signed evidence stay unchanged. */
const TPJDisplay = (() => {
  function newRequest(env, id, createdAt) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(new Date(createdAt));

    const part = key => parts.find(p => p.type === key).value;
    const prefix = 'TPJ' + part('year') + part('day') + part('month');
    const sql = (text, ...values) => env.DB.prepare(text).bind(...values);

    return [
      sql(
        "UPDATE tpj_display_counters SET sequence=sequence+1 " +
        "WHERE scope IN ('footprint',(SELECT source FROM tpj_requests WHERE id=?)) " +
        "AND EXISTS(SELECT 1 FROM tpj_requests WHERE id=? AND source IN ('shop','cake_builder')) " +
        "AND NOT EXISTS(SELECT 1 FROM tpj_display_references WHERE request_id=?)",
        id, id, id
      ),
      sql(
        "INSERT INTO tpj_display_references(request_id,reference,footprint,created_at) " +
        "SELECT r.id,CASE r.source WHEN 'cake_builder' THEN 'TPJCAKE' ELSE 'TPJSHOP' END " +
        "||printf('%03d',c.sequence),?||printf('%02d',f.sequence),r.created_at " +
        "FROM tpj_requests r JOIN tpj_display_counters c ON c.scope=r.source " +
        "JOIN tpj_display_counters f ON f.scope='footprint' " +
        "WHERE r.id=? AND NOT EXISTS(SELECT 1 FROM tpj_display_references WHERE request_id=r.id)",
        prefix, id
      ),
      sql(
        "INSERT OR IGNORE INTO tpj_notifications " +
        "(id,request_id,event_key,recipient_type,payload_json,next_attempt_at,created_at) " +
        "SELECT ?,r.id,'owner_new_request','owner'," +
        "json_object('event','owner_new_request','source',r.source,'requestId',r.id," +
        "'reference',p.reference,'footprint',p.footprint,'cupcakePreviews',json(COALESCE((SELECT json_group_array(json_object('driveFileId',drive_file_id,'url',private_url,'name',name)) FROM tpj_files WHERE request_id=r.id AND role='Cupcake Design Preview'),'[]')),'sandbox',json(?)),?,? " +
        "FROM tpj_requests r JOIN tpj_display_references p ON p.request_id=r.id WHERE r.id=?",
        crypto.randomUUID(),
        JSON.stringify(
          String(env.SQUARE_ENVIRONMENT).trim().toLowerCase() !== 'production'
        ),
        createdAt, createdAt, id
      )
    ];
  }

  async function decorate(response, env) {
    if (
      !response.ok ||
      !response.headers.get('Content-Type')?.includes('application/json')
    ) return response;

    const excluded = new Set([
      'record', 'evidence', 'signature', 'terms',
      'snapshot', 'details', 'signingRecord'
    ]);
    const cache = new Map();

    async function visit(value) {
      if (!value || typeof value !== 'object') return;

      if (Array.isArray(value)) {
        for (const item of value) await visit(item);
        return;
      }

      const id = value.requestId || value.id;

      if (typeof id === 'string' && /^TPJ-[a-f0-9-]{36}$/i.test(id)) {
        if (!cache.has(id)) {
          let labels=await env.DB.prepare('SELECT reference,footprint FROM tpj_display_references WHERE request_id=?').bind(id).first();
          if(!labels){const row=await env.DB.prepare('SELECT created_at,source FROM tpj_requests WHERE id=?').bind(id).first();if(row&&['shop','cake_builder'].includes(row.source)){await env.DB.batch(newRequest(env,id,row.created_at).slice(0,2));labels=await env.DB.prepare('SELECT reference,footprint FROM tpj_display_references WHERE request_id=?').bind(id).first();}}
          cache.set(id,labels);
        }

        const labels = cache.get(id);
        if (labels) Object.assign(value, labels);if(value.change){value.reference=value.change.reference;value.footprint=value.change.footprint;}else if(value.snapshot?.change){value.reference=value.snapshot.change.reference;value.footprint=value.snapshot.change.footprint;}
      }

      for (const [key, child] of Object.entries(value)) {
        if (!excluded.has(key)) await visit(child);
      }
    }

    try {
      const data = await response.clone().json();
      await visit(data);

      const headers = new Headers(response.headers);
      headers.delete('Content-Length');

      return new Response(JSON.stringify(data), {
        status: response.status,
        headers
      });
    } catch (_) {
      console.error('TPJ display labels unavailable; original response retained.');
      return response;
    }
  }

  return {newRequest, decorate};
})();
/* TPJ OWNER OPERATIONS. All mutations require the existing private admin key. */
function tpjValidateDiscountRules(rules){
 const fail=m=>{throw tpjError(m,422)},integer=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max?v:fail("Enter a valid whole-number amount."),text=(v,max)=>typeof v==="string"&&v.trim().length<=max?v.trim():fail("Invalid discount name.");
  const codes = rules ?? [];
  if (!Array.isArray(codes) || codes.length > 100) fail("Manage up to 100 discount codes.");
  const usedCodes = new Set();
  return codes.map(offer => {
    const code = typeof offer?.code === "string" ? offer.code.trim().toUpperCase() : "";
    if (!/^[A-Z0-9-]{3,24}$/.test(code) || usedCodes.has(code) || (code.startsWith("LOY-")||code.startsWith("RWD-"))) fail("Enter a unique discount code with 3 to 24 letters, numbers, or hyphens.");
    usedCodes.add(code);
    const starts = tpjPageTimestamp(offer.starts), ends = tpjPageTimestamp(offer.ends);
    if (starts >= ends) fail("A discount must end after it starts.");
    const name=text(offer.name??code,100)||fail('Enter a discount name.');
    const itemIds=offer.itemIds??[];
    const scope=offer.scope??'menu';if(!['menu','cake_builder','gift_card','invoice'].includes(scope))fail('Select a supported discount scope.');
    // Keep historical targets valid if a product is archived or removed. Missing targets never match.
    if(!Array.isArray(itemIds)||itemIds.length>100||new Set(itemIds).size!==itemIds.length||!itemIds.every(id=>typeof id==='string'&&(scope==='gift_card'?/^gift:[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i:scope==='cake_builder'?/^(?:builder:[a-zA-Z0-9_-]{1,100}|builder-addon:(?:data-extra-name|data-product-name):[a-zA-Z0-9 -]{1,100})$/:scope==='invoice'?/^(?:builder:[a-zA-Z0-9_-]{1,100}|builder-addon:(?:data-extra-name|data-product-name):[a-zA-Z0-9 -]{1,100}|custom:[a-zA-Z0-9_-]{1,100}|product:(?:cupcakes|jars|apples|cakes):[a-zA-Z0-9_-]{1,100}|treat:[a-zA-Z0-9_-]{1,100})$/:/^(?:custom:[a-zA-Z0-9_-]{1,100}|product:(?:cupcakes|jars|apples|cakes):[a-zA-Z0-9_-]{1,100}|treat:[a-zA-Z0-9_-]{1,100})$/).test(id)))fail('Select valid discount items.');
    const maximumSpend=offer.maximumSpend==null?null:integer(offer.maximumSpend,1,5000000);
    const minimumQuantity=integer(offer.minimumQuantity??1,1,1000);
    const maximumCents=offer.maximumCents==null?null:integer(offer.maximumCents,1,5000000);
    if(maximumSpend!=null&&maximumSpend<offer.minimum)fail("Maximum spend cannot be below minimum spend.");
    let weekly=null;
    if(offer.weekly!=null){
      if(typeof offer.weekly!=='object'||Array.isArray(offer.weekly)||!Object.keys(offer.weekly).length)fail('Select at least one scheduled day.');
      weekly={};
      for(const [day,slot] of Object.entries(offer.weekly)){
        if(!['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].includes(day)||!slot||!/^([01]\d|2[0-3]):[0-5]\d$/.test(slot.start)||!/^(([01]\d|2[0-3]):[0-5]\d|24:00)$/.test(slot.end)||slot.start>=slot.end)fail('Enter a valid same-day start and end time.');
        weekly[day]={start:slot.start,end:slot.end};
      }
    }
    const applicationMode=offer.applicationMode??'code';
    if(!['automatic','code','manual'].includes(applicationMode))fail('Select a supported application mode.');
    
    if(scope==='gift_card'&&offer.afterTax===true)fail('Gift-card stored value is not taxable merchandise.');
    const amountType=offer.amountType??'percentage';
    if(!['percentage','fixed','variable_fixed','variable_percentage'].includes(amountType))fail('Select a supported discount amount type.');
    if(amountType.startsWith('variable_')&&applicationMode!=='manual')fail('Variable amounts require manual application.');
    const customerEmail=String(offer.customerEmail||'').trim().toLowerCase();
    if(customerEmail&&(customerEmail.length>254||!/^\S+@[^\s@]+\.[^\s@]+$/.test(customerEmail)))fail('Customer restrictions require a valid email.');
    const amount=amountType.startsWith('variable_')?{amountType}:amountType==='fixed'?{amountType,fixedCents:integer(offer.fixedCents,1,5000000)}:{percent:integer(offer.percent,1,99)};
    return { code, name, starts, ends, enabled: offer.enabled === true, ...(scope!=='menu'?{scope}:{}), ...(applicationMode!=='code'?{applicationMode}:{}), ...(customerEmail?{customerEmail}:{}), ...amount, ...(offer.afterTax===true?{afterTax:true}:{}), minimum: integer(offer.minimum, 0, 5000000), itemIds, minimumQuantity, maximumCents, maximumSpend, weekly };
  });
}

const TPJBusiness=(()=>{
 const now=()=>new Date().toISOString(),clone=x=>JSON.parse(JSON.stringify(x));
 const stmt=(e,s,...v)=>e.DB.prepare(s).bind(...v);
 const get=(e,s,...v)=>stmt(e,s,...v).first();
 const all=async(e,s,...v)=>(await stmt(e,s,...v).all()).results;
 const fail=(m,s=422)=>{throw tpjError(m,s);};
 const allergens=['milk','eggs','wheat','soy','peanuts','tree nuts','sesame','fish','crustacean shellfish'];
 const notice='THIS PRODUCT WAS PRODUCED IN A PRIVATE RESIDENCE THAT IS NOT SUBJECT TO GOVERNMENTAL LICENSING OR INSPECTION.';
 const safe='SAFE HANDLING INSTRUCTIONS: To prevent illness from bacteria, keep this food refrigerated or frozen until the food is prepared for consumption.';
 const text=(v,max=500)=>typeof v==='string'&&v.trim().length<=max?v.trim():fail('A text field is invalid or too long.');
 const integer=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max?v:fail('Enter a valid whole-number amount.');
 function defaults(){
  const prices={};for(const [k,v]of Object.entries(TPJ_C.categories))for(const [size,n]of Object.entries(v.prices))prices[k+':'+size]=n;
  for(const [size,n]of Object.entries(TPJ_C.half.prices))prices['half:'+size]=n;
  for(const [k,v]of Object.entries(TPJ_C.chocolate.treats))prices['treat:'+k]=v.price;
  const names={...Object.fromEntries(Object.entries(TPJ_C.categories).map(([k,v])=>['category:'+k,v.name])),'category:chocolate':TPJ_C.chocolate.name,'product:cakes:half':TPJ_C.half.name,...Object.fromEntries(Object.entries(TPJ_C.chocolate.treats).map(([k,v])=>['treat:'+k,v.name]))};
  return {settings:{businessName:'The Pastry Junkie LLC',supportEmail:'baked@thepastryjunkie.com',phone:'(682) 373-8842',registrationId:'',ownerEmail:'orders@thepastryjunkie.com',acceptShop:true,acceptCake:true,shopLeadHours:72,defaultTaxBps:0,defaultContains:[],defaultAllergenInfo:''},prices,names,flavors:clone(TPJ_C.flavors),descriptions:Object.fromEntries(Object.entries(TPJ_C.categories).map(([k,v])=>[k,v.description])),disabled:[],blockedDates:[],dateRules:[],customProducts:{},extraFlavors:{},removed:[],profiles:{},discountCodes:[]};
 }
 async function load(e){const row=await get(e,'SELECT * FROM tpj_business_config WHERE id=1');if(row)return {version:row.version,config:JSON.parse(row.config_json)};const config=defaults(),legacy=await tpjSetting(e,'availability',{});config.disabled=Array.isArray(legacy.disabled)?legacy.disabled:[];config.blockedDates=Array.isArray(legacy.blockedDates)?legacy.blockedDates:[];return {version:0,config};}
 function catalog(state){const c=clone(TPJ_C),v=state.config;c.version=state.version+1;c.preorderHours=v.settings.shopLeadHours;c.flavors={...c.flavors,...v.flavors};for(const [key,n]of Object.entries(v.prices)){const [category,size]=key.split(':');if(category==='half')c.half.prices[size]=n;else if(category==='treat')c.chocolate.treats[size].price=n;else c.categories[category].prices[size]=n;}c.ownerDescriptions={};for(const [k,d]of Object.entries(v.descriptions)){if(d!==TPJ_C.categories[k].description)c.ownerDescriptions[k]=d;c.categories[k].description=d;}for(const [k,n]of Object.entries(v.names||{})){const [kind,id]=k.split(':');if(kind==='category'&&id==='chocolate')c.chocolate.name=n;else if(kind==='category')c.categories[id].name=n;else if(kind==='treat')c.chocolate.treats[id].name=n;else c.half.name=n;}return ownerMenuTools.apply(c,v);}
 async function publicConfig(e){const state=await load(e),c=state.config,accepting=await tpjAccepting(e);return {version:state.version,catalog:catalog(state),settings:c.settings,disabled:tpjExpandHiddenCategories(c),blockedDates:c.blockedDates,dateRules:c.dateRules||[],profiles:c.profiles,acceptShop:accepting&&c.settings.acceptShop,acceptCake:accepting&&c.settings.acceptCake,allergens,notice,safe};}
 function validate(body){
  const d=defaults(),v=body.config;if(!v||typeof v!=='object')fail('Missing menu settings.');
  const s=v.settings||{};d.settings={...d.settings,businessName:text(s.businessName,150),supportEmail:'baked@thepastryjunkie.com',phone:text(s.phone,40),registrationId:text(s.registrationId||'',100),ownerEmail:'orders@thepastryjunkie.com',acceptShop:s.acceptShop===true,acceptCake:s.acceptCake===true,shopLeadHours:integer(s.shopLeadHours,72,720),defaultTaxBps:integer(s.defaultTaxBps,0,825)};
  if(!Array.isArray(s.defaultContains||[])||!(s.defaultContains||[]).every(x=>allergens.includes(x)))fail('Select valid standard allergens.');
  d.settings.defaultContains=[...new Set(s.defaultContains||[])];d.settings.defaultAllergenInfo=text(s.defaultAllergenInfo||'',1500);
  if(!d.settings.businessName||d.settings.phone.replace(/\D/g,'').length!==10)fail('Enter the business name and ten-digit phone number.');
  for(const key of Object.keys(d.prices))d.prices[key]=integer(v.prices?.[key],1,5000000);
  for(const key of Object.keys(d.flavors))d.flavors[key]=text(v.flavors?.[key],100)||fail('Flavor names cannot be blank.');
  for(const key of Object.keys(d.names))d.names[key]=text(v.names?.[key]||d.names[key],150)||fail('Product names cannot be blank.');
  for(const key of Object.keys(d.descriptions))d.descriptions[key]=text(v.descriptions?.[key],1500);
  const proposed=ownerMenuTools.validate(v,d);const validTargets=new Set(TPJ_M.withCatalog(ownerMenuTools.apply(clone(TPJ_C),proposed)).availabilityTargets().map(x=>x[0]));
  if(!Array.isArray(v.disabled)||v.disabled.length>500||!v.disabled.every(k=>validTargets.has(k)))fail('An availability setting is invalid.');d.disabled=[...new Set(v.disabled)];
  if(!Array.isArray(v.blockedDates)||v.blockedDates.length>730||!v.blockedDates.every(k=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&Number.isFinite(Date.parse(k+'T12:00:00Z'))&&new Date(k+'T12:00:00Z').toISOString().slice(0,10)===k))fail('A blocked date is invalid.');d.blockedDates=[...new Set(v.blockedDates)].sort();
  const allowed=new Set([...validTargets].filter(k=>/^(product|treat|base|topping|custom):/.test(k)));
  for(const [key,p]of Object.entries(v.profiles||{})){if(!allowed.has(key)||!p||!Array.isArray(p.contains)||!p.contains.every(x=>allergens.includes(x)))fail('An allergen profile is invalid.');d.profiles[key]={contains:[...new Set(p.contains)],additionalInfo:text(p.additionalInfo||'',2000),refrigerated:p.refrigerated===true,reviewed:p.reviewed===true};}
  Object.assign(d,ownerMenuTools.validate(v,d));
  d.discountCodes=tpjValidateDiscountRules(v.discountCodes);
  if(v.hours!==undefined)d.hours=tpjValidateHours(v.hours);
  return d;
 }
 async function save(e,body){
  const version=integer(body.version,0,1000000000),config=validate(body),created=now();
  const result=await e.DB.batch([
   stmt(e,'INSERT INTO tpj_business_config(id,version,config_json,updated_at) SELECT 1,1,?,? WHERE ?=0 AND NOT EXISTS(SELECT 1 FROM tpj_business_config WHERE id=1) ON CONFLICT(id) DO NOTHING',JSON.stringify(config),created,version),
   stmt(e,'UPDATE tpj_business_config SET version=version+1,config_json=?,updated_at=? WHERE id=1 AND version=? AND ?>0 RETURNING version',JSON.stringify(config),created,version,version)
  ]);
  if(!(result[0].meta?.changes||result[1].results?.length))fail('Settings changed in another window. Reload before saving.',409);
  return tpjJSON({ok:true,...await load(e)});
 }
 function quote(body,manualContext=null){
  const q=body.quote;if(!q||!Array.isArray(q.lines)||!q.lines.length||q.lines.length>100||q.reviewed!==true)fail('Review the itemized quote and product disclosures.');
  let lines=q.lines.map(x=>({labelProduct:x.labelProduct!==false,title:text(x.title,300)||fail('Name each quote item.'),quantity:integer(x.quantity,1,1000),unitCents:integer(x.unitCents,0,5000000),details:Array.isArray(x.details)?x.details.slice(0,30).map(s=>text(s,500)):[]}));
  const deliveryCents=integer(q.deliveryCents,0,5000000),rushFeeCents=integer(body.rushFeeCents,0,5000000),taxRateBps=integer(q.taxRateBps,0,825);
  lines.forEach((line,i)=>{line.totalCents=line.quantity*line.unitCents;line.taxable=q.lines[i].taxable===true;});
  let manualDiscount=null;
  const promotion=manualContext?.order?.source==='cake_builder'?manualContext.order.details?.builderDiscount:null;
  let builderDiscountOmission=null;
  if(promotion){if(promotion.rewardId&&!q.manualDiscount)fail('Apply the reserved loyalty reward in full before issuing this approval.');if(q.manualDiscount){if(q.manualDiscount.code!==promotion.code||q.builderDiscountOmission)fail('Review the saved cake promotion without stacking discounts.');}else{builderDiscountOmission=text(q.builderDiscountOmission||'',500);if(!builderDiscountOmission)fail('Apply the saved cake promotion or enter a reason it cannot be applied to the final quote.');}}else if(q.builderDiscountOmission)fail('This inquiry does not have a saved cake promotion.');
  if(q.manualDiscount!=null){if(!manualContext)fail('Manual discounts are available only on eligible new approvals.');try{const result=tpjManualQuoteDiscount(manualContext.offer,q.manualDiscount,lines,manualContext.order,manualContext.now);lines=result.lines;manualDiscount=result.discount;}catch(error){fail(error.message);}}
  const productsCents=lines.reduce((n,x)=>n+x.quantity*x.unitCents,0);
  let postTaxDiscount=manualDiscount?.afterTax?manualDiscount:null;
  const source=manualContext?.order?.details?.order;
  if(source?.discount?.afterTax){
    if(manualDiscount||!Array.isArray(source.items)||source.items.length!==lines.length||lines.some((l,i)=>l.labelProduct===false||l.title!==source.items[i].title||l.quantity!==source.items[i].quantity||JSON.stringify(l.details)!==JSON.stringify(source.items[i].details||[])))fail('Keep original item names, quantities and selections when approving a saved after-tax discount.');
    if(!Number.isSafeInteger(source.discount.cents)||source.discount.cents<1||source.discount.cents>=productsCents)fail('Approved products must exceed the saved discount.');
    postTaxDiscount={...source.discount};
  }

  const taxableCents=lines.reduce((n,x)=>n+(x.taxable?x.totalCents:0),0)+(q.deliveryTaxable?deliveryCents:0)+(q.rushTaxable?rushFeeCents:0),taxCents=Math.round(taxableCents*taxRateBps/10000),totalCents=productsCents+deliveryCents+rushFeeCents+taxCents-(postTaxDiscount?.cents||0);
  if(!Number.isSafeInteger(totalCents)||totalCents<1||totalCents>5000000||body.totalCents!==totalCents)fail('The itemized quote does not match the approved total.');
  const p=q.disclosure;if(!p||p.reviewed!==true||!Array.isArray(p.contains)||!p.contains.every(x=>allergens.includes(x)))fail('Confirm the actual allergens and storage instructions for this order.');
  return {lines,productsCents,deliveryCents,rushFeeCents,taxRateBps,taxCents,totalCents,...(manualDiscount?{manualDiscount}:{}),...(builderDiscountOmission?{builderDiscountOmission}:{}),...(postTaxDiscount?{postTaxDiscount}:{}),deliveryTaxable:q.deliveryTaxable===true,rushTaxable:q.rushTaxable===true,reviewed:true,disclosure:{contains:[...new Set(p.contains)],additionalInfo:text(p.additionalInfo||'',2000),refrigerated:p.refrigerated===true,reviewed:true,notice,safe:p.refrigerated?safe:''}};
 }
 const stageSQL=`COALESCE(m.manual_stage,CASE WHEN r.status IN ('cancelled','declined') THEN 'canceled' WHEN f.request_id IS NOT NULL OR r.status='completed' THEN 'fulfilled' WHEN EXISTS(SELECT 1 FROM tpj_offers o JOIN tpj_payment_intents i ON i.offer_id=o.id AND i.phase='initial' WHERE o.request_id=r.id AND o.status='SIGNED' AND o.payment_review=0 AND i.status='PAID' AND i.paid_cents>=i.amount_cents) THEN 'confirmed' WHEN EXISTS(SELECT 1 FROM tpj_offers o WHERE o.request_id=r.id AND o.status!='CLOSED') OR r.status IN ('awaiting_customer','awaiting_payment','awaiting_contract','payment_review','cancellation_requested') THEN 'pending' ELSE 'new' END)`;
 const paidSQL=`EXISTS(SELECT 1 FROM tpj_offers o WHERE o.request_id=r.id AND NOT EXISTS(SELECT 1 FROM tpj_order_changes c WHERE c.offer_id=o.id) AND NOT EXISTS(SELECT 1 FROM tpj_order_changes c JOIN tpj_offers a ON a.id=c.offer_id WHERE c.parent_offer_id=o.id AND c.voided_at IS NULL AND a.status!='CLOSED' AND (a.payment_review=1 OR (a.status='OPEN' AND julianday(a.expires_at)>julianday('now')) OR (a.status='SIGNED' AND EXISTS(SELECT 1 FROM tpj_payment_intents x WHERE x.offer_id=a.id AND (x.status!='PAID' OR x.paid_cents<x.amount_cents))))) AND o.status='SIGNED' AND o.payment_review=0 AND (SELECT COALESCE(SUM(i.paid_cents),0) FROM tpj_payment_intents i WHERE i.offer_id=o.id)>=o.total_cents AND NOT EXISTS(SELECT 1 FROM tpj_payment_intents i WHERE i.offer_id=o.id AND (i.status!='PAID' OR i.paid_cents<i.amount_cents)) AND NOT EXISTS(SELECT 1 FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id WHERE i.offer_id=o.id AND a.status='PENDING'))`;
 async function list(e,url){
  const q=(url.searchParams.get('q')||'').slice(0,200),source=url.searchParams.get('source')||'',stage=url.searchParams.get('stage')||'',from=url.searchParams.get('from')||'',to=url.searchParams.get('to')||'',offset=Math.max(0,Math.min(1000000,Number.parseInt(url.searchParams.get('offset')||'0')||0));
  if(source&&!['shop','cake_builder','seasonal'].includes(source)||stage&&!['new','pending','confirmed','fulfilled','canceled'].includes(stage)||[from,to].some(d=>d&&!/^\d{4}-\d{2}-\d{2}$/.test(d)))fail('Invalid order filter.');
  const sql=`SELECT r.*,d.reference,d.footprint,${stageSQL} AS stage,m.archived_at,COALESCE(CASE WHEN m.manual_stage='fulfilled' THEN (SELECT MAX(e.created_at) FROM tpj_request_events e WHERE e.request_id=r.id AND e.event_type='owner_organization_changed' AND json_extract(e.details_json,'$.action')='stage' AND json_extract(e.details_json,'$.value')='fulfilled') END,f.created_at,r.updated_at) AS fulfilled_since,(COALESCE(m.is_test,0) OR EXISTS(SELECT 1 FROM tpj_owner_test_history h WHERE h.request_id=r.id)) AS is_test,CASE WHEN COALESCE(m.seen_version,0)>=r.version THEN 1 ELSE 0 END AS is_read,CASE WHEN EXISTS(SELECT 1 FROM tpj_notifications n WHERE n.request_id=r.id AND n.recipient_type='customer' AND n.state='failed') THEN 1 ELSE 0 END AS failed_email,CASE WHEN EXISTS(SELECT 1 FROM tpj_offers o JOIN tpj_payment_intents i ON i.offer_id=o.id AND i.phase='initial' WHERE o.request_id=r.id AND o.status!='CLOSED' AND julianday(o.expires_at)<=julianday('now') AND i.status!='PAID') THEN 1 ELSE 0 END AS expired_approval,CASE WHEN EXISTS(SELECT 1 FROM tpj_cancellation_requests cr JOIN tpj_offers co ON co.id=cr.offer_id WHERE co.request_id=r.id AND co.status!='CLOSED') THEN 1 ELSE 0 END AS cancellation_attention,CASE WHEN ${paidSQL} THEN 1 ELSE 0 END AS fully_paid,(SELECT MIN(due) FROM (SELECT o.balance_due_date AS due FROM tpj_offers o JOIN tpj_payment_intents i ON i.offer_id=o.id AND i.phase='balance' WHERE o.request_id=r.id AND o.status='SIGNED' AND i.status!='PAID' UNION ALL SELECT c.due_date AS due FROM tpj_order_changes c JOIN tpj_offers o ON o.id=c.offer_id JOIN tpj_payment_intents i ON i.offer_id=o.id WHERE o.request_id=r.id AND c.voided_at IS NULL AND o.status='SIGNED' AND i.status!='PAID')) AS balance_due FROM tpj_requests r LEFT JOIN tpj_display_references d ON d.request_id=r.id LEFT JOIN tpj_fulfillments f ON f.request_id=r.id LEFT JOIN tpj_order_management m ON m.request_id=r.id`;
  const mode=url.searchParams.get('view')||'';const received=mode==='records';
  const channel=tpjOrderChannelCondition("saved",source);
  const condition=" WHERE "+channel.sql+" AND (?='' OR stage=?) AND (?='' OR "+(received?'created_at':'fulfillment_date')+">=?) AND (?='' OR "+(received?'created_at<':'fulfillment_date<=')+"?) AND (?='' OR lower(customer_name||' '||customer_email||' '||customer_phone||' '||COALESCE(reference,'')||' '||id||' '||fulfillment_date||' '||created_at) LIKE ?)";
  const active=url.searchParams.get('active')==='1',attention=url.searchParams.get('attention')==='1';
  const archive=url.searchParams.get('archive')||'',unread=url.searchParams.get('unread')==='1',day=TPJWorkflow.plan.day();
  const records=mode==='orders'?" AND archived_at IS NULL AND stage!='canceled' AND (stage!='fulfilled' OR julianday(fulfilled_since)>julianday('now','-3 days'))":'';
  const archiveFilter=archive==='archived'?' AND archived_at IS NOT NULL':archive==='not_archived'?' AND archived_at IS NULL':'';
  const extra=records+archiveFilter+(unread?' AND is_read=0':'')+" AND (?=0 OR (archived_at IS NULL AND stage NOT IN ('fulfilled','canceled'))) AND (?=0 OR (archived_at IS NULL AND (stage='new' OR status IN ('payment_review','cancellation_requested') OR (balance_due IS NOT NULL AND balance_due<=?) OR cancellation_attention=1 OR failed_email=1 OR expired_approval=1 OR (fulfillment_date<? AND stage NOT IN ('fulfilled','canceled')))))";
  const args=[...channel.args,stage,stage,from,received&&from?new Date(TPJWorkflow.plan.localMS(from,'00:00')).toISOString():from,to,received&&to?new Date(TPJWorkflow.plan.localMS(TPJWorkflow.plan.shiftDay(to,1),'00:00')).toISOString():to,q,'%'+q.toLowerCase()+'%',active?1:0,attention?1:0,day,day];
  const rows=await all(e,'SELECT * FROM ('+sql+') saved'+condition+extra+(received?' ORDER BY created_at DESC,id DESC':' ORDER BY fulfillment_date,created_at,id')+' LIMIT 51 OFFSET ?',...args,offset);
  const counts=await all(e,'SELECT stage,COUNT(*) count FROM ('+sql+') WHERE 1=1'+records+archiveFilter+' GROUP BY stage');
  return tpjJSON({ok:true,orders:rows.slice(0,50).map(r=>({...tpjRecord(r),reference:r.reference,footprint:r.footprint,stage:r.stage,read:!!r.is_read,archivedAt:r.archived_at,isTest:!!r.is_test,attentionReasons:r.archived_at?[]:[r.stage==='new'?'New inquiry':null,r.status==='payment_review'?'Payment review required':null,r.status==='cancellation_requested'||r.cancellation_attention?'Cancellation requested':null,r.balance_due&&r.balance_due<=day?'Balance due / overdue':null,r.failed_email?'Customer email failed':null,r.expired_approval?'Unpaid approval expired':null,r.fulfillment_date<day&&!['fulfilled','canceled'].includes(r.stage)?'Fulfillment date passed; order unfinished':null].filter(Boolean),fullyPaid:!!r.fully_paid,balanceDue:r.balance_due})),nextOffset:rows.length>50?offset+50:null,counts:Object.fromEntries(counts.map(r=>[r.stage,r.count]))});
 }
 async function packet(e,id){
  const row=await get(e,`SELECT r.*,d.reference,d.footprint,${stageSQL} AS stage FROM tpj_requests r LEFT JOIN tpj_display_references d ON d.request_id=r.id LEFT JOIN tpj_fulfillments f ON f.request_id=r.id LEFT JOIN tpj_order_management m ON m.request_id=r.id WHERE r.id=?`,id);if(!row)fail('Order not found.',404);
  const offers=await all(e,"SELECT * FROM tpj_offers WHERE request_id=? ORDER BY CASE WHEN json_extract(snapshot_json,'$.change') IS NOT NULL THEN 1 ELSE 0 END,created_at DESC,id DESC",id);
  for(const o of offers){o.snapshot=JSON.parse(o.snapshot_json);o.terms=JSON.parse(o.terms_json);o.signature=o.signature_json?JSON.parse(o.signature_json):null;o.intents=await all(e,'SELECT phase,amount_cents,paid_cents,status,paid_at FROM tpj_payment_intents WHERE offer_id=?',o.id);o.signingRecord=await get(e,'SELECT evidence_json,evidence_hash,pdf_sha256,drive_file_id,archived_at FROM tpj_signed_records WHERE offer_id=?',o.id);delete o.token_hash;delete o.snapshot_json;delete o.terms_json;delete o.signature_json;}
  const rootOffer=offers.find(o=>!o.snapshot.change&&o.status!=='CLOSED')||offers.find(o=>!o.snapshot.change),orderTotals=rootOffer?await TPJChanges.summary(e,{...rootOffer,snapshot_json:JSON.stringify(rootOffer.snapshot)}):null;
  return {orderTotals,effectiveQuote:orderTotals?.effectiveQuote,management:await TPJOrderManagement.state(e,row),order:{...tpjRecord(row),stage:row.stage,reference:row.reference,footprint:row.footprint},offers,notifications:await all(e,'SELECT event_key,recipient_type,state,attempts,next_attempt_at,sent_at,last_error FROM tpj_notifications WHERE request_id=? ORDER BY created_at',id),fulfillment:await get(e,'SELECT * FROM tpj_fulfillments WHERE request_id=?',id),events:await all(e,'SELECT event_type,details_json,created_at FROM tpj_request_events WHERE request_id=? ORDER BY id',id),files:await all(e,'SELECT role,name,mime_type,private_url FROM tpj_files WHERE request_id=?',id),business:(await load(e)).config.settings,exportedAt:now()};
 }
 async function google(e,data){
  const payload=JSON.stringify(data),timestamp=Date.now(),signature=await tpjHash(timestamp+'\n'+payload,e.GOOGLE_BRIDGE_SECRET),controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
  try{
   let response=await fetch(e.GOOGLE_SCRIPT_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({businessDelivery:1,timestamp,payload,signature}),redirect:'manual',signal:controller.signal});
   if([301,302,303].includes(response.status)){const target=new URL(response.headers.get('Location')||'');if(target.origin!=='https://script.googleusercontent.com')fail('Unexpected document-service redirect.',503);response=await fetch(target.href,{redirect:'manual',signal:controller.signal});}
   const result=await response.json();if(!response.ok||!result.ok)fail(result.message||'The private file could not be saved.',503);return result;
  }finally{clearTimeout(timer);}
 }
 async function fulfill(request,e,id){
  const b=await tpjReadJSON(request),operationKey=String(b.operationKey||'');if(!/^[A-Za-z0-9_-]{16,80}$/.test(operationKey)||b.handedOver!==true)fail('Confirm the actual pickup or delivery.');
  const prior=await get(e,'SELECT * FROM tpj_fulfillments WHERE request_id=?',id);if(prior){const old=JSON.parse(prior.record_json),at=new Date(b.handedOverLocal?TPJWorkflow.plan.localMS(b.handedOverLocal.date,b.handedOverLocal.time):b.handedOverAt);if(!Number.isFinite(at.getTime()))fail('Enter a valid handoff date and time.');if(prior.operation_key!==operationKey||old.recipient!==String(b.recipient||'').trim()||old.method!==b.method||old.productionDate!==b.productionDate||old.notes!==String(b.notes||'').trim()||(old.receipt&&(b.signedCopiesConfirmed!==true||b.customerCopyProvided!==true||old.receipt.businessRepresentative!==String(b.businessRepresentative||'').trim()))||old.handedOverAt!==at.toISOString()||old.photoHash!==(b.photo?await tpjHash(b.photo.base64):null))fail('A different fulfillment record already exists. Add a correction to the order history.',409);return tpjJSON({ok:true,fulfillment:prior});}
  const row=await get(e,`SELECT r.* FROM tpj_requests r WHERE r.id=? AND r.status NOT IN ('cancelled','declined','completed') AND ${paidSQL}`,id);if(!row)fail('Fulfillment requires a fully paid active agreement with no payment review or processing payment.',409);
  if(row.version!==b.version)fail('The order changed. Refresh before recording fulfillment.',409);
  if(!['pickup','delivery'].includes(b.method))fail('Choose pickup or delivery.');
  const at=new Date(b.handedOverLocal?TPJWorkflow.plan.localMS(b.handedOverLocal.date,b.handedOverLocal.time):b.handedOverAt);if(!Number.isFinite(at.getTime())||at.getTime()>Date.now()+300000||at.getTime()<Date.parse(row.created_at)-86400000)fail('Enter the actual handoff date and time.');
  const made=text(b.productionDate||'',10);if(!/^\d{4}-\d{2}-\d{2}$/.test(made)||!Number.isFinite(Date.parse(made+'T12:00:00Z'))||new Date(made+'T12:00:00Z').toISOString().slice(0,10)!==made||made>TPJWorkflow.plan.day(at.getTime()))fail('Enter a valid production date on or before handoff.');
  const recipient=text(b.recipient,150);if(recipient.length<2)fail('Enter who received the order.');
  if(b.signedCopiesConfirmed!==true||b.customerCopyProvided!==true||!b.photo||typeof b.businessRepresentative!=='string'||b.businessRepresentative.trim().length<2)fail('Both receipt copies must be signed, the customer must receive their copy, and a legible photo of the signed business copy is required.');
  const businessRepresentative=text(b.businessRepresentative,150);
  let photo=null;if(b.photo){const p=b.photo;if(!['image/jpeg','image/png'].includes(p.mime)||typeof p.base64!=='string'||p.base64.length>450000||!/^[A-Za-z0-9+/]+=*$/.test(p.base64))fail('Use a JPG or PNG image under 330 KB after resizing.');const bytes=Uint8Array.from(atob(p.base64),c=>c.charCodeAt(0));if(p.mime==='image/jpeg'?(bytes[0]!==255||bytes[1]!==216||bytes[2]!==255):bytes.slice(0,8).join(',')!=='137,80,78,71,13,10,26,10')fail('Invalid image file.');photo=await google(e,{action:'fulfillment_photo',requestId:id,operationKey,mime:p.mime,base64:p.base64});if(!/^[A-Za-z0-9_-]{10,200}$/.test(String(photo.fileId||''))||photo.url!=='https://drive.google.com/file/d/'+photo.fileId+'/view')fail('The document service returned an invalid private photo reference.',503);}
  const record={version:2,receipt:{method:'paper',bothCopiesSigned:true,customerCopyProvided:true,businessRepresentative},requestId:id,operationKey,method:b.method,recipient,productionDate:made,handedOverAt:at.toISOString(),notes:text(b.notes||'',3000),photo:photo?{fileId:photo.fileId,url:photo.url}:null,photoHash:b.photo?await tpjHash(b.photo.base64):null,recordedAt:now()},raw=JSON.stringify(record),hash=await tpjHash(raw);
  const results=await e.DB.batch([
   stmt(e,`UPDATE tpj_requests AS r SET status='completed',version=version+1,updated_at=? WHERE id=? AND version=? AND status NOT IN ('cancelled','declined','completed') AND ${paidSQL} RETURNING id`,record.recordedAt,id,b.version),
   stmt(e,'INSERT INTO tpj_fulfillments(request_id,operation_key,record_json,record_hash,created_at) SELECT ?,?,?,?,? WHERE changes()=1',id,operationKey,raw,hash,record.recordedAt),
   stmt(e,"INSERT INTO tpj_request_events(request_id,event_type,details_json,created_at) SELECT ?,'fulfilled',?,? WHERE changes()=1",id,JSON.stringify({recordHash:hash,recipient,method:b.method}),record.recordedAt),
   stmt(e,"INSERT INTO tpj_order_management(request_id,manual_stage,seen_version,updated_at) SELECT ?,'fulfilled',(SELECT version FROM tpj_requests WHERE id=?),? WHERE changes()=1 ON CONFLICT(request_id) DO UPDATE SET manual_stage='fulfilled',seen_version=excluded.seen_version,updated_at=excluded.updated_at",id,id,record.recordedAt)
  ]);if(!results[0].results?.length)fail('The order changed during fulfillment. Refresh and review the saved record.',409);return tpjJSON({ok:true,fulfillment:record,recordHash:hash});
 }
 async function change(request,e,id,action){
  const b=await tpjReadJSON(request),row=await get(e,'SELECT * FROM tpj_requests WHERE id=?',id);if(!row)fail('Inquiry not found.',404);if(row.version!==b.version)fail('Refresh this inquiry before saving.',409);
  const active=await get(e,"SELECT id FROM tpj_offers WHERE request_id=? AND status!='CLOSED'",id),paid=await get(e,'SELECT i.id FROM tpj_payment_intents i JOIN tpj_offers o ON o.id=i.offer_id WHERE o.request_id=? AND i.paid_cents>0 LIMIT 1',id);
  if(active||paid||row.status==='completed')fail('Use the active order controls. Paid or fulfilled records cannot be restarted as a new quote.',409);
  if(action==='reopen'&&!['cancelled','declined'].includes(row.status))fail('Only a canceled inquiry can be reopened.');
  const reason=action==='decline'?text(b.reason,2000):'Reopened for a new review';if(reason.length<3)fail('Enter the reason to send to the customer.');
  const status=action==='decline'?'cancelled':'reviewing',at=now(),key=crypto.randomUUID();
  const statements=[stmt(e,'UPDATE tpj_requests SET status=?,version=version+1,updated_at=? WHERE id=? AND version=? RETURNING id',status,at,id,b.version),stmt(e,"INSERT INTO tpj_request_events(request_id,event_type,details_json,created_at) SELECT ?,?,?,? WHERE changes()=1",id,action==='decline'?'inquiry_declined':'inquiry_reopened',JSON.stringify({reason}),at)];
  statements.push(stmt(e,"INSERT INTO tpj_order_management(request_id,manual_stage,seen_version,updated_at) SELECT ?,?,(SELECT version FROM tpj_requests WHERE id=?),? WHERE EXISTS(SELECT 1 FROM tpj_request_events WHERE request_id=? AND created_at=? AND event_type=?) ON CONFLICT(request_id) DO UPDATE SET manual_stage=excluded.manual_stage,seen_version=excluded.seen_version,updated_at=excluded.updated_at",id,action==='decline'?'canceled':'new',id,at,id,at,action==='decline'?'inquiry_declined':'inquiry_reopened'));
  if(action==='decline')statements.push(stmt(e,"INSERT INTO tpj_notifications(id,request_id,event_key,recipient_type,payload_json,next_attempt_at,created_at) SELECT ?,?,?,'customer',?,?,? WHERE EXISTS(SELECT 1 FROM tpj_request_events WHERE request_id=? AND event_type='inquiry_declined' AND created_at=?)",key,id,'declined:'+b.version,JSON.stringify({event:'inquiry_declined',requestId:id,customer:{name:row.customer_name,email:row.customer_email},reason}),at,at,id,at));
  const result=await e.DB.batch(statements);if(!result[0].results?.length)fail('The inquiry changed. Refresh before continuing.',409);return tpjJSON({ok:true});
 }
 async function route(request,e){
  const url=new URL(request.url),p=url.pathname;
  if(p==='/api/business/public'){if(request.method!=='GET')fail('Method not allowed.',405);return tpjJSON({ok:true,...await publicConfig(e)});}
  if(!p.startsWith('/api/admin/business/'))return null;
  await tpjAdmin(request,e);
  if(p==='/api/admin/business/config'){if(request.method==='GET'){const state=await load(e);return tpjJSON({ok:true,...state,targets:TPJ_M.withCatalog(catalog(state)).availabilityTargets(),allergens});}if(request.method==='PUT')return save(e,await tpjReadJSON(request));}
  if(p==='/api/admin/business/orders'&&request.method==='GET')return list(e,url);
  const m=p.match(/^\/api\/admin\/business\/orders\/(TPJ-[A-Za-z0-9-]+)\/(packet|fulfill|decline|reopen|correction)$/);
  if(m){if(m[2]==='packet'&&request.method==='GET')return tpjJSON({ok:true,...await packet(e,m[1])});if(request.method==='POST'){if(m[2]==='fulfill')return fulfill(request,e,m[1]);if(['decline','reopen'].includes(m[2]))return change(request,e,m[1],m[2]);if(m[2]==='correction'){const b=await tpjReadJSON(request),note=text(b.note,3000);if(note.length<3)fail('Enter the correction to preserve in the order history.');const at=now(),result=await e.DB.batch([stmt(e,'UPDATE tpj_requests SET version=version+1,updated_at=? WHERE id=? AND version=? RETURNING id',at,m[1],b.version),stmt(e,"INSERT INTO tpj_request_events(request_id,event_type,details_json,created_at) SELECT ?,'record_correction',?,? WHERE changes()=1",m[1],JSON.stringify({note}),at)]);if(!result[0].results?.length)fail('The order changed. Refresh before adding a correction.',409);return tpjJSON({ok:true});}}}
  fail('Action not found.',404);
 }
 return {route,load,catalog,publicConfig,quote,allergens,notice,safe,paidSQL};
})();

/* Versioned owner menu additions and scoped date rules. */
const TPJMenuTools=(()=>{
 const groups=['cupcakes','jars','apples','cakes','chocolate'];
 const validDay=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+'T12:00:00Z'))&&new Date(d+'T12:00:00Z').toISOString().slice(0,10)===d;
 const bad=m=>{throw tpjError(m);};
 const str=(v,max=300)=>typeof v==='string'&&v.trim().length<=max?v.trim():bad('A menu text field is invalid.');
 const image=v=>{const s=str(v||'',500);if(s&&!/^(?:\/?images\/|\.\.\/images\/|https:\/\/www\.thepastryjunkie\.com\/images\/)[A-Za-z0-9_./% -]+$/.test(s))bad('Use an image path from your website images folder.');return s;};
 const id=v=>/^[a-z][a-z0-9_-]{1,60}$/.test(v)&&!['__proto__','constructor','prototype'].includes(v);
 function validate(input,base){
  const out={customProducts:{},extraFlavors:{},removed:[],dateRules:[]};
  for(const [key,p]of Object.entries(input.customProducts||{})){if(!id(key)||!p||!groups.includes(p.category)||!Number.isSafeInteger(p.price)||p.price<1||p.price>5000000)bad('A new product needs a category and valid price.');out.customProducts[key]={name:str(p.name,150)||bad('Name the product.'),description:str(p.description||'',1500),category:p.category,price:p.price,image:image(p.image)};}
  if(Object.keys(out.customProducts).length>200)bad('Keep the custom menu under 200 products.');
  for(const [key,p]of Object.entries(input.extraFlavors||{})){if(!id(key)||Object.hasOwn(TPJ_C.flavors,key)||!p||!Array.isArray(p.categories)||!p.categories.length||!p.categories.every(k=>groups.includes(k)&&k!=='chocolate'))bad('A new flavor needs a unique ID and supported category.');out.extraFlavors[key]={name:str(p.name,100)||bad('Name the flavor.'),categories:[...new Set(p.categories)],image:image(p.image)};}
  if(Object.keys(out.extraFlavors).length>100)bad('Keep the added flavor list under 100.');
  const targets=new Set(TPJ_M.availabilityTargets().map(x=>x[0]));for(const k of Object.keys(out.extraFlavors)){targets.add('flavor:'+k);for(const g of out.extraFlavors[k].categories)targets.add('product:'+g+':'+k);}for(const k of Object.keys(out.customProducts))targets.add('custom:'+k);
  if(!Array.isArray(input.removed||[])||!(input.removed||[]).every(k=>targets.has(k)))bad('A removed menu item is invalid.');out.removed=[...new Set(input.removed||[])];
  if(!Array.isArray(input.dateRules||[])||(input.dateRules||[]).length>730)bad('Use up to 730 calendar dates.');const dates=new Set();
  for(const v of input.dateRules||[]){if(!validDay(v.date)||dates.has(v.date)||!Array.isArray(v.windows)||v.windows.length>30)bad('A calendar date or time range is invalid.');dates.add(v.date);const windows=v.windows.map(w=>{if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(w.start)||!/^([01]\d|2[0-3]):[0-5]\d$|^24:00$/.test(w.end)||w.start>=w.end)bad('Enter a same-day start and end time; end must be later.');return {start:w.start,end:w.end};});out.dateRules.push({date:v.date,windows});}
  return out;
 }
 function apply(c,config){
  c.customProducts=config.customProducts||{};c.ownerExtraFlavors=config.extraFlavors||{};
  for(const [id,p]of Object.entries(config.extraFlavors||{})){c.flavors[id]=p.name;if(p.image){c.newCakeAssets[id]=p.image;}for(const g of p.categories)if(!c.categories[g].flavors.includes(id))c.categories[g].flavors.push(id);}
  c.removed=config.removed||[];return c;
 }
 function blocked(availability,date,time){
  if((availability.blockedDates||[]).includes(date))return true;
  const r=(availability.dateRules||[]).find(r=>r.date===date);
  return !!r?.windows?.some(w=>time ? time>=w.start&&time<w.end : w.start==='00:00'&&w.end==='24:00');
 }

 return {validate,apply,blocked,groups};
})();

/* Owner organization is separate from verified payments and fulfillment evidence. */
const TPJOrderManagement=(()=>{
 const stages=['new','pending','confirmed','fulfilled','canceled'];
 const at=()=>new Date().toISOString(),sql=(e,s,...args)=>e.DB.prepare(s).bind(...args),get=(e,s,...a)=>sql(e,s,...a).first(),all=async(e,s,...a)=>(await sql(e,s,...a).all()).results;
 const fail=(s,n=422)=>{throw tpjError(s,n);};
 async function state(e,row){const m=await get(e,'SELECT * FROM tpj_order_management WHERE request_id=?',row.id);const historical=await get(e,'SELECT 1 FROM tpj_owner_test_history WHERE request_id=?',row.id);return {manualStage:m?.manual_stage||null,read:(m?.seen_version||0)>=row.version,archivedAt:m?.archived_at||null,isTest:!!historical||m?.is_test===1,purging:m?.purging===1};}
 async function guard(e,id){if((await get(e,'SELECT purging FROM tpj_order_management WHERE request_id=?',id))?.purging)fail('This order is being removed. Its links and payments are disabled.',410);}
 async function google(e,payload){const timestamp=Date.now(),raw=JSON.stringify(payload),signature=await tpjHash(timestamp+'\n'+raw,e.GOOGLE_BRIDGE_SECRET),controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);try{let r=await fetch(e.GOOGLE_SCRIPT_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({businessDelivery:1,timestamp,payload:raw,signature}),redirect:'manual',signal:controller.signal});if([301,302,303].includes(r.status)){const u=new URL(r.headers.get('Location')||'');if(u.origin!=='https://script.googleusercontent.com')fail('Unexpected archive-service redirect.',503);r=await fetch(u.href,{redirect:'manual',signal:controller.signal});}const result=await r.json();if(!r.ok||!result.ok)fail('File cleanup did not finish. Retry deletion; the order remains locked.',503);return result;}finally{clearTimeout(timer);}}
 async function route(request,e){
  const p=new URL(request.url).pathname,m=p.match(/^\/api\/admin\/business\/orders\/(TPJ-[a-f0-9-]{36})\/(manage|purge)$/i);if(!m)return null;await tpjAdmin(request,e);if(request.method!=='POST')fail('Method not allowed.',405);
  const id=m[1],b=await tpjReadJSON(request),row=await get(e,'SELECT * FROM tpj_requests WHERE id=?',id);if(!row)fail('Order not found.',404);
  await sql(e,'INSERT OR IGNORE INTO tpj_order_management(request_id,updated_at) VALUES(?,?)',id,at()).run();
  if(m[2]==='purge')return purge(e,row,b);
  await guard(e,id);
  if(b.action==='read'||b.action==='unread'){if(!Number.isSafeInteger(b.version)||b.version<1)fail('Reload the order first.');await sql(e,'UPDATE tpj_order_management SET seen_version=?,updated_at=? WHERE request_id=?',b.action==='read'?Math.min(row.version,b.version):0,at(),id).run();return tpjJSON({ok:true});}
  if(row.version!==b.version)fail('The order changed. Reload before changing its organization.',409);
  let column,value;
  if(b.action==='stage'){if(b.stage!==null&&!stages.includes(b.stage))fail('Choose an order stage.');column='manual_stage';value=b.stage;}
  else if(b.action==='archive'||b.action==='restore'){column='archived_at';value=b.action==='archive'?at():null;}
  else if(b.action==='test'){
   if(String(e.SQUARE_ENVIRONMENT).trim()!=='sandbox'||await get(e,"SELECT id FROM tpj_offers WHERE request_id=? AND environment!='sandbox' LIMIT 1",id))fail('Only Sandbox records can be marked as tests.',409);column='is_test';value=b.isTest===true?1:0;
  }else fail('Unknown organization action.');
  const results=await e.DB.batch([sql(e,'UPDATE tpj_requests SET version=version+1,updated_at=? WHERE id=? AND version=? RETURNING id',at(),id,b.version),sql(e,'UPDATE tpj_order_management SET '+column+'=?,updated_at=? WHERE request_id=? AND changes()=1',value,at(),id),sql(e,"INSERT INTO tpj_request_events(request_id,event_type,details_json,created_at) SELECT ?,'owner_organization_changed',?,? WHERE changes()=1",id,JSON.stringify({action:b.action,value}),at())]);if(!results[0].results?.length)fail('The order changed; reload first.',409);return tpjJSON({ok:true});
 }
 async function purge(e,row,b){
  const id=row.id,m=await get(e,'SELECT * FROM tpj_order_management WHERE request_id=?',id),reference=(await get(e,'SELECT reference FROM tpj_display_references WHERE request_id=?',id))?.reference||id;
  if(b.confirmed!==true)fail('Confirm deletion of this order.',409);
  if(await get(e,"SELECT a.id FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id JOIN tpj_offers o ON o.id=i.offer_id WHERE o.request_id=? AND a.status='PENDING' LIMIT 1",id))fail('A payment is processing. Refresh its status before deleting this order.',409);
  if(await get(e,"SELECT id FROM tpj_notifications WHERE request_id=? AND state='processing' AND lease_until>? LIMIT 1",id,at()))fail('An email is being sent. Retry deletion shortly.',409);
  const lease=await e.DB.batch([sql(e,"UPDATE tpj_order_management SET purging=1,updated_at=? WHERE request_id=? AND EXISTS(SELECT 1 FROM tpj_requests WHERE id=? AND version=?) AND NOT EXISTS(SELECT 1 FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id JOIN tpj_offers o ON o.id=i.offer_id WHERE o.request_id=tpj_order_management.request_id AND a.status='PENDING') AND NOT EXISTS(SELECT 1 FROM tpj_notifications n WHERE n.request_id=tpj_order_management.request_id AND n.state='processing' AND n.lease_until>?) RETURNING request_id",at(),id,id,b.version,at()),sql(e,"UPDATE tpj_notifications SET state='failed',last_error='Order deletion in progress',lease_until=NULL WHERE request_id=? AND changes()>0",id)]);if(!lease[0].results?.length)fail('Reload the order before deleting it.',409);
  const offers=await all(e,'SELECT id FROM tpj_offers WHERE request_id=?',id),jobs=await all(e,'SELECT id FROM tpj_notifications WHERE request_id=?',id),challenges=await all(e,'SELECT c.id FROM tpj_signing_challenges c JOIN tpj_offers o ON o.id=c.offer_id WHERE o.request_id=?',id),files=await all(e,'SELECT drive_file_id FROM tpj_files WHERE request_id=?',id),fulfillment=await get(e,'SELECT record_json FROM tpj_fulfillments WHERE request_id=?',id);
  const fileIds=files.map(x=>x.drive_file_id).filter(Boolean);if(fulfillment){const f=JSON.parse(fulfillment.record_json);if(f.photo?.fileId)fileIds.push(f.photo.fileId);}
  const artifactCount=offers.length+fileIds.length+jobs.length+challenges.length;
  if(artifactCount)await google(e,{action:'purge_order_records',authorizedDeletion:true,requestId:id,offerIds:offers.map(x=>x.id),jobIds:jobs.map(x=>x.id),challengeIds:challenges.map(x=>x.id),fileIds});
  const queries=[sql(e,'INSERT OR REPLACE INTO tpj_test_purge_guard(request_id,expires_at) VALUES(?,?)',id,Math.floor(Date.now()/1000)+60)];
  queries.push(sql(e,'INSERT OR IGNORE INTO tpj_deleted_submissions(source,submission_key,deleted_at) SELECT source,submission_key,? FROM tpj_submission_keys WHERE request_id=?',at(),id));
  const offerWhere='SELECT id FROM tpj_offers WHERE request_id=?',intentWhere='SELECT i.id FROM tpj_payment_intents i JOIN tpj_offers o ON o.id=i.offer_id WHERE o.request_id=?',attemptWhere='SELECT a.id FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id JOIN tpj_offers o ON o.id=i.offer_id WHERE o.request_id=?';
  for(const [table,where]of [['tpj_payment_disputes','attempt_id IN ('+attemptWhere+')'],['tpj_payment_attempts','intent_id IN ('+intentWhere+')'],['tpj_payment_intents','offer_id IN ('+offerWhere+')'],['tpj_signing_challenges','offer_id IN ('+offerWhere+')'],['tpj_signed_records','offer_id IN ('+offerWhere+')'],['tpj_cancellation_requests','offer_id IN ('+offerWhere+')'],['tpj_credit_uses','credit_id IN (SELECT id FROM tpj_store_credits WHERE request_id=?)'],['tpj_store_credits','request_id=?'],['tpj_order_changes','offer_id IN ('+offerWhere+')'],['tpj_offers','request_id=?'],['tpj_fulfillments','request_id=?'],['tpj_files','request_id=?'],['tpj_notifications','request_id=?'],['tpj_submission_keys','request_id=?'],['tpj_request_events','request_id=?'],['tpj_display_references','request_id=?'],['tpj_order_management','request_id=?'],['tpj_requests','id=?'],['tpj_test_purge_guard','request_id=?']])queries.push(sql(e,'DELETE FROM '+table+' WHERE '+where,id));
  await e.DB.batch(queries);return tpjJSON({ok:true,deleted:true,externalCopies:'Square history, previously delivered emails and Google Trash are outside the dashboard deletion.'});
 }
 return {route,state,guard};
})();

/* Signed supplemental approvals reuse the existing verified Square payment engine. */
const TPJChanges=(()=>{
 const st=(e,s,...a)=>e.DB.prepare(s).bind(...a),get=(e,s,...a)=>st(e,s,...a).first(),all=async(e,s,...a)=>(await st(e,s,...a).all()).results;
 const now=()=>new Date().toISOString(),fail=(m,s=422)=>{throw tpjError(m,s);},money=n=>'$'+(n/100).toFixed(2);
 const W=()=>TPJWorkflow.internal;
 async function root(e,o){const c=await get(e,'SELECT parent_offer_id FROM tpj_order_changes WHERE offer_id=?',o.id);return c?await W().loadOffer(e,c.parent_offer_id):o;}
 async function summary(e,offer){
  const parent=await root(e,offer),changes=await all(e,'SELECT c.*,o.status,o.signature_json,o.total_cents,o.payment_review,o.expires_at,o.snapshot_json FROM tpj_order_changes c JOIN tpj_offers o ON o.id=c.offer_id WHERE c.parent_offer_id=? ORDER BY c.change_number',parent.id);
  const initial=await get(e,'SELECT COALESCE(SUM(paid_cents),0) total FROM tpj_payment_intents WHERE offer_id=?',parent.id);let added=0,paid=Number(initial.total),pending=false,review=!!parent.payment_review;const details=[];
  for(const c of changes){const intent=await get(e,"SELECT status,paid_cents,paid_at FROM tpj_payment_intents WHERE offer_id=? AND phase='initial'",c.offer_id),accepted=!!c.signature_json&&!c.voided_at;
   if(accepted)added+=c.total_cents;paid+=Number(intent?.paid_cents||0);if(c.status!=='CLOSED'&&(c.status==='SIGNED'&&intent?.status!=='PAID'||c.status==='OPEN'&&Date.parse(c.expires_at)>Date.now()))pending=true;if(c.payment_review)review=true;
   const cancellation=await get(e,'SELECT reason,received_at FROM tpj_cancellation_requests WHERE offer_id=?',c.offer_id);details.push({cancellation,id:c.offer_id,number:c.change_number,footprint:c.footprint,description:c.description,amountCents:c.total_cents,dueDate:c.due_date,status:c.voided_at?'VOID':c.status==='OPEN'&&Date.parse(c.expires_at)<=Date.now()?'EXPIRED':c.status,accepted,paidCents:intent?.paid_cents||0,paymentStatus:intent?.status||'READY',paymentReview:!!c.payment_review,orderURL:await W().link(e,{id:c.offer_id}),snapshot:JSON.parse(c.snapshot_json)});
  }
  const base=JSON.parse(parent.snapshot_json),effectiveQuote=structuredClone(base.quote);if(effectiveQuote){for(const c of details.filter(c=>c.accepted)){const q=c.snapshot.quote;effectiveQuote.lines.push(...q.lines);for(const key of ['productsCents','deliveryCents','rushFeeCents','taxCents','totalCents'])effectiveQuote[key]+=q[key]||0;effectiveQuote.disclosure.contains=[...new Set([...effectiveQuote.disclosure.contains,...q.disclosure.contains])];effectiveQuote.disclosure.refrigerated||=q.disclosure.refrigerated;if(q.disclosure.safe)effectiveQuote.disclosure.safe=q.disclosure.safe;if(q.disclosure.additionalInfo&&!effectiveQuote.disclosure.additionalInfo?.includes(q.disclosure.additionalInfo))effectiveQuote.disclosure.additionalInfo=[effectiveQuote.disclosure.additionalInfo,q.disclosure.additionalInfo].filter(Boolean).join('\n');}}
  return {rootOfferId:parent.id,rootURL:await W().link(e,parent),originalTotalCents:parent.total_cents,additionalCents:added,revisedTotalCents:parent.total_cents+added,paidTotalCents:paid,outstandingCents:Math.max(0,parent.total_cents+added-paid),changes:details,pendingChanges:pending,paymentReview:review,effectiveQuote};
 }
 async function route(request,e){const p=new URL(request.url).pathname,m=p.match(/^\/api\/admin\/business\/orders\/(TPJ-[a-f0-9-]{36})\/changes(?:\/([A-Za-z0-9_-]+)\/void)?$/i);if(!m)return null;await tpjAdmin(request,e);const row=await get(e,'SELECT * FROM tpj_requests WHERE id=?',m[1]);if(!row)fail('Order not found.',404);await TPJOrderManagement.guard(e,row.id);if(request.method==='GET'&&!m[2]){const parent=await get(e,'SELECT o.* FROM tpj_offers o WHERE o.request_id=? AND NOT EXISTS(SELECT 1 FROM tpj_order_changes c WHERE c.offer_id=o.id) ORDER BY o.created_at DESC LIMIT 1',row.id);return tpjJSON({ok:true,summary:parent?await summary(e,parent):null});}if(request.method!=='POST')fail('Method not allowed.',405);if(m[2]){const child=await W().loadOffer(e,m[2]);if(child.request_id!==row.id)fail('Change not found.',404);return close(request,e,child);}return create(request,e,row);}
 async function create(request,e,row){
  W().enabled(e);const b=await tpjReadJSON(request);if(!/^[a-f0-9-]{36}$/i.test(b.operationKey||'')||typeof b.description!=='string'||b.description.trim().length<3||b.description.length>5000||b.authorized!==true||typeof b.businessSigner!=='string'||b.businessSigner.trim().length<2||b.businessSigner.length>150)fail('Describe the agreed changes and authorize your business signature.');
  const q=TPJBusiness.quote(b),prior=await get(e,'SELECT o.*,c.description FROM tpj_offers o JOIN tpj_order_changes c ON c.offer_id=o.id WHERE o.id=?',b.operationKey);
  if(prior){if(prior.request_id!==row.id||prior.description!==b.description.trim()||JSON.stringify(JSON.parse(prior.snapshot_json).quote)!==JSON.stringify(q))fail('This change reference belongs to different details.',409);return tpjJSON({ok:true,offer:await W().view(e,prior,true)});}
  if(row.version!==b.version)fail('The order changed. Reload before issuing a change.',409);
  const parent=await get(e,"SELECT o.* FROM tpj_offers o WHERE o.request_id=? AND o.status='SIGNED' AND NOT EXISTS(SELECT 1 FROM tpj_order_changes c WHERE c.offer_id=o.id) ORDER BY o.created_at DESC LIMIT 1",row.id);
  if(!parent||parent.payment_review||parent.environment!==String(e.SQUARE_ENVIRONMENT).trim()||['cancelled','declined','completed'].includes(row.status)||Date.parse(parent.fulfillment_at)<=Date.now())fail('Additional charges require an active signed order before handoff, with no payment review.',409);
  const first=await get(e,"SELECT status FROM tpj_payment_intents WHERE offer_id=? AND phase='initial'",parent.id);if(first?.status!=='PAID')fail('Verify the original deposit or full payment before requesting an additional charge.',409);
  const totals=await summary(e,parent);if(totals.paymentReview)fail('Resolve payment review before requesting another change.',409);if(totals.changes.some(c=>['OPEN','EXPIRED'].includes(c.status)))fail('Close or resolve the existing proposed change before issuing another.',409);if(totals.revisedTotalCents+q.totalCents>5000000)fail('The revised order total exceeds the supported limit.');
  const original=JSON.parse(parent.snapshot_json);tpjTexasFulfillment(original.fulfillment);const day=TPJWorkflow.plan.day(),due=original.source==='cake_builder'&&parent.balance_due_date&&parent.balance_due_date>day?parent.balance_due_date:day;
  const expires=Math.min(Date.parse(parent.fulfillment_at),due>day?TPJWorkflow.plan.localMS(due,'23:59'):Date.now()+86400000);if(expires<=Date.now()+60000)fail('The fulfillment deadline is too close for another online approval.');
  const created=now(),token=await tpjHash('TPJ-WORKFLOW-LINK:'+b.operationKey,e.GOOGLE_BRIDGE_SECRET),number=(await get(e,'SELECT COALESCE(MAX(change_number),0)+1 n FROM tpj_order_changes WHERE parent_offer_id=?',parent.id)).n;
  const seq=(await get(e,"SELECT sequence FROM tpj_display_counters WHERE scope='footprint'")).sequence+1,parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()),f=k=>parts.find(x=>x.type===k).value,footprint='TPJ'+f('year')+f('day')+f('month')+String(seq).padStart(2,'0');
  const rootRef=(await get(e,'SELECT reference FROM tpj_display_references WHERE request_id=?',row.id))?.reference||row.id;
  const change={parentOfferId:parent.id,reference:rootRef+'-C'+String(number).padStart(2,'0'),number,footprint,description:b.description.trim(),dueDate:due,originalTotalCents:parent.total_cents,previousApprovedTotalCents:totals.revisedTotalCents,revisedTotalCents:totals.revisedTotalCents+q.totalCents,paidAtIssueCents:totals.paidTotalCents,originalAgreementHash:await tpjHash(parent.terms_json)};
  const terms={version:'1',title:'Order Change Agreement',sections:[{title:'Changes and additional charges',text:'This amendment supplements the original agreement for '+rootRef+'. Approved changes: '+change.description+' Additional charge: '+money(q.totalCents)+'. Revised order total if accepted: '+money(change.revisedTotalCents)+'. Previously received payments remain credited. '+(due>day?'This additional cake payment is due '+due+', on the original final balance deadline.':'The additional payment is due upon approval and before pickup or delivery.')+' The original payment schedule and other terms remain in effect except as expressly changed here. No card will be charged automatically. The customer must accept this amendment and initiate its payment. Unaccepted changes do not amend the original order.'}],initialSectionIndexes:[]};
  const snapshot={business:original.business,businessAcceptance:{name:b.businessSigner.trim(),consent:true,signedAt:created},source:original.source,customer:original.customer,fulfillment:original.fulfillment,items:q.lines,quote:q,change,inquirySummary:{},approvedDescription:change.description};
  const o={id:b.operationKey,request_id:row.id,environment:parent.environment,status:'OPEN',token_hash:await tpjHash(token),total_cents:q.totalCents,initial_cents:q.totalCents,rush_fee_cents:b.rushFeeCents,fulfillment_date:parent.fulfillment_date,fulfillment_time:parent.fulfillment_time,fulfillment_at:parent.fulfillment_at,balance_due_date:null,contract_required:0,terms_json:JSON.stringify(terms),snapshot_json:JSON.stringify(snapshot),expires_at:new Date(expires).toISOString(),created_at:created,updated_at:created},keys=Object.keys(o);
  await e.DB.batch([
   st(e,'UPDATE tpj_requests SET version=CASE WHEN version=? THEN version+1 ELSE NULL END,updated_at=? WHERE id=?',b.version,created,row.id),
   st(e,"UPDATE tpj_display_counters SET sequence=CASE WHEN sequence=? THEN sequence+1 ELSE NULL END WHERE scope='footprint'",seq-1),
   st(e,'INSERT INTO tpj_offers('+keys.join(',')+') VALUES('+keys.map(()=>'?').join(',')+')',...Object.values(o)),
   st(e,'INSERT INTO tpj_order_changes(offer_id,parent_offer_id,change_number,footprint,description,due_date,created_at) VALUES(?,?,?,?,?,?,?)',o.id,parent.id,number,footprint,change.description,due,created),
   st(e,"INSERT INTO tpj_payment_intents(id,offer_id,phase,amount_cents,created_at,updated_at) VALUES(?,?,'initial',?,?,?)",crypto.randomUUID(),o.id,q.totalCents,created,created),
   // Additional charges describe a delta, not the original cake or menu quantity.
   // Never reuse the parent recipe: record a separate owner review instead.
   st(e,"INSERT INTO tpj_paid_inventory(offer_id,request_id,lines_json,state,reason,updated_at) SELECT ?,?,'[]','unmapped','Review incremental stock for this change only; do not repeat the original order usage.',? WHERE ?='production' AND NOT EXISTS(SELECT 1 FROM tpj_owner_test_history WHERE request_id=?) AND NOT EXISTS(SELECT 1 FROM tpj_order_management WHERE request_id=? AND is_test=1)",o.id,row.id,created,o.environment,row.id,row.id),
   W().audit(e,row.id,'change_approval_issued',{offerId:o.id,parentOfferId:parent.id,amountCents:o.total_cents,dueDate:due}),
   ...await W().mail(e,o,o.id+':offer','Review your order changes',change.description+' Additional amount: '+money(q.totalCents)+'. '+(due>day?'Payment is due '+due+'.':'Payment is due upon approval, before handoff.')+' Your original payments remain credited.')
  ]);return tpjJSON({ok:true,offer:await W().view(e,o,true)});
 }
 function acceptQueries(e,o,signed){
  const c=JSON.parse(o.snapshot_json).change;if(!c)return [st(e,"UPDATE tpj_requests SET approval_json=?,approved_total_cents=?,status='awaiting_payment',version=version+1,updated_at=? WHERE id=? AND EXISTS(SELECT 1 FROM tpj_offers WHERE id=? AND signature_json=?)",JSON.stringify({stage:'accepted',offerId:o.id}),o.total_cents,now(),o.request_id,o.id,JSON.stringify(signed))];
  return [st(e,"UPDATE tpj_requests SET approved_total_cents=(SELECT p.total_cents+COALESCE((SELECT SUM(a.total_cents) FROM tpj_order_changes c JOIN tpj_offers a ON a.id=c.offer_id WHERE c.parent_offer_id=p.id AND c.voided_at IS NULL AND a.signature_json IS NOT NULL),0) FROM tpj_offers p WHERE p.id=?),version=version+1,updated_at=? WHERE id=?",c.parentOfferId,now(),o.request_id)];
 }
 async function close(request,e,o){
  const b=await tpjReadJSON(request),c=await get(e,'SELECT * FROM tpj_order_changes WHERE offer_id=?',o.id);if(!c)fail('Change not found.',404);if(b.acknowledged!==true||typeof b.reason!=='string'||b.reason.trim().length<3||b.reason.length>2000)fail('Record the written reason for withdrawing this change.');
  if(await get(e,"SELECT a.id FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id WHERE i.offer_id=? AND a.status='PENDING'",o.id))fail('Reconcile the pending change payment first.',409);
  const paid=await get(e,'SELECT COALESCE(SUM(paid_cents),0) total FROM tpj_payment_intents WHERE offer_id=?',o.id);if(paid.total||o.payment_review)fail('A paid or disputed change requires a separately recorded financial resolution. It cannot be erased.',409);
  if(c.voided_at)return tpjJSON({ok:true});const time=now();await e.DB.batch([st(e,"UPDATE tpj_offers SET status='CLOSED',updated_at=? WHERE id=?",time,o.id),st(e,'UPDATE tpj_order_changes SET voided_at=? WHERE offer_id=?',time,o.id),st(e,"UPDATE tpj_requests SET approved_total_cents=(SELECT p.total_cents+COALESCE((SELECT SUM(a.total_cents) FROM tpj_order_changes c JOIN tpj_offers a ON a.id=c.offer_id WHERE c.parent_offer_id=p.id AND c.voided_at IS NULL AND a.signature_json IS NOT NULL),0) FROM tpj_offers p WHERE p.id=?),version=version+1,updated_at=? WHERE id=?",c.parent_offer_id,time,o.request_id),W().audit(e,o.request_id,'change_withdrawn',{offerId:o.id,reason:b.reason.trim()}),...await W().mail(e,o,o.id+':void','Order change withdrawn','This change approval has been withdrawn: '+b.reason.trim()+'. The original order and other accepted changes remain in place. No refund was processed.')]);return tpjJSON({ok:true});
 }
 async function cancelRequest(request,e,o){
  const b=await tpjReadJSON(request),reason=String(b.reason||'').trim();if(reason.length<3||reason.length>2000)fail('Describe the change cancellation request.');if(o.status==='CLOSED')fail('This change approval is already closed.',409);const time=now();await e.DB.batch([st(e,'INSERT OR IGNORE INTO tpj_cancellation_requests(id,offer_id,reason,within_credit_window,received_at) VALUES(?,?,?,0,?)',crypto.randomUUID(),o.id,reason,time),st(e,'UPDATE tpj_requests SET version=version+1,updated_at=? WHERE id=?',time,o.request_id),W().audit(e,o.request_id,'change_cancellation_requested',{offerId:o.id,reason}),...await W().mail(e,o,o.id+':cancel-request','Change cancellation request received','Your request to cancel this change was received for business review. The original order has not been canceled. No refund or store credit has been promised.')]);return tpjJSON({ok:true});
 }
 return {route,summary,root,acceptQueries,close,cancelRequest};
})();


function ownerCatalogModel(catalog){
  const model=TPJ_M.withCatalog(catalog);
  const halfName=(id='half')=>id==='half'?catalog.half.name:catalog.extraHalves?.[id]?.name;
  return {...model,halfName,
    halfAvailable:(id,a)=>Boolean(halfName(id))&&model.enabled(a,'category:cakes')&&model.enabled(a,'product:cakes:'+id),
    productName:(category,id)=>catalog.productPresentation?.['product:'+category+':'+id]?.name||catalog.flavors[id]
  };
}
// Authenticated owner services. Public routes remain in tpjRoute.
// A manual pickup inquiry creates no offer, payment intent, or message.
async function ownerInquiry(request,env){
  if(request.method!=='POST')throw tpjError('Method not allowed.',405);
  const v=await tpjReadJSON(request,16000);
  if(!tpj21UUID(v.operationKey))throw tpjError('Missing request identifier.',422);
  const customer={name:tpj21Text(v.name,150),phone:tpj21Text(v.phone,40),email:tpjCustomerEmail(v.email)};
  if(!/^\d{10}$/.test(customer.phone.replace(/\D/g,'')))throw tpjError('Enter a ten-digit phone number.',422);
  TPJWorkflow.plan.dateMS(v.date);
  if(typeof v.time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(v.time))throw tpjError('Choose a Central pickup time.',422);
  const item={title:tpj21Text(v.title,300),details:[],quantity:tpj21Int(v.quantity,1,1000),unitCents:tpj21Int(v.unitCents,1,5000000)};
  const totalCents=tpj21Int(item.quantity*item.unitCents,1,5000000);
  const order={customer,fulfillment:{method:'pickup',date:v.date,time:v.time},items:[item],subtotalCents:totalCents,totalCents,deliveryCents:0};
  const payload=JSON.stringify({order,orderAttribution:{channels:['manual']}});
  const id='TPJ-'+v.operationKey,stamp=new Date().toISOString(),db=env.DB;
  const fingerprint=await tpjHash('owner-inquiry:'+v.operationKey+':'+payload);
  await db.batch([
    db.prepare("INSERT INTO tpj_requests(id,source,fingerprint,customer_name,customer_email,customer_phone,fulfillment_date,fulfillment_method,payload_json,estimated_total_cents,created_at,updated_at) VALUES(?,'shop',?,?,?,?,?,'pickup',?,?,?,?) ON CONFLICT(id) DO NOTHING")
      .bind(id,fingerprint,customer.name,customer.email,customer.phone,v.date,payload,totalCents,stamp,stamp),
    db.prepare("INSERT INTO tpj_request_events(request_id,event_type,details_json,created_at) SELECT ?,'owner_inquiry_created','{}',? WHERE changes()=1").bind(id,stamp)
  ]);
  const stored=await db.prepare('SELECT fingerprint FROM tpj_requests WHERE id=?').bind(id).first();
  if(stored?.fingerprint!==fingerprint)throw tpjError('This request identifier was already used.',409);
  return tpjJSON({ok:true,id});
}

async function ownerRoute(request,env,pathName){
  if(pathName==='/api/admin/site/inquiries')return ownerInquiry(request,env);
  if(pathName==='/api/admin/site/capabilities'&&request.method==='GET'){
    const installed=await env.DB.prepare("SELECT version FROM tpj_owner_release WHERE version=1").first();
    return tpjJSON({ok:true,version:installed?.version,media:!!env.SITE_MEDIA});
  }
  if(pathName==='/api/admin/site/tickets/check-in')return tpjOwnerAdmission(request,env);
  if(pathName.startsWith('/api/admin/site/events/'))return tpjAdminEvent(request,env,pathName.split('/').pop());
  if(pathName==='/api/admin/site/owner-cash-report' && request.method==='GET'){
    const environment=tpjOwnerEnv(env);
    const rows=await env.DB.prepare(`
      SELECT substr(at,1,7) month, SUM(received) received, SUM(returned) returned FROM (
        SELECT received_at at,amount_cents received,0 returned FROM tpj_independent_cash WHERE environment=?
        UNION ALL SELECT returned_at,0,amount_cents FROM tpj_independent_cash_refunds WHERE environment=?
      ) GROUP BY month ORDER BY month DESC LIMIT 24`).bind(environment,environment).all();
    return tpjJSON({ok:true,environment,rows:rows.results});
  }
  if(pathName==='/api/admin/site/catalog')return ownerCatalog(request,env);
  if (pathName === "/api/admin/site/media") return tpjSiteMediaRoute(request, env);
  if (pathName === "/api/admin/site/studio-library") return tpjStudioLibrary(request, env);
  if (pathName === "/api/admin/site/menu-campaigns") return tpjMenuCampaignRoute(request, env);
  if (pathName === "/api/admin/site/bakery-capacity") return tpjCapacityRoute(request, env, true);
  if (pathName === "/api/admin/site/production-plan") return tpjProductionPlan(request,env);
  if (pathName === "/api/admin/site/menu-sales") return tpjAdminMenuSales(request, env);
  if (pathName === "/api/admin/site/cake-builder/estimate-preview") return tpjBuilderPreviewEstimate(request,env);
  if (pathName === "/api/admin/site/cake-builder") return tpjBuilderPriceRoute(request, env, true);
  if(pathName==="/api/admin/site/gift-discount-approvals")return tpjGiftDiscountApprovals(request,env);
  if (pathName === "/api/admin/site/overview" && ['customers','customer','calendar','verified-sales','home-sales-comparison','home-operations','home-traffic'].includes(new URL(request.url).searchParams.get('section'))) return tpjOwnerOverview(request, env);
  if(pathName==="/api/admin/site/reports/classify")return tpjRecoveryClassify(request,env);
  if(pathName==="/api/admin/site/reports/reconcile")return tpjRecoveryReconcile(request,env);
  if (pathName === "/api/admin/site/customer-notes") return tpjCustomerNotes(request,env);
  if (pathName === "/api/admin/site/loyalty") return tpjOwnerLoyalty(request,env);
  if (pathName === "/api/admin/site/gift-designs") return tpjOwnerGiftDesigns(request,env);
  if (pathName === "/api/admin/site/risk") return tpjOwnerRisk(request,env);
  if (pathName === "/api/admin/site/contracts/independent") return tpjIndependentContracts(request,env);
  if (pathName === "/api/admin/site/contracts") return tpjOwnerContracts(request,env);
  if (pathName === "/api/admin/site/contracts/templates") return tpjOwnerContractTemplates(request,env);
  if (pathName === "/api/admin/site/disputes") return tpjOwnerDisputes(request,env);
  if (pathName === "/api/admin/site/standalone-labels") return tpjStandaloneLabels(request,env);
  if (pathName === "/api/admin/site/order-labels") return tpjOwnerLabels(request,env);
  if (pathName === "/api/admin/site/invoices/inventory") return tpjInvoiceInventory(request,env);
  if (pathName === "/api/admin/site/invoices/issued") return tpjIndependentInvoices(request,env);
  if (pathName === "/api/admin/site/invoices/catalog") return tpjInvoiceCatalog(request,env);
  if (pathName === "/api/admin/site/invoices/drafts") return tpjInvoiceDrafts(request,env);
  if (pathName === "/api/admin/site/invoices/activity") return tpjInvoiceActivityFeed(request,env);
  if (pathName === "/api/admin/site/invoices") return tpjInvoiceRegister(request,env);
  if (pathName === "/api/admin/site/modifiers") return tpjModifiers(request,env);
  if (pathName === "/api/admin/site/inventory") return tpjInventory(request,env);
  if (pathName === "/api/admin/site/owner-recipe-library") return tpjOwnerRecipeLibrary(request,env);
  if (pathName === "/api/admin/site/owner-commerce-meta") return tpjOwnerCommerceMeta(request,env);
  if (pathName === "/api/admin/site/direct-costs") return tpjDirectCostReport(request,env);
  if (pathName === "/api/admin/site/production-time") return tpjProduction(request,env);
  if (pathName === "/api/admin/site/labor") return tpjLaborRecords(request,env);
  if(pathName.startsWith('/api/admin/site/existing-page-design/'))return tpjExistingPageDesign(request,env,pathName.slice('/api/admin/site/existing-page-design/'.length));
  if(pathName==='/api/admin/site/traffic-settings')return tpjTrafficSettings(request,env);
  if(pathName==='/api/admin/site/website-messages')return tpjWebsiteInbox(request,env);
  if (pathName === "/api/admin/site/pages") return tpjAdminPages(request, env);
  if(new URL(request.url).pathname==='/api/admin/business/transactions')return tpjTransactionRegister(request,env);
  if(new URL(request.url).pathname==='/api/admin/business/independent-cash')return tpjIndependentCash(request,env);
  if(new URL(request.url).pathname==='/api/admin/business/payment-breakdown')return tpjPaymentBreakdown(request,env);
  return tpjJSON({ok:false,error:"Unknown owner operation."},404);
}

function tpjFixedOffers(catalog){
  const variants=[];
  for(const [id,p] of Object.entries(catalog.customProducts||{})){
    const category='custom:'+id;
    if(!p.category||p.visible===false||catalog.removed?.includes(category))continue;
    variants.push({key:category+':1',category,section:p.category,packSize:1,size:1,regularCents:p.price,priceCents:p.price,name:[p.name,...(p.variantFamily?.options||[]).map(o=>o.value)].join(' · ')});
  }
  return variants;
}

function tpjSalePriceGroup(catalog, category) {
  if(category.startsWith('custom:')){
    const p=catalog.customProducts?.[category.slice(7)];
    if(!p?.category||p.visible===false)return null;
    return {name:p.name,prices:{1:p.price}};
  }
  return category === "half" ? catalog.half : catalog.categories[category];
}

async function tpjActiveMenuSales(env, catalog, disabled) {
  const now = new Date().toISOString();
  const { results } = await env.DB.prepare(`
    SELECT sale.*, campaign.kind,
      (SELECT value_json FROM tpj_settings WHERE key='campaign-rule:'||campaign.id) AS campaign_rule,
      (SELECT COUNT(DISTINCT c.request_id)+COUNT(*) FILTER (WHERE c.request_id IS NULL)
       FROM tpj_menu_sale_claims c JOIN tpj_menu_sales x ON x.id=c.sale_id WHERE x.campaign_id=campaign.id AND c.state IN ('active','partially_restored')) AS request_count,
      (SELECT COALESCE(SUM((c.packs-c.restored_packs)*x.price_cents),0)
       FROM tpj_menu_sale_claims c JOIN tpj_menu_sales x ON x.id=c.sale_id WHERE x.campaign_id=campaign.id AND c.state IN ('active','partially_restored')) AS requested_cents,
      (SELECT json_extract(value_json,'$.mode') FROM tpj_settings WHERE key='campaign-rule:'||campaign.id) AS promotion_mode, campaign.name AS campaign_name, campaign.image AS campaign_image, campaign.display_category AS campaign_category, campaign.offer_description AS campaign_description,
      CASE WHEN campaign.pack_limit IS NOT NULL THEN campaign.pack_limit - COALESCE((
        SELECT SUM(shared.packs-shared.restored_packs) FROM tpj_menu_sale_claims shared
        JOIN tpj_menu_sales offered ON offered.id = shared.sale_id
        WHERE offered.campaign_id = campaign.id
      ), 0)
      WHEN sale.pack_limit IS NULL THEN NULL
      ELSE sale.pack_limit - COALESCE(SUM(claim.packs-claim.restored_packs), 0) END AS remaining
    FROM tpj_menu_sales sale LEFT JOIN tpj_menu_sale_claims claim ON claim.sale_id = sale.id
    LEFT JOIN tpj_menu_campaigns campaign ON campaign.id = sale.campaign_id
    WHERE sale.closed_at IS NULL AND sale.starts_at <= ? AND sale.ends_at > ?
      AND (sale.campaign_id IS NULL OR campaign.state = 'published')
    GROUP BY sale.id HAVING remaining IS NULL OR remaining > 0
    ORDER BY sale.id
  `).bind(now, now).all();
  disabled ??= (await TPJBusiness.load(env)).config.disabled;
  const hidden = new Set([...(disabled||[]),...(catalog.removed||[])]);
  const categories = new Map(tpjOfferCategories(catalog));
  const sales = [];
  for (const row of results) {
    const caps=JSON.parse(row.campaign_rule||'{}');
    if(caps.orderLimit!=null&&row.request_count>=caps.orderLimit)continue;
    if(caps.valueLimit!=null){
      const affordable=Math.floor((caps.valueLimit-row.requested_cents)/row.price_cents);
      if(affordable<1)continue;
      row.remaining=Math.min(row.remaining??Infinity,affordable);
    }
    const fixed=row.category.startsWith('custom:')?catalog.customProducts?.[row.category.slice(7)]:null;
    if(hidden.has(row.category)||fixed?.preorder&&(TPJ_M.dateKey()<fixed.preorder.start||TPJ_M.dateKey()>fixed.preorder.end))continue;
    const packCategory = fixed?.category||(row.category === "half" ? "cakes" : row.category);
    const displayCategory = (row.campaign_id ? row.campaign_category : row.display_category) || packCategory;
    if (!categories.has(displayCategory) || hidden.has("category:" + displayCategory) ||
        hidden.has("category:" + packCategory)) continue;
    const group = tpjSalePriceGroup(catalog, row.category);
    const regularCents = group?.prices?.[row.pack_size];
    if (!Number.isInteger(regularCents) || (!row.campaign_id && row.price_cents >= regularCents)) continue;
    const promotion=row.campaign_id&&row.promotion_mode&&row.promotion_mode!=='regular';
    if(promotion&&row.price_cents>=regularCents)continue;
    const priceCents = row.campaign_id&&!promotion ? regularCents : row.price_cents;
    if(fixed)fixed.price=priceCents;
    else group.prices[row.pack_size] = priceCents;
    sales.push({
      id: row.id, category: row.category, name: group.name, packSize: row.pack_size,
      regularCents, priceCents, endsAt: row.ends_at, kind: promotion?'sale':row.kind ?? "sale", campaignId: row.campaign_id || null, campaignName: row.campaign_name, offerName: row.campaign_id ? row.campaign_name : row.offer_name, offerDescription: row.campaign_id ? row.campaign_description : row.offer_description, image:row.campaign_id ? row.campaign_image : row.image,
      fulfillmentFrom: row.fulfillment_from, fulfillmentThrough: row.fulfillment_through,
      remaining: row.remaining,perOrder:caps.perOrder??null
    });
  }
  return sales;
}

function tpjOfferCategories(catalog) {
  return Object.entries({...Object.fromEntries(Object.entries(catalog.categories).map(([id,v])=>[id,v.name])),
    chocolate:catalog.chocolate.name,...catalog.menuSections});
}

function tpjOfferCategory(catalog, category) {
  if (category===undefined) return null;
  if (category==='' || new Map(tpjOfferCategories(catalog)).has(category)) return category;
  throw tpjError("Choose a saved display category.");
}

function tpjOfferText(value,max){if(value===undefined)return null;if(typeof value!=='string'||value.trim().length>max||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value))throw tpjError('Check the promotional listing text.');return value.trim();}

async function tpjOfferImage(db, image) {
  if (image === undefined) return null; // Older editing clients preserve the saved selection.
  if (image === "") return "";
  if (typeof image !== "string" || image.length > 512) throw tpjError("Choose an image from the library.");
  const asset = await db.prepare(`SELECT 1 FROM tpj_site_media WHERE archived_at IS NULL
    AND COALESCE(existing_src,'/media/'||id)=?`).bind(image).first();
  if (!asset) throw tpjError("Choose an available image from the library.");
  return image;
}

async function tpjAdminMenuSales(request, env) {
  await tpjAdmin(request, env);
  const db = env.DB;
  if (!db) throw tpjError("Menu sales are unavailable.", 503);
  const catalog = TPJBusiness.catalog(await TPJBusiness.load(env));
  if (request.method === "GET") {
    const { results: sales } = await db.prepare(`
      SELECT sale.*, COALESCE(SUM(claim.packs), 0) AS requested_packs
      FROM tpj_menu_sales sale LEFT JOIN tpj_menu_sale_claims claim ON claim.sale_id = sale.id
      WHERE sale.campaign_id IS NULL GROUP BY sale.id ORDER BY sale.starts_at DESC
    `).all();
    const variants = Object.entries({ ...catalog.categories, half: catalog.half }).flatMap(([category, group]) =>
      Object.entries(group.prices).map(([packSize, regularCents]) =>
        ({ category, packSize: Number(packSize), regularCents, name: group.name })));
    return tpjJSON({ ok: true, categories:tpjOfferCategories(catalog), variants:variants.concat(tpjFixedOffers(catalog)), sales });
  }
  if (request.method !== "POST") throw tpjError("Method not allowed.", 405);
  const input = await tpjReadJSON(request, 12000);
  const now = new Date().toISOString();
  if (input?.action === "close" && typeof input.id === "string") {
    const result = await db.prepare("UPDATE tpj_menu_sales SET closed_at = ?, owner_version = owner_version + 1 WHERE id = ? AND closed_at IS NULL AND campaign_id IS NULL AND (? IS NULL OR owner_version = ?)")
      .bind(now, input.id, input.version ?? null, input.version ?? null).run();
    if (!result.meta.changes) throw tpjError("This sale is already closed or unavailable.", 409);
    return tpjJSON({ ok: true });
  }
  if (["archive", "restore", "delete"].includes(input?.action)) {
    if (typeof input.id !== "string" || !Number.isInteger(input.version)) throw tpjError("Choose a saved sale and revision.");
    let statement;
    if (input.action === "archive") statement = db.prepare(`UPDATE tpj_menu_sales SET archived_at = ?, closed_at = COALESCE(closed_at, ?), owner_version = owner_version + 1 WHERE id = ? AND owner_version = ? AND campaign_id IS NULL AND archived_at IS NULL`).bind(now, now, input.id, input.version);
    else if (input.action === "restore") statement = db.prepare(`UPDATE tpj_menu_sales SET archived_at = NULL, owner_version = owner_version + 1 WHERE id = ? AND owner_version = ? AND campaign_id IS NULL AND archived_at IS NOT NULL`).bind(input.id, input.version);
    else statement = db.prepare(`DELETE FROM tpj_menu_sales WHERE id = ? AND owner_version = ? AND campaign_id IS NULL AND starts_at > ? AND NOT EXISTS (SELECT 1 FROM tpj_menu_sale_claims WHERE sale_id = ?)`).bind(input.id, input.version, now, input.id);
    const result = await statement.run();
    if (!result.meta.changes) throw tpjError("This sale changed or has order history. Reload; archive published sales instead of deleting them.", 409);
    return tpjJSON({ok:true});
  }
  if (!["create", "edit"].includes(input?.action) || typeof input.category !== "string" || !Number.isInteger(input.packSize)) {
    throw tpjError("Choose an existing Menu product and size.");
  }
  const displayCategory=tpjOfferCategory(catalog,input.displayCategory);
    const image=await tpjOfferImage(db,input.image);
  const offerName=tpjOfferText(input.name,100),offerDescription=tpjOfferText(input.description,1500);
  const { category, packSize, priceCents } = input;
  const regularCents = tpjSalePriceGroup(catalog, category)?.prices?.[packSize];
  if (!Number.isInteger(priceCents) || !Number.isInteger(regularCents) || priceCents < 1 || priceCents >= regularCents) {
    throw tpjError("Enter a sale price below the current Menu price.");
  }
  const startsAt = input.startsAt ? tpjPageTimestamp(input.startsAt) : now;
  const endsAt = tpjPageTimestamp(input.endsAt);
  if (endsAt <= startsAt || endsAt <= now) throw tpjError("The sale must end after its start and in the future.");
  const from = input.fulfillmentFrom || null;
  const through = input.fulfillmentThrough || null;
  if (from || through) {
    if (!from || !through || TPJWorkflow.plan.dateMS(from) > TPJWorkflow.plan.dateMS(through)) {
      throw tpjError("Choose both fulfillment dates in order.");
    }
  }
  const packLimit = input.packLimit ?? null;
  if (packLimit !== null && (!Number.isInteger(packLimit) || packLimit < 1 || packLimit > 10000)) {
    throw tpjError("Enter a pack limit between 1 and 10,000.");
  }
  if (input.action === "edit") {
    if (typeof input.id !== "string" || !Number.isInteger(input.version) || startsAt <= now) throw tpjError("Only future, unclaimed sales may be edited. Close active sales instead.", 409);
    try {
      const result = await db.prepare(`UPDATE tpj_menu_sales SET display_category=COALESCE(?,display_category),image=COALESCE(?,image),offer_name=COALESCE(?,offer_name),offer_description=COALESCE(?,offer_description), category=?, pack_size=?, price_cents=?, starts_at=?, ends_at=?, fulfillment_from=?, fulfillment_through=?, pack_limit=?, owner_version=owner_version+1 WHERE id=? AND owner_version=? AND campaign_id IS NULL AND closed_at IS NULL AND archived_at IS NULL AND starts_at>? AND NOT EXISTS (SELECT 1 FROM tpj_menu_sale_claims WHERE sale_id=?)`).bind(displayCategory,image,offerName,offerDescription,category,packSize,priceCents,startsAt,endsAt,from,through,packLimit,input.id,input.version,now,input.id).run();
      if (!result.meta.changes) throw tpjError("This sale has started, changed or has order history. Reload before editing.",409);
      return tpjJSON({ok:true});
    } catch(error) { if (/MENU_SALE_OVERLAP/.test(error.message)) throw tpjError("This product already has a sale scheduled for those times.",409); throw error; }
  }
  try {
    await db.prepare(`
      INSERT INTO tpj_menu_sales (
        id, category, pack_size, price_cents, starts_at, ends_at, fulfillment_from, fulfillment_through, pack_limit, created_at,image,display_category,offer_name,offer_description
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?,?,?,?)
    `).bind(crypto.randomUUID(), category, packSize, priceCents, startsAt, endsAt, from, through, packLimit, now,image||"",displayCategory||"",offerName||"",offerDescription||"").run();
  } catch (error) {
    if (/MENU_SALE_OVERLAP/.test(error.message)) throw tpjError("This product already has a sale scheduled for those times.", 409);
    throw error;
  }
  return tpjJSON({ ok: true }, 201);
}

function tpjCampaignPrice(regular,rule){
  if(!rule||rule.mode==='regular')return regular;
  const amount=rule.amount;
  if(!Number.isSafeInteger(amount)||amount<1||!['price','percent','amount'].includes(rule.mode))throw tpjError('Enter a valid campaign discount.');
  const price=rule.mode==='price'?amount:rule.mode==='amount'?regular-amount:Math.round(regular*(10000-amount)/10000);
  if(price<1||price>=regular)throw tpjError('Each promotional price must be positive and below its regular price.');
  return price;
}

async function tpjMenuCampaignRoute(request, env) {
  await tpjAdmin(request, env);
  const db = env.DB;
  if (!db) throw tpjError("Seasonal campaigns are unavailable.", 503);
  const catalog = TPJBusiness.catalog(await TPJBusiness.load(env));
  const variants = Object.entries({ ...catalog.categories, half: catalog.half }).flatMap(([category, group]) =>
    Object.entries(group.prices).map(([size, priceCents]) => ({
      key: category + ":" + size, category, size: Number(size), priceCents, name: group.name
    })));
  variants.push(...tpjFixedOffers(catalog));
  if (request.method === "GET") {
    const { results: campaigns } = await db.prepare(`
      SELECT campaign.id, campaign.kind, campaign.name, campaign.image, campaign.display_category, campaign.offer_description, campaign.variants, campaign.starts_at, campaign.ends_at,
        campaign.fulfillment_from, campaign.fulfillment_through, campaign.pack_limit, campaign.state, campaign.version, campaign.archived_at,
        (SELECT value_json FROM tpj_settings WHERE key='campaign-rule:'||campaign.id) AS rule_json,
        COUNT(DISTINCT claim.request_id) AS request_count,
        COALESCE(SUM(claim.packs*offer.price_cents),0) AS claimed_cents,
        COALESCE(SUM(claim.packs), 0) AS requested_packs
      FROM tpj_menu_campaigns campaign LEFT JOIN tpj_menu_sales offer ON offer.campaign_id = campaign.id
      LEFT JOIN tpj_menu_sale_claims claim ON claim.sale_id = offer.id
      GROUP BY campaign.id ORDER BY campaign.created_at DESC
    `).all();
    return tpjJSON({ ok: true, categories:tpjOfferCategories(catalog), parents:catalog.categoryParents||{},variants, campaigns:campaigns.map(({rule_json,...row})=>({...row,rule:rule_json?JSON.parse(rule_json):null})) });
  }
  if (request.method !== "POST") throw tpjError("Method not allowed.", 405);
  const input = await tpjReadJSON(request, 10000);
  const now = new Date().toISOString();
  const writeId = crypto.randomUUID();
  if (input?.action === "save") {
    const name = typeof input.name === "string" ? input.name.trim() : "";
    const selected = Array.isArray(input.variants) ? [...new Set(input.variants)] : [];
    if (typeof input.kind!=='string'||!input.kind.trim()||input.kind.length>80||/[\x00-\x1f]/.test(input.kind)|| !name || name.length > 100 ||
        !selected.length || !selected.every(key => variants.some(variant => variant.key === key))) {
      throw tpjError("Enter a campaign name and choose existing Menu items.");
    }
    const starts = tpjPageTimestamp(input.startsAt);
    const ends = tpjPageTimestamp(input.endsAt);
    const from = input.fulfillmentFrom||'';
    const through = input.fulfillmentThrough||'';
    if (ends <= starts || ends <= now || (from||through)&&(!from||!through||TPJWorkflow.plan.dateMS(from) > TPJWorkflow.plan.dateMS(through))) {
      throw tpjError("Choose a valid sales window and fulfillment dates.");
    }
    const limit = input.packLimit ?? null;
    if (limit !== null && (!Number.isInteger(limit) || limit < 1 || limit > 10000)) {
      throw tpjError("Enter a total pack limit between 1 and 10,000.");
    }
    const displayCategory=tpjOfferCategory(catalog,input.displayCategory);
    const image=await tpjOfferImage(db,input.image);
    const offerDescription=tpjOfferText(input.description,1500);
    const rule={type:input.kind.trim(),mode:input.pricing??'regular',amount:input.amount??0,orderLimit:input.orderLimit??null,valueLimit:input.valueLimit??null,perOrder:input.perOrder??null};
    for(const limit of [rule.orderLimit,rule.valueLimit,rule.perOrder])if(limit!==null&&(!Number.isSafeInteger(limit)||limit<1||limit>1000000000))throw tpjError('Enter positive whole campaign limits.');
    if(rule.mode==='regular'&&rule.valueLimit!=null)throw tpjError('A claim value limit requires a fixed promotional price at publication.');
    for(const key of selected)tpjCampaignPrice(variants.find(v=>v.key===key).priceCents,rule);
    const values = [input.kind==='limited-drop'?input.kind:'seasonal-preorder', name, JSON.stringify(selected), starts, ends, from, through, limit];
    const campaignId=input.id||crypto.randomUUID();
    const saveRule=db.prepare(`INSERT INTO tpj_settings(key,value_json,updated_at)
      SELECT 'campaign-rule:'||id,?,? FROM tpj_menu_campaigns WHERE id=? AND write_id=?
      ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json,updated_at=excluded.updated_at`).bind(JSON.stringify(rule),now,campaignId,writeId);
    if (!input.id) {
      await db.batch([db.prepare(`
        INSERT INTO tpj_menu_campaigns (
          id, kind, name, variants, starts_at, ends_at, fulfillment_from, fulfillment_through,
          pack_limit, state, created_at, write_id, image, display_category,offer_description
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?, ?,?)
      `).bind(campaignId, ...values, now, writeId,image||"",displayCategory||"",offerDescription||""),saveRule]);
      return tpjJSON({ ok: true }, 201);
    }
    const [update] = await db.batch([db.prepare(`
      UPDATE tpj_menu_campaigns SET kind = ?, name = ?, variants = ?, starts_at = ?, ends_at = ?,
        fulfillment_from = ?, fulfillment_through = ?, pack_limit = ?, version = version + 1, write_id = ?,image=COALESCE(?,image),display_category=COALESCE(?,display_category),offer_description=COALESCE(?,offer_description)
      WHERE id = ? AND version = ? AND state = 'draft' AND archived_at IS NULL
    `).bind(...values, writeId,image,displayCategory,offerDescription, String(input.id), input.version ?? null),saveRule]);
    if (!update.meta.changes) throw tpjError("The draft changed or was published. Reload before editing.", 409);
    return tpjJSON({ ok: true });
  }
  if (["archive", "restore", "delete"].includes(input?.action)) {
    if (typeof input.id !== "string" || !Number.isInteger(input.version)) throw tpjError("Choose a saved campaign and revision.");
    let result;
    if (input.action === "delete") result = await db.prepare(`DELETE FROM tpj_menu_campaigns WHERE id=? AND version=? AND state='draft' AND NOT EXISTS (SELECT 1 FROM tpj_menu_sales WHERE campaign_id=?)`).bind(input.id,input.version,input.id).run();
    else if (input.action === "restore") result = await db.prepare(`UPDATE tpj_menu_campaigns SET archived_at=NULL,version=version+1,write_id=? WHERE id=? AND version=? AND archived_at IS NOT NULL`).bind(writeId,input.id,input.version).run();
    else {
      const results=await db.batch([
        db.prepare(`UPDATE tpj_menu_campaigns SET archived_at=?, state=CASE WHEN state='published' THEN 'closed' ELSE state END,version=version+1,write_id=? WHERE id=? AND version=? AND archived_at IS NULL`).bind(now,writeId,input.id,input.version),
        db.prepare(`UPDATE tpj_menu_sales SET closed_at=COALESCE(closed_at,?) WHERE campaign_id=? AND EXISTS (SELECT 1 FROM tpj_menu_campaigns WHERE id=? AND write_id=?)`).bind(now,input.id,input.id,writeId)
      ]);result=results[0];
    }
    if (!result.meta.changes) throw tpjError("This campaign changed or has published history. Reload or archive instead of deleting.",409);
    return tpjJSON({ok:true});
  }
  if (!["publish", "close"].includes(input?.action) || typeof input.id !== "string" || !Number.isInteger(input.version)) {
    throw tpjError("Choose a campaign action.");
  }
  const status = input.action === "publish" ? "published" : "closed";
  const existing = await db.prepare("SELECT * FROM tpj_menu_campaigns WHERE id = ?").bind(input.id).first();
  if (!existing) throw tpjError("Campaign not found.", 404);
  const selected = status === "published"
    ? JSON.parse(existing.variants).map(key => variants.find(variant => variant.key === key)) : [];
  if (status === "published" && (existing.ends_at <= now || selected.some(variant => !variant))) {
    throw tpjError("Update the draft’s dates or Menu items before publishing.", 409);
  }
  const update = db.prepare(`
    UPDATE tpj_menu_campaigns SET state = ?, version = version + 1, write_id = ?
    WHERE id = ? AND version = ? AND state = ? AND archived_at IS NULL
  `).bind(status, writeId, input.id, input.version, status === "published" ? "draft" : "published");
  const metadata=await db.prepare("SELECT value_json FROM tpj_settings WHERE key=?").bind('campaign-rule:'+input.id).first();
  const rule=metadata?JSON.parse(metadata.value_json):null;
  const statements = status === "published" ? selected.map(variant => db.prepare(`
    INSERT INTO tpj_menu_sales (
      id, category, pack_size, price_cents, starts_at, ends_at, fulfillment_from, fulfillment_through, created_at, campaign_id
    )
    SELECT ?, ?, ?, ?, starts_at, ends_at, NULLIF(fulfillment_from,''), NULLIF(fulfillment_through,''), ?, id
    FROM tpj_menu_campaigns WHERE id = ? AND write_id = ?
  `).bind(crypto.randomUUID(), variant.category, variant.size, tpjCampaignPrice(variant.priceCents,rule), now, input.id, writeId)) : [
    db.prepare(`
      UPDATE tpj_menu_sales SET closed_at = ?
      WHERE campaign_id = ? AND closed_at IS NULL
        AND EXISTS (SELECT 1 FROM tpj_menu_campaigns WHERE id = ? AND write_id = ?)
    `).bind(now, input.id, input.id, writeId)
  ];
  try {
    const results = await db.batch([update, ...statements]);
    if (!results[0].meta.changes) throw tpjError("The campaign changed. Reload it before continuing.", 409);
  } catch (error) {
    if (/MENU_SALE_OVERLAP/.test(error.message)) throw tpjError("A selected item already has another offer during that window.", 409);
    throw error;
  }
  return tpjJSON({ ok: true });
}

const TPJ_CAPACITY_CATEGORIES = ["cake_builder", "menu_pickup", "menu_delivery", "rush"];

function tpjValidateHours(value){
 if(value==null)return {store:null,pickup:null,delivery:null};
 if(typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(k=>!['store','pickup','delivery'].includes(k)))throw tpjError('Select valid store, pickup and delivery hours.',422);
 const result={};for(const kind of ['store','pickup','delivery']){
  const schedule=value[kind];if(schedule==null){result[kind]=null;continue;}
  if(!Array.isArray(schedule)||schedule.length!==7)throw tpjError('Configure all seven days or leave the schedule unrestricted.',422);
  result[kind]=schedule.map(day=>{if(!Array.isArray(day)||day.length>8)throw tpjError('Use up to eight time windows per day.',422);const windows=day.map(w=>{if(!w||typeof w.start!=='string'||typeof w.end!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(w.start)||!/^(([01]\d|2[0-3]):[0-5]\d|24:00)$/.test(w.end)||w.start>=w.end)throw tpjError('Enter a valid same-day hours window.',422);return {start:w.start,end:w.end};}).sort((a,b)=>a.start.localeCompare(b.start));if(windows.some((w,i)=>i&&w.start<windows[i-1].end))throw tpjError('Hours windows cannot overlap.',422);return windows;});
 }
 return result;
}
function tpjHoursForDay(config,date){const weekday=new Date(date+'T12:00:00Z').getUTCDay();return Object.fromEntries(['store','pickup','delivery'].map(k=>[k,config.hours?.[k]?.[weekday]??null]));}

function tpjCheckHours(config,method,date,time){const hours=tpjHoursForDay(config,date)[method];if(hours!==null&&hours!==undefined&&!hours.some(w=>w.start<=time&&time<w.end))throw tpjError('That time is outside the configured '+method+' hours. Choose another date or time.',409);}

async function tpjCheckBakeryCapacity(env, { source, method, date, time, rush = false }) {
  TPJWorkflow.plan.localMS(date,time);
  const config=(await TPJBusiness.load(env)).config;tpjCheckHours(config,method,date,time);
  if(TPJMenuTools.blocked(config,date,time))throw tpjError("That fulfillment date/time is blocked. Choose another date or time.",409);
  const category = source === "cake_builder" ? source : "menu_" + method;
  const { rules } = await tpjCapacityDay(env, date);
  const full = rules.find(rule =>
    (rule.category === category || rush && rule.category === "rush") &&
    rule.starts <= time && time < rule.ends && rule.occupied >= rule.capacity
  );
  if (full) throw tpjError(
    full.category === "rush" ? "Rush work is unavailable at that time. Choose another date or time."
      : "That fulfillment window is full. Choose another date or time.",
    409
  );
}

async function tpjBuilderPromotion(env,state,pricing,now=new Date(),components=null,verifiedEmail=""){
 const code=typeof state?.builderDiscountCode==='string'?state.builderDiscountCode.trim().toUpperCase():'';
 if(state?.builderDiscountCode!=null&&typeof state.builderDiscountCode!=='string'||code&&!/^[A-Z0-9-]{3,24}$/.test(code))throw tpjError('Enter a valid cake discount code.',422);
 const stateConfig=await TPJBusiness.load(env),offers=(stateConfig.config.discountCodes||[]).filter(o=>o.scope==='cake_builder'&&(!o.customerEmail||o.customerEmail===verifiedEmail)&&['automatic','code'].includes(o.applicationMode||'code'));
 const cents=Math.round((pricing.cakeSubtotal+pricing.extrasSubtotal)*100);
 const calculate=rule=>{if(!rule)throw tpjError('This cake discount is unavailable.',422);const saved={code:rule.code,rule},context={source:'cake_builder',customerEmail:verifiedEmail,details:{builderState:state,builderDiscount:saved,builderDiscountComponents:components}};try{const result=tpjManualQuoteDiscount(rule,{code:rule.code},[{title:'Custom cake order',quantity:1,unitCents:cents,labelProduct:true}],context,now);return {code:rule.code,name:rule.name,cents:result.discount.cents,afterTax:!!rule.afterTax,applicationMode:rule.applicationMode||'code',rule:{...rule}};}catch(e){throw tpjError(e.message,422);}};
 let best=null;if(code)best=calculate(offers.find(o=>o.code===code&&(o.applicationMode||'code')==='code'));else for(const o of offers.filter(o=>o.applicationMode==='automatic')){try{const r=calculate(o);if(!best||r.cents>best.cents||r.cents===best.cents&&r.code<best.code)best=r;}catch(e){if(e.status!==422)throw e;}}
 return best?{...best,evaluatedAt:now.toISOString(),fingerprint:await tpjHash(tpjStable(best))}:null;
}


function tpjVerifyBuilderEstimate(config,state,pricing,date){
  const {base,expected}=tpjComputeBuilderEstimate(config,state,date);
  if(pricing?.configuredBaseCents!==base || Object.entries(expected).some(([key, cents]) =>
    !Number.isFinite(pricing?.[key]) || Math.round(pricing[key] * 100) !== cents)) {
    throw tpjError("The estimate changed. Review the updated price before sending.", 409);
  }
  return expected.estimatedTotal;
}

const TPJ_CAPACITY_RULES=`SELECT rule.* FROM tpj_bakery_capacity_rules rule
      WHERE rule.archived_at IS NULL AND (rule.date = ? OR (rule.weekday = ? AND NOT EXISTS (
        SELECT 1 FROM tpj_bakery_capacity_rules override WHERE override.archived_at IS NULL
          AND override.date = ? AND override.category = rule.category
          AND override.starts = rule.starts AND override.ends = rule.ends
      )))`;
// Evaluate within the approval write transaction so concurrent reviews cannot take the same final space.
const TPJ_CAPACITY_AVAILABLE=`NOT EXISTS (
 SELECT 1 FROM (${TPJ_CAPACITY_RULES}) r
 WHERE (r.category=? OR (r.category='rush' AND ?=1)) AND r.starts<=? AND r.ends>?
 AND r.capacity<=(
   SELECT COUNT(*) FROM tpj_bakery_reserved_offers h WHERE h.environment=? AND h.date=? AND h.request_id NOT IN (SELECT request_id FROM tpj_owner_test_history) AND h.request_id NOT IN (SELECT request_id FROM tpj_order_management WHERE is_test=1)
   AND h.time>=r.starts AND h.time<r.ends AND (h.category=r.category OR (r.category='rush' AND h.rush=1))
 )
)`;

async function tpjCapacityDay(env, date) {
  const week = new Date(date + "T12:00:00Z").getUTCDay();
  const [limits, reservations] = await Promise.all([
    env.DB.prepare(`
      ${TPJ_CAPACITY_RULES}
      ORDER BY starts, ends, category
    `).bind(date, week, date).all(),
    env.DB.prepare(`
      SELECT held.*, ref.reference FROM tpj_bakery_reserved_offers held
      LEFT JOIN tpj_display_references ref ON ref.request_id = held.request_id
      WHERE held.date = ? AND held.environment = ? AND held.request_id NOT IN (SELECT request_id FROM tpj_owner_test_history) AND held.request_id NOT IN (SELECT request_id FROM tpj_order_management WHERE is_test=1) ORDER BY held.time, held.request_id
    `).bind(date, String(env.SQUARE_ENVIRONMENT || "production").trim().toLowerCase()).all()
  ]);
  const bookings = reservations.results;
  const rules = limits.results.map(rule => ({
    ...rule,
    occupied: bookings.filter(row => row.time >= rule.starts && row.time < rule.ends &&
      (row.category === rule.category || rule.category === "rush" && row.rush === 1)).length
  }));
  return { rules, bookings };
}

async function tpjCalendarEvents(env,from,to){
 const shift=TPJWorkflow.plan.shiftDay,utc=d=>new Date(TPJWorkflow.plan.localMS(d)).toISOString(),end=shift(to,1),db=env.DB;
 TPJWorkflow.plan.dateMS(from);TPJWorkflow.plan.dateMS(to);
 const [ticket,popup]=await db.batch([
  db.prepare(`SELECT e.page_id,e.venue,e.event_starts,e.event_ends,json_extract(v.content,'$.title') title,
    CASE WHEN live.id IS NOT NULL THEN 'published' WHEN p.scheduled_revision IS NOT NULL THEN 'scheduled' ELSE 'not published' END publication
    FROM tpj_ticket_events e JOIN tpj_site_pages p ON p.id=e.page_id AND p.archived_at IS NULL
    LEFT JOIN tpj_site_live_pages live ON live.id=p.id
    JOIN tpj_site_page_revisions v ON v.page_id=p.id AND v.revision=COALESCE(live.revision,p.scheduled_revision,p.published_revision,p.draft_revision)
    WHERE julianday(e.event_ends)>julianday(?) AND julianday(e.event_starts)<julianday(?)
    AND COALESCE(json_extract(v.content,'$.presentation.kind'),'ticketed')<>'popup' ORDER BY julianday(e.event_starts),e.page_id`).bind(utc(from),utc(end)),
  db.prepare(`SELECT p.id page_id,json_extract(v.content,'$.title') title,json_extract(v.content,'$.presentation.location') venue,json_extract(v.content,'$.presentation.visitDate') date,json_extract(v.content,'$.presentation.hours') hours,
    CASE WHEN live.id IS NOT NULL THEN 'published' WHEN p.scheduled_revision IS NOT NULL THEN 'scheduled' ELSE 'not published' END publication
    FROM tpj_site_pages p LEFT JOIN tpj_site_live_pages live ON live.id=p.id
    JOIN tpj_site_page_revisions v ON v.page_id=p.id AND v.revision=COALESCE(live.revision,p.scheduled_revision,p.published_revision,p.draft_revision)
    WHERE p.archived_at IS NULL AND p.template='events' AND json_extract(v.content,'$.presentation.kind')='popup' AND json_extract(v.content,'$.presentation.visitDate') BETWEEN ? AND ?`).bind(from,to)
 ]);
 const events=[];for(let d=from;d<end;d=shift(d,1)){const start=Date.parse(utc(d)),stop=Date.parse(utc(shift(d,1)));for(const e of ticket.results){if(Date.parse(e.event_ends)>start&&Date.parse(e.event_starts)<stop)events.push({...e,date:d,kind:'ticketed',continuesFrom:Date.parse(e.event_starts)<start,continuesTo:Date.parse(e.event_ends)>stop});}}
 for(const p of popup.results)events.push({...p,kind:'popup',event_starts:null,event_ends:null});
 return events.sort((a,b)=>a.date.localeCompare(b.date)||String(a.event_starts||'').localeCompare(String(b.event_starts||''))||a.page_id.localeCompare(b.page_id));
}

async function tpjCapacityRoute(request, env, owner) {
  if (owner) await tpjAdmin(request, env);
  if (!env.DB) throw tpjError("Bakery capacity is unavailable.", 503);
  const db = env.DB;
  if (request.method === "GET") {
    const date = new URL(request.url).searchParams.get("date") || TPJWorkflow.plan.day();
    TPJWorkflow.plan.dateMS(date);
    const day = await tpjCapacityDay(env, date);
    const config=(await TPJBusiness.load(env)).config,hours=tpjHoursForDay(config,date),blocked={allDay:(config.blockedDates||[]).includes(date),windows:(config.dateRules||[]).find(r=>r.date===date)?.windows||[]};
    if (owner) {
      const events=await tpjCalendarEvents(env,date,date);
      return tpjJSON({ ok: true, date, ...day, hours, blocked, events });
    }
    return tpjJSON({ ok: true, date, hours, blocked, windows: day.rules.filter(rule => rule.occupied >= rule.capacity)
      .map(({ category, starts, ends }) => ({ category, starts, ends })) });
  }
  if (!owner || request.method !== "POST") throw tpjError("Method not allowed.", 405);
  const input = await tpjReadJSON(request, 4000);
  const now = new Date().toISOString();
  // The original maximum-only contract remains supported. The editor submits a full
  // expected snapshot and proposed rule. Scope changes preserve the original row and
  // its history, and publish the replacement in ONE transactional D1 batch.
  const parseRule = value => {
    const { category, starts, ends, capacity } = value ?? {};
    const date = value?.date ?? null, weekday = value?.weekday ?? null;
    if (!TPJ_CAPACITY_CATEGORIES.includes(category) ||
        !Number.isInteger(capacity) || capacity < 0 || capacity > 1000 ||
        typeof starts !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(starts) ||
        typeof ends !== "string" || !/^(?:([01]\d|2[0-3]):[0-5]\d|24:00)$/.test(ends) || ends <= starts) {
      throw tpjError("Choose a category, a valid window and a maximum number of orders.",422);
    }
    if (date === null ? !Number.isInteger(weekday) || weekday < 0 || weekday > 6 : weekday !== null) {
      throw tpjError("Choose one date or repeating weekday.",422);
    }
    if (date !== null) TPJWorkflow.plan.dateMS(date);
    return {category,date,weekday,starts,ends,capacity};
  };
  if (input?.action === "edit" && typeof input.id === "string") {
    if (!Number.isInteger(input.capacity) || input.capacity < 0 || input.capacity > 1000 || !Number.isInteger(input.expectedCapacity)) throw tpjError("Choose a valid maximum and reload the rule before editing.",422);
    const fullEdit = input.expected !== undefined || ['category','date','weekday','starts','ends'].some(k=>Object.hasOwn(input,k));
    if (fullEdit) {
      if (!input.expected || !['category','date','weekday','starts','ends','capacity'].every(k=>Object.hasOwn(input.expected,k)&&Object.hasOwn(input,k))) throw tpjError("Reload the complete capacity rule before editing.",422);
      const expected = parseRule(input.expected), next = parseRule(input);
      if (expected.capacity !== input.expectedCapacity) throw tpjError("Reload the capacity rule before editing.",422);
      const keyFields=['category','date','weekday','starts','ends'];
      const unchanged=keyFields.every(k=>expected[k]===next[k]);
      const guard="id=? AND archived_at IS NULL AND capacity=? AND category=? AND date IS ? AND weekday IS ? AND starts=? AND ends=?";
      const guardArgs=[input.id,expected.capacity,expected.category,expected.date,expected.weekday,expected.starts,expected.ends];
      if (unchanged) {
        const results=await db.batch([
          db.prepare("UPDATE tpj_bakery_capacity_rules SET capacity=? WHERE "+guard).bind(next.capacity,...guardArgs),
          db.prepare("INSERT INTO tpj_bakery_capacity_history(rule_id,action,capacity,created_at) SELECT id,'set',capacity,? FROM tpj_bakery_capacity_rules WHERE id=? AND changes()=1").bind(now,input.id)
        ]);
        if(!results[0].meta.changes)throw tpjError("This capacity rule changed. Reload the date before editing.",409);
        return tpjJSON({ok:true,id:input.id});
      }
      const id=crypto.randomUUID();
      const results=await db.batch([
        db.prepare(`UPDATE tpj_bakery_capacity_rules SET archived_at=? WHERE ${guard}
          AND NOT EXISTS (SELECT 1 FROM tpj_bakery_capacity_rules WHERE archived_at IS NULL AND category=? AND date IS ? AND weekday IS ? AND starts=? AND ends=?)`)
          .bind(now,...guardArgs,next.category,next.date,next.weekday,next.starts,next.ends),
        db.prepare("INSERT INTO tpj_bakery_capacity_history(rule_id,action,capacity,created_at) SELECT id,'remove',capacity,? FROM tpj_bakery_capacity_rules WHERE id=? AND changes()=1").bind(now,input.id),
        db.prepare(`INSERT INTO tpj_bakery_capacity_rules(id,category,date,weekday,starts,ends,capacity,created_at)
          SELECT ?,?,?,?,?,?,?,? WHERE changes()=1`).bind(id,next.category,next.date,next.weekday,next.starts,next.ends,next.capacity,now),
        db.prepare("INSERT INTO tpj_bakery_capacity_history(rule_id,action,capacity,created_at) SELECT id,'set',capacity,? FROM tpj_bakery_capacity_rules WHERE id=? AND changes()=1").bind(now,id)
      ]);
      if(!results[0].meta.changes)throw tpjError("This rule changed or the destination window already exists. Reload the date before editing.",409);
      return tpjJSON({ok:true,id});
    }
    const results=await db.batch([
      db.prepare("UPDATE tpj_bakery_capacity_rules SET capacity=? WHERE id=? AND archived_at IS NULL AND capacity=?").bind(input.capacity,input.id,input.expectedCapacity),
      db.prepare("INSERT INTO tpj_bakery_capacity_history(rule_id,action,capacity,created_at) SELECT id,'set',capacity,? FROM tpj_bakery_capacity_rules WHERE id=? AND changes()=1").bind(now,input.id)
    ]);
    if(!results[0].meta.changes)throw tpjError("This capacity rule changed. Reload the date before editing.",409);
    return tpjJSON({ok:true});
  }
  if (input?.action === "remove" && typeof input.id === "string") {
    const results = await db.batch([
      db.prepare("UPDATE tpj_bakery_capacity_rules SET archived_at = ? WHERE id = ? AND archived_at IS NULL AND (? IS NULL OR capacity=?)")
        .bind(now, input.id, input.expectedCapacity??null,input.expectedCapacity??null),
      db.prepare(`
        INSERT INTO tpj_bakery_capacity_history (rule_id, action, capacity, created_at)
        SELECT id, 'remove', capacity, ? FROM tpj_bakery_capacity_rules WHERE id = ? AND changes() = 1
      `).bind(now, input.id)
    ]);
    if (!results[0].meta.changes) throw tpjError("This capacity rule is no longer active.", 409);
    return tpjJSON({ ok: true });
  }
  const { category, starts, ends, capacity } = input ?? {};
  if (input?.action !== "set" || !TPJ_CAPACITY_CATEGORIES.includes(category) ||
      !Number.isInteger(capacity) || capacity < 0 || capacity > 1000 ||
      typeof starts !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(starts) ||
      typeof ends !== "string" || !/^(?:([01]\d|2[0-3]):[0-5]\d|24:00)$/.test(ends) || ends <= starts) {
    throw tpjError("Choose a category, a valid window and a maximum number of orders.");
  }
  const date = input.date ?? null;
  const weekday = input.weekday ?? null;
  if (date === null ? !Number.isInteger(weekday) || weekday < 0 || weekday > 6 : weekday !== null) {
    throw tpjError("Choose one date or repeating weekday.");
  }
  if (date !== null) TPJWorkflow.plan.dateMS(date);
  const id = crypto.randomUUID();
  const results=await db.batch([
    db.prepare(`
      INSERT INTO tpj_bakery_capacity_rules (id, category, date, weekday, starts, ends, capacity, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT DO NOTHING
    `).bind(id, category, date, weekday, starts, ends, capacity, now),
    db.prepare(`
      INSERT INTO tpj_bakery_capacity_history (rule_id, action, capacity, created_at)
      SELECT id, 'set', capacity, ? FROM tpj_bakery_capacity_rules
      WHERE category = ? AND date IS ? AND weekday IS ? AND starts = ? AND ends = ? AND archived_at IS NULL AND changes()=1
    `).bind(now, category, date, weekday, starts, ends)
  ]);
  if(!results[0].meta.changes)throw tpjError("That capacity window already exists. Reload and edit the existing rule.",409);
  return tpjJSON({ ok: true,id });
}

async function tpjCalendarRangeDetails(env,from,to,events){
 const db=env.DB,environment=String(env.SQUARE_ENVIRONMENT||"production").trim().toLowerCase();
 const [ruleRows,bookingRows,business]=await Promise.all([
  db.prepare("SELECT * FROM tpj_bakery_capacity_rules WHERE archived_at IS NULL AND (weekday IS NOT NULL OR date BETWEEN ? AND ?) ORDER BY starts,ends,category").bind(from,to).all(),
  db.prepare("SELECT held.*,ref.reference,COALESCE(json_extract(o.snapshot_json,'$.fulfillment.method'),r.fulfillment_method) AS method FROM tpj_bakery_reserved_offers held JOIN tpj_offers o ON o.id=held.id JOIN tpj_requests r ON r.id=held.request_id LEFT JOIN tpj_display_references ref ON ref.request_id=held.request_id WHERE held.environment=? AND held.date BETWEEN ? AND ? AND held.request_id NOT IN (SELECT request_id FROM tpj_owner_test_history) AND held.request_id NOT IN (SELECT request_id FROM tpj_order_management WHERE is_test=1) ORDER BY held.date,held.time,held.request_id").bind(environment,from,to).all(),
  TPJBusiness.load(env)]);
 const config=business.config,daily={};for(let date=from;date<=to;date=TPJWorkflow.plan.shiftDay(date,1)){
  const week=new Date(date+'T12:00:00Z').getUTCDay(),bookings=bookingRows.results.filter(r=>r.date===date),specific=ruleRows.results.filter(r=>r.date===date);
  const rules=ruleRows.results.filter(r=>r.date===date||r.weekday===week&&!specific.some(o=>o.category===r.category&&o.starts===r.starts&&o.ends===r.ends)).map(rule=>({...rule,occupied:bookings.filter(row=>row.time>=rule.starts&&row.time<rule.ends&&(row.category===rule.category||rule.category==='rush'&&row.rush===1)).length}));
  const hours=tpjHoursForDay(config,date),blocked={allDay:(config.blockedDates||[]).includes(date),windows:(config.dateRules||[]).find(r=>r.date===date)?.windows||[]};
  const conflicts=[];for(const rule of rules)if(rule.occupied>rule.capacity)conflicts.push({type:'capacity',label:rule.category+' '+rule.starts+'–'+rule.ends+' above limit',ruleId:rule.id});
  for(const row of bookings){const method=row.category==='menu_pickup'?'pickup':row.category==='menu_delivery'?'delivery':row.method;
   if(blocked.allDay||blocked.windows.some(w=>w.start<=row.time&&row.time<w.end))conflicts.push({type:'closure',label:(row.reference||row.request_id)+' overlaps a closure',requestId:row.request_id});
   else if(["pickup","delivery"].includes(method)&&hours[method]!==null&&!hours[method].some(w=>w.start<=row.time&&row.time<w.end))conflicts.push({type:'hours',label:(row.reference||row.request_id)+' outside '+method+' hours',requestId:row.request_id});
  }
  daily[date]={date,rules,bookings,hours,blocked,events:events.filter(e=>e.date===date),conflicts};
 }return daily;
}

async function tpjProductionPlan(request,env){
 await tpjAdmin(request,env);if(!env.DB)throw tpjError('Production planning unavailable.',503);
 const db=env.DB,environment=tpjOwnerEnv(env),q=new URL(request.url).searchParams,now=new Date().toISOString();
 if(request.method==='GET'){
  const from=q.get('from'),to=q.get('to');const span=(TPJWorkflow.plan.dateMS(to)-TPJWorkflow.plan.dateMS(from))/86400000;if(span<0||span>42)throw tpjError('Choose up to 43 planning days.',422);
  const rows=(await db.prepare(`SELECT t.*,ref.reference FROM tpj_production_tasks t LEFT JOIN tpj_display_references ref ON ref.request_id=t.request_id WHERE t.environment=? AND t.archived_at IS NULL AND (t.date IS NULL OR t.date BETWEEN ? AND ?) ORDER BY t.date IS NOT NULL,t.date,t.starts,t.created_at LIMIT 501`).bind(environment,from,to).all()).results;
  const linked=(await db.prepare(`SELECT DISTINCT t.request_id FROM tpj_production_tasks t JOIN tpj_bakery_reserved_offers held ON held.request_id=t.request_id AND held.environment=t.environment WHERE t.environment=? AND t.archived_at IS NULL AND held.date BETWEEN ? AND ?`).bind(environment,from,to).all()).results.map(r=>r.request_id);
  return tpjJSON({ok:true,tasks:rows.slice(0,500),limited:rows.length>500,linked});
 }
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const b=await tpjReadJSON(request,4000),id=b?.id;
 if(!tpj21UUID(id)||!['create','update','archive'].includes(b.action)||!Number.isSafeInteger(b.version)||b.version<0)throw tpjError('Invalid planning action.',422);
 const old=await db.prepare('SELECT * FROM tpj_production_tasks WHERE id=? AND environment=? AND archived_at IS NULL').bind(id,environment).first();
 if(b.action==='create'?(old||b.version!==0):(!old||old.version!==b.version))throw tpjError('The task changed. Reload the schedule.',409);
 let task;if(b.action==='archive'){task={...old,version:old.version+1,updated_at:now,archived_at:now};}
 else{
  const title=typeof b.title==='string'?b.title.trim():'',lane=b.lane,date=b.date??null,starts=b.starts??null,ends=b.ends??null,requestId=b.requestId??null;
  if(!title||title.length>120||!['prep','bake','decorate','pack'].includes(lane))throw tpjError('Enter a task name and production lane.',422);
  if(date===null){if(starts!==null||ends!==null)throw tpjError('Unplanned tasks cannot have operating times.',422);}
  else{const start=TPJWorkflow.plan.localMS(date,starts),end=ends==='24:00'?TPJWorkflow.plan.localMS(TPJWorkflow.plan.shiftDay(date,1)):TPJWorkflow.plan.localMS(date,ends);if(end<=start)throw tpjError('End must follow start on the same Central day.',422);}
  if(old&&requestId!==old.request_id)throw tpjError('The linked order cannot be replaced. Create a separate task.',422);
  if(!old&&requestId!==null&&(typeof requestId!=='string'||requestId.length>160||!await db.prepare('SELECT request_id FROM tpj_bakery_reserved_offers WHERE request_id=? AND environment=? LIMIT 1').bind(requestId,environment).first()))throw tpjError('Select an active reservation in this environment.',422);
  task={id,environment,request_id:requestId,title,lane,date,starts,ends,version:b.version+1,created_at:old?.created_at||now,updated_at:now,archived_at:null};
 }
 const write=b.action==='create'?db.prepare('INSERT INTO tpj_production_tasks(id,environment,request_id,title,lane,date,starts,ends,version,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(id,environment,task.request_id,task.title,task.lane,task.date,task.starts,task.ends,task.version,now,now):db.prepare('UPDATE tpj_production_tasks SET title=?,lane=?,date=?,starts=?,ends=?,version=?,updated_at=?,archived_at=? WHERE id=? AND environment=? AND version=? AND archived_at IS NULL').bind(task.title,task.lane,task.date,task.starts,task.ends,task.version,now,task.archived_at,id,environment,b.version);
 const results=await db.batch([write,db.prepare('INSERT INTO tpj_production_task_history(task_id,version,action,snapshot_json,created_at) SELECT id,?,?,?,? FROM tpj_production_tasks WHERE id=? AND environment=? AND changes()=1').bind(task.version,b.action,JSON.stringify(task),now,id,environment)]);
 if(!results[0].meta.changes)throw tpjError('The task changed. Reload the schedule.',409);return tpjJSON({ok:true,id,version:task.version});
}

function tpjPublicModifiers(state, catalog, groups) {
  const disabled = new Set([...state.config.disabled, ...(state.config.removed||[])]);
  const projected = Object.create(null);
  for (const [id,p] of Object.entries(catalog.customProducts||{})) {
    if (!p.category || p.visible===false || disabled.has('custom:'+id) || disabled.has('category:'+p.category) || catalog.productOrdering?.[id]?.modifiers===false) continue;
    const eligible = groups.filter(g=>g.items.includes('custom:'+id)).map(g=>({id:g.id,name:g.name,required:g.required===true,options:g.options,...(g.prices?{prices:g.prices}:{})}));
    if (eligible.length) projected[id] = eligible;
  }
  return projected;
}

function tpjConfigurableModifiers(state,catalog,groups){
  const disabled=new Set([...state.config.disabled,...(state.config.removed||[]),...(state.config.deletedItems||[])]),result=Object.create(null);
  const availability={disabled:[...disabled]},model=ownerCatalogModel(catalog);
  for(const [key,label] of model.availabilityTargets()){
    const [kind,category,flavor]=key.split(':');
    if(kind==='product'&&category==='cakes'&&model.halfName(flavor)){if(!model.halfAvailable(flavor,availability))continue;}
    else if(kind==='product'){if(!model.available(category,flavor,availability))continue;}
    else if(kind==='treat'){if(!model.enabled(availability,key)||disabled.has('category:chocolate'))continue;}
    else continue;
    const options=groups.filter(g=>g.items.includes(key)).map(g=>({id:g.id,name:g.name,required:g.required===true,options:g.options,...(g.prices?{prices:g.prices}:{})}));
    if(options.length)result[key]={label,groups:options};
  }
  return result;
}

async function tpjDiscountIdentity(request,env,action){
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 if(String(env.GOOGLE_BRIDGE_SECRET||'').length<40||!env.GOOGLE_SCRIPT_URL)throw tpjError('Discount email verification is unavailable.',503);
 const b=await tpjReadJSON(request,4000),scope=b.scope,email=tpjCustomerEmail(b.email),environment=tpjOwnerEnv(env),db=env.DB;
 if(!['menu','cake_builder','gift_card','event'].includes(scope))throw tpjError('Invalid discount channel.',422);
 const ip=String(request.headers.get('CF-Connecting-IP')||'unknown'),stamp=new Date().toISOString();
 if(environment==='sandbox'&&!tpjGiftTestRecipient(env,email))throw tpjError('Use a configured sandbox test email address.',422);
 if(action==='start'){
  await TPJSigning.limit(env,'discount:global:'+environment,60,3600000);
  await TPJSigning.limit(env,'discount:ip:'+environment+':'+ip,6,3600000);
  await TPJSigning.limit(env,'discount:email:'+environment+':'+email,3,3600000);
  await TPJSigning.limit(env,'discount:minute:'+environment+':'+email,1,60000);
  const recent=await db.prepare('SELECT 1 FROM tpj_discount_challenges WHERE environment=? AND email=? AND created_at>? LIMIT 1').bind(environment,email,new Date(Date.now()-60000).toISOString()).first();
  if(recent)throw tpjError('Wait one minute before requesting another code.',429);
  await db.prepare('DELETE FROM tpj_discount_challenges WHERE expires_at<?').bind(new Date(Date.now()-86400000).toISOString()).run();
  const id=crypto.randomUUID();let number;do{number=crypto.getRandomValues(new Uint32Array(1))[0];}while(number>=4294000000);
  const code=String(number%1000000).padStart(6,'0'),expires=new Date(Date.now()+600000).toISOString();
  await db.batch([db.prepare('UPDATE tpj_discount_challenges SET expires_at=? WHERE environment=? AND scope=? AND email=? AND expires_at>?').bind(stamp,environment,scope,email,stamp),db.prepare('INSERT INTO tpj_discount_challenges(id,environment,scope,email,code_hash,created_at,expires_at) VALUES(?,?,?,?,?,?,?)').bind(id,environment,scope,email,await tpjHash('discount:'+id+':'+code,env.GOOGLE_BRIDGE_SECRET),stamp,expires)]);
  await TPJSigning.google(env,{action:'discount_code',id,customer:{email},code,expiresAt:expires,sandbox:environment==='sandbox',businessContact:(await TPJBusiness.load(env)).config.settings});
  await db.prepare('UPDATE tpj_discount_challenges SET delivered=1 WHERE id=?').bind(id).run();
  return tpjJSON({ok:true,challengeId:id,expiresAt:expires});
 }
 if(action!=='verify'||!tpj21UUID(b.challengeId)||typeof b.code!=='string'||!/^\d{6}$/.test(b.code))throw tpjError('Enter the six-digit code.',422);
 await TPJSigning.limit(env,'discount:verify:'+environment+':'+ip,40,3600000);
 const row=await db.prepare('UPDATE tpj_discount_challenges SET attempts=attempts+1 WHERE id=? AND environment=? AND scope=? AND email=? AND delivered=1 AND verified_at IS NULL AND expires_at>? AND attempts<5 RETURNING code_hash').bind(b.challengeId,environment,scope,email,stamp).first();
 if(!row)throw tpjError('This code is unavailable or expired. Request a new code.',409);
 if(await tpjHash('discount:'+b.challengeId+':'+b.code,env.GOOGLE_BRIDGE_SECRET)!==row.code_hash)throw tpjError('That code does not match.',422);
 const proof=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join(''),expiresAt=new Date(Date.now()+1800000).toISOString();
 const saved=await db.prepare('UPDATE tpj_discount_challenges SET verified_at=?,proof_hash=?,bridge_proof_hash=?,expires_at=? WHERE id=? AND verified_at IS NULL AND expires_at>? RETURNING id').bind(stamp,await tpjHash(proof),await tpjHash(await tpjHash('discount-bridge:'+proof,env.GOOGLE_BRIDGE_SECRET)),expiresAt,b.challengeId,stamp).first();
 if(!saved)throw tpjError('Verification already used or expired.',409);
 return tpjJSON({ok:true,proof,expiresAt});
}
async function tpjDiscountVerifiedEmail(env,scope,email,proof,bridge=false){
 if(proof==null||proof==='')return '';
 const normalized=tpjCustomerEmail(email);
 if(typeof proof!=='string'||!tpjGiftToken(proof))throw tpjError('Verify your email for this discount again.',422);
 const row=await env.DB.prepare('SELECT email FROM tpj_discount_challenges WHERE environment=? AND scope=? AND email=? AND '+(bridge?'bridge_proof_hash':'proof_hash')+'=? AND delivered=1 AND verified_at IS NOT NULL AND expires_at>?').bind(tpjOwnerEnv(env),scope,normalized,await tpjHash(proof),new Date().toISOString()).first();
 if(!row)throw tpjError('Verify your email for this discount again.',422);
 return row.email;
}

function tpjMenuDiscount(config, input, items, now = new Date(), salePack = false, verifiedEmail = "") {
  const code = typeof input === "string" ? input.trim().toUpperCase() : "";
  const offers = (config.discountCodes || []).filter(o => (o.scope || "menu") === "menu"&&(!o.customerEmail||o.customerEmail===verifiedEmail));
  if (salePack) {
    if (code) throw tpjError("Discount codes cannot be combined with current promotional packs.", 422);
    return null;
  }
  if (!code) {
    // No stacking. Select the largest eligible automatic saving; ties are stable by code.
    let best = null;
    for (const offer of offers.filter(o => o.applicationMode === 'automatic')) {
      try {
        const result = tpjCalculateMenuDiscount(offer, offer.code, items, now);
        if (!best || result.cents > best.cents || (result.cents === best.cents && result.code < best.code)) best = {...result, applicationMode:'automatic', name:offer.name};
      } catch (error) { if (error.status !== 422) throw error; }
    }
    return best;
  }
  const offer = offers.find(value => value.code === code && (value.applicationMode || 'code') === 'code');
  return tpjCalculateMenuDiscount(offer, code, items, now);
}

function tpjCakeDiscountBasis(context,price,targets){
  const components=context.details?.builderDiscountComponents;
  if(!targets?.length)return {unit:price,quantity:1,capacity:Math.max(0,price-1)};
  if(!Array.isArray(components)||!components.length){const matched=targets.includes('builder:'+context.details?.builderState?.cakeProductId);return {unit:matched?price:0,quantity:matched?1:0,capacity:matched?Math.max(0,price-1):0};}
  const matched=components.filter(c=>targets.includes(c.key)),weight=matched.reduce((n,c)=>n+c.weight,0),total=components.reduce((n,c)=>n+c.weight,0);
  const unit=total>0?Math.floor(price*weight/total):0;
  return {unit,quantity:matched.reduce((n,c)=>n+c.count,0),capacity:Math.max(0,Math.min(unit,price-1))};
}
function tpjManualQuoteDiscount(offer, choice, lines, context, now = new Date()) {
  const reject = message => { throw new Error(message); };
  const mode=offer?.applicationMode||'code',saved=context?.source==='cake_builder'&&context.details?.builderDiscount;
  if (!offer || (mode!=='manual'&&(!saved||saved.code!==offer.code||saved.rule?.code!==offer.code)) || !offer.enabled || offer.code !== choice.code) reject('Select an eligible saved discount.');
  const source = context?.details?.order, cake=context?.source==='cake_builder';
  const scope=offer.scope||'menu';
  if(cake){
    if(scope!=='cake_builder'||!context.details?.builderState?.cakeProductId||!context.details.builderState.publishedPricingVersion)reject('Select a Cake Builder discount for a verified cake inquiry.');
    if(offer.itemIds?.length&&!offer.itemIds.some(k=>(context.details.builderDiscountComponents||[{key:'builder:'+context.details.builderState.cakeProductId}]).some(c=>c.key===k)))reject('This discount does not apply to the selected cake or add-ons.');
    if(lines.length!==1||lines[0].quantity!==1||lines[0].labelProduct===false)reject('Cake Builder discounts require one original cake configuration per quote.');
  }else if(scope!=='menu'||context?.source!=='shop'||!source?.items?.length||source.discount||context.details.saleClaims?.length)reject('Manual discounts require a Menu order without a previously applied discount or sale pack.');
  if (offer.customerEmail && offer.customerEmail !== String(context.customerEmail || source?.customer?.email || '').trim().toLowerCase()) reject('This discount is restricted to a different customer.');
  const iso=now.toISOString();
  if (iso < offer.starts || iso >= offer.ends) reject('This discount is outside its scheduled dates.');
  if (offer.weekly) {
    const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
    const slot=offer.weekly[parts.weekday],time=parts.hour+':'+parts.minute;
    if(!slot||time<slot.start||time>=slot.end)reject('This discount is outside its scheduled hours.');
  }
  if(!cake&&(lines.length!==source.items.length||lines.some((x,i)=>x.labelProduct===false||x.title!==source.items[i].title||x.quantity!==source.items[i].quantity||JSON.stringify(x.details||[])!==JSON.stringify(source.items[i].details||[]))))reject('Manual discounts require the original item names, quantities and selections. Edit prices or tax settings only.');
  const bases=lines.map((x,i)=>cake?tpjCakeDiscountBasis(context,x.unitCents,offer.itemIds):TPJ_M.discountBasis(source.items[i],x.unitCents,offer.itemIds));
  const subtotal=lines.reduce((n,x,i)=>n+bases[i].unit*x.quantity,0),quantity=bases.reduce((n,x)=>n+x.quantity,0);
  if(offer.maximumSpend!=null&&subtotal>offer.maximumSpend)reject('This order exceeds the maximum eligible spend.');
  if(!quantity||quantity<(offer.minimumQuantity||1)||subtotal<offer.minimum)reject('This order does not meet the eligible item quantity or minimum spend.');
  const type=offer.amountType||'percentage',variable=type.startsWith('variable_'),fixed=type==='fixed'||type==='variable_fixed';
  const value=variable?choice.value:(fixed?offer.fixedCents:offer.percent);
  if(!Number.isSafeInteger(value)||value<1||value>(fixed?5000000:99))reject(fixed?'Enter a positive dollar amount with at most two decimal places.':'Enter a whole percentage from 1 to 99.');
  if(!variable&&choice.value!=null)reject('A fixed discount amount cannot be overridden.');
  const capacity=lines.reduce((n,x,i)=>n+bases[i].capacity*x.quantity,0),limit=Math.min(capacity,offer.maximumCents??Number.MAX_SAFE_INTEGER);
  const saving=Math.min(limit,fixed?value:Math.round(subtotal*value/100));
  if(saving<1)reject('This discount does not reduce the order price.');
  if(offer.rewardId&&saving!==offer.fixedCents)reject('The confirmed quote must support the full converted reward.');
  if(offer.afterTax)return {lines,discount:{code:offer.code,name:offer.name,applicationMode:mode,amountType:type,value,cents:saving,afterTax:true}};
  // Allocate exact cents across eligible units, preserving the original title and details.
  const allocations=lines.map(()=>({unit:0,extra:0}));let remaining=saving;
  const groups=new Map();
  for(const [i,line] of lines.entries())if(bases[i].capacity){const key=bases[i].capacity,g=groups.get(key)||{quantity:0,indices:[]};g.quantity+=line.quantity;g.indices.push(i);groups.set(key,g);}
  for(const [cap,g] of [...groups].sort((a,b)=>b[0]-a[0])){const amount=Math.min(remaining,cap*g.quantity),unit=Math.floor(amount/g.quantity);let extra=amount%g.quantity;remaining-=amount;for(const i of g.indices){const n=Math.min(extra,lines[i].quantity);allocations[i]={unit,extra:n};extra-=n;}}
  const result=[];
  for(const [i,line] of lines.entries()){const {unit,extra}=allocations[i];const append=(qty,reduction)=>{if(qty){const unitCents=line.unitCents-reduction;result.push({...line,quantity:qty,unitCents,totalCents:qty*unitCents});}};append(extra,unit+1);append(line.quantity-extra,unit);}
  if(result.length>100)reject('This discount would require too many quote lines.');
  return {lines:result,discount:{code:offer.code,name:offer.name,applicationMode:mode,amountType:type,value,cents:saving}};
}


function tpjCalculateMenuDiscount(offer, code, items, now, basis = (item,price,targets)=>TPJ_M.discountBasis(item,price,targets)) {
  const iso=now.toISOString();
  if (!offer?.enabled || iso < offer.starts || iso >= offer.ends) throw tpjError("This discount code is unavailable.", 422);
  if (offer.weekly) {
    const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));
    const slot=offer.weekly[parts.weekday], time=parts.hour+':'+parts.minute;
    if (!slot || time < slot.start || time >= slot.end) throw tpjError('This discount code is unavailable at this time.',422);
  }
  const bases=items.map((item,index)=>basis(item,item.unitCents,offer.itemIds,index));
  const subtotal=items.reduce((sum,item,i)=>sum+bases[i].unit*item.quantity,0);
  const quantity=bases.reduce((sum,b)=>sum+b.quantity,0);
  const capacity=items.reduce((sum,item,i)=>sum+bases[i].capacity*item.quantity,0);
  if(!quantity) throw tpjError('No eligible items for this discount code.',422);
  if (offer.maximumSpend!=null && subtotal>offer.maximumSpend) throw tpjError("The eligible subtotal exceeds the maximum spend.",422);
  if (subtotal < offer.minimum) throw tpjError("The eligible product subtotal is below this code’s minimum.", 422);
  if (quantity < (offer.minimumQuantity||1)) throw tpjError('The eligible item quantity is below this code’s minimum.',422);
  // Fixed amounts allocate exact cents without fractional unit prices. The
  // highest-price groups are allocated first, retaining a one-cent unit floor.
  // A partially discounted group can split one row into two prices; source
  // indices preserve its original selections and tray slot configuration.
  if (offer.amountType==='fixed') {
    const cents=Math.min(offer.fixedCents,offer.maximumCents??Number.MAX_SAFE_INTEGER,capacity);
    if(cents<=0)throw tpjError('This code does not reduce this order’s price.',422);
    let remaining=cents;
    const groups=new Map(), allocations=items.map(()=>({unit:0,extra:0}));
    for(const [i,item] of items.entries())if(bases[i].capacity){
      const key=bases[i].capacity;const g=groups.get(key)||{quantity:0,indices:[]};
      g.quantity+=item.quantity;g.indices.push(i);groups.set(key,g);
    }
    for(const [cap,g] of [...groups].sort((a,b)=>b[0]-a[0])){
      const amount=Math.min(remaining,cap*g.quantity),unit=Math.floor(amount/g.quantity);
      let extra=amount%g.quantity;remaining-=amount;
      for(const i of g.indices){const n=Math.min(extra,items[i].quantity);allocations[i]={unit,extra:n};extra-=n;}
    }
    return {code,cents,amountType:'fixed',fixedCents:offer.fixedCents,allocations,...(offer.afterTax?{afterTax:true}:{})};
  }
  let remaining=offer.maximumCents??Number.MAX_SAFE_INTEGER;
  // Group eligible equal-price units before capping. Splitting/reordering cart
  // rows cannot alter the savings; unit pricing remains consistent.
  const groups=new Map(),unitDiscounts=items.map(()=>0);
  for(const [i,item] of items.entries())if(bases[i].capacity){
    const {unit,capacity}=bases[i],key=unit+":"+capacity;const group=groups.get(key)||{quantity:0,indices:[],unit,capacity};
    group.quantity+=item.quantity;group.indices.push(i);groups.set(key,group);
  }
  for(const group of [...groups.values()].sort((a,b)=>b.unit-a.unit||b.capacity-a.capacity)){
    const unit=Math.max(0,Math.min(group.capacity,Math.round(group.unit*offer.percent/100),Math.floor(remaining/group.quantity)));
    remaining-=unit*group.quantity;
    for(const i of group.indices)unitDiscounts[i]=unit;
  }
  const cents=items.reduce((sum,item,i)=>sum+unitDiscounts[i]*item.quantity,0);
  if (!cents) throw tpjError("This code does not reduce this order’s price.", 422);
  return { code, cents, percent: offer.percent, unitDiscounts, ...(offer.afterTax?{afterTax:true}:{}) };
}

function tpjRewardCode(code){return typeof code==='string'&&code.trim().toUpperCase().startsWith('RWD-');}

async function tpjAvailableReward(env,code,verifiedEmail,now=new Date()){
 code=typeof code==='string'?code.trim().toUpperCase():'';
 if(!tpjRewardCode(code))return null;
 if(!/^RWD-[0-9A-F]{20}$/.test(code)||!verifiedEmail)throw tpjError('This private reward is unavailable. Verify your email and review eligible purchases.',422);
 const row=await env.DB.prepare(`SELECT r.* FROM tpj_loyalty_rewards r JOIN tpj_loyalty_members m ON m.environment=r.environment AND m.email=r.email WHERE r.environment=? AND r.email=? AND r.code=? AND r.expires_at>? AND m.deleted=0 AND m.applied=1 AND NOT EXISTS(SELECT 1 FROM tpj_loyalty_reward_claims c WHERE c.reward_id=r.id) AND NOT EXISTS(SELECT 1 FROM tpj_ticket_active_reward_reservations a WHERE a.reward_id=r.id) AND NOT EXISTS(SELECT 1 FROM tpj_loyalty_reward_voids v WHERE v.reward_id=r.id) AND NOT EXISTS(SELECT 1 FROM tpj_loyalty_point_holds h WHERE h.environment=r.environment AND h.email=r.email)`).bind(tpjOwnerEnv(env),verifiedEmail,code,now.toISOString()).first();
 if(!row)throw tpjError('This private reward is unavailable for this purchase.',422);return row;
}

function tpjRewardRule(row,scope){return {rewardId:row.id,code:row.code,name:'Converted loyalty reward',customerEmail:row.email,scope,applicationMode:'code',enabled:true,starts:row.created_at,ends:row.expires_at,amountType:'fixed',fixedCents:row.value_cents,minimum:row.minimum_cents,maximumSpend:row.maximum_cents,minimumQuantity:1};}

function tpjRewardSpend(row,subtotal){if(!Number.isSafeInteger(subtotal)||subtotal<row.minimum_cents||(row.maximum_cents!==null&&subtotal>row.maximum_cents))throw tpjError('The purchase subtotal is outside this reward’s spending rules.',422);}

const TPJ_ORDER_CHANNELS=['shop','cake_builder','menu','seasonal','sale','limited-drop','bake-sale','popup','custom-page','manual'];

function tpjOrderTagsSQL(a){
 const items=`json_each(${a}.payload_json,'$.order.items')`,claims=`json_each(${a}.payload_json,'$.saleClaims')`;
 return `(CASE WHEN ${a}.source='shop' AND json_type(${a}.payload_json,'$.orderAttribution.channels')='array' THEN json_extract(${a}.payload_json,'$.orderAttribution.channels') ELSE (SELECT COALESCE(json_group_array(DISTINCT channel),'[]') FROM (SELECT CASE WHEN json_extract(j.value,'$.channel') IN ('seasonal','sale') THEN json_extract(j.value,'$.channel') ELSE 'menu' END channel FROM ${items} j WHERE ${a}.source='shop' AND NOT EXISTS(SELECT 1 FROM ${claims} c JOIN tpj_menu_sales o ON o.id=json_extract(c.value,'$.id') WHERE o.category=json_extract(j.value,'$.category') AND o.pack_size=COALESCE(json_extract(j.value,'$.layers'),json_extract(j.value,'$.size'))) UNION ALL SELECT CASE json_extract(c.value,'$.kind') WHEN 'seasonal-preorder' THEN 'seasonal' WHEN 'limited-drop' THEN 'limited-drop' ELSE 'sale' END FROM ${claims} c WHERE ${a}.source='shop' UNION ALL SELECT 'cake_builder' WHERE ${a}.source='cake_builder' UNION ALL SELECT 'menu' WHERE ${a}.source='shop' AND NOT EXISTS(SELECT 1 FROM ${items}) AND NOT EXISTS(SELECT 1 FROM ${claims}))) END)`;
}

function tpjOrderChannelCondition(a,source){
 if(!source)return {sql:'1=1',args:[]};
 if(source==='shop'||source==='cake_builder')return {sql:`${a}.source=?`,args:[source]};
 return {sql:`EXISTS(SELECT 1 FROM json_each(${tpjOrderTagsSQL(a)}) tag WHERE tag.value=?)`,args:[source]};
}

function tpjOrderCampaignSQL(a){
 // Legacy claim identity can be recovered from the preserved offer relationship. Its current name is not a frozen historical label.
 return `(CASE WHEN ${a}.source='shop' AND json_type(${a}.payload_json,'$.orderAttribution.campaigns')='array' THEN json_extract(${a}.payload_json,'$.orderAttribution.campaigns') ELSE (SELECT COALESCE(json_group_array(json_object('id',id,'name',name,'frozen',frozen)),'[]') FROM (SELECT DISTINCT COALESCE(json_extract(j.value,'$.campaignId'),s.campaign_id,json_extract(j.value,'$.id')) id,COALESCE(json_extract(j.value,'$.campaignName'),json_extract(j.value,'$.offerName'),c.name,s.offer_name,json_extract(j.value,'$.id')) name,CASE WHEN json_extract(j.value,'$.campaignName') IS NOT NULL OR json_extract(j.value,'$.offerName') IS NOT NULL THEN 1 ELSE 0 END frozen FROM json_each(${a}.payload_json,'$.saleClaims') j LEFT JOIN tpj_menu_sales s ON s.id=json_extract(j.value,'$.id') LEFT JOIN tpj_menu_campaigns c ON c.id=s.campaign_id)) END)`;
}

const TPJ_SITE_ORIGIN = "https://www.thepastryjunkie.com";

const TPJ_PUBLIC_PAGE_PREFIX = "/pages/offers/";

function tpjPageHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

const TPJ_FEATURED_DESSERTS = {
  cupcakes: ["Loaded Cupcakes", "/images/Shop/Loaded Cupcakes/Strawberry Cupcake.webp"],
  jars: ["Cheesecake Jars", "/images/Shop/Cheesecake Jars/Oreo cheesecake Jar.webp"],
  banana: ["Banana Pudding", "/images/products/TPJBananaPuddingExplosion.png"]
};

const TPJ_PAGE_FONTS = ["ABeeZee", "Abel", "Abril Fatface", "Acme", "Actor", "Adamina", "Advent Pro", "Afacad", "Agbalumo", "Alata", "Alatsi", "Aldrich", "Alef", "Alegreya", "Alegreya Sans", "Alex Brush", "Alfa Slab One", "Alice", "Alike", "Allan", "Allerta", "Allura", "Amaranth", "Amatic SC", "Amiri", "Anaheim", "Andada Pro", "Andika", "Anonymous Pro", "Antic", "Antic Didone", "Antic Slab", "Anton", "Antonio", "Arapey", "Architects Daughter", "Archivo", "Archivo Black", "Archivo Narrow", "Arimo", "Arvo", "Asap", "Asap Condensed", "Assistant", "Asul", "Athiti", "Atkinson Hyperlegible", "Audiowide", "Average", "Bad Script", "Bai Jamjuree", "Baloo 2", "Balsamiq Sans", "Barlow", "Barlow Condensed", "Barlow Semi Condensed", "Bebas Neue", "Bellefair", "Belleza", "BenchNine", "Bevan", "Big Shoulders Display", "Bilbo", "BioRhyme", "Bitter", "Black Han Sans", "Black Ops One", "Bodoni Moda", "Bonbon", "Bowlby One SC", "Brawler", "Bree Serif", "Bricolage Grotesque", "Brygada 1918", "Bungee", "Bungee Shade", "Butcherman", "Cabin", "Cabin Condensed", "Cabin Sketch", "Cagliostro", "Cairo", "Caladea", "Calistoga", "Cambay", "Cantarell", "Cantata One", "Capriola", "Carattere", "Cardo", "Carlito", "Catamaran", "Caudex", "Caveat", "Cedarville Cursive", "Chakra Petch", "Changa", "Charm", "Charmonman", "Chau Philomene One", "Chewy", "Chicle", "Chivo", "Cinzel", "Cinzel Decorative", "Comfortaa", "Comic Neue", "Commissioner", "Concert One", "Contrail One", "Cormorant Garamond", "Courgette", "Crete Round", "Crimson Pro", "Crimson Text", "Cuprum", "Damion", "Dancing Script", "Darker Grotesque", "David Libre", "Dela Gothic One", "Didact Gothic", "Diplomata", "DM Mono", "DM Sans", "DM Serif Display", "Domine", "Dosis", "Duru Sans", "EB Garamond", "Economica", "Edu NSW ACT Foundation", "El Messiri", "Encode Sans", "Ephesis", "Epilogue", "Exo", "Exo 2", "Faustina", "Figtree", "Fira Code", "Fira Mono", "Fira Sans", "Fira Sans Condensed", "Fjalla One", "Fleur De Leah", "Forum", "Fraunces", "Fredoka", "Fugaz One", "Gabarito", "Gabriela", "Gelasio", "Georama", "Gloria Hallelujah", "Gochi Hand", "Gothic A1", "Graduate", "Grand Hotel", "Great Vibes", "Gruppo", "Gudea", "Hammersmith One", "Handlee", "Hanken Grotesk", "Happy Monkey", "Heebo", "Hind", "Hind Madurai", "Hind Siliguri", "Hind Vadodara", "Holtwood One SC", "Homemade Apple", "Hubballi", "Hurricane", "IBM Plex Mono", "IBM Plex Sans", "IBM Plex Serif", "Imbue", "Inconsolata", "Inter", "Italiana", "Italianno", "Josefin Sans", "Josefin Slab", "Jost", "Kanit", "Karla", "Kaushan Script", "Khand", "Lalezar", "Lateef", "Lato", "Lavishly Yours", "League Spartan", "Lekton", "Lexend", "Libre Baskerville", "Libre Caslon Text", "Libre Franklin", "Lilita One", "Limelight", "Literata", "Lobster", "Lobster Two", "Londrina Solid", "Long Cang", "Lora", "Love Ya Like A Sister", "M PLUS 1", "M PLUS Rounded 1c", "Mada", "Maitree", "Manrope", "Marcellus", "Marck Script", "Martel", "Martel Sans", "Maven Pro", "Merienda", "Merriweather", "Merriweather Sans", "Mitr", "Monda", "Monoton", "Montserrat", "Mulish", "Nanum Gothic", "Neuton", "Niconne", "Noto Sans", "Noto Sans Display", "Noto Serif", "Noto Serif Display", "Nunito", "Nunito Sans", "Oleo Script", "Open Sans", "Orbitron", "Oswald", "Outfit", "Overpass", "Oxanium", "Pacifico", "Parisienne", "Patua One", "Paytone One", "Petrona", "Philosopher", "Play", "Playfair Display", "Poppins", "Prata", "Prompt", "PT Sans", "PT Serif", "Questrial", "Quicksand", "Raleway", "Righteous", "Roboto", "Roboto Condensed", "Roboto Mono", "Roboto Slab", "Rokkitt", "Ropa Sans", "Rosario", "Rubik", "Ruda", "Russo One", "Sacramento", "Saira", "Sanchez", "Satisfy", "Shadows Into Light", "Signika", "Slabo 27px", "Sora", "Source Sans 3", "Space Grotesk", "Space Mono", "Spectral", "Tangerine", "Teko", "Tinos", "Titillium Web", "Ubuntu", "Unna", "Urbanist", "Varela Round", "Vollkorn", "Work Sans", "Yanone Kaffeesatz", "Yeseva One", "Zilla Slab"];

const TPJ_PAGE_ROLES = {"headline": "h1", "title": ".feature-sections h2,.feature-sections summary", "paragraph": ".feature-copy p:not(.feature-subtitle),.feature-sections p,.feature-sections blockquote", "label": ".feature-subtitle,.event-facts,.contact-section label,nav a,.feature-products span", "button": ".ticket-button"};

function tpjPageTypography(raw){
 if(raw==null)return null;
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw tpjError('Invalid typography.');
 const fonts=raw.uploads??[];if(!Array.isArray(fonts)||fonts.length>2)throw tpjError('Use at most two uploaded fonts per page.');
 const ids=new Set(),uploads=fonts.map(f=>{
  if(!f||!/^custom-[a-f0-9]{16}$/.test(f.id)||ids.has(f.id)||typeof f.name!=='string'||!f.name.trim()||f.name.length>80||typeof f.data!=='string'||f.data.length>88000||!/^[A-Za-z0-9+/]+={0,2}$/.test(f.data))throw tpjError('Invalid uploaded WOFF2 font.');
  let bytes;try{bytes=Uint8Array.from(atob(f.data),c=>c.charCodeAt(0));}catch{throw tpjError('Invalid uploaded WOFF2 font.');}
  if(bytes.length<48||bytes.length>65536||String.fromCharCode(...bytes.slice(0,4))!=='wOF2')throw tpjError('Choose a WOFF2 file under 64 KB.');
  const v=new DataView(bytes.buffer);if(v.getUint32(8)!==bytes.length||v.getUint16(12)<1||v.getUint16(12)>128||v.getUint16(14)!==0||v.getUint32(16)>8*1024*1024||v.getUint32(20)>bytes.length-48)throw tpjError('Invalid WOFF2 header.');
  ids.add(f.id);return {id:f.id,name:f.name.trim(),data:f.data};
 });
 if(!raw.roles||typeof raw.roles!=='object'||Array.isArray(raw.roles))throw tpjError('Choose typography roles.');
 const roles={};for(const role of Object.keys(TPJ_PAGE_ROLES)){const x=raw.roles[role];if(!x)continue;
  if(!x||typeof x!=='object'||!['inherit','system','Georgia',...TPJ_PAGE_FONTS,...ids].includes(x.font)||!['normal','italic'].includes(x.style)||!Number.isInteger(x.size)||x.size<10||x.size>112||!Number.isInteger(x.weight)||x.weight<100||x.weight>900||x.weight%100||!Number.isFinite(x.lineHeight)||x.lineHeight<0.8||x.lineHeight>2.5||!Number.isFinite(x.spacing)||x.spacing< -3||x.spacing>12||!['left','center','right','justify'].includes(x.align))throw tpjError('Check the typography settings for '+role+'.');
  roles[role]={font:x.font,style:x.style,size:x.size,weight:x.weight,lineHeight:x.lineHeight,spacing:x.spacing,align:x.align};
 }
 return {uploads,roles};
}

function tpjPageStyle(raw){if(raw==null)return null;if(!raw||typeof raw!=='object'||Array.isArray(raw))throw tpjError('Invalid page styles.');const colors=['background','gradientEnd','text','card','border','button','buttonText','hover','header','footer'];const out={};for(const k of colors){if(typeof raw[k]!=='string'||!/^#[0-9a-f]{6}$/i.test(raw[k]))throw tpjError('Choose a valid '+k+' color.');out[k]=raw[k].toLowerCase();}if(!['solid','gradient'].includes(raw.backgroundMode)||!['auto','one','two','three'].includes(raw.columns)||!['left','center','right'].includes(raw.headerAlign)||!Number.isInteger(raw.cardRadius)||raw.cardRadius<0||raw.cardRadius>32||!Number.isInteger(raw.gap)||raw.gap<0||raw.gap>48||!Number.isInteger(raw.padding)||raw.padding<8||raw.padding>64||!Number.isInteger(raw.buttonRadius)||raw.buttonRadius<0||raw.buttonRadius>48||!Number.isInteger(raw.imageX)||raw.imageX<0||raw.imageX>100||!Number.isInteger(raw.imageY)||raw.imageY<0||raw.imageY>100||!Number.isInteger(raw.imageZoom)||raw.imageZoom<100||raw.imageZoom>250||!['cover','contain'].includes(raw.imageFit))throw tpjError('Check layout, spacing and crop settings.');return {...out,backgroundMode:raw.backgroundMode,columns:raw.columns,headerAlign:raw.headerAlign,cardRadius:raw.cardRadius,gap:raw.gap,padding:raw.padding,buttonRadius:raw.buttonRadius,imageX:raw.imageX,imageY:raw.imageY,imageZoom:raw.imageZoom,imageFit:raw.imageFit,footerVisible:raw.footerVisible===true};}

const TPJ_CREATIVE_EFFECTS={"classic":"text-transform:none","uppercase":"text-transform:uppercase","lowercase":"text-transform:lowercase","title-case":"text-transform:capitalize","small-caps":"font-variant-caps:small-caps","airy":"letter-spacing:.15em!important","tight":"letter-spacing:-.06em!important","wide":"letter-spacing:.25em!important","bold":"font-weight:800!important","light":"font-weight:300!important","italic":"font-style:italic!important","underline":"text-decoration:underline;text-underline-offset:.2em","double-underline":"text-decoration:underline double;text-underline-offset:.18em","dotted-underline":"text-decoration:underline dotted;text-underline-offset:.2em","wave-underline":"text-decoration:underline wavy;text-underline-offset:.2em","soft-shadow":"text-shadow:1px 2px 4px #40282055","hard-shadow":"text-shadow:3px 3px 0 #c99b90","long-shadow":"text-shadow:1px 1px #c99b90,2px 2px #c99b90,3px 3px #c99b90,4px 4px #c99b90","emboss":"text-shadow:0 -1px #fff,0 1px #765249","glow":"text-shadow:0 0 8px #b5578055,0 0 16px #b5578033","outline":"-webkit-text-stroke:1px currentColor;color:transparent!important;-webkit-text-stroke-color:#812645","double-outline":"-webkit-text-stroke:1px #812645;color:#fff!important;text-shadow:2px 2px #812645","berry-gradient":"background:linear-gradient(120deg,#812645,#a74a63);background-clip:text;-webkit-background-clip:text;color:transparent!important","cocoa-gradient":"background:linear-gradient(135deg,#402820,#93604d);background-clip:text;-webkit-background-clip:text;color:transparent!important","rose-gradient":"background:linear-gradient(120deg,#a52e54,#7b3046,#a65370);background-clip:text;-webkit-background-clip:text;color:transparent!important","highlight":"background:#f4d6df;color:#402820!important;padding:.12em .25em;box-decoration-break:clone","rule-below":"border-bottom:2px solid currentColor;padding-bottom:.35em","rule-above":"border-top:2px solid currentColor;padding-top:.35em","framed":"border:1px solid currentColor;padding:.3em .5em","marker":"background:linear-gradient(transparent 60%,#efc6d6 60%);color:#402820!important"};

const TPJ_CREATIVE_BUTTONS={"pill":"border-radius:999px","square":"border-radius:0","soft":"border-radius:8px","rounded":"border-radius:18px","capsule-wide":"border-radius:999px;padding:.85em 2.5em","compact":"border-radius:6px;padding:.45em .9em","large":"border-radius:12px;padding:1.15em 2.25em","full-width":"display:block;width:100%;text-align:center","outline":"background:transparent!important;color:#812645!important;border:2px solid currentColor;border-radius:8px","outline-pill":"background:transparent!important;color:#812645!important;border:2px solid currentColor;border-radius:999px","double-border":"background:#812645!important;color:white!important;border:4px double #fff;border-radius:8px","dashed":"background:transparent!important;color:#812645!important;border:2px dashed currentColor;border-radius:8px","underline":"background:transparent!important;color:#812645!important;border:0;border-radius:0;text-decoration:underline;text-underline-offset:.25em","shadow":"border-radius:8px;box-shadow:0 5px 12px #40282040","offset-shadow":"border-radius:0;box-shadow:4px 4px 0 #c995a7","gradient":"background:linear-gradient(125deg,#812645,#a52e54)!important;color:#fff!important;border-radius:8px","cocoa":"background:#402820!important;color:#fff!important;border-radius:8px","cream":"background:#fae9dc!important;color:#402820!important;border:1px solid #a48879;border-radius:8px","rose":"background:#eac4d1!important;color:#402820!important;border-radius:999px","letterpress":"background:#fffaf7!important;color:#402820!important;border:1px solid #b89788;box-shadow:inset 0 -3px #e3c7b8;border-radius:5px"};

const TPJ_CREATIVE_MOTIONS={"fade":"from{opacity:.2}to{opacity:1}","rise":"from{opacity:.4;transform:translateY(18px)}to{opacity:1;transform:none}","drop":"from{opacity:.4;transform:translateY(-18px)}to{opacity:1;transform:none}","slide-left":"from{opacity:.4;transform:translateX(-18px)}to{opacity:1;transform:none}","slide-right":"from{opacity:.4;transform:translateX(18px)}to{opacity:1;transform:none}","zoom-in":"from{opacity:.4;transform:scale(.92)}to{opacity:1;transform:none}","zoom-out":"from{opacity:.4;transform:scale(1.04)}to{opacity:1;transform:none}","rotate-in":"from{opacity:.4;transform:rotate(-3deg) scale(.97)}to{opacity:1;transform:none}","rotate-right":"from{opacity:.4;transform:rotate(3deg) scale(.97)}to{opacity:1;transform:none}","flip-x":"from{opacity:.5;transform:perspective(800px) rotateX(25deg)}to{opacity:1;transform:none}","flip-y":"from{opacity:.5;transform:perspective(800px) rotateY(25deg)}to{opacity:1;transform:none}","reveal-up":"from{clip-path:inset(100% 0 0)}to{clip-path:inset(0)}","reveal-down":"from{clip-path:inset(0 0 100%)}to{clip-path:inset(0)}","reveal-left":"from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}","reveal-right":"from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0)}","reveal-center":"from{clip-path:inset(0 50%)}to{clip-path:inset(0)}","reveal-circle":"from{clip-path:circle(0% at center)}to{clip-path:circle(100% at center)}","bounce":"0%{transform:translateY(12px)}55%{transform:translateY(-5px)}100%{transform:none}","spring":"0%{transform:scale(.92)}60%{transform:scale(1.025)}100%{transform:none}","sway":"0%{transform:rotate(-2deg)}50%{transform:rotate(1deg)}100%{transform:none}","tilt-left":"0%{transform:skewX(-4deg);opacity:.5}100%{transform:none;opacity:1}","tilt-right":"0%{transform:skewX(4deg);opacity:.5}100%{transform:none;opacity:1}","stretch-x":"from{transform:scaleX(.85);opacity:.5}to{transform:none;opacity:1}","stretch-y":"from{transform:scaleY(.85);opacity:.5}to{transform:none;opacity:1}","focus":"from{filter:blur(4px);opacity:.6}to{filter:none;opacity:1}"};

const TPJ_CREATIVE_LAYOUTS={"natural":"","stack-center":"text-align:center","stack-start":"text-align:left","stack-end":"text-align:right","compact":"padding:12px!important","roomy":"padding:clamp(18px,5vw,64px)!important","framed":"border:3px double currentColor!important","flat":"border:0!important;border-radius:0!important;box-shadow:none!important","edge":"border-left:5px solid currentColor!important","band":"border-block:2px solid currentColor!important"};

const TPJ_CREATIVE_RATIOS={"landscape":"16/9","photo":"4/3","square":"1/1","portrait":"3/4","tall":"2/3","wide":"21/9"};

const TPJ_CREATIVE_FRAMES={"plain":"border-radius:0","soft":"border-radius:16px","round":"border-radius:50%","arch":"border-radius:50% 50% 0 0","border":"border:4px solid #fff;box-shadow:0 0 0 1px #a48879","polaroid":"border:10px solid #fff;border-bottom-width:28px;box-shadow:0 4px 12px #40282033"};

const TPJ_CREATIVE_FILTERS={"natural":"","grayscale":"grayscale(1)","sepia":"sepia(.7)","warm":"sepia(.25) saturate(1.2)","cool":"hue-rotate(12deg) saturate(.8)","contrast":"contrast(1.25)","soft":"contrast(.85) saturate(.85)"};

function tpjCreativeConfig(raw){
 if(raw===undefined)return {};if(!raw||typeof raw!=='object'||Array.isArray(raw))throw tpjError('Invalid creative design.');
 const maps={headingEffect:TPJ_CREATIVE_EFFECTS,buttonPreset:TPJ_CREATIVE_BUTTONS,motion:TPJ_CREATIVE_MOTIONS,layoutPreset:TPJ_CREATIVE_LAYOUTS,imageRatio:TPJ_CREATIVE_RATIOS,imageFrame:TPJ_CREATIVE_FRAMES,imageFilter:TPJ_CREATIVE_FILTERS,imageSide:{left:1,right:1}};
 const bounds={motionDuration:[150,1500],motionDelay:[0,1000],imageRotate:[-180,180],imageOpacity:[10,100],imageBrightness:[50,150]};const out={};
 for(const [k,v] of Object.entries(raw)){if(Object.hasOwn(maps,k)){if(typeof v!=='string'||!Object.hasOwn(maps[k],v))throw tpjError('Choose a valid creative preset.');}else if(Object.hasOwn(bounds,k)){const [min,max]=bounds[k];if(!Number.isInteger(v)||v<min||v>max)throw tpjError('Check creative design values.');}else throw tpjError('Unknown creative setting.');out[k]=v;}return out;
}

const TPJ_SECTION_ARRANGEMENTS=['editorial','centered','split','rail','feature'];

const TPJ_STUDIO_ART={
  'wedding-cake':['/images/products/Floral%20two-tier%20wedding%20cake%20with%20gold%20leaf-23.png','Two-tier floral cake with gold leaf'],
  'loaded-cupcakes':['/images/products/TPJLoadedCupcakes.png','The Pastry Junkie loaded cupcakes'],
  'dessert-jars':['/images/products/TPJDessertJarsCollection.png','The Pastry Junkie dessert jar collection'],
  'strawberry-jar':['/images/products/Strawberry%20crunch%20jar%20on%20mirrored%20tray-12.png','Strawberry crunch jar on a mirrored tray'],
  'buttercream-flowers':['/images/products/Handmade%20buttercream%20flower%20gift%20box-11.png','Handmade buttercream flower gift box'],
  'celebration-cake':['/images/products/Pink%20and%20Blue%20Jellyfish-Themed%20Celebration%20Cake-18.png','Pink and blue celebration cake'],
  'baker':['/images/products/erykah%20with%20desserts.jpg','Erykah with her desserts'],
  'gift-cake':['/images/products/Heart-Shaped%20Photo%20Cake%20Gift%20Arrangement-13.png','Heart-shaped photo cake gift arrangement']
};

function tpjSectionText(value,rich){
  if(!rich)return tpjPageHTML(value);
  // Match a bounded inline vocabulary and escape every content segment before emitting markup.
  const tags={'**':'strong','__':'u','*':'em','~~':'s'};
  const pattern=/(\*\*|__|~~|\*)([^\n*]{1,400}?)\1|\[([^\]\n]{1,100})\]\((\/(?:events|sale|pages\/(?:shop\.html|contact\.html|cake-builder\.html|gift-cards\.html|offers\/[a-z0-9-]+)))\)/g;
  let last=0,html='';
  for(const match of value.matchAll(pattern)){
    html+=tpjPageHTML(value.slice(last,match.index));
    html+=match[1]?'<'+tags[match[1]]+'>'+tpjPageHTML(match[2])+'</'+tags[match[1]]+'>':
      '<a href="'+tpjPageHTML(TPJ_SITE_ORIGIN+match[4])+'">'+tpjPageHTML(match[3])+'</a>';
    last=match.index+match[0].length;
  }
  return html+tpjPageHTML(value.slice(last));
}

const TPJ_SECTION_ARRANGEMENT_CSS=`
.feature-sections>section[data-section-arrangement]{box-sizing:border-box;min-width:0;display:grid;gap:clamp(.65rem,1.6vw,1.25rem);align-content:start}
.feature-sections>section[data-section-arrangement]>:is(h2,p,ul,ol,blockquote,figure){margin-block:0;min-width:0}
.feature-sections>section[data-section-arrangement="editorial"]{justify-items:start;grid-template-columns:minmax(0,1fr);border-inline-start:3px solid currentColor}
.feature-sections>section[data-section-arrangement="editorial"]>.copy{max-inline-size:64ch}
.feature-sections>section[data-section-arrangement="centered"]{justify-items:center;text-align:center;align-content:center}
.feature-sections>section[data-section-arrangement="centered"]>:is(details,form,table,ul,ol,div){width:100%;max-width:42rem}
.feature-sections>section[data-section-arrangement="centered"]>:is(ul,ol,form){text-align:start}
.feature-sections>section[data-section-arrangement="split"]{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
.feature-sections>section[data-section-arrangement="split"]>h2{grid-column:1}
.feature-sections>section[data-section-arrangement="split"]>:is(ul,ol,table,form,figure,div,details){grid-column:1/-1}
.feature-sections>section[data-section-arrangement="split"]>.section-image{grid-column:2;grid-row:1/span 2}
.feature-sections>section[data-section-arrangement="split"] .studio-image-text{grid-template-columns:repeat(2,minmax(0,1fr))}
.feature-sections>section[data-section-arrangement="rail"]{grid-template-columns:minmax(0,1fr) minmax(0,2fr)}
.feature-sections>section[data-section-arrangement="rail"]>h2{position:relative;grid-column:1;grid-row:1/span 3}
.feature-sections>section[data-section-arrangement="rail"]>h2~*{grid-column:2}
.feature-sections>section[data-section-arrangement="rail"]:not(:has(>h2))>*{grid-column:1/-1}
.feature-sections>section[data-section-arrangement="feature"]{justify-items:stretch;gap:clamp(1rem,3vw,2.5rem);padding:clamp(1.2rem,4vw,3.5rem);border-block:2px solid currentColor}
.feature-sections>section[data-section-arrangement="feature"]>h2{max-inline-size:21ch;line-height:1.03}
.feature-sections>section[data-section-arrangement="feature"]>.copy{max-inline-size:55ch}
.feature-sections>section:is(.authored-divider,.authored-spacer)[data-section-arrangement]> *{grid-column:1/-1;width:100%}
.feature-sections>.authored-divider[data-section-arrangement="centered"]>hr{width:35%;border-top-style:dashed}
.feature-sections>.authored-divider[data-section-arrangement="split"]>hr{border-top:4px double currentColor}
.feature-sections>.authored-divider[data-section-arrangement="rail"]>hr{margin-inline-end:35%;width:65%;border-top-style:dotted}
.feature-sections>.authored-divider[data-section-arrangement="feature"]>hr{height:3px;border:0;background:linear-gradient(90deg,transparent,currentColor,transparent)}
.feature-sections>.authored-spacer[data-section-arrangement="centered"]{max-width:42rem;width:100%;justify-self:center}
.feature-sections>.authored-spacer[data-section-arrangement="split"]{border-inline:1px solid currentColor}
.feature-sections>.authored-spacer[data-section-arrangement="rail"]{margin-inline-start:clamp(0px,4vw,4rem)}
.feature-sections>.authored-spacer[data-section-arrangement="feature"]{border-block:1px solid currentColor}
@media(max-width:700px){
  .feature-sections>section:is([data-section-arrangement="split"],[data-section-arrangement="rail"]){grid-template-columns:minmax(0,1fr)}
  .feature-sections>section:is([data-section-arrangement="split"],[data-section-arrangement="rail"])>*{grid-column:1!important;grid-row:auto!important}
  .feature-sections>section[data-section-arrangement="split"] .studio-image-text{grid-template-columns:minmax(0,1fr)}
}`;

function tpjCreativeCSS(blocks){const rules=[],motion=new Set();
 if(blocks.some(block=>block.arrangement))rules.push(TPJ_SECTION_ARRANGEMENT_CSS);
 if(blocks.some(b=>['accordion','comparison','location','notice','timeline','image-text'].includes(b.type)))rules.push('.feature-sections .studio-accordion details{border-bottom:1px solid #ceb9b0;padding:.75rem 0}.feature-sections .studio-accordion summary{cursor:pointer;font-weight:700}.studio-comparison{width:100%;border-collapse:collapse;table-layout:fixed}.studio-comparison :is(th,td){padding:.6em;border-bottom:1px solid #d5beb4;overflow-wrap:anywhere;text-align:start}.studio-comparison th{font-weight:700}.studio-location a{color:inherit;text-underline-offset:.2em}.feature-sections>.authored-notice{background:#f4d6df;border-inline-start:4px solid #812645}.studio-timeline{list-style:none;padding-left:1rem;border-left:2px solid currentColor}.studio-timeline li{position:relative;padding:0 0 1rem 1rem}.studio-timeline li:before{content:"";position:absolute;width:.65rem;height:.65rem;left:-1.39rem;top:.45rem;background:currentColor;border-radius:50%}.studio-image-text{display:grid;grid-template-columns:1fr 1fr;gap:clamp(12px,3vw,36px);align-items:center}.studio-image-text>*{min-width:0}.studio-image-text .section-image{width:100%}@media(max-width:700px){.studio-image-text{grid-template-columns:1fr!important}.studio-image-text .section-image{order:0!important}}');
 for(const b of blocks){const x=b.creative;if(!x)continue;const q='.feature-sections>section[data-block-key="'+b.id+'"]';const add=(target,props)=>{if(props)rules.push(q+target+'{'+props+'}')};
 if(x.layoutPreset)add('',TPJ_CREATIVE_LAYOUTS[x.layoutPreset]);if(x.headingEffect)add(' :is(h2,summary)',TPJ_CREATIVE_EFFECTS[x.headingEffect]);if(x.buttonPreset){add(' .ticket-button',TPJ_CREATIVE_BUTTONS[x.buttonPreset]);add(' .ticket-button:focus-visible','outline:3px solid #b76a89;outline-offset:3px');}
 if(x.imageRatio)add(' .section-image','aspect-ratio:'+TPJ_CREATIVE_RATIOS[x.imageRatio]);if(x.imageFrame)add(' .section-image',TPJ_CREATIVE_FRAMES[x.imageFrame]);if(x.imageSide==='right')add(' .studio-image-text .section-image','order:1');if(x.imageRotate!==undefined||x.imageOpacity!==undefined||x.imageBrightness!==undefined||x.imageFilter){const filter=TPJ_CREATIVE_FILTERS[x.imageFilter]||'';add(' .section-image img','transform:scale(var(--section-zoom,1)) rotate('+(x.imageRotate??0)+'deg);opacity:'+((x.imageOpacity??100)/100)+';filter:brightness('+((x.imageBrightness??100)/100)+') '+filter);}
 if(x.motion){motion.add(x.motion);rules.push('@media(prefers-reduced-motion:no-preference){'+q+'{animation:tpj-studio-'+x.motion+' '+(x.motionDuration??500)+'ms ease-out '+(x.motionDelay??0)+'ms both}}');}
 }

 if(blocks.some(b=>b.type==='canvas'||b.overlay))rules.push('.studio-free-layer.studio-free-image{overflow:hidden}.studio-free-image img{display:block;width:100%;height:100%;max-width:none;pointer-events:none}.studio-free-canvas{position:relative;isolation:isolate;overflow:hidden;width:100%;min-width:0}.studio-free-layer{position:absolute;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;overflow:auto;box-sizing:border-box;text-decoration:none;white-space:pre-wrap;overflow-wrap:anywhere}.studio-free-layer span{max-width:100%;padding:4px;min-width:0}.studio-free-button:focus-visible{outline:3px solid #a02e56;outline-offset:-3px}');
 for(const b of blocks.filter(b=>b.type==='canvas'||b.overlay)){const q='.feature-sections>section[data-block-key="'+b.id+'"] .studio-free-canvas';const sizes={desktop:'(min-width:1001px)',tablet:'(min-width:701px) and (max-width:1000px)',phone:'(max-width:700px)'};for(const [device,query] of Object.entries(sizes)){const props=b.overlay?[]:[q+'{height:'+(b.canvasHeights?.[device]??(device==='phone'?600:440))+'px}'];for(const [i,e] of (b.elements||[]).entries()){const p=e.positions[device],style=e.deviceStyles?.[device]||{},radius={rectangle:'0',rounded:'12px',ellipse:'50%',pill:'999px'}[e.shape],selector=q+' [data-free-layer="'+e.id+'"]';props.push(selector+'{left:'+p.x+'%;top:'+p.y+'%;width:'+p.w+'%;height:'+p.h+'%;z-index:'+(i+1)+';color:'+e.color+';background:'+(e.kind==='text'?'transparent':e.fill)+';border-radius:'+radius+';font-size:'+(style.fontSize??(device==='phone'?Math.min(e.size,36):e.size))+'px;opacity:'+((style.opacity??100)/100)+';'+(style.hidden?'display:none;':'')+'text-align:'+e.align+';justify-content:'+({left:'flex-start',center:'center',right:'flex-end'}[e.align])+'}');}rules.push('@media'+query+'{'+props.join('')+'}');}}

 if(blocks.some(b=>b.overlay))rules.push('.feature-sections>section[data-overlay-layers]{position:relative;isolation:isolate}.studio-free-canvas.studio-overlay{position:absolute;inset:0;z-index:2;pointer-events:none}.studio-overlay .studio-free-button{pointer-events:auto}.studio-overlay .studio-free-layer{overflow:hidden}');
 for(const m of motion)rules.push('@keyframes tpj-studio-'+m+'{'+TPJ_CREATIVE_MOTIONS[m]+'}');return rules;
}

function tpjPageDesignCSS(p){
 const typography=tpjPageTypography(p.typography),style=tpjPageStyle(p.style),rules=[],links=new Set();
 if(typography){for(const f of typography.uploads)rules.push(`@font-face{font-family:"${f.id}";src:url(data:font/woff2;base64,${f.data}) format("woff2");font-display:swap}`);
 for(const [role,r] of Object.entries(typography.roles)){const family=r.font==='inherit'?null:r.font==='system'?'system-ui,sans-serif':r.font==='Georgia'?'Georgia,serif':`"${r.font}",${role==='headline'||role==='title'?'Georgia,serif':'system-ui,sans-serif'}`;
 if(TPJ_PAGE_FONTS.includes(r.font))links.add('https://fonts.googleapis.com/css2?family='+encodeURIComponent(r.font).replace(/%20/g,'+')+'&display=swap');
 const size=role==='headline'?`clamp(${Math.min(24,r.size)}px,8vw,${r.size}px)`:`${r.size}px`;rules.push(`${TPJ_PAGE_ROLES[role]}{${family?`font-family:${family}!important;`:""}font-style:${r.style}!important;font-size:${size}!important;font-weight:${r.weight}!important;line-height:${r.lineHeight}!important;letter-spacing:${r.spacing}px!important;text-align:${r.align}!important}`);
 }}
 if(style){const x=style;rules.push(`body{background:${x.backgroundMode==='gradient'?`linear-gradient(135deg,${x.background},${x.gradientEnd})`:x.background};color:${x.text}}header{background:${x.header};justify-content:${{left:'flex-start',center:'center',right:'flex-end'}[x.headerAlign]};flex-wrap:wrap} .feature:not(.layout-poster.with-art):not(.layout-cinema.with-art),.feature-sections>section,.feature-products a,.offer-list a{background:${x.card}!important;border-color:${x.border};border-radius:${x.cardRadius}px} .feature-sections{gap:${x.gap}px;${x.columns==='auto'?'':`grid-template-columns:repeat(${({one:1,two:2,three:3})[x.columns]},minmax(0,1fr));`}} .feature-copy,.feature-sections>section{padding:clamp(12px,5vw,${x.padding}px)}.ticket-button,.layout-poster .ticket-button{background:${x.button};color:${x.buttonText};border-radius:${x.buttonRadius}px}.ticket-button:hover,.ticket-button:focus-visible{background:${x.hover}}.visual{overflow:hidden}.visual img{object-fit:${x.imageFit}!important;object-position:${x.imageX}% ${x.imageY}%;transform:scale(${x.imageZoom/100});transform-origin:${x.imageX}% ${x.imageY}%}.feature-footer{background:${x.footer};border-top:1px solid ${x.border};padding:1.25rem 5vw;display:flex;gap:1rem;flex-wrap:wrap;justify-content:center}.feature-footer a{color:${x.text}}@media(max-width:700px){.feature-sections{grid-template-columns:minmax(0,1fr)}}`);}
 for(const b of p.blocks||[]){const x=b.appearance;if(!x)continue;const q='.feature-sections>section[data-block-key="'+b.id+'"]',v=[];if(x.background)v.push('background:'+(x.gradientEnd?'linear-gradient(135deg,'+x.background+','+x.gradientEnd+')':x.background)+'!important');if(x.text)v.push('color:'+x.text+'!important');if(x.border)v.push('border-color:'+x.border+'!important');if(x.padding!==undefined)v.push('padding:'+x.padding+'px!important');if(x.radius!==undefined)v.push('border-radius:'+x.radius+'px!important');if(x.align)v.push('text-align:'+x.align+'!important');if(v.length)rules.push(q+'{'+v.join(';')+'}');if(x.text)rules.push(q+' :is(h2,p,summary){color:'+x.text+'!important}');if(x.button)rules.push(q+' .ticket-button{background:'+x.button+'!important}');if(x.buttonText)rules.push(q+' .ticket-button{color:'+x.buttonText+'!important}');if(x.hover)rules.push(q+' .ticket-button:is(:hover,:focus-visible){background:'+x.hover+'!important}');if(x.mobilePadding!==undefined)rules.push('@media(max-width:600px){'+q+'{padding:'+x.mobilePadding+'px!important}}');}
 if((p.blocks||[]).some(b=>['divider','spacer','columns','list','callout','schedule'].includes(b.type)))rules.push('.feature-sections>.authored-divider,.feature-sections>.authored-spacer,.feature-sections>.authored-columns{grid-column:1/-1}.feature-sections>.authored-divider,.feature-sections>.authored-spacer{background:transparent;border:0;padding:0;box-shadow:none}.authored-divider hr{border:0;border-top:1px solid currentColor;opacity:.25;margin:0}.tpj-authored-columns{display:grid;grid-template-columns:1fr 1fr;gap:clamp(1rem,4vw,3rem)}.tpj-authored-columns p{margin:0}.feature-sections>.authored-callout{border-left:5px solid #a52e54;background:#f9e5ec}.authored-schedule li{padding:.6rem 0;border-bottom:1px solid #ead9d3}.authored-list li{padding:.25rem 0}@media(max-width:700px){.tpj-authored-columns{grid-template-columns:1fr}}');
 if((p.blocks||[]).some(b=>b.responsive&&Object.keys(b.responsive).length)){rules.push('.feature-sections{grid-template-columns:repeat(12,minmax(0,1fr))!important}.feature-sections>section{min-width:0;grid-column:span 6}.feature-sections>section[data-part],.feature-sections>.authored-divider,.feature-sections>.authored-spacer,.feature-sections>.authored-columns{grid-column:span 12}@media(max-width:700px){.feature-sections>section{grid-column:span 12}}');for(const b of p.blocks||[]){for(const [device,x] of Object.entries(b.responsive||{})){const selector='.feature-sections>section[data-block-key="'+b.id+'"]';const props=[];if(x.span!==undefined)props.push('grid-column:span '+x.span+'!important');if(x.padding!==undefined)props.push('padding:'+x.padding+'px!important');if(x.hidden===true)props.push('display:none!important');if(!props.length)continue;const query={desktop:'(min-width:1001px)',tablet:'(min-width:701px) and (max-width:1000px)',phone:'(max-width:700px)'}[device];rules.push('@media'+query+'{'+selector+'{'+props.join(';')+'}}');}}}

 if((p.blocks||[]).some(b=>["features", "steps", "stats", "pricing", "hours", "checklist", "testimonials", "contact-card", "link-list", "catalog", "countdown", "shape"].includes(b.type)))rules.push(`.studio-features,.studio-stats,.studio-pricing,.studio-products,.studio-testimonials{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));gap:1rem}.studio-features article,.studio-pricing article,.studio-products article,.studio-testimonials figure{min-width:0;margin:0;padding:1rem;border:1px solid #d5beb4;border-radius:.65rem;overflow-wrap:anywhere}.studio-features h3,.studio-products h3,.studio-pricing h3{margin:0 0 .5rem;font-size:1.1em}.studio-stats article{text-align:center;padding:1rem;border-bottom:3px solid currentColor}.studio-stats h3{font-size:clamp(1.5rem,4vw,3rem);margin:0}.studio-pricing article{border-top:4px solid currentColor}.studio-products img{width:100%;aspect-ratio:4/3;object-fit:contain}.studio-products a,.studio-links a{color:inherit;text-decoration:underline}.studio-checklist{list-style:none;padding:0}.studio-checklist li{display:flex;gap:.5rem;padding:.5rem 0}.studio-checklist li:before{content:'✓';font-weight:bold}.studio-steps{padding-inline-start:1.75rem}.studio-steps li{padding:.5rem;border-bottom:1px solid #e2d1c8}.studio-details div{display:grid;grid-template-columns:1fr 1.5fr;gap:1rem;padding:.65rem 0;border-bottom:1px solid #e2d1c8}.studio-details dt{font-weight:700}.studio-details dd{margin:0}.studio-testimonials blockquote{margin:0;font-style:italic}.studio-testimonials figcaption{margin-top:1rem;font-size:.85em}.studio-links li{padding:.35rem 0}.studio-countdown{text-align:center}.studio-countdown [data-countdown-values]{display:flex;gap:.65rem;justify-content:center;flex-wrap:wrap;margin-top:1rem}.studio-countdown [data-countdown-values] span{display:grid;gap:.25rem;min-width:4rem;padding:.7rem;border:1px solid currentColor;border-radius:.5rem;font-size:.75rem}.studio-countdown [data-countdown-values] strong{font-size:1.5rem}.studio-shape-wrap{display:grid;place-items:center;overflow:hidden;min-height:40px;padding:1rem}.studio-shape{width:min(80%,280px);background:var(--shape-fill);transform:rotate(var(--shape-rotation));max-width:100%}.studio-shape-circle{aspect-ratio:1;width:auto;border-radius:50%}.studio-shape-oval{border-radius:50%}.studio-shape-arch{border-radius:50% 50% 0 0}.studio-shape-diamond{clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}.studio-shape-star{clip-path:polygon(50% 0,62% 35%,100% 38%,70% 60%,81% 100%,50% 76%,19% 100%,30% 60%,0 38%,38% 35%)}.studio-shape-heart{clip-path:polygon(50% 18%,65% 0,84% 0,100% 20%,100% 45%,50% 100%,0 45%,0 20%,16% 0,35% 0)}.studio-shape-wave{border-radius:70% 30% 70% 30%/40% 60% 40% 60%}`);
 rules.push(...tpjCreativeCSS(p.blocks||[]));
 const x77=tpj77CSS(p.blocks||[]);rules.push(...x77.rules);for(const l of x77.links)links.add(l);
 return {links:[...links],css:rules.join('\n')};
}

const TPJ_DEFAULT_FORM={fields:[{id:'name',label:'Name',type:'text',required:true},{id:'email',label:'Email',type:'email',required:true},{id:'message',label:'Message',type:'textarea',required:true}],destination:'contact',confirmation:'The Pastry Junkie has received your message.'};

function tpjPageFormConfig(value){if(value==null)return TPJ_DEFAULT_FORM;if(!value||typeof value!=='object'||!Array.isArray(value.fields)||value.fields.length<1||value.fields.length>12||!['contact','events','orders'].includes(value.destination)||typeof value.confirmation!=='string'||!value.confirmation.trim()||value.confirmation.length>600)throw tpjError('Check the form destination, confirmation and fields.');const ids=new Set(),fields=value.fields.map(f=>{if(!f||typeof f.id!=='string'||!/^[a-z][a-z0-9_-]{0,39}$/.test(f.id)||['submission','revision','prototype','constructor','__proto__'].includes(f.id)||ids.has(f.id)||typeof f.label!=='string'||!f.label.trim()||f.label.length>100||!['text','email','tel','textarea','date','number','select','checkbox'].includes(f.type))throw tpjError('Check each form field.');ids.add(f.id);let options=[];if(f.type==='select'){if(!Array.isArray(f.options)||f.options.length<1||f.options.length>20||f.options.some(x=>typeof x!=='string'||!x.trim()||x.length>100)||new Set(f.options.map(x=>x.trim())).size!==f.options.length)throw tpjError('Enter 1–20 unique options.');options=f.options.map(x=>x.trim());}return {id:f.id,label:f.label.trim(),type:f.type,required:f.required===true,...options.length?{options}:{}};});return {fields,destination:value.destination,confirmation:value.confirmation.trim()};}

function tpjPageFormMarkup(config,copy){return config.fields.map(f=>{const req=f.required?' required':'',label=copy(f.label),name=copy(f.id);if(f.type==='select')return `<label>${label}<select name="${name}"${req}><option value="">Choose an option</option>${f.options.map(x=>`<option value="${copy(x)}">${copy(x)}</option>`).join('')}</select></label>`;if(f.type==='checkbox')return `<label><input type="checkbox" name="${name}" value="yes"${req}> ${label}</label>`;if(f.type==='textarea')return `<label>${label}<textarea name="${name}" rows="4" maxlength="2000"${req}></textarea></label>`;return `<label>${label}<input name="${name}" type="${f.type}"${['text','email','tel'].includes(f.type)?' maxlength="254"':''}${req}></label>`;}).join('');}

const TPJ77_ART={
  'drip-white':['/images/Shop/Chocolate%20Drip/white-drip-03.webp','White icing drip'],
  'drip-white-2':['/images/Shop/Chocolate%20Drip/white-drip-05.webp','White icing drip'],
  'drip-pink':['/images/Shop/Chocolate%20Drip/pink-drip-02.png','Pink icing drip'],
  'drip-chocolate':['/images/Shop/Chocolate%20Drip/chocolate-drip-02.png','Chocolate drip'],
  'splash-chocolate':['/images/Shop/Chocolate%20Splash/treats-chocolate-splash.webp','Chocolate splash'],
  'splash-pink':['/images/Shop/Chocolate%20Splash/treats-pink-splash.webp','Pink icing splash'],
  'splash-vanilla':['/images/Shop/Chocolate%20Splash/treats-vanilla-splash.webp','Vanilla icing splash'],
  'splash-hero':['/images/Shop/2nd%20chocolate%20splash%20hero.webp','Chocolate splash wave'],
  'splash-strawberry':['/images/Shop/Chocolate%20Splash/Glossy%20strawberry%20icing%20splash-4.png','Strawberry icing splash'],
  'splash-dark':['/images/Shop/Chocolate%20Splash/Glossy%20dark%20chocolate%20splash-8.png','Dark chocolate splash'],
  'puddle-strawberry':['/images/Shop/Chocolate%20Splash/Strawberry%20Puddle.png','Strawberry puddle'],
  'puddle-chocolate':['/images/Shop/Chocolate%20Splash/Chocolate%20Puddle.png','Chocolate puddle'],
  'crumbs-sprinkle':['/images/Shop/Crumbs/Open%20crescent%20of%20rainbow-sprinkled%20crumbs-5.png','Rainbow sprinkle crumbs'],
  'crumbs-oreo':['/images/Shop/Crumbs/Loose%20Oreo%20Crumb%20Crescent-2.png','Cookie crumb crescent'],
  'crumbs-redvelvet':['/images/Shop/Crumbs/Open%20red%20velvet%20crumb%20crescent-4.png','Red velvet crumbs'],
  'crumbs-strawberry':['/images/Shop/Crumbs/Strawberry%20crunch%20crumb%20half-moon-4.png','Strawberry crunch crumbs']
};

const TPJ77_ICONS={
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  sparkle:'<path d="M12 3c.8 4.6 2.4 6.2 7 7-4.6.8-6.2 2.4-7 7-.8-4.6-2.4-6.2-7-7 4.6-.8 6.2-2.4 7-7z"/><path d="M19 16c.3 1.6.9 2.2 2.5 2.5-1.6.3-2.2.9-2.5 2.5-.3-1.6-.9-2.2-2.5-2.5 1.6-.3 2.2-.9 2.5-2.5z"/>',
  cake:'<path d="M4 21h16v-8H4z"/><path d="M4 16c2 1.4 4 1.4 6 0s4-1.4 6 0 3 1.4 4 0"/><path d="M12 13V9"/><path d="M12 6.5c.9-.9.9-2 0-3-.9 1-.9 2.1 0 3z"/>',
  cupcake:'<path d="M6 13h12l-1.6 8H7.6z"/><path d="M6 13a6 6 0 0 1 12 0"/><path d="M10 13l.5 8M14 13l-.5 8"/><circle cx="12" cy="5" r="1.4"/>',
  cookie:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r=".9"/><circle cx="15" cy="10" r=".9"/><circle cx="10" cy="15" r=".9"/><circle cx="15" cy="15" r=".9"/>',
  gift:'<rect x="3" y="9" width="18" height="4" rx="1"/><path d="M5 13v8h14v-8M12 9v12"/><path d="M12 9C10 5 6.5 5.5 7.5 8 8 9 12 9 12 9zM12 9c2-4 5.5-3.5 4.5-1-.5 1-4.5 1-4.5 1z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
  ticket:'<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 0 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  cup:'<path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M9 3c-1 1 1 2 0 3M12 3c-1 1 1 2 0 3"/>',
  whisk:'<path d="M14 10 21 3"/><path d="M14 10c-3-3-8-4-10-2s-1 7 2 10 7.9 4 9.9 2 1-7-1.9-10z"/><path d="M14 10c-2.5-.5-6 1-7.5 2.5M14 10c.5 2.5-1 6-2.5 7.5"/>',
  bag:'<path d="M5 8h14l-1 13H6z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
  phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  crown:'<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
  party:'<path d="M4 20 9 7l8 8z"/><path d="M14 4c0 2 1 3 3 3M19 10c1-1 2-1 3 0M16 2v1M21 5h1"/>',
  leaf:'<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/><path d="M5 19 13 11"/>',
  truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'
};

const TPJ77_SHADOWS={none:'none',soft:'0 10px 30px rgba(45,23,19,.12)',lifted:'0 22px 50px rgba(45,23,19,.24)',glow:'0 0 0 6px rgba(239,186,201,.45),0 18px 40px rgba(198,47,121,.2)',outline:'0 0 0 2px currentColor'};

const TPJ77_TRANSFORMS=['none','uppercase','lowercase','capitalize'];

const TPJ77_MAX_CANVAS_LAYERS=32;

function tpj77Int(v,min,max,label){if(!Number.isInteger(v)||v<min||v>max)throw tpjError('Check '+label+'.');return v;}

function tpj77Color(v,label){if(typeof v!=='string'||!/^#[0-9a-f]{6}$/i.test(v))throw tpjError('Choose a valid '+label+' color.');return v.toLowerCase();}

function tpj77Font(v){if(!(v==='system'||v==='Georgia'||TPJ_PAGE_FONTS.includes(v)))throw tpjError('Choose an available font.');return v;}

function tpj77Text(raw,label){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw tpjError('Check the '+label+' text style.');
  const out={};
  for(const [k,v] of Object.entries(raw)){
    if(k==='font')out.font=tpj77Font(v);
    else if(k==='size')out.size=tpj77Int(v,10,140,'text size');
    else if(k==='phoneSize')out.phoneSize=tpj77Int(v,10,90,'phone text size');
    else if(k==='weight'){if(![300,400,500,600,700,800,900].includes(v))throw tpjError('Choose a font weight.');out.weight=v;}
    else if(k==='lineHeight')out.lineHeight=tpj77Int(v,80,240,'line height');
    else if(k==='spacing')out.spacing=tpj77Int(v,-50,200,'letter spacing');
    else if(['italic','underline','strike'].includes(k)){if(typeof v!=='boolean')throw tpjError('Check text decoration.');if(v)out[k]=true;}
    else if(k==='transform'){if(!TPJ77_TRANSFORMS.includes(v))throw tpjError('Choose a text case.');out.transform=v;}
    else if(k==='color')out.color=tpj77Color(v,'text');
    else if(k==='align'){if(!['left','center','right','justify'].includes(v))throw tpjError('Choose a text alignment.');out.align=v;}
    else throw tpjError('Unknown text style setting.');
  }
  return out;
}

function tpj77Name(v){if(v===undefined)return undefined;if(typeof v!=='string'||v.length>60)throw tpjError('Use a layer name up to 60 characters.');return v.trim()||undefined;}

function tpj77Block(block){
  const out={};
  const name=tpj77Name(block.name);if(name)out.name=name;
  if(block.locked!==undefined){if(typeof block.locked!=='boolean')throw tpjError('Choose a valid lock setting.');if(block.locked)out.locked=true;}
  if(block.look===undefined)return out;
  const x=block.look;if(!x||typeof x!=='object'||Array.isArray(x))throw tpjError('Check the section styling.');
  const look={};
  for(const [k,v] of Object.entries(x)){
    if(k==='text'){if(!v||typeof v!=='object'||Array.isArray(v))throw tpjError('Check section text styles.');const t={};for(const [role,style] of Object.entries(v)){if(!['heading','body','button'].includes(role))throw tpjError('Unknown text role.');const s=tpj77Text(style,role);if(Object.keys(s).length)t[role]=s;}if(Object.keys(t).length)look.text=t;}
    else if(k==='bgArt'){if(typeof v!=='string'||!(Object.hasOwn(TPJ77_ART,v)||Object.hasOwn(TPJ_STUDIO_ART,v)))throw tpjError('Choose an available background image.');look.bgArt=v;}
    else if(k==='bgAsset'){if(typeof v!=='string'||!/^(?:[a-f0-9-]{36}|gallery-[1-9][0-9]*)$/.test(v))throw tpjError('Choose a background image from the media library.');look.bgAsset=v;}
    else if(['bgX','bgY'].includes(k))look[k]=tpj77Int(v,0,100,'background position');
    else if(k==='bgSize'){if(!['cover','contain'].includes(v))throw tpjError('Choose a background fit.');look.bgSize=v;}
    else if(['overlay','buttonFill','buttonText','borderColor'].includes(k))look[k]=tpj77Color(v,'section');
    else if(k==='overlayOpacity')look[k]=tpj77Int(v,0,90,'overlay strength');
    else if(k==='gradientAngle')look[k]=tpj77Int(v,0,360,'gradient angle');
    else if(['shadow','buttonShadow','imageShadow'].includes(k)){if(!Object.hasOwn(TPJ77_SHADOWS,v))throw tpjError('Choose a shadow.');look[k]=v;}
    else if(k==='borderWidth')look[k]=tpj77Int(v,0,12,'border width');
    else if(k==='borderStyle'){if(!['solid','dashed','dotted','double'].includes(v))throw tpjError('Choose a border style.');look[k]=v;}
    else if(k==='opacity')look[k]=tpj77Int(v,20,100,'section opacity');
    else if(['marginTop','marginBottom'].includes(k))look[k]=tpj77Int(v,0,160,'section margin');
    else if(k==='minHeight')look[k]=tpj77Int(v,0,900,'section height');
    else if(['buttonRadius','imageRadius'].includes(k))look[k]=tpj77Int(v,0,200,'corner radius');
    else throw tpjError('Unknown section styling setting.');
  }
  if(look.bgAsset&&look.bgArt)throw tpjError('Choose one background image.');
  if(Object.keys(look).length)out.look=look;
  return out;
}

function tpj77Layer(e){
  const out={};
  const name=tpj77Name(e.name);if(name)out.name=name;
  for(const k of ['locked','hidden','italic','underline','strike']){if(e[k]!==undefined){if(typeof e[k]!=='boolean')throw tpjError('Check the canvas layer settings.');if(e[k])out[k]=true;}}
  if(e.kind==='icon'&&!Object.hasOwn(TPJ77_ICONS,e.content))throw tpjError('Choose an available icon.');
  if(e.kind==='art'&&!Object.hasOwn(TPJ77_ART,e.content))throw tpjError('Choose an available decoration.');
  if(e.rotation!==undefined)out.rotation=tpj77Int(e.rotation,-180,180,'layer rotation');
  if(e.radius!==undefined)out.radius=tpj77Int(e.radius,0,200,'layer corners');
  if(e.borderWidth!==undefined)out.borderWidth=tpj77Int(e.borderWidth,0,12,'layer border');
  if(e.borderColor!==undefined)out.borderColor=tpj77Color(e.borderColor,'border');
  if(e.fill2!==undefined)out.fill2=tpj77Color(e.fill2,'gradient');
  if(e.gradientAngle!==undefined)out.gradientAngle=tpj77Int(e.gradientAngle,0,360,'gradient angle');
  if(e.fillMode!==undefined){if(!['solid','none','gradient'].includes(e.fillMode))throw tpjError('Choose a layer fill.');out.fillMode=e.fillMode;}
  if(e.shadow!==undefined){if(!Object.hasOwn(TPJ77_SHADOWS,e.shadow))throw tpjError('Choose a layer shadow.');out.shadow=e.shadow;}
  if(e.font!==undefined)out.font=tpj77Font(e.font);
  if(e.weight!==undefined){if(![300,400,500,600,700,800,900].includes(e.weight))throw tpjError('Choose a font weight.');out.weight=e.weight;}
  if(e.lineHeight!==undefined)out.lineHeight=tpj77Int(e.lineHeight,80,240,'line height');
  if(e.spacing!==undefined)out.spacing=tpj77Int(e.spacing,-50,200,'letter spacing');
  if(e.transform!==undefined){if(!TPJ77_TRANSFORMS.includes(e.transform))throw tpjError('Choose a text case.');out.transform=e.transform;}
  if(e.zoom!==undefined){if(e.kind!=='image')throw tpjError('Only photos can be zoomed.');out.zoom=tpj77Int(e.zoom,100,300,'photo zoom');}
  if(e.padding!==undefined)out.padding=tpj77Int(e.padding,0,48,'layer padding');
  return out;
}

function tpj77Src(src){return src.startsWith('data:')||src.startsWith('/media/')?src:TPJ_SITE_ORIGIN+src;}

async function tpj77ResolveLook(block,resolve){
  const x=block.look;if(!x||!(x.bgArt||x.bgAsset))return block;
  const src=x.bgAsset?await resolve(x.bgAsset):(TPJ77_ART[x.bgArt]||TPJ_STUDIO_ART[x.bgArt])[0];
  return src?{...block,lookBgSrc:src}:block;
}

function tpj77Icon(key){const d=TPJ77_ICONS[key];return d?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+d+'</svg>':'';}

function tpj77ArtImg(e,path,copy){const art=TPJ77_ART[e.content];return art?'<img src="'+path(art[0])+'" alt="" loading="lazy" draggable="false">':'';}

function tpj77FontFamily(font,heading){return font==='system'?'system-ui,sans-serif':font==='Georgia'?'Georgia,serif':'"'+font+'",'+(heading?'Georgia,serif':'system-ui,sans-serif');}

function tpj77TextCSS(s,heading){const v=[];if(s.font)v.push('font-family:'+tpj77FontFamily(s.font,heading));if(s.size)v.push('font-size:'+s.size+'px');if(s.weight)v.push('font-weight:'+s.weight);if(s.lineHeight)v.push('line-height:'+(s.lineHeight/100));if(s.spacing!==undefined)v.push('letter-spacing:'+(s.spacing/10)+'px');if(s.italic)v.push('font-style:italic');const deco=[s.underline&&'underline',s.strike&&'line-through'].filter(Boolean);if(deco.length)v.push('text-decoration:'+deco.join(' '));if(s.transform)v.push('text-transform:'+s.transform);if(s.color)v.push('color:'+s.color);if(s.align)v.push('text-align:'+s.align);return v.map(x=>x+'!important').join(';');}

function tpj77CSS(blocks){
  const rules=[],links=new Set(),phone=[];
  const font=f=>{if(f&&TPJ_PAGE_FONTS.includes(f))links.add('https://fonts.googleapis.com/css2?family='+encodeURIComponent(f).replace(/%20/g,'+')+':ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&display=swap');};
  const roles={heading:' :is(h2,h3,summary)',body:' :is(p,li,blockquote,dd,td,.copy):not(.studio-free-canvas *)',button:' .ticket-button'};
  if(blocks.some(b=>(b.elements||[]).some(e=>['icon','art'].includes(e.kind))))rules.push('.studio-free-icon svg{width:100%;height:100%;display:block}.studio-free-icon{padding:6%}.studio-free-art{overflow:visible!important}.studio-free-art img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}');
  for(const b of blocks){
    const q='.feature-sections>section[data-block-key="'+b.id+'"]',x=b.look;
    if(x){
      const v=[];
      if(x.shadow)v.push('box-shadow:'+TPJ77_SHADOWS[x.shadow]);
      if(x.borderWidth!==undefined)v.push('border-width:'+x.borderWidth+'px','border-style:'+(x.borderStyle||'solid'));
      else if(x.borderStyle)v.push('border-style:'+x.borderStyle);
      if(x.borderColor)v.push('border-color:'+x.borderColor);
      if(x.opacity!==undefined)v.push('opacity:'+(x.opacity/100));
      if(x.marginTop!==undefined)v.push('margin-top:'+x.marginTop+'px');
      if(x.marginBottom!==undefined)v.push('margin-bottom:'+x.marginBottom+'px');
      if(x.minHeight)v.push('min-height:'+x.minHeight+'px','align-content:center');
      const layers=[];
      if(x.overlay&&x.overlayOpacity){const n=parseInt(x.overlay.slice(1),16),a=(x.overlayOpacity/100).toFixed(2);const c='rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')';layers.push('linear-gradient('+c+','+c+')');}
      if(b.lookBgSrc)layers.push('url("'+tpj77Src(b.lookBgSrc)+'")');
      else if(x.gradientAngle!==undefined&&b.appearance?.background&&b.appearance?.gradientEnd)layers.push('linear-gradient('+x.gradientAngle+'deg,'+b.appearance.background+','+b.appearance.gradientEnd+')');
      if(layers.length){v.push('background-image:'+layers.join(','));if(b.lookBgSrc)v.push('background-size:'+(x.bgSize||'cover'),'background-position:'+(x.bgX??50)+'% '+(x.bgY??50)+'%','background-repeat:no-repeat');}
      if(v.length)rules.push(q+'{'+v.map(s=>s+'!important').join(';')+'}');
      for(const [role,s] of Object.entries(x.text||{})){font(s.font);const css=tpj77TextCSS(s,role==='heading');if(css)rules.push(q+roles[role]+'{'+css+'}');if(s.phoneSize)phone.push(q+roles[role]+'{font-size:'+s.phoneSize+'px!important}');else if(s.size&&s.size>40)phone.push(q+roles[role]+'{font-size:clamp(22px,9vw,'+s.size+'px)!important}');}
      const btn=[];if(x.buttonFill)btn.push('background:'+x.buttonFill);if(x.buttonText)btn.push('color:'+x.buttonText);if(x.buttonRadius!==undefined)btn.push('border-radius:'+x.buttonRadius+'px');if(x.buttonShadow)btn.push('box-shadow:'+TPJ77_SHADOWS[x.buttonShadow]);
      if(btn.length)rules.push(q+' .ticket-button{'+btn.map(s=>s+'!important').join(';')+'}');
      const img=[];if(x.imageRadius!==undefined)img.push('border-radius:'+x.imageRadius+'px','overflow:hidden');if(x.imageShadow)img.push('box-shadow:'+TPJ77_SHADOWS[x.imageShadow]);
      if(img.length)rules.push(q+' :is(.section-image,figure img){'+img.map(s=>s+'!important').join(';')+'}');
    }
    for(const e of b.elements||[]){
      const s=q+' .studio-free-canvas [data-free-layer="'+e.id+'"]',v=[];
      if(e.hidden)v.push('display:none');
      const transform=[];if(e.rotation)transform.push('rotate('+e.rotation+'deg)');if(transform.length)v.push('transform:'+transform.join(' '));
      if(e.radius!==undefined)v.push('border-radius:'+e.radius+'px');
      if(e.borderWidth)v.push('border:'+e.borderWidth+'px solid '+(e.borderColor||e.color));
      if(e.shadow)v.push('box-shadow:'+TPJ77_SHADOWS[e.shadow]);
      if(e.fillMode==='none'||(['icon','art'].includes(e.kind)&&!e.fillMode))v.push('background:transparent');
      else if(e.fillMode==='gradient'&&e.fill2)v.push('background:linear-gradient('+(e.gradientAngle??135)+'deg,'+e.fill+','+e.fill2+')');
      else if(e.fillMode==='solid'&&e.kind==='text')v.push('background:'+e.fill);
      if(e.font){font(e.font);v.push('font-family:'+tpj77FontFamily(e.font,true));}
      if(e.weight)v.push('font-weight:'+e.weight);
      if(e.lineHeight)v.push('line-height:'+(e.lineHeight/100));
      if(e.spacing!==undefined)v.push('letter-spacing:'+(e.spacing/10)+'px');
      if(e.italic)v.push('font-style:italic');
      const decoration=[e.underline&&'underline',e.strike&&'line-through'].filter(Boolean);if(decoration.length)v.push('text-decoration:'+decoration.join(' '));
      if(e.transform)v.push('text-transform:'+e.transform);
      if(e.padding!==undefined)v.push('padding:'+e.padding+'px');
      if(v.length)rules.push(s+'{'+v.join(';')+'}');
      if(decoration.length)rules.push(s+' [data-free-copy]{text-decoration:'+decoration.join(' ')+'}');
      if(e.kind==='image'&&e.zoom&&e.zoom!==100)rules.push(s+' img{transform:scale('+(e.zoom/100)+');transform-origin:'+(e.focalX??50)+'% '+(e.focalY??50)+'%}');
    }
  }
  if(phone.length)rules.push('@media(max-width:700px){'+phone.join('')+'}');
  return {rules,links:[...links]};
}

function tpjPagePresentation(value) {
  if (value == null) value = {};
  if (typeof value !== "object" || Array.isArray(value)) throw tpjError("Check the page design fields.");
  const clean = (key, max) => {
    const result = value[key] ?? "";
    if (typeof result !== "string" || result.length > max) throw tpjError("Check the length of the page design fields.");
    return result.trim();
  };
  const hero = clean("hero", 250);
  const contactLink = clean("link", 110);
  const assetId = clean("assetId", 36);
  if (assetId && !/^(?:[a-f0-9-]{36}|gallery-[1-9][0-9]*)$/.test(assetId)) throw tpjError("Choose an image from the media library.");
  if (hero && !/^\/images\/(?:[\w .%()-]+\/)*[\w .%()-]+\.(?:webp|png|jpe?g)$/i.test(hero) ||
      hero && /\.\.|%2e|%2f|%5c/i.test(hero)) throw tpjError("Choose a Pastry Junkie image path starting with /images/.");
  if (contactLink && !/^\/(?:events|sale|pages\/(?:shop\.html|contact\.html|offers\/[a-z0-9-]+))$/.test(contactLink)) {
    throw tpjError("Choose a website destination or enter a published offer path.");
  }
  const visitDate = clean("visitDate", 10);
  if (visitDate && (!/^\d{4}-\d{2}-\d{2}$/.test(visitDate) || !Number.isFinite(Date.parse(visitDate)) || new Date(visitDate).toISOString().slice(0, 10) !== visitDate)) throw tpjError("Choose a valid pop-up date.");
  const featured = value.featured ?? [];
  const allowedSections = ["visit", "details", "menu", "questions"];
  const sections = value.sections ?? allowedSections;
  if (!Array.isArray(featured) || featured.length > 3 || featured.some(key => !Object.hasOwn(TPJ_FEATURED_DESSERTS, key)) ||
      !Array.isArray(sections) || sections.length > 4 || new Set(sections).size !== sections.length ||
      sections.some(key => !allowedSections.includes(key))) throw tpjError("Check the selected page sections.");
  const entries = value.blocks ?? [];
  if (!Array.isArray(entries) || entries.length > 20) throw tpjError("Use up to 20 page sections.");
  const ids = new Set();
  const blocks = entries.map(block => {
    if (!block || !/^[a-f0-9-]{36}$/.test(block.id) || ids.has(block.id) ||
        !["story", "quote", "faq", "form", "action", "image", "divider", "spacer", "columns", "list", "callout", "schedule", "features", "steps", "stats", "pricing", "hours", "checklist", "testimonials", "contact-card", "link-list", "catalog", "countdown", "shape", "accordion", "comparison", "location", "notice", "timeline", "image-text", "canvas"].includes(block.type) || typeof block.heading !== "string" ||
        block.heading.length > 120 || typeof block.body !== "string" || block.body.length > 1600) {
      throw tpjError("Check the title, text and type of each page section.");
    }
    const action = {};
    if (block.type === "action") {
      const label = block.actionLabel ?? "", link = block.link ?? "";
      if (typeof label !== "string" || label.length > 50 || typeof link !== "string" ||
          link.length > 110 || (link.trim() && !/^\/(?:events|sale|pages\/(?:shop\.html|contact\.html|cake-builder\.html|gift-cards\.html|offers\/[a-z0-9-]+))$/.test(link.trim()))) {
        throw tpjError("Choose a valid website destination and button label.");
      }
      Object.assign(action, {actionLabel:label.trim(),link:link.trim()});
    }
    const image={};if(['image','image-text'].includes(block.type)){const assetId=block.assetId||'',alt=block.alt||'';if(typeof assetId!=='string'||assetId&&!/^(?:[a-f0-9-]{36}|gallery-[1-9][0-9]*)$/.test(assetId)||typeof alt!=='string'||alt.length>200)throw tpjError('Choose a valid section image and description.');Object.assign(image,{assetId,alt:alt.trim(),imageX:block.imageX??50,imageY:block.imageY??50,imageZoom:block.imageZoom??100,imageFit:block.imageFit??'cover'});if(!Number.isInteger(image.imageX)||image.imageX<0||image.imageX>100||!Number.isInteger(image.imageY)||image.imageY<0||image.imageY>100||!Number.isInteger(image.imageZoom)||image.imageZoom<100||image.imageZoom>250||!['cover','contain'].includes(image.imageFit))throw tpjError('Check the section image crop.');}
    const appearance={};if(block.appearance!==undefined){const x=block.appearance;if(!x||typeof x!=='object'||Array.isArray(x))throw tpjError('Invalid section appearance.');for(const [k,v] of Object.entries(x)){if(['background','gradientEnd','text','border','button','buttonText','hover'].includes(k)){if(typeof v!=='string'||!/^#[0-9a-f]{6}$/i.test(v))throw tpjError('Choose valid section colors.');}else if(['padding','mobilePadding','radius'].includes(k)){if(!Number.isInteger(v)||v<0||v>(k==='mobilePadding'?40:64))throw tpjError('Check section spacing.');}else if(k==='align'){if(!['left','center','right'].includes(v))throw tpjError('Choose section alignment.');}else throw tpjError('Unknown section appearance.');appearance[k]=v;}if(appearance.gradientEnd&&!appearance.background)throw tpjError('Choose a gradient start color.');}
    const composition={};if(block.type==='spacer'){const n=block.height??48;if(!Number.isInteger(n)||n<8||n>240)throw tpjError('Choose a spacer height from 8 to 240 pixels.');composition.height=n;}if(block.type==='columns'){const second=block.secondary??'';if(typeof second!=='string'||second.length>1600)throw tpjError('Check the second column.');composition.secondary=second.trim();}if(["list", "schedule", "features", "steps", "stats", "pricing", "hours", "checklist", "testimonials", "contact-card", "link-list", "accordion", "comparison", "timeline"].includes(block.type)){const lines=block.items??[];if(!Array.isArray(lines)||lines.length>12||lines.some(x=>typeof x!=='string'||x.length>240))throw tpjError('Use up to 12 entries of 240 characters.');composition.items=lines.map(x=>x.trim()).filter(Boolean);}

    if(block.type==='location'){const address=block.address??'';if(typeof address!=='string'||address.length>240)throw tpjError('Check the public address.');composition.address=address.trim();}
    if(block.overlay!==undefined&&typeof block.overlay!=='boolean')throw tpjError('Choose a valid layer setting.');
    if(block.overlay&&['canvas','divider','spacer'].includes(block.type))throw tpjError('Choose an editorial section for overlay layers.');
    if(block.type==='canvas'||block.overlay){
      if(block.overlay)composition.overlay=true;
      const elements=block.elements??[],heights=block.canvasHeights??{},devices=['desktop','tablet','phone'];if(!Array.isArray(elements)||elements.length>TPJ77_MAX_CANVAS_LAYERS||!heights||typeof heights!=='object'||Array.isArray(heights))throw tpjError('A creative canvas can contain up to '+TPJ77_MAX_CANVAS_LAYERS+' layers.');const ids=new Set(),canvasHeights={};for(const [k,n] of Object.entries(heights)){if(!devices.includes(k)||!Number.isInteger(n)||n<200||n>1200)throw tpjError('Choose a canvas height from 200 to 1200 pixels.');canvasHeights[k]=n;}
      composition.canvasHeights=canvasHeights;composition.elements=elements.map(e=>{if(!e||!/^[-a-f0-9]{36}$/.test(e.id)||ids.has(e.id)||!['text','shape','button','image','icon','art'].includes(e.kind)||typeof e.content!=='string'||e.content.length>(e.kind==='button'?60:240)||typeof e.color!=='string'||!/^#[a-f0-9]{6}$/i.test(e.color)||typeof e.fill!=='string'||!/^#[a-f0-9]{6}$/i.test(e.fill)||!Number.isInteger(e.size)||e.size<12||e.size>90||!['left','center','right'].includes(e.align)||!['rectangle','rounded','ellipse','pill'].includes(e.shape)||typeof e.link!=='string'||e.kind==='button'&&!/^\/(?:events|sale|pages\/(?:shop\.html|contact\.html|cake-builder\.html|gift-cards\.html|offers\/[a-z0-9-]+))$/.test(e.link))throw tpjError('Check the creative canvas layer.');ids.add(e.id);if(!e.positions||typeof e.positions!=='object'||Array.isArray(e.positions)||Object.keys(e.positions).some(k=>!devices.includes(k)))throw tpjError('Choose a layout for each device.');const positions={};for(const device of devices){const p=e.positions[device];if(!p||typeof p!=='object'||Object.keys(p).some(k=>!['x','y','w','h'].includes(k))||![p.x,p.y,p.w,p.h].every(Number.isInteger)||p.x<0||p.y<0||p.w<10||p.h<8||p.x+p.w>100||p.y+p.h>100)throw tpjError('Keep each canvas layer within its device bounds.');positions[device]={x:p.x,y:p.y,w:p.w,h:p.h};}const layer={id:e.id,kind:e.kind,content:e.content,color:e.color,fill:e.fill,size:e.size,align:e.align,shape:e.shape,link:e.kind==='button'?e.link:'',positions};
        if(e.kind==='image'){
          const {assetId,alt='',fit='cover',focalX=50,focalY=50,opacity=100}=e;
          if(typeof assetId!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(assetId)||typeof alt!=='string'||alt.length>200||
            !['cover','contain'].includes(fit)||![focalX,focalY,opacity].every(Number.isInteger)||
            focalX<0||focalX>100||focalY<0||focalY>100||opacity<10||opacity>100)throw tpjError('Check the canvas photo and crop.');
          Object.assign(layer,{assetId,alt:alt.trim(),fit,focalX,focalY,opacity});
        }
        if(e.deviceStyles!==undefined){
          if(!e.deviceStyles||typeof e.deviceStyles!=='object'||Array.isArray(e.deviceStyles)||
            Object.keys(e.deviceStyles).some(device=>!devices.includes(device)))throw tpjError('Check layer styles for each device.');
          const deviceStyles={};
          for(const [device,style] of Object.entries(e.deviceStyles)){
            if(!style||typeof style!=='object'||Array.isArray(style)||
              Object.keys(style).some(key=>!['hidden','opacity','fontSize'].includes(key))||
              style.hidden!==undefined&&typeof style.hidden!=='boolean'||
              style.opacity!==undefined&&(!Number.isInteger(style.opacity)||style.opacity<10||style.opacity>100)||
              style.fontSize!==undefined&&(!['text','button'].includes(e.kind)||!Number.isInteger(style.fontSize)||style.fontSize<12||style.fontSize>90))
              throw tpjError('Check layer visibility, opacity and text size.');
            deviceStyles[device]=style;
          }
          layer.deviceStyles=deviceStyles;
        }
        if(e.groupId!==undefined){
          if(typeof e.groupId!=='string'||!/^[-a-f0-9]{36}$/.test(e.groupId))throw tpjError('Check the canvas layer group.');
          layer.groupId=e.groupId;
        }
        Object.assign(layer,tpj77Layer(e));
        return layer;
      });
      const groups=new Map();
      for(const layer of composition.elements){
        if(layer.groupId)groups.set(layer.groupId,(groups.get(layer.groupId)||0)+1);
      }
      if([...groups.values()].includes(1))throw tpjError('A canvas group needs at least two layers.');
    }
    if(block.arrangement!==undefined){
      if(!TPJ_SECTION_ARRANGEMENTS.includes(block.arrangement))throw tpjError('Choose a valid section layout.');
      composition.arrangement=block.arrangement;
    }
    if(block.richText!==undefined&&typeof block.richText!=='boolean')throw tpjError('Choose a valid text format.');
    if(block.richText)composition.richText=true;
    if(block.studioImage!==undefined){
      if(!['image','image-text'].includes(block.type)||!Object.hasOwn(TPJ_STUDIO_ART,block.studioImage))throw tpjError('Choose a valid starter photo.');
      composition.studioImage=block.studioImage;
    }
    if(block.type==='comparison'&&block.columns!==undefined){
      if(!Array.isArray(block.columns)||block.columns.length!==3||block.columns.some(v=>typeof v!=='string'||!v.trim()||v.length>45))
        throw tpjError('Enter all three comparison column titles.');
      composition.columns=block.columns.map(v=>v.trim());
    }
    const creative=tpjCreativeConfig(block.creative);
    if(block.type==='link-list'&&composition.items.some(line=>{const [label,path,...rest]=line.split('|').map(v=>v.trim());return rest.length||!label||label.length>100||!/^\/(?:events|sale|pages\/(?:shop\.html|contact\.html|cake-builder\.html|gift-cards\.html|offers\/[a-z0-9-]+))$/.test(path||'');}))throw tpjError('Choose valid related website links.');
    if(block.type==='catalog'){const keys=block.productKeys??[];if(!Array.isArray(keys)||keys.length>12||new Set(keys).size!==keys.length||keys.some(k=>typeof k!=='string'||!/^(?:custom:[a-zA-Z0-9_-]{1,100}|product:(?:cupcakes|jars|apples|cakes):[a-zA-Z0-9_-]{1,100}|treat:[a-zA-Z0-9_-]{1,100})$/.test(k)))throw tpjError('Select up to 12 valid catalog products.');composition.productKeys=keys;}
    if(block.type==='countdown'){const deadline=block.deadline||'',expiredText=block.expiredText||'';if(deadline&&(typeof deadline!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(deadline)||!Number.isFinite(Date.parse(deadline)))||typeof expiredText!=='string'||expiredText.length>120)throw tpjError('Choose a valid countdown end and message.');Object.assign(composition,{deadline,expiredText:expiredText.trim()});}
    if(block.type==='shape'){const shape=block.shape||'circle',fill=block.fill||'#e8b6c6',height=block.height??120,rotation=block.rotation??0,opacity=block.opacity??100;if(!['circle','oval','arch','rectangle','diamond','star','heart','wave'].includes(shape)||typeof fill!=='string'||!/^#[0-9a-f]{6}$/i.test(fill)||!Number.isInteger(height)||height<24||height>400||!Number.isInteger(rotation)||rotation< -180||rotation>180||!Number.isInteger(opacity)||opacity<10||opacity>100)throw tpjError('Choose valid shape styling.');Object.assign(composition,{shape,fill,height,rotation,opacity});}
    const responsive={};if(block.responsive!==undefined){const r=block.responsive;if(!r||typeof r!=='object'||Array.isArray(r))throw tpjError('Check section responsive layout.');const out={};for(const [device,settings] of Object.entries(r)){if(!['desktop','tablet','phone'].includes(device)||!settings||typeof settings!=='object'||Array.isArray(settings))throw tpjError('Unknown device layout.');const entry={};for(const [k,v] of Object.entries(settings)){if(k==='span'){if(!Number.isInteger(v)||v<1||v>12)throw tpjError('Choose a grid width from 1 to 12.');}else if(k==='padding'){if(!Number.isInteger(v)||v<0||v>64)throw tpjError('Check device padding.');}else if(k==='hidden'){if(typeof v!=='boolean')throw tpjError('Check device visibility.');}else throw tpjError('Unknown responsive setting.');entry[k]=v;}if(Object.keys(entry).length)out[device]=entry;}if(Object.keys(out).length)responsive.responsive=out;}
    const v77=tpj77Block(block);
    ids.add(block.id);
    return {...responsive,...v77,...composition,...action,...image,...(Object.keys(creative).length?{creative}:{}),...(Object.keys(appearance).length?{appearance}:{}),id:block.id,type:block.type,heading:block.heading.trim(),body:block.body.trim(),visible:block.visible !== false,...block.type==="form"&&block.form!=null?{form:tpjPageFormConfig(block.form)}:{}};
  });
  return {
    blocks, subtitle: clean("subtitle", 180), hero, assetId, alt: clean("alt", 200),
    ...(value.typography!=null?{typography:tpjPageTypography(value.typography)}:{}),
    ...(value.style!=null?{style:tpjPageStyle(value.style)}:{}),
    layout: ["poster","stack","reverse","bottom","balanced","portrait","wide","minimal","spotlight","gallery-strip","offset","arch-left","frame","banner","cinema","overlap","portrait-left","photo-led","statement"].includes(value.layout) ? value.layout : "split",
    face: ["classic","sans","bold","mono"].includes(value.face) ? value.face : "serif",
    align: ["center","right"].includes(value.align) ? value.align : "left",
    corners: ["soft","square"].includes(value.corners) ? value.corners : "pill",
    headlineSize: Number.isInteger(value.headlineSize) && value.headlineSize >= 24 && value.headlineSize <= 112 ? value.headlineSize : 96,
    accent: ["berry", "cream", "cocoa"].includes(value.accent) ? value.accent : "berry",
    shareTitle: clean("shareTitle", 120), shareDescription: clean("shareDescription", 280),
    kind: value.kind === "popup" ? "popup" : "ticketed",
    location: clean("location", 180), visitDate, hours: clean("hours", 350), details: clean("details", 1600),
    questions: clean("questions", 2000), action: clean("action", 50), link: contactLink,
    featured: [...new Set(featured)], sections,
    placement: ["banner", "modal"].includes(value.placement) ? value.placement : "page",
    scope: ["home", "menu"].includes(value.scope) ? value.scope : "both",
    audience: ["customers", "attendees"].includes(value.audience) ? value.audience : "public"
  };
}

async function tpjStudioCatalog(db,keys){
 const state=await TPJBusiness.load({DB:db}),config=state.config,catalog=TPJBusiness.catalog(state),model=ownerCatalogModel(catalog),availability={disabled:[...new Set([...(config.disabled||[]),...(config.removed||[]),...(config.deletedItems||[])])]},day=model.dateKey(new Date()),labels=new Map(model.availabilityTargets());
 const results=[];for(const key of keys){if(!labels.has(key))continue;const [kind,id,flavor]=key.split(':');let name=labels.get(key),image='',price=null,available=false,category='';
 if(kind==='custom'){const p=catalog.customProducts?.[id];if(!p?.category||p.visible===false||availability.disabled.includes('category:'+p.category)||availability.disabled.includes(key))continue;name=p.name;image=p.image;price=p.price;available=!p.preorder||(p.preorder.start<=day&&p.preorder.end>=day);category=p.channel==='seasonal'?'Seasonal Items':p.channel==='sale'?'Sale Items':'Menu';}
 else if(kind==='product'){if(id==='cakes'&&model.halfName(flavor)){available=model.halfAvailable(flavor,availability);name=model.halfName(flavor);image=catalog.productPresentation?.[key]?.image||'';category='Menu';}else {available=model.available(id,flavor,availability);image=catalog.productPresentation?.[key]?.image||catalog.extraFlavors?.[flavor]?.image||'';category='Menu';}if(!available)continue;}
 else if(kind==='treat'){available=model.enabled(availability,key)&&model.enabled(availability,'category:chocolate');if(!available)continue;image=catalog.productPresentation?.[key]?.image||'';category='Menu';}
 if(!available)continue;results.push({name,image:typeof image==='string'&&/^\/(?:images|media)\//.test(image)&&!/\.\.|%2e|%2f|%5c/i.test(image)?image:'',price:Number.isSafeInteger(price)&&price>0?price:null,category});}
 return results;
}

async function tpjValidateAuthoredMedia(db,blocks){
  const ids=new Set(blocks.flatMap(block=>[block.assetId,block.look?.bgAsset,...(block.elements||[]).map(layer=>layer.assetId)].filter(Boolean)));
  if(!ids.size)return;
  const unavailable=await db.prepare(`SELECT 1 FROM json_each(?) wanted
    WHERE NOT EXISTS(SELECT 1 FROM tpj_site_media asset
      WHERE asset.id=wanted.value AND asset.archived_at IS NULL) LIMIT 1`).bind(JSON.stringify([...ids])).first();
  if(unavailable)throw tpjError('Choose an available section image.');
}

async function tpjStudioLibrary(request,env){
  await tpjAdmin(request,env);
  const db=env.DB;
  if(request.method==='GET'){
    const rows=await db.prepare("SELECT value_json FROM tpj_settings WHERE key GLOB 'studio-library:*' ORDER BY updated_at DESC,key").all();
    return tpjJSON({ok:true,items:rows.results.map(row=>JSON.parse(row.value_json))});
  }
  if(request.method!=='POST')throw tpjError('Method not allowed.',405);
  const input=await tpjReadJSON(request,420000);
  if(input?.action==='remove'){
    if(!tpj21UUID(input.id))throw tpjError('Select a saved preset.');
    await db.prepare('DELETE FROM tpj_settings WHERE key=?').bind('studio-library:'+input.id).run();
    return tpjJSON({ok:true});
  }
  const name=typeof input?.name==='string'?input.name.trim():'';
  const kind=input?.kind;
  if(input?.action!=='save'||!name||name.length>70||!['section','style'].includes(kind))
    throw tpjError('Choose a name and a valid preset.');
  let value;
  if(kind==='style'){
    const typography=tpjPageTypography(input.value?.typography);
    const style=tpjPageStyle(input.value?.style);
    if(!style&&!typography)throw tpjError('Customize the page style first.');
    value={...(typography?{typography}:{}),...(style?{style}:{})};
  }else{
    const [block]=tpjPagePresentation({blocks:[input.value]}).blocks;
    await tpjValidateAuthoredMedia(db,[block]);
    value=block;
  }
  const item={id:crypto.randomUUID(),kind,name,value};
  const saved=await db.prepare(`INSERT INTO tpj_settings (key,value_json,updated_at)
    SELECT ?,?,? WHERE (SELECT COUNT(*) FROM tpj_settings WHERE key GLOB 'studio-library:*')<40`)
    .bind('studio-library:'+item.id,JSON.stringify(item),new Date().toISOString()).run();
  if(!saved.meta.changes)throw tpjError('The Brand Kit holds up to 40 presets.',409);
  return tpjJSON({ok:true,item},201);
}

async function tpjPageCover(db,presentation,preview=false){
 if(!presentation)return presentation;
 const resolve=async id=>{const asset=id?await db.prepare('SELECT id,existing_src,thumbnail FROM tpj_site_media WHERE id=? AND archived_at IS NULL').bind(id).first():null;if(!asset)return '';return asset.existing_src?'/'+asset.existing_src.replace(/^(?:\.\.\/|\.\/|\/)+/,''):preview?'data:image/jpeg;base64,'+asset.thumbnail:'/media/'+asset.id;};
 const result={...presentation};if(presentation.assetId){result.hero=await resolve(presentation.assetId);if(!result.hero)result.assetId='';}if(presentation.blocks)result.blocks=await Promise.all(presentation.blocks.map(async block0=>{const block=await tpj77ResolveLook(block0,resolve);
   if(['image','image-text'].includes(block.type)){
     const image=await resolve(block.assetId);
     const starter=!block.assetId&&TPJ_STUDIO_ART[block.studioImage];
     return {...block,imageSrc:image||starter?.[0]||'',alt:block.alt||starter?.[1]||''};
   }
   if(block.type==='catalog')return {...block,products:await tpjStudioCatalog(db,block.productKeys||[])};
   if(block.type==='canvas'||block.overlay)return {...block,elements:await Promise.all((block.elements||[]).map(async layer=>
     layer.kind==='image'?{...layer,imageSrc:await resolve(layer.assetId)}:layer))};
   return block;
 }));return result;
}

function tpjRenderAuthoredSections(presentation,{formPath=()=>'',formRevision=0,formEnabled=false,path=value=>tpjPageHTML(TPJ_SITE_ORIGIN+value)}={}){const copy=tpjPageHTML;
  return (presentation.blocks || []).filter(b => b.visible && (b.type === "form" || ["divider","spacer","shape"].includes(b.type) || b.deadline || b.products?.length || b.elements?.length || b.items?.length || b.secondary || ["image","image-text"].includes(b.type) && b.imageSrc || b.address || b.heading || b.body || (b.type === "action" && b.link && b.actionLabel))).map(b => {
    const layers=(b.type==='canvas'||b.overlay)?`<div class="studio-free-canvas${b.overlay?' studio-overlay':''}" data-free-canvas="${copy(b.id)}">${(b.elements||[]).map(e=>{const tag=e.kind==='button'?'a':'div';return `<${tag} class="studio-free-layer studio-free-${copy(e.kind)}" data-free-layer="${copy(e.id)}" data-layer-kind="${copy(e.kind)}"${b.overlay&&e.kind!=='button'?' data-overlay-layer':''}${e.groupId?` data-layer-group="${copy(e.groupId)}"`:''}${e.kind==='button'?` href="${path(e.link)}"`:['shape','icon','art'].includes(e.kind)?' aria-hidden="true"':''}>${e.kind==='image'?(e.imageSrc?`<img src="${e.imageSrc.startsWith('data:')||e.imageSrc.startsWith('/media/')?copy(e.imageSrc):path(e.imageSrc)}" alt="${copy(e.alt)}" loading="lazy" draggable="false" style="object-fit:${e.fit};object-position:${e.focalX}% ${e.focalY}%;opacity:${e.opacity/100}">`:''):e.kind==='shape'?'':e.kind==='icon'?tpj77Icon(e.content):e.kind==='art'?tpj77ArtImg(e,path,copy):`<span data-free-copy>${copy(e.content)}</span>`}</${tag}>`;}).join('')}</div>`:'';
    const content = b.type === "form" ? `<h2>${copy(b.heading || "Contact us")}</h2><p class="copy">${tpjSectionText(b.body,b.richText)}</p>
      <form class="contact-section" method="post" action="${copy(formPath(b.id))}">
      <input type="hidden" name="submission" value="${crypto.randomUUID()}"><input type="hidden" name="revision" value="${formRevision}">${tpjPageFormMarkup(tpjPageFormConfig(b.form),copy)}
      <button class="ticket-button" ${formEnabled ? "" : "disabled"}>Send message</button></form>`
      : b.type === "image" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.imageSrc?`<figure class="section-image" style="--section-fit:${b.imageFit};--section-x:${b.imageX}%;--section-y:${b.imageY}%;--section-zoom:${b.imageZoom/100}"><img src="${b.imageSrc.startsWith('data:')?copy(b.imageSrc):path(b.imageSrc)}" alt="${copy(b.alt)}"></figure>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}`

      : b.type === "canvas" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}${layers}`
      : b.type === "image-text" ? `<div class="studio-image-text">${b.imageSrc?`<figure class="section-image" style="--section-fit:${b.imageFit};--section-x:${b.imageX}%;--section-y:${b.imageY}%;--section-zoom:${b.imageZoom/100}"><img src="${b.imageSrc.startsWith('data:')?copy(b.imageSrc):path(b.imageSrc)}" alt="${copy(b.alt)}"></figure>`:''}<div>${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}</div></div>`
      : b.type === "accordion" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}<div class="studio-accordion">${(b.items||[]).map(row=>{const [question,...answer]=row.split('|');return `<details><summary>${copy(question.trim())}</summary><p>${copy(answer.join('|').trim())}</p></details>`}).join('')}</div>`
      : b.type === "comparison" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}<table class="studio-comparison"><caption>Comparison</caption><thead><tr>${(b.columns||["Feature","Option 1","Option 2"]).map(title=>`<th scope="col">${copy(title)}</th>`).join("")}</tr></thead><tbody>${(b.items||[]).map(row=>{const [name,a='',c='']=row.split('|');return `<tr><th scope="row">${copy(name.trim())}</th><td>${copy(a.trim())}</td><td>${copy(c.trim())}</td></tr>`}).join('')}</tbody></table>`
      : b.type === "location" ? `<div class="studio-location">${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}${b.address?`<p>${copy(b.address)}</p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(b.address)}">Get directions</a>`:''}</div>`
      : b.type === "notice" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}`
      : b.type === "timeline" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}<ol class="studio-timeline">${(b.items||[]).map(row=>{const [date,...desc]=row.split('|');return `<li><strong>${copy(date.trim())}</strong><p>${copy(desc.join('|').trim())}</p></li>`}).join('')}</ol>`
      : b.type === "catalog" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}<div class="studio-products">${(b.products||[]).map(p=>`<article>${p.image?`<img src="${path(p.image)}" alt="">`:''}<h3>${copy(p.name)}</h3><p>${copy(p.category)}${p.price!==null?' · '+new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(p.price/100):''}</p><a href="${path('/pages/shop.html')}">View menu</a></article>`).join('')}</div>`
      : b.type === "countdown" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}${b.deadline?`<div data-tpj-countdown="${copy(b.deadline)}" data-expired-text="${copy(b.expiredText||'This event has started.')}" class="studio-countdown"><time datetime="${copy(b.deadline)}">${copy(new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',dateStyle:'medium',timeStyle:'short'}).format(new Date(b.deadline)))} CT</time><div data-countdown-values aria-hidden="true"></div></div>`:''}`
      : b.type === "shape" ? `<div class="studio-shape-wrap" aria-hidden="true"><div class="studio-shape studio-shape-${copy(b.shape)}" style="height:${b.height}px;--shape-fill:${b.fill};--shape-rotation:${b.rotation}deg;opacity:${b.opacity/100}"></div></div>${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}`
      : b.type === "link-list" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}<ul class="studio-links">${(b.items||[]).map(line=>{const [label,url]=line.split('|').map(x=>x.trim());return `<li><a href="${path(url)}">${copy(label)}</a></li>`;}).join('')}</ul>`
      : ["features", "steps", "stats", "pricing", "hours", "checklist", "testimonials", "contact-card"].includes(b.type) ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}${b.type==='checklist'?`<ul class="studio-checklist">${(b.items||[]).map(line=>`<li>${copy(line)}</li>`).join('')}</ul>`:b.type==='steps'?`<ol class="studio-steps">${(b.items||[]).map(line=>{const [title,...text]=line.split('|');return `<li><strong>${copy(title.trim())}</strong>${text.length?`<p>${copy(text.join('|').trim())}</p>`:''}</li>`;}).join('')}</ol>`:b.type==='hours'||b.type==='contact-card'?`<dl class="studio-details">${(b.items||[]).map(line=>{const [title,...text]=line.split('|');return `<div><dt>${copy(title.trim())}</dt><dd>${copy(text.join('|').trim())}</dd></div>`;}).join('')}</dl>`:b.type==='testimonials'?`<div class="studio-testimonials">${(b.items||[]).map(line=>{const [title,...text]=line.split('|');return `<figure><blockquote>${copy(text.join('|').trim())}</blockquote><figcaption>${copy(title.trim())}</figcaption></figure>`;}).join('')}</div>`:`<div class="studio-${b.type}">${(b.items||[]).map(line=>{const [title,...text]=line.split('|');return `<article><h3>${copy(title.trim())}</h3>${text.length?`<p>${copy(text.join('|').trim())}</p>`:''}</article>`;}).join('')}</div>`}`
      : b.type === "divider" ? '<hr aria-hidden="true">'
      : b.type === "spacer" ? `<div aria-hidden="true" style="height:${b.height}px"></div>`
      : b.type === "columns" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}<div class="tpj-authored-columns"><p class="copy">${tpjSectionText(b.body,b.richText)}</p><p class="copy">${copy(b.secondary||'')}</p></div>`
      : b.type === "list" || b.type === "schedule" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}${b.body?`<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`:''}<${b.type==='schedule'?'ol':'ul'}>${(b.items||[]).map(x=>`<li>${copy(x)}</li>`).join('')}</${b.type==='schedule'?'ol':'ul'}>`
      : b.type === "callout" ? `${b.heading?`<h2>${copy(b.heading)}</h2>`:''}<p class="copy">${tpjSectionText(b.body,b.richText)}</p>`
      : b.type === "faq" ? `<details><summary>${copy(b.heading || "Question")}</summary><p class="copy">${tpjSectionText(b.body,b.richText)}</p></details>`
      : b.type === "quote" ? `<blockquote class="copy">${tpjSectionText(b.body,b.richText)}</blockquote><p>${copy(b.heading)}</p>`
      : b.type === "action" ? `${b.heading ? `<h2>${copy(b.heading)}</h2>` : ""}${b.body ? `<p class="copy">${tpjSectionText(b.body,b.richText)}</p>` : ""}${b.link && b.actionLabel ? `<a class="ticket-button" href="${path(b.link)}">${copy(b.actionLabel)}</a>` : ""}`
      : `<h2>${copy(b.heading)}</h2><p class="copy">${tpjSectionText(b.body,b.richText)}</p>`;
    return `<section class="authored-${copy(b.type)}" data-block-key="${copy(b.id)}"${b.arrangement?` data-section-arrangement="${copy(b.arrangement)}"`:""}${b.richText?" data-section-rich-text": ""}${b.overlay?" data-overlay-layers":""}>${content}${b.overlay?layers:""}</section>`;
  }).join("");
}

function tpjRenderPublicPage({ title, body = "", links = [], checkoutSlug = "", formSlug = "", formRevision = 0, indexable = false, event = null, template = "", presentation = {},listingDesign=null,listingKey="",listingRevision=0 }) {
  const designCSS=tpjPageDesignCSS(presentation),intro=listingDesign?.sections?.intro||{};
  const listingCSS=listingDesign?`.feature{${intro.background?`background:${intro.gradient?`linear-gradient(135deg,${intro.background},${intro.gradient})`:intro.background}!important;`:""}}.feature-copy{${intro.padding!==undefined?`padding:${intro.padding}px!important;`:""}}${intro.text?`.feature-copy h1,.feature-copy p{color:${intro.text}!important}`:""}${intro.align?`.feature-copy h1,.feature-copy p{text-align:${intro.align}!important}`:""}${intro.mobilePadding!==undefined?`@media(max-width:600px){.feature-copy{padding:${intro.mobilePadding}px!important}}`:""}`:"";
  const eventPage = template === "events";
  const templateArt = new Map(Object.entries({
    events: "Floral%20two-tier%20wedding%20cake%20with%20gold%20leaf-23.png",
    sale: "TPJBananaPuddingExplosion.png",
    "seasonal-preorder": "White%20lily%20cake%20with%20coconut%20accents-2.png",
    "limited-drop": "Three-tier%20Cookie%20Monster%20cake-21.png"
  })).get(template);
  const eventDate = event ? new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago", dateStyle: "full", timeStyle: "short"
  }).format(new Date(event.event_starts)) : "";
  const popup = eventPage && presentation.kind === "popup";
  const cover = presentation.hero || (templateArt ? "/images/products/" + templateArt : "");
  const path = path => tpjPageHTML(path.startsWith('/media/')?path:TPJ_SITE_ORIGIN + path);
  const copy = tpjPageHTML;
  const directions = popup && presentation.location ? `<p><a class="ticket-button" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(presentation.location)}">Get directions</a></p>` : "";
  const blocks = {
    visit: popup && (presentation.location || presentation.hours || presentation.visitDate) ? `<section data-part="visit"><h2>Plan your visit</h2>${presentation.visitDate ? `<p>${copy(new Intl.DateTimeFormat("en-US", {dateStyle:"long",timeZone:"UTC"}).format(new Date(presentation.visitDate)))}</p>` : ""}<p class="copy">${copy(presentation.location)}</p><p class="copy">${copy(presentation.hours)}</p>${directions}</section>` : "",
    details: presentation.details ? `<section data-part="details"><h2>${popup ? "What to expect" : "What’s included"}</h2><p class="copy">${copy(presentation.details)}</p></section>` : "",
    menu: presentation.featured?.length ? `<section data-part="menu"><h2>Featured desserts</h2><div class="feature-products">${presentation.featured.map(key => {
      const [name, photo] = TPJ_FEATURED_DESSERTS[key];
      return `<a href="${path("/pages/shop.html")}"><img src="${path(photo)}" alt=""><span>${copy(name)}</span></a>`;
    }).join("")}</div></section>` : "",
    questions: presentation.questions ? `<section data-part="questions"><h2>Good to know</h2><p class="copy">${copy(presentation.questions)}</p></section>` : ""
  };
  const authored=tpjRenderAuthoredSections(presentation,{formPath:id=>listingKey?'/api/site/existing-page-response/'+listingKey+'/'+id:'/api/site/page-response/'+encodeURIComponent(formSlug)+'/'+encodeURIComponent(id),formRevision:listingKey?listingRevision:formRevision,formEnabled:listingKey?listingRevision>0:!!formSlug,path});
  const lower = (presentation.sections || []).map(key => blocks[key] || "").join("") + authored;
  const availability = { "sold-out": "Sold out", closed: "Ticket sales closed", scheduled: "Tickets on sale soon" };
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${indexable ? "" : '<meta name="robots" content="noindex,follow">'}
<title>${tpjPageHTML(presentation.shareTitle || title)} | The Pastry Junkie</title>
<meta property="og:title" content="${copy(presentation.shareTitle || title)}">
${presentation.shareDescription ? `<meta name="description" content="${copy(presentation.shareDescription)}"><meta property="og:description" content="${copy(presentation.shareDescription)}">` : ""}
${cover && !cover.startsWith("data:") ? `<meta property="og:image" content="${path(cover)}">` : ""}
${designCSS.links.map(url=>`<link rel="stylesheet" href="${copy(url)}">`).join("")}
<style>
  * { box-sizing: border-box; }
  body { margin: 0; background: #fcf4ef; color: #35201d; font: 1rem/1.6 system-ui, sans-serif; }
  header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .75rem max(5vw, calc((100vw - 74rem)/2)); border-bottom: 1px solid #e9dad5; }
  header img { display: block; width: clamp(7rem, 16vw, 12rem); }
  nav { display: flex; flex-wrap: wrap; gap: .15rem 1rem; }
  nav a { color: inherit; text-decoration: none; padding: .35rem .15rem; }
  nav a:hover, nav a:focus-visible { text-decoration: underline; text-underline-offset: .3em; }
  main { width: min(74rem, 92%); margin: clamp(1rem, 5vw, 4rem) auto; }
  .feature { display: grid; border-radius: 1.5rem; background: #fffaf7; border: 1px solid #ead9d3; overflow: hidden; }
  .feature.with-art { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); }
  .feature-copy { padding: clamp(1.5rem, 5.5vw, 5rem); }
  h1 { font: 500 clamp(2.7rem, 7vw, 6.2rem)/.98 Georgia, serif; letter-spacing: -.055em; margin: 0 0 1.2rem; overflow-wrap: anywhere; }
  .visual { min-height: 18rem; background: #efbac9; }
  .feature.sale .visual { background: #f2d396; }
  .feature.seasonal-preorder .visual { background: #ead6bb; }
  .feature.limited-drop .visual { background: #cfb7d9; }
  .feature.announcement { width: min(100%, 58rem); border-top: 8px solid #964361; }
  .feature.sale .visual img { object-fit: contain; }
  .visual img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .crumb { display: inline-block; margin-bottom: 1.15rem; font-weight: 650; text-underline-offset: .25em; }
  .copy { white-space: pre-wrap; overflow-wrap: anywhere; max-width: 52ch; }
  .event-facts { padding: .85rem 0; margin: 1.2rem 0; border-block: 1px solid #ead9d3; }
  .event-facts time, .event-facts span { display: block; }
  .event-facts time { font-weight: 700; }
  a { color: #87274d; }
  :focus-visible { outline: 3px solid #9c3159; outline-offset: 4px; }
  .ticket-button { display: inline-block; padding: .8rem 1.35rem; border-radius: 3rem; background: #812645; color: #fff; text-decoration: none; font-weight: 700; }
  .ticket-button:hover { background: #642137; }
  .feature.accent-cocoa { border-color: #ab7b70; background: #f4e5db; }
  .feature.accent-cocoa .visual { background: #683e37; }
  .feature.accent-cream { border-color: #dfcfb2; background: #fcf4df; }
  .feature.accent-cream .visual { background: #e9d6ac; }
  .feature-subtitle { font-size: clamp(1.04rem, 2.5vw, 1.35rem); color: #78334f; font-weight: 650; }
  .feature-sections { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 21rem), 1fr)); gap: 1rem; margin-top: 1rem; }
  .feature-sections > section { padding: clamp(1.25rem, 4vw, 2.1rem); border-radius: 1.2rem; border: 1px solid #ead9d3; background: #fffaf7; }
  .section-image{margin:0;overflow:hidden;aspect-ratio:16/9;border-radius:inherit}.section-image img{display:block;width:100%;height:100%;object-fit:var(--section-fit);object-position:var(--section-x) var(--section-y);transform-origin:var(--section-x) var(--section-y);transform:scale(var(--section-zoom))}
  .feature-sections h2 { margin-top: 0; font: 600 1.8rem Georgia, serif; }
  .feature-products { display: grid; grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr)); gap: .65rem; }
  .feature-products a { text-align: center; border-radius: .7rem; padding: .5rem; border: 1px solid #ead9d3; font-weight: 650; }
  .feature-products img { width: 100%; height: 7rem; object-fit: contain; display: block; }
  .offer-list { list-style: none; padding: 0; margin: 1.5rem 0 0; display: grid; gap: .7rem; }
  .offer-list a { display: flex; justify-content: space-between; gap: .75rem; align-items: center; padding: 1rem 1.25rem; border: 1px solid #e6d1cb; border-radius: .9rem; text-decoration: none; font-size: 1.13rem; font-weight: 680; }
  .offer-list a:hover { background: #f9e9ee; }
  @media (max-width: 700px) {
    header { flex-wrap: wrap; }
    .feature.with-art { grid-template-columns: minmax(0, 1fr); }
    .visual { min-height: 0; aspect-ratio: 2 / 1; }
  }
  .authored-quote {background:#f9e2e8!important;} .authored-quote blockquote {margin:0;font:italic 1.75rem/1.3 Georgia,serif;}
  .authored-faq summary {font-weight:700;cursor:pointer;}
  .contact-section {display:grid;gap:1rem;} .contact-section label {display:grid;gap:.25rem;font-weight:600;}
  .contact-section input:not([type=checkbox]),.contact-section textarea,.contact-section select {font:inherit;border:1px solid #b4978c;border-radius:.45rem;padding:.6rem;min-width:0;width:100%;}
  .contact-section button {justify-self:start;border:0;cursor:pointer;}
  .feature h1 {font-size:clamp(min(2rem, var(--headline)),8vw,var(--headline));}
  .face-classic h1 {font-family:Palatino,"Palatino Linotype",serif;}
  .face-sans h1 {font-family:system-ui,sans-serif;}
  .face-bold h1 {font-family:"Arial Black",system-ui,sans-serif;font-weight:900;}
  .face-mono h1 {font-family:"Courier New",monospace;}
  .align-center .feature-copy {text-align:center;} .align-center .copy {margin-inline:auto;}
  .align-right .feature-copy {text-align:right;} .align-right .copy {margin-left:auto;}
  .corners-soft .ticket-button {border-radius:.5rem;} .corners-square .ticket-button {border-radius:0;}
  .feature.layout-stack.with-art,.feature.layout-poster.with-art {grid-template-columns:minmax(0,1fr);}
  .layout-stack .visual {grid-row:1; height:clamp(13rem,35vw,27rem);}
  .layout-poster.with-art {position:relative;isolation:isolate;min-height:clamp(24rem,56vw,38rem);align-items:end;background:#3a1b16;}
  .layout-poster.with-art .visual {position:absolute;inset:0;aspect-ratio:auto;z-index:-2;}
  .layout-poster.with-art::before {content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(35,12,8,.96),rgba(35,12,8,.73) 55%,rgba(35,12,8,.12));}
  .layout-poster.with-art .feature-copy,.layout-poster.with-art .feature-subtitle,.layout-poster.with-art .crumb {color:#fff5ef;}
  .layout-poster .ticket-button {background:#a51d51;}
  @media(min-width:761px){.feature.layout-reverse.with-art{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr)}.layout-reverse .visual{grid-column:1;grid-row:1}.layout-reverse .feature-copy{grid-column:2;grid-row:1}.feature.layout-balanced.with-art{grid-template-columns:1fr 1fr}.feature.layout-portrait.with-art{grid-template-columns:2fr 1fr}.feature.layout-spotlight.with-art{grid-template-columns:1fr 1fr;padding:clamp(1rem,4vw,3rem);gap:1rem}.layout-spotlight .visual{border-radius:50% 50% 10% 10%;overflow:hidden}}
  .feature.layout-bottom.with-art,.feature.layout-wide.with-art,.feature.layout-minimal.with-art{grid-template-columns:1fr}.layout-bottom .visual{height:clamp(12rem,30vw,24rem)}.layout-wide .visual{grid-row:1;height:clamp(10rem,23vw,20rem)}.layout-minimal .feature-copy{max-width:52rem;margin:auto}.layout-minimal .visual{margin:0 auto 2rem;width:min(85%,36rem);height:15rem;border-radius:.4rem;overflow:hidden}


  /* Additional Website Studio compositions, all use the same accessible semantic content. */
  .feature.layout-gallery-strip.with-art,.feature.layout-frame.with-art,.feature.layout-banner.with-art,.feature.layout-statement.with-art{grid-template-columns:minmax(0,1fr)}
  .layout-gallery-strip .visual{grid-row:1;height:clamp(9rem,19vw,16rem);margin:1rem 1rem 0;border-radius:1rem;overflow:hidden}.layout-gallery-strip .feature-copy{text-align:center}
  .layout-frame .visual{margin:0 auto 2rem;width:min(92%,48rem);height:clamp(12rem,36vw,28rem);border:10px solid #fff;border-radius:4px;box-shadow:0 12px 32px #35201d26;overflow:hidden}.layout-frame .feature-copy{text-align:center}
  .layout-banner .visual{grid-row:1;height:clamp(7rem,15vw,12rem)}.layout-banner .feature-copy{padding-block:clamp(1rem,3vw,2rem)}
  .feature.layout-cinema.with-art{position:relative;isolation:isolate;grid-template-columns:1fr;min-height:clamp(24rem,48vw,40rem);align-items:center;background:#3a1b16}.layout-cinema.with-art .visual{position:absolute;inset:0;aspect-ratio:auto;z-index:-2}.layout-cinema.with-art:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#231008e8,#23100870 65%,#23100812);z-index:-1}.layout-cinema.with-art .feature-copy{color:#fff5ef;max-width:44rem}.layout-cinema.with-art :is(h1,.feature-subtitle,.crumb,.copy){color:#fff5ef}
  .layout-statement .visual{display:none}.layout-statement .feature-copy{min-height:clamp(14rem,36vw,28rem);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.layout-statement .copy{margin-inline:auto}
  @media(min-width:761px){
   .feature.layout-offset.with-art{grid-template-columns:1.15fr 1fr;align-items:center;padding:2rem}.layout-offset .visual{height:clamp(17rem,35vw,28rem);border-radius:1rem;overflow:hidden;transform:translateY(-.5rem)}.layout-offset .feature-copy{padding:1.5rem}
   .feature.layout-arch-left.with-art{grid-template-columns:.9fr 1.1fr;padding:2rem;align-items:center}.layout-arch-left .visual{grid-column:1;grid-row:1;border-radius:50% 50% 0 0;overflow:hidden;height:clamp(18rem,36vw,30rem)}.layout-arch-left .feature-copy{grid-column:2;grid-row:1}
   .feature.layout-overlap.with-art{grid-template-columns:repeat(12,minmax(0,1fr));padding:1.5rem;align-items:center}.layout-overlap .visual{grid-column:5/-1;grid-row:1;height:clamp(22rem,40vw,34rem);border-radius:1rem;overflow:hidden}.layout-overlap .feature-copy{grid-column:1/8;grid-row:1;z-index:1;background:#fffaf5;border:1px solid #ead9d3;border-radius:.7rem;box-shadow:0 8px 20px #35201d20}
   .feature.layout-portrait-left.with-art{grid-template-columns:1fr 2fr}.layout-portrait-left .visual{grid-column:1;grid-row:1;min-height:28rem}.layout-portrait-left .feature-copy{grid-column:2;grid-row:1}
   .feature.layout-photo-led.with-art{grid-template-columns:1fr 2.25fr}.layout-photo-led .feature-copy{padding:clamp(1rem,3vw,2rem)}.layout-photo-led .visual{min-height:27rem}
  }
  @media(max-width:760px){.layout-arch-left .visual,.layout-portrait-left .visual{grid-row:1}.layout-offset .visual,.layout-overlap .visual,.layout-photo-led .visual{height:clamp(12rem,50vw,20rem)}}

${designCSS.css}
${listingCSS}
</style>
</head><body>
<header>
  <a href="${TPJ_SITE_ORIGIN}/"><img src="${TPJ_SITE_ORIGIN}/images/brand/The%20Pastry%20Junkie%20Primary%20Wordmark%20Straight.png" alt="The Pastry Junkie"></a>
  <nav aria-label="Main navigation">
    <a href="${TPJ_SITE_ORIGIN}/">Home</a>
    <a href="${TPJ_SITE_ORIGIN}/pages/shop.html">Menu</a>
    <a href="${TPJ_SITE_ORIGIN}/pages/cake-builder.html">Custom Cakes</a>
    <a href="/events">Events</a>
  </nav>
</header>
<main><article ${listingKey?'data-tpj-editable-section="intro"':''} style="--headline:${Number(presentation.headlineSize) || 96}px" class="feature layout-${copy(presentation.layout || "split")} face-${copy(presentation.face || "serif")} align-${copy(presentation.align || "left")} corners-${copy(presentation.corners || "pill")} ${tpjPageHTML(template)} accent-${copy(presentation.accent || "berry")}${cover ? " with-art" : ""}"><div class="feature-copy">
${eventPage ? '<a class="crumb" href="/events">All events</a>' : ""}
<h1>${tpjPageHTML(title)}</h1>
${presentation.subtitle ? `<p class="feature-subtitle">${copy(presentation.subtitle)}</p>` : ""}
${event && !popup ? `<div class="event-facts"><time datetime="${tpjPageHTML(event.event_starts)}">${tpjPageHTML(eventDate)} Central</time><span>${tpjPageHTML(event.venue)}</span></div>` : ""}
${body ? `<p class="copy">${tpjPageHTML(body)}</p>` : ""}
${checkoutSlug && !popup ? `<p><a class="ticket-button" href="/pages/ticket-checkout.html?event=${encodeURIComponent(checkoutSlug)}">${copy(presentation.action || "Get Tickets")}</a></p>` : event && !popup && availability[event.state] ? `<p>${availability[event.state]}</p>` : ""}
${presentation.link ? `<p><a class="ticket-button" href="${path(presentation.link)}">${copy(presentation.action || "Explore the Menu")}</a></p>` : ""}
${links.length ? `<ul class="offer-list">${links.map(link => `<li><a href="${link.collection ? "/pages/shop.html?collection="+encodeURIComponent(link.collection) : TPJ_PUBLIC_PAGE_PREFIX+encodeURIComponent(link.slug)}">${tpjPageHTML(link.title)}<span aria-hidden="true">↗</span></a></li>`).join("")}</ul>` : ""}
</div>${cover ? `<div class="visual"><img src="${cover.startsWith("data:image/jpeg;base64,") ? copy(cover) : path(cover)}" alt="${copy(presentation.alt)}"></div>` : ""}
</article>${lower ? `<div class="feature-sections">${lower}</div>` : ""}</main>${presentation.style?.footerVisible?`<footer class="feature-footer"><a href="${TPJ_SITE_ORIGIN}/">The Pastry Junkie</a><a href="${TPJ_SITE_ORIGIN}/pages/shop.html">Menu</a><a href="${TPJ_SITE_ORIGIN}/pages/contact.html">Contact</a></footer>`:""}</body></html>`;
}

function tpjOwnerRecordFilters(params) {
 const offset=Number(params.get('offset')||0), q=(params.get('q')||'').trim().toLowerCase();
 const day=v=>{if(v&&!(/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v))throw tpjError('Choose a valid date.');return v;};
 const from=day(params.get('from')||''),to=day(params.get('to')||'');
 if(!Number.isSafeInteger(offset)||offset<0||q.length>200||(from&&to&&from>to))throw tpjError('Invalid search or date range.');
 return {offset,q,from,to};
}

function tpjContractSignEnabled(env){return tpjOwnerEnv(env)==='sandbox'&&env.TPJ_CONTRACT_SIGN_SANDBOX==='true'&&String(env.GOOGLE_BRIDGE_SECRET||'').length>=40&&!!env.PAYMENT_TEST_EMAIL;}

async function tpjContractSignRecord(db,id){const business=await db.prepare('SELECT * FROM tpj_contract_business_signatures WHERE contract_id=?').bind(id).first(),recipient=await db.prepare('SELECT * FROM tpj_contract_recipient_signatures WHERE contract_id=?').bind(id).first();return {business,recipient:recipient?{...recipient,signature:JSON.parse(recipient.signature_json),initials:JSON.parse(recipient.initials_json)}:null};}

async function tpjIndependentContracts(request,env){
 await tpjAdmin(request,env);const db=env.DB,environment=tpjOwnerEnv(env),q=new URL(request.url).searchParams;
 const find=id=>db.prepare('SELECT * FROM tpj_independent_contracts WHERE id=? AND environment=?').bind(id,environment).first();
 if(request.method==='GET'){
  if(q.has('id')){const row=await find(q.get('id'));if(!row)throw tpjError('Contract not found.',404);const events=(await db.prepare('SELECT action,version,created_at FROM tpj_independent_contract_events WHERE contract_id=? AND environment=? ORDER BY version DESC LIMIT 100').bind(row.id,environment).all()).results;return tpjJSON({ok:true,contract:{...row,clauses:JSON.parse(row.clauses_json)},events,...await tpjContractSignRecord(db,row.id),signingEnabled:tpjContractSignEnabled(env)});}
  const {offset,q:search,from,to}=tpjOwnerRecordFilters(q),status=q.get('status')||'All';if(!['All','Active','Draft','Editing','Emailed','Downloaded','Archived','Cancelled','Signed'].includes(status))throw tpjError('Invalid contract status.',422);
  const rows=(await db.prepare(`WITH records AS(SELECT c.id,c.title,c.recipient_name,c.recipient_email,c.created_at,c.issued_at,c.version,s.signed_at,CASE WHEN c.archived_at IS NOT NULL THEN 'Archived' WHEN c.canceled_at IS NOT NULL THEN 'Cancelled' WHEN s.signed_at IS NOT NULL THEN 'Signed' WHEN c.issued_at IS NULL THEN CASE WHEN c.version=1 THEN 'Draft' ELSE 'Editing' END WHEN EXISTS(SELECT 1 FROM tpj_contract_sign_mail j WHERE j.contract_id=c.id AND j.kind='share' AND j.state='sent') THEN 'Emailed' ELSE COALESCE((SELECT CASE action WHEN 'manual_email' THEN 'Emailed' WHEN 'download' THEN 'Downloaded' END FROM tpj_independent_contract_events WHERE contract_id=c.id AND action IN('manual_email','download') ORDER BY version DESC LIMIT 1),'Active') END state FROM tpj_independent_contracts c LEFT JOIN tpj_contract_recipient_signatures s ON s.contract_id=c.id WHERE c.environment=?) SELECT * FROM records WHERE (?='All' OR state=?) AND (?='' OR instr(lower(id||' '||title||' '||recipient_name||' '||recipient_email),?)>0) AND (?='' OR substr(created_at,1,10)>=?) AND (?='' OR substr(created_at,1,10)<=?) ORDER BY created_at DESC,id LIMIT 51 OFFSET ?`).bind(environment,status,status,search,search,from,from,to,to,offset).all()).results;return tpjJSON({ok:true,rows:rows.slice(0,50),more:rows.length>50});
 }
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);const b=await tpjReadJSON(request,240000),now=new Date().toISOString();if(!tpj21UUID(b.id)||!tpj21UUID(b.operationKey)||!Number.isSafeInteger(b.version)||b.version<0||!['save','issue','download','manual_email','archive','restore','cancel'].includes(b.action))throw tpjError('Invalid contract action.',422);
 const old=await db.prepare('SELECT * FROM tpj_independent_contract_events WHERE id=?').bind(b.operationKey).first(),row=await find(b.id),action=b.action==='save'?(b.version===0?'create':'edit'):b.action;
 let content=null;if(b.action==='save'){const title=tpj21Text(b.title,160),name=tpj21Text(b.recipientName,150),email=tpj21Text(b.recipientEmail,254).toLowerCase();if(!title||!name||!/^\S+@\S+\.\S+$/.test(email)||!Array.isArray(b.clauses)||b.clauses.length<1||b.clauses.length>40)throw tpjError('Enter title, recipient email and complete clauses.',422);const clauses=b.clauses.map(c=>({title:tpj21Text(c.title,160),text:tpj21Text(c.text,5000)}));if(clauses.some(c=>!c.title||!c.text))throw tpjError('Complete every clause.',422);content={title,name,email,raw:JSON.stringify(clauses)};}
 if(old){if(old.contract_id!==b.id||old.environment!==environment||old.action!==action||old.version!==b.version+1||!row||content&&(row.version!==old.version||row.title!==content.title||row.recipient_name!==content.name||row.recipient_email!==content.email||row.clauses_json!==content.raw))throw tpjError('Operation reference already used; reopen record.',409);return tpjJSON({ok:true,version:old.version});}
 if(b.action!=='save'&&b.acknowledged!==true)throw tpjError('Confirm the document action.',422);
 let write;if(b.version===0&&b.action==='save'){if(row)throw tpjError('Contract already exists.',409);write=db.prepare('INSERT INTO tpj_independent_contracts(id,environment,version,title,recipient_name,recipient_email,clauses_json,created_at,updated_at) VALUES(?,?,1,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(b.id,environment,content.title,content.name,content.email,content.raw,now,now);}
 else{if(!row||row.version!==b.version)throw tpjError('Contract changed; reopen the current record.',409);let set='',values=[];if(b.action==='save'&&!row.issued_at&&!row.archived_at&&!row.canceled_at){set='title=?,recipient_name=?,recipient_email=?,clauses_json=?,';values=[content.title,content.name,content.email,content.raw];}else if(b.action==='issue'&&!row.issued_at&&!row.archived_at&&!row.canceled_at){set='issued_at=?,';values=[now];}else if(b.action==='archive'&&!row.archived_at){set='archived_at=?,';values=[now];}else if(b.action==='restore'&&row.archived_at){set='archived_at=NULL,';}else if(b.action==='cancel'&&!row.canceled_at&&!row.archived_at){set='canceled_at=?,';values=[now];}else if(row.issued_at&&!row.canceled_at&&(b.action==='download'||b.action==='manual_email'&&!row.archived_at)){}else throw tpjError('Action unavailable in this document state.',409);write=db.prepare('UPDATE tpj_independent_contracts SET '+set+'version=version+1,updated_at=? WHERE id=? AND environment=? AND version=?').bind(...values,now,b.id,environment,b.version);}
 try{const result=await db.batch([write,db.prepare('INSERT INTO tpj_independent_contract_events(id,contract_id,environment,action,version,created_at) SELECT ?,id,environment,?,version,? FROM tpj_independent_contracts WHERE id=? AND environment=? AND version=? AND changes()=1').bind(b.operationKey,action,now,b.id,environment,b.version+1)]);if(!result[0].meta.changes||!result[1].meta.changes)throw tpjError('Contract changed; reopen before saving.',409);}catch(e){if(/UNIQUE|immutable|Signed contract cannot/.test(String(e)))throw tpjError('Contract changed or has been signed; reopen before saving.',409);throw e;}return tpjJSON({ok:true,version:b.version+1});
}

async function tpjOwnerContracts(request,env){
 await tpjAdmin(request,env);const db=env.DB,environment=String(env.SQUARE_ENVIRONMENT||'production').trim().toLowerCase(),p=new URL(request.url).searchParams;
 const base=`FROM tpj_offers o JOIN tpj_requests r ON r.id=o.request_id LEFT JOIN tpj_signed_records s ON s.offer_id=o.id LEFT JOIN tpj_contract_archive a ON a.offer_id=o.id LEFT JOIN tpj_order_management m ON m.request_id=r.id WHERE o.environment=? AND o.contract_required=1 AND (COALESCE(m.is_test,0)=0 OR o.environment='sandbox')`;
 if(request.method==='GET'){
  if(p.has('id')){
   const row=await db.prepare(`SELECT o.id,o.request_id,o.created_at,o.accepted_at,o.status,o.terms_json,o.snapshot_json,o.signature_json,o.total_cents,o.initial_cents,o.fulfillment_date,o.fulfillment_time,o.balance_due_date,s.evidence_json,s.evidence_hash,a.archived_at ${base} AND o.id=?`).bind(environment,p.get('id')).first();
   if(!row)throw tpjError('Contract not found.',404);
   const {terms_json,snapshot_json,signature_json,evidence_json,...rest}=row;
   const activity=(await db.prepare('SELECT action,created_at FROM tpj_contract_activity WHERE offer_id=? AND environment=? ORDER BY created_at DESC,id LIMIT 100').bind(row.id,environment).all()).results;
   return tpjJSON({ok:true,activity,contract:{...rest,terms:JSON.parse(terms_json),snapshot:JSON.parse(snapshot_json),signature:signature_json?JSON.parse(signature_json):null,evidence:evidence_json?JSON.parse(evidence_json):null}});
  }
  const {offset,q,from,to}=tpjOwnerRecordFilters(p),status=p.get('status')||'All';
  if(!['All','Active','Signed','Archived','Cancelled'].includes(status))throw tpjError('Invalid contract status.');
  const rows=await db.prepare(`WITH contracts AS (SELECT o.id,o.request_id,o.created_at,o.accepted_at AS signed_at,r.customer_name,r.customer_email,COALESCE(json_extract(o.terms_json,'$.title'),'Order agreement') AS title,CASE WHEN a.archived_at IS NOT NULL THEN 'Archived' WHEN o.accepted_at IS NOT NULL OR s.offer_id IS NOT NULL THEN 'Signed' WHEN o.status='CLOSED' THEN 'Cancelled' ELSE 'Active' END AS state ${base}) SELECT * FROM contracts WHERE (?='All' OR state=?) AND (?='' OR instr(lower(id||' '||title||' '||customer_name||' '||customer_email),?)>0) AND (?='' OR substr(created_at,1,10)>=?) AND (?='' OR substr(created_at,1,10)<=?) ORDER BY created_at DESC,id LIMIT 51 OFFSET ?`).bind(environment,status,status,q,q,from,from,to,to,offset).all();
  return tpjJSON({ok:true,rows:rows.results.slice(0,50),more:rows.results.length>50});
 }
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const b=await tpjReadJSON(request,8192);if(typeof b.id!=='string'||!['archive','restore','share_link','download'].includes(b.action))throw tpjError('Invalid contract action.');
 const offer=await db.prepare(`SELECT o.id,o.token_hash,o.status ${base} AND o.id=?`).bind(environment,b.id).first();if(!offer)throw tpjError('Contract not found.',404);
 if(['share_link','download'].includes(b.action)){
  if(!tpj21UUID(b.operationKey)||b.acknowledged!==true)throw tpjError('Confirm this contract action.',422);
  let url=null;if(b.action==='share_link'){const token=await tpjHash('TPJ-WORKFLOW-LINK:'+offer.id,env.GOOGLE_BRIDGE_SECRET);if(await tpjHash(token)!==offer.token_hash)throw tpjError('The original private link cannot be reproduced. Use the original correspondence; the signed record is unchanged.',409);url='https://www.thepastryjunkie.com/pages/order.html#'+offer.id+'.'+token;}
  await db.prepare('INSERT INTO tpj_contract_activity(id,offer_id,environment,action,created_at) VALUES(?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(b.operationKey,b.id,environment,b.action,new Date().toISOString()).run();const row=await db.prepare('SELECT * FROM tpj_contract_activity WHERE id=?').bind(b.operationKey).first();if(!row||row.offer_id!==b.id||row.environment!==environment||row.action!==b.action)throw tpjError('Contract action reference already used.',409);return tpjJSON({ok:true,...(url?{url}:{})});
 }
 if(b.action==='archive')await db.prepare('INSERT OR IGNORE INTO tpj_contract_archive VALUES(?,?)').bind(b.id,new Date().toISOString()).run();
 else await db.prepare('DELETE FROM tpj_contract_archive WHERE offer_id=?').bind(b.id).run();
 return tpjJSON({ok:true});
}

async function tpjOwnerContractTemplates(request,env){
 await tpjAdmin(request,env);const db=env.DB,environment=String(env.SQUARE_ENVIRONMENT||'production').trim().toLowerCase(),p=new URL(request.url).searchParams;
 if(request.method==='GET'){
  if(p.has('id')){const row=await db.prepare('SELECT * FROM tpj_contract_templates WHERE environment=? AND id=?').bind(environment,p.get('id')).first();if(!row)throw tpjError('Template not found.',404);return tpjJSON({ok:true,template:{id:row.id,version:row.version,title:row.title,clauses:JSON.parse(row.clauses_json)}});}
  const {offset,q}=tpjOwnerRecordFilters(p),rows=await db.prepare('SELECT id,version,title,updated_at FROM tpj_contract_templates WHERE environment=? AND instr(lower(title),?)>0 ORDER BY updated_at DESC,id LIMIT 51 OFFSET ?').bind(environment,q,offset).all();return tpjJSON({ok:true,rows:rows.results.slice(0,50),more:rows.results.length>50});
 }
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const {id,version,title,clauses}=await tpjReadJSON(request,131072),str=(v,n)=>typeof v==='string'&&v.trim()&&v.length<=n;
 if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)||!Number.isSafeInteger(version)||version<0||!str(title,160)||!Array.isArray(clauses)||!clauses.length||clauses.length>40||!clauses.every(c=>str(c?.title,160)&&str(c?.text,5000)))throw tpjError('Enter a title and 1–40 complete clauses.');
 const raw=JSON.stringify(clauses.map(c=>({title:c.title.trim(),text:c.text.trim()}))),now=new Date().toISOString();
 const result=version===0?await db.prepare('INSERT INTO tpj_contract_templates VALUES(?,?,1,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(id,environment,title.trim(),raw,now,now).run():await db.prepare('UPDATE tpj_contract_templates SET version=version+1,title=?,clauses_json=?,updated_at=? WHERE id=? AND environment=? AND version=?').bind(title.trim(),raw,now,id,environment,version).run();
 if(!result.meta.changes)throw tpjError('This template changed. Reopen before saving.',409);return tpjJSON({ok:true,id,version:version+1});
}

async function tpjOwnerDisputes(request,env){
 await tpjAdmin(request,env);const db=env.DB,environment=tpjOwnerEnv(env),p=new URL(request.url).searchParams;
 const find=id=>db.prepare('SELECT * FROM tpj_dispute_register_all WHERE environment=? AND id=?').bind(environment,id).first();
 if(request.method==='GET'){
  if(p.has('id')){const row=await find(p.get('id'));if(!row)throw tpjError('Dispute not found.',404);const cross=row.record_kind==='cross_channel',history=(await db.prepare(`SELECT version,provider_state,status,updated_at FROM ${cross?'tpj_cross_dispute_review_history':'tpj_dispute_review_history'} WHERE dispute_id=? AND environment=? ORDER BY version DESC LIMIT 101`).bind(row.id,environment).all()).results,evidence=(await db.prepare(`SELECT id,category,note,created_at FROM ${cross?'tpj_cross_dispute_evidence_notes':'tpj_dispute_evidence_notes'} WHERE dispute_id=? AND environment=? ORDER BY created_at DESC,id LIMIT 101`).bind(row.id,environment).all()).results,providerHistory=(await db.prepare(`SELECT provider_version,provider_state,amount_cents,reason,reported_at,respond_by,observed_at FROM ${cross?'tpj_cross_dispute_provider_history':'tpj_order_dispute_provider_history'} WHERE dispute_id=? ORDER BY provider_version DESC LIMIT 100`).bind(row.id).all()).results;const actions=(await db.prepare('SELECT id,action,state,provider_version,result_json,created_at,updated_at FROM tpj_dispute_provider_actions WHERE dispute_id=? AND environment=? ORDER BY created_at DESC LIMIT 100').bind(row.id,environment).all()).results,loss=await db.prepare('SELECT * FROM tpj_dispute_loss_records WHERE dispute_id=? AND environment=?').bind(row.id,environment).first();return tpjJSON({ok:true,dispute:row,history:history.slice(0,100),more:history.length>100,evidence:evidence.slice(0,100),moreEvidence:evidence.length>100,providerHistory,providerActions:actions,loss,providerActionsEnabled:environment==='sandbox'});}
  const {offset,q,from,to}=tpjOwnerRecordFilters(p),status=p.get('status')||'All';if(!['All','Needs Response','In Review','Resolved'].includes(status))throw tpjError('Invalid dispute status.');
  const rows=await db.prepare(`SELECT * FROM tpj_dispute_register_all WHERE environment=? AND (?='All' OR status=?) AND (?='' OR instr(lower(id||' '||COALESCE(customer_name,'')||' '||COALESCE(reason,'')||' '||COALESCE(square_payment_id,'')||' '||source||' '||reference),?)>0) AND (?='' OR substr(COALESCE(reported_at,updated_at),1,10)>=?) AND (?='' OR substr(COALESCE(reported_at,updated_at),1,10)<=?) ORDER BY COALESCE(reported_at,updated_at) DESC,id LIMIT 51 OFFSET ?`).bind(environment,status,status,q,q,from,from,to,to,offset).all();const holds=(await db.prepare("SELECT h.*,t.customer,t.amount_cents AS original_payment_cents,f.amount_cents AS refund_cents,f.observed_at FROM tpj_provider_review_holds h JOIN tpj_external_refund_observations f ON f.id=h.provider_case_id JOIN tpj_transactions t ON t.id=f.transaction_id WHERE h.environment=? AND h.kind='refund' AND (?='' OR instr(lower(h.provider_case_id||' '||h.reference||' '||COALESCE(t.customer,'')),?)>0) ORDER BY f.observed_at DESC LIMIT 101").bind(environment,q,q).all()).results;for(const hold of holds.slice(0,100))if(hold.source==='event'){const purchase=await db.prepare('SELECT unit_price_cents,seats FROM tpj_ticket_holds WHERE id=?').bind(hold.reference).first();if(purchase){hold.unitPriceCents=purchase.unit_price_cents;hold.seats=(await db.prepare('SELECT t.seat_number,t.checked_in_at,v.paid_cents FROM tpj_issued_tickets t JOIN tpj_ticket_paid_seat_values v ON v.purchase_id=t.purchase_id AND v.seat_number=t.seat_number WHERE t.purchase_id=? AND NOT EXISTS(SELECT 1 FROM tpj_ticket_refunded_seats s WHERE s.purchase_id=t.purchase_id AND s.seat_number=t.seat_number) ORDER BY t.seat_number').bind(hold.reference).all()).results;}}return tpjJSON({ok:true,rows:rows.results.slice(0,50),more:rows.results.length>50,refundReviews:holds.slice(0,100),moreRefundReviews:holds.length>100});
 }
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const b=await tpjReadJSON(request,8192);if(!['evidence-note','review'].includes(b.action))throw tpjError('Only internal review and evidence notes are supported.',405);if(b.action==='review'&&b.acknowledged!==true)throw tpjError('Confirm the internal review status.',422);const row=await find(b.id);if(!row)throw tpjError('Dispute not found.',404);const cross=row.record_kind==='cross_channel';
 if(b.action==='evidence-note'){
  if(!tpj21UUID(b.operationKey)||!['agreement','payment','fulfillment','communication','other'].includes(b.category)||b.acknowledged!==true)throw tpjError('Confirm the dispute evidence note.',422);
  const note=tpj21Text(b.note,4000);if(note.length<3||/(?:\d[ -]?){12,}/.test(note))throw tpjError('Enter an evidence note without payment card numbers.',422);
  const table=cross?'tpj_cross_dispute_evidence_notes':'tpj_dispute_evidence_notes';await db.prepare(`INSERT INTO ${table}(id,dispute_id,environment,category,note,created_at) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING`).bind(b.operationKey,b.id,environment,b.category,note,new Date().toISOString()).run();const e=await db.prepare(`SELECT * FROM ${table} WHERE id=?`).bind(b.operationKey).first();if(!e||e.dispute_id!==b.id||e.environment!==environment||e.category!==b.category||e.note!==note)throw tpjError('Evidence note reference already used.',409);return tpjJSON({ok:true,note:e});
 }
 if(!['Needs Response','In Review','Resolved'].includes(b.status)||!Number.isSafeInteger(b.version)||b.version<0||typeof b.providerState!=='string')throw tpjError('Invalid dispute update.');
 if(row.provider_state!==b.providerState||row.version!==b.version)throw tpjError('Dispute changed. Reopen before saving.',409);
 const now=new Date().toISOString();if(cross){try{await db.prepare('INSERT INTO tpj_cross_dispute_review_history(dispute_id,environment,version,provider_state,status,updated_at) VALUES(?,?,?,?,?,?)').bind(b.id,environment,b.version+1,b.providerState,b.status,now).run();}catch(e){if(/Dispute review conflict|UNIQUE constraint/.test(String(e)))throw tpjError('Dispute changed. Reopen before saving.',409);throw e;}return tpjJSON({ok:true});}
 const result=await db.prepare(`INSERT INTO tpj_dispute_review(dispute_id,provider_state,status,version,updated_at) SELECT id,state,?,1,? FROM tpj_payment_disputes WHERE id=? AND state=? AND (?=0 OR EXISTS(SELECT 1 FROM tpj_dispute_review WHERE dispute_id=? AND version=?)) ON CONFLICT(dispute_id) DO UPDATE SET provider_state=excluded.provider_state,status=excluded.status,version=tpj_dispute_review.version+1,updated_at=excluded.updated_at WHERE tpj_dispute_review.version=?`).bind(b.status,now,b.id,b.providerState,b.version,b.id,b.version,b.version).run();if(!result.meta.changes)throw tpjError('Dispute changed. Reopen before saving.',409);return tpjJSON({ok:true});
}

function tpjNormalizeLabelDraft(content,reference){
  function field(v,max){if(typeof v!=='string'||v.length>max)throw tpjError('Invalid label text.');return v.trim();}
  if(!content||content.version!==1||content.reference!==reference||!content.business||!Array.isArray(content.items)||!content.items.length||content.items.length>100)throw tpjError('Invalid label draft.');
  const business={name:field(content.business.name,150),registrationId:field(content.business.registrationId,100),email:field(content.business.email,254),phone:field(content.business.phone,50)};
  const productionDate=field(content.productionDate,10);
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()),part=k=>parts.find(p=>p.type===k).value,today=part('year')+'-'+part('month')+'-'+part('day');
  if(productionDate&&(!/^\d{4}-\d\d-\d\d$/.test(productionDate)||!Number.isFinite(Date.parse(productionDate))||new Date(productionDate).toISOString().slice(0,10)!==productionDate||productionDate>today))throw tpjError('Enter an actual production date, today or earlier.');
  const items=content.items.map(x=>{if(!x||!Number.isInteger(x.copies)||x.copies<0||x.copies>100||typeof x.cold!=='boolean'||typeof x.reviewed!=='boolean')throw tpjError('Invalid label quantity or review setting.');return {title:field(x.title,300),copies:x.copies,contains:field(x.contains,1000),ingredients:field(x.ingredients,4000),additionalInfo:field(x.additionalInfo,2000),storage:field(x.storage,1000),cold:x.cold,reviewed:x.reviewed};});
  if(items.reduce((sum,x)=>sum+x.copies,0)>100)throw tpjError('Use up to 100 labels in total.');
  return JSON.stringify({version:1,reference:reference,business,productionDate,items});
}

async function tpjOwnerLabels(request,env) {
  await tpjAdmin(request,env);
  const environment=String(env.SQUARE_ENVIRONMENT||'production').trim().toLowerCase(),db=env.DB;
  if(!['sandbox','production'].includes(environment))throw tpjError('Label environment is unavailable.',503);
  const query=new URL(request.url).searchParams,id=query.get('requestId');
  if(!id||!/^TPJ-[a-f0-9-]{36}$/i.test(id))throw tpjError('Invalid order ID.');
  const order=await db.prepare(`SELECT r.id,r.status,d.reference FROM tpj_requests r LEFT JOIN tpj_display_references d ON d.request_id=r.id WHERE r.id=? AND EXISTS(SELECT 1 FROM tpj_offers o WHERE o.request_id=r.id AND o.environment=?)`).bind(id,environment).first();
  if(!order)throw tpjError('Order not found.',404);
  const latest=await db.prepare('SELECT version,content_json,created_at FROM tpj_order_label_versions WHERE request_id=? AND environment=? ORDER BY version DESC LIMIT 1').bind(id,environment).first();
  if(request.method==='GET'){
    const versions=await db.prepare('SELECT version,created_at FROM tpj_order_label_versions WHERE request_id=? AND environment=? ORDER BY version DESC LIMIT 100').bind(id,environment).all();
    const requested=query.get('version');
    let row=latest;
    if(requested!==null){const n=Number(requested);if(!Number.isSafeInteger(n)||n<1)throw tpjError('Invalid label version.');row=await db.prepare('SELECT version,content_json,created_at FROM tpj_order_label_versions WHERE request_id=? AND environment=? AND version=?').bind(id,environment,n).first();if(!row)throw tpjError('Label version not found.',404);}
    return tpjJSON({ok:true,version:row?.version||0,latestVersion:latest?.version||0,content:row?JSON.parse(row.content_json):null,versions:versions.results});
  }
  if(request.method!=='POST')throw tpjError('Method not allowed.',405);
  const {version,content}=await tpjReadJSON(request,1000000);
  if(!Number.isSafeInteger(version)||version<0||version!==(latest?.version||0))throw tpjError('Labels changed. Reopen the latest saved version before editing.',409);
  if(['cancelled','declined'].includes(order.status))throw tpjError('Canceled or declined orders cannot create new label versions.',409);
  const active=await db.prepare("SELECT id FROM tpj_offers WHERE request_id=? AND environment=? AND status<>'CLOSED' LIMIT 1").bind(id,environment).first();
  if(!active)throw tpjError('Issue a final approval before saving labels.',409);
  const raw=tpjNormalizeLabelDraft(content,order.reference||id);
  // Compare-and-insert inside one statement, so simultaneous edits cannot overwrite a version.
  const result=await db.prepare(`INSERT INTO tpj_order_label_versions(request_id,environment,version,content_json,created_at) SELECT ?,?,?,?,? WHERE COALESCE((SELECT MAX(version) FROM tpj_order_label_versions WHERE request_id=? AND environment=?),0)=? AND EXISTS(SELECT 1 FROM tpj_requests r JOIN tpj_offers o ON o.request_id=r.id WHERE r.id=? AND r.status NOT IN ('cancelled','declined') AND o.environment=? AND o.status<>'CLOSED')`).bind(id,environment,version+1,raw,new Date().toISOString(),id,environment,version,id,environment).run();
  if(result.meta?.changes!==1)throw tpjError('Labels or order changed. Reopen before saving.',409);
  return tpjJSON({ok:true,version:version+1});
}

async function tpjStandaloneLabels(request,env){
 await tpjAdmin(request,env);
 const db=env.DB,environment=String(env.SQUARE_ENVIRONMENT||'production').trim().toLowerCase();
 if(!['sandbox','production'].includes(environment))throw tpjError('Label environment is unavailable.',503);
 const q=new URL(request.url).searchParams,id=q.get('id');
 if(!id){
  if(request.method!=='GET')throw tpjError('Specify a label set.');
  const rows=await db.prepare(`SELECT v.id,v.version,v.content_json,v.created_at FROM tpj_standalone_label_versions v WHERE v.environment=? AND v.version=(SELECT MAX(x.version) FROM tpj_standalone_label_versions x WHERE x.environment=v.environment AND x.id=v.id) ORDER BY v.created_at DESC LIMIT 200`).bind(environment).all();
  return tpjJSON({ok:true,sets:rows.results.map(r=>({id:r.id,version:r.version,created_at:r.created_at,items:JSON.parse(r.content_json).items.map(x=>x.title)}))});
 }
 if(!/^LABEL-[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id))throw tpjError('Invalid label set ID.');
 const latest=await db.prepare('SELECT version,content_json FROM tpj_standalone_label_versions WHERE environment=? AND id=? ORDER BY version DESC LIMIT 1').bind(environment,id).first();
 if(request.method==='GET'){
  const versions=await db.prepare('SELECT version,created_at FROM tpj_standalone_label_versions WHERE environment=? AND id=? ORDER BY version DESC LIMIT 100').bind(environment,id).all();
  let row=latest;
  if(q.has('version')){const v=Number(q.get('version'));if(!Number.isSafeInteger(v)||v<1)throw tpjError('Invalid label version.');row=await db.prepare('SELECT version,content_json FROM tpj_standalone_label_versions WHERE environment=? AND id=? AND version=?').bind(environment,id,v).first();if(!row)throw tpjError('Label version not found.',404);}
  return tpjJSON({ok:true,version:row?.version||0,latestVersion:latest?.version||0,content:row?JSON.parse(row.content_json):null,versions:versions.results});
 }
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const {version,content}=await tpjReadJSON(request,1000000);
 if(!Number.isSafeInteger(version)||version<0||version!==(latest?.version||0))throw tpjError('Labels changed. Reopen before saving.',409);
 const raw=tpjNormalizeLabelDraft(content,id);
 const result=await db.prepare(`INSERT INTO tpj_standalone_label_versions(environment,id,version,content_json,created_at) SELECT ?,?,?,?,? WHERE COALESCE((SELECT MAX(version) FROM tpj_standalone_label_versions WHERE environment=? AND id=?),0)=?`).bind(environment,id,version+1,raw,new Date().toISOString(),environment,id,version).run();
 if(result.meta?.changes!==1)throw tpjError('Labels changed. Reopen before saving.',409);
 return tpjJSON({ok:true,version:version+1});
}

function tpjInvoiceMailEnabled(env){return String(env.TPJ_INVOICE_EMAIL_ENABLED)==='true'&&String(env.GOOGLE_BRIDGE_SECRET||'').length>=40;}



function tpjInvoiceReminderEnabled(env){return tpjInvoiceMailEnabled(env)&&String(env.TPJ_INVOICE_REMINDERS_ENABLED)==='true';}



function tpjInvoiceReference(row){return JSON.parse(row.content_json).invoiceReference||'INV-'+row.id;}

function tpjCardCollectionsEnabled(env){return tpjOwnerEnv(env)==='sandbox'&&String(env.TPJ_CARD_COLLECTIONS_SANDBOX)==='true'&&String(env.PAYMENTS_ENABLED)==='true';}



const tpjCardProviderId=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(v);

async function tpjInvoiceGiftRefund(env,id,b,now){
 tpjGiftRequire(env);const db=env.DB,environment=tpjOwnerEnv(env);if(!tpj21UUID(b.operationKey)||!tpj21UUID(b.paymentId))throw tpjError('Invalid gift refund reference.',422);
 const amount=tpj21Int(b.amountCents,1,5000000),prior=tpj21Int(b.priorRefundedCents,0,5000000),reason=tpj21Text(b.reason,180);if(reason.length<3||/[\x00-\x1f\x7f]/.test(reason)||/(?:\d[ -]?){12,}/.test(reason))throw tpjError('Enter a brief refund reason without card details.',422);
 const find=()=>db.prepare('SELECT * FROM tpj_invoice_gift_refunds WHERE id=?').bind(b.operationKey).first();let event=await find();if(!event){try{await db.prepare('INSERT INTO tpj_invoice_gift_refunds(id,payment_id,invoice_id,environment,amount_cents,prior_refunded_cents,reason,created_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(b.operationKey,b.paymentId,id,environment,amount,prior,reason,now).run();}catch(e){if(!await find()){if(/Invoice gift refund conflict|Gift restoration exceeds remaining issued value|FOREIGN KEY/.test(String(e)))throw tpjError('Gift refund is not available or balance changed. Reopen to review.',409);throw e;}}event=await find();}
 if(!event||event.invoice_id!==id||event.environment!==environment||event.payment_id!==b.paymentId||event.amount_cents!==amount||event.prior_refunded_cents!==prior||event.reason!==reason)throw tpjError('Refund reference already used with different details.',409);
}

function tpjInvoiceReviewEnabled(env){return tpjOwnerEnv(env)==='sandbox'&&String(env.TPJ_INVOICE_REVIEW_SANDBOX)==='true';}

function tpjInvoiceInventoryEnabled(env){return tpjOwnerEnv(env)==='production'||env.TPJ_LOCAL_INVENTORY_TEST==='true';}

async function tpjApplyInvoiceInventory(env,invoiceId){
 if(!invoiceId||!tpjInvoiceInventoryEnabled(env))return;
 const db=env.DB,environment=tpjOwnerEnv(env),now=new Date().toISOString();
 try{
  const eligible=await db.prepare('SELECT invoice_id FROM tpj_invoice_inventory_eligible WHERE invoice_id=? AND environment=?').bind(invoiceId,environment).first();
  if(!eligible){await db.prepare("UPDATE tpj_invoice_inventory_plans SET state='blocked',reason='Refund, cancellation or payment review requires owner inventory review.',updated_at=? WHERE invoice_id=? AND environment=? AND state IN('planned','pending','blocked') AND EXISTS(SELECT 1 FROM tpj_independent_invoice_balances i WHERE i.id=invoice_id AND (i.refunded_cents>0 OR i.canceled_at IS NOT NULL))").bind(now,invoiceId,environment).run();return;}
  const settlement=await db.prepare(`SELECT MAX(t) AS paid_at FROM (SELECT MAX(created_at) t FROM tpj_invoice_activity WHERE invoice_id=? AND action='cash' UNION ALL SELECT MAX(verified_at) FROM tpj_card_collection_attempts WHERE invoice_id=? AND state='paid' UNION ALL SELECT MAX(created_at) FROM tpj_invoice_gift_payments WHERE invoice_id=?)`).bind(invoiceId,invoiceId,invoiceId).first();
  const day=TPJ_M.dateKey(new Date(settlement?.paid_at||now));
  await db.prepare("UPDATE tpj_invoice_inventory_plans SET state='applied',paid_date=?,applied_at=?,reason='',updated_at=? WHERE invoice_id=? AND environment=? AND state IN('planned','pending','blocked')").bind(day,now,now,invoiceId,environment).run();
 }catch(err){try{await db.prepare("UPDATE tpj_invoice_inventory_plans SET state='blocked',reason='Stock or payment eligibility needs review. Verify quantities and reconcile again.',updated_at=? WHERE invoice_id=? AND environment=? AND state IN('planned','pending','blocked')").bind(now,invoiceId,environment).run();}catch{/* never roll back an already recorded financial event */}}
}

function tpjAccumulateUsage(map,stock,id,amount,kind,divisor=1,invoice=false){
  const s=stock.get(id);
  if(!s||s.kind!==kind||!Number.isSafeInteger(amount)||amount<1||!Number.isInteger(divisor)||divisor<1||divisor>10000||
    (divisor!==1&&kind!=='ingredient')||(s.unit==='Count'&&amount%1000))throw tpjError('Check inventory quantities and batch units.',422);
  const before=map.get(id),parts={...(before?.parts||{})};
  if(before&&!before.parts)parts[1]=before.quantityMilli;
  parts[divisor]=(parts[divisor]||0)+amount;
  if(!Number.isSafeInteger(parts[divisor]))throw tpjError('Inventory quantity too large.',422);
  const quantityMilli=Object.entries(parts).reduce((sum,[d,n])=>sum+Math.ceil(n/Number(d)),0);
  if(quantityMilli>1000000000)throw tpjError('Inventory quantity too large.',422);
  map.set(id,{id,kind,...(invoice?{unit:s.unit}:{}),quantityMilli,...(Object.keys(parts).some(d=>d!=='1')?{parts}:{})});
}

async function tpjInvoiceInventoryCandidate(env,invoice,mode,submitted=[]){
 const db=env.DB,[stockResult,recipeResult]=await db.batch([db.prepare('SELECT id,kind,unit,name,quantity_milli FROM tpj_inventory_stock ORDER BY name,id'),db.prepare('SELECT item_id,lines_json FROM tpj_inventory_recipes')]);
 const stock=stockResult.results,byId=new Map(stock.map(x=>[x.id,x])),recipes=new Map(recipeResult.results.map(r=>[r.item_id,JSON.parse(r.lines_json)])),total=new Map(),issues=[];
 const add=(id,amount,kind,divisor)=>tpjAccumulateUsage(total,byId,id,amount,kind,divisor,true);
 if(mode==='manual'){
  if(!Array.isArray(submitted)||submitted.length>500||new Set(submitted.map(l=>l?.id)).size!==submitted.length)throw tpjError('Select distinct inventory records.',422);
  for(const l of submitted)add(l?.id,l?.quantityMilli,byId.get(l?.id)?.kind);
 }else if(mode==='catalog'){
  for(const line of JSON.parse(invoice.content_json).lines||[]){
   const ref=line.catalogRef,key=ref?.key;let count,recipeKey;
   if(!ref||!key||!Number.isSafeInteger(line.quantity)||line.quantity<1||!Number.isSafeInteger(ref.unitsPerPackage)||ref.unitsPerPackage<1){issues.push(line.name+': no verified catalog identity.');continue;}
   if(ref.unitKind==='configured'){
     const before=new Map(total);try{
       if(!Array.isArray(ref.components)||!ref.components.length||ref.requiresManualInventory===true)throw Error('Missing configuration or owner-reviewed design mapping');
       const counts=new Map();
       const exact=ref.exactRecipeUnits||[];
       for(const c of ref.components){const n=c.count*line.quantity;if(!Number.isSafeInteger(n)||n<1||counts.has(c.key))throw Error('Invalid configuration');counts.set(c.key,n);const recipe=recipes.get(c.recipeKey)??recipes.get(c.key);if(!exact.length&&!byId.has(c.key)&&recipe===undefined)throw Error('Missing stock or recipe');if(byId.has(c.physicalKey||c.key))add(c.physicalKey||c.key,n*1000,'item');if(!exact.length)for(const l of recipe||[])add(l.ingredientId,l.quantityMilli*n,'ingredient',l.yieldCount);}
       for(const u of exact){if(!recipes.has(u.recipeKey))throw Error('Missing exact recipe');for(const l of recipes.get(u.recipeKey))add(l.ingredientId,l.quantityMilli*u.count*line.quantity,'ingredient',l.yieldCount);}
       if(line.modifierSelections?.length){if(!Array.isArray(line.modifierEvidence)||line.modifierEvidence.length!==line.modifierSelections.length)throw Error('Missing modifier evidence');for(const m of line.modifierEvidence){if(!counts.has(m.target)||!Array.isArray(m.recipe))throw Error('Missing modifier map');for(const l of m.recipe)add(l.ingredientId,l.quantityMilli*counts.get(m.target),'ingredient');}}
     }catch{total.clear();for(const [id,value] of before)total.set(id,value);issues.push(line.name+': review complete configured product stock, ingredient and option quantities manually.');}
     continue;
   }
   if(ref.unitKind==='cake'){const layers=ref.sku.match(/:layers:([23])$/)?.[1];if(!layers||!ref.sku.startsWith(key+':layers:')||ref.unitsPerPackage!==1){issues.push(line.name+': review cake configuration.');continue;}recipeKey='variant:'+key+':'+layers;count=line.quantity;}
   else if(ref.unitKind==='pack'&&ref.sku===key+':pack:'+ref.unitsPerPackage){recipeKey=key;count=line.quantity*ref.unitsPerPackage;}
   else if(ref.unitKind==='item'&&ref.sku===key&&ref.unitsPerPackage===1){recipeKey=key;count=line.quantity;}
   else{issues.push(line.name+': configuration requires a manual mapping.');continue;}
   if(!Number.isSafeInteger(count)||count<1){issues.push(line.name+': invalid quantity.');continue;}
   const recipe=recipes.get(recipeKey)??recipes.get(key);
   if(!byId.has(key)&&recipe===undefined){issues.push(line.name+': no saved item count or recipe.');continue;}
   const before=new Map(total);try{if(byId.has(key))add(key,count*1000,'item');
   for(const l of recipe||[])add(l.ingredientId,l.quantityMilli*count,'ingredient',l.yieldCount);
   if(line.modifierSelections?.length){if(!Array.isArray(line.modifierEvidence)||line.modifierEvidence.length!==line.modifierSelections.length)throw Error('Missing modifier mapping');for(const m of line.modifierEvidence){if(m.target!==key||!Array.isArray(m.recipe))throw Error('Missing modifier mapping');for(const l of m.recipe)add(l.ingredientId,l.quantityMilli*count,'ingredient',l.yieldCount);}}
   }catch{total.clear();for(const [id,value] of before)total.set(id,value);issues.push(line.name+': saved stock, recipe or modifier mapping requires manual review.');}
  }
 }else throw tpjError('Choose catalog or manual inventory mapping.',422);
 if(total.size>500)throw tpjError('Use at most 500 distinct stock records.',422);
 const lines=[...total.values()].sort((a,b)=>a.id.localeCompare(b.id)),fingerprint=await tpjHash(tpjStable({invoice:invoice.id,mode,lines,issues}));
 return {lines,issues,fingerprint,stock};
}

async function tpjInvoiceInventory(request,env){
 await tpjAdmin(request,env);const db=env.DB,environment=tpjOwnerEnv(env),enabled=tpjInvoiceInventoryEnabled(env),now=new Date().toISOString(),url=new URL(request.url),b=request.method==='POST'?await tpjReadJSON(request,100000):null,id=b?.invoiceId||url.searchParams.get('invoiceId');
 if(!tpj21UUID(id))throw tpjError('Invalid invoice reference.',422);
 const find=()=>db.prepare('SELECT * FROM tpj_independent_invoice_balances WHERE id=? AND environment=?').bind(id,environment).first(),getPlan=()=>db.prepare('SELECT * FROM tpj_invoice_inventory_plans WHERE invoice_id=? AND environment=?').bind(id,environment).first();
 const invoice=await find();if(!invoice)throw tpjError('Issued invoice not found.',404);
 async function view(){const i=await find(),p=await getPlan(),canCorrect=!!(enabled&&p&&await db.prepare('SELECT revision FROM tpj_invoice_inventory_correctable WHERE invoice_id=? AND environment=?').bind(id,environment).first()),candidate=enabled&&(!p||canCorrect)&&!i.canceled_at?await tpjInvoiceInventoryCandidate(env,i,'catalog'):null;
  const corrections=p?(await db.prepare('SELECT id,expected_revision,old_mode,old_lines_json,old_confirmed_at,new_mode,new_lines_json,note,created_at FROM tpj_invoice_inventory_corrections WHERE invoice_id=? AND environment=? ORDER BY expected_revision').bind(id,environment).all()).results.map(({old_lines_json,new_lines_json,...r})=>({...r,oldLines:JSON.parse(old_lines_json),newLines:JSON.parse(new_lines_json)})):[];
  const returns=p?(await db.prepare('SELECT id,refund_cents,lines_json,note,work_date,created_at FROM tpj_invoice_inventory_returns WHERE invoice_id=? AND environment=? ORDER BY created_at,id').bind(id,environment).all()).results.map(r=>({...r,lines:JSON.parse(r.lines_json),lines_json:undefined})):[];
  const lines=p?JSON.parse(p.lines_json):[],names=p?(await db.prepare('SELECT id,name,unit,quantity_milli FROM tpj_inventory_stock WHERE id IN(SELECT json_extract(value,\'$.id\') FROM json_each(?))').bind(p.lines_json).all()).results:[];
  const prior=new Map();for(const r of returns)for(const l of r.lines)prior.set(l.id,(prior.get(l.id)||0)+l.quantityMilli);
  const pending=await db.prepare("SELECT 1 AS pending FROM tpj_card_collection_attempts a WHERE a.invoice_id=? AND (a.state IN('processing','review') OR EXISTS(SELECT 1 FROM tpj_collection_refund_requests r WHERE r.attempt_id=a.id AND r.state IN('pending','review'))) LIMIT 1").bind(id).first();
  return tpjJSON({ok:true,enabled,invoiceId:id,balanceCents:i.balance,refundCents:i.refunded_cents,canceled:!!i.canceled_at,pending:!!pending,plan:p?{...p,lines:lines.map(l=>({...l,name:names.find(n=>n.id===l.id)?.name||l.id,restoredMilli:prior.get(l.id)||0})),lines_json:undefined}:null,candidate,returns,canCorrect,corrections,canReturn:enabled&&p?.state==='applied'&&i.refunded_cents>0&&!pending&&!returns.some(r=>r.refund_cents===i.refunded_cents)});
 }
 if(request.method==='GET')return view();
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 if(!enabled)throw tpjError('Invoice inventory is unavailable in this payment environment.',503);
 if(b.acknowledged!==true)throw tpjError('Confirm the actual inventory quantities and that they were not already recorded.',422);
 if(b.action==='confirm'){
  if(invoice.canceled_at||invoice.refunded_cents)throw tpjError('Refunded or canceled invoice requires manual inventory review.',409);
  const existing=await getPlan();if(existing){if(existing.mode!==b.mode)throw tpjError('The inventory plan has already been confirmed.',409);const lines=JSON.parse(existing.lines_json);if(b.mode==='manual'&&tpjStable(lines.map(({id,quantityMilli})=>({id,quantityMilli})))!==tpjStable((b.lines||[]).map(l=>({id:l.id,quantityMilli:l.quantityMilli})).sort((a,b)=>a.id.localeCompare(b.id))))throw tpjError('This invoice has a different confirmed plan.',409);if(b.mode==='catalog'&&b.fingerprint!==await tpjHash(tpjStable({invoice:id,mode:'catalog',lines,issues:[]})))throw tpjError('This invoice has a different confirmed plan.',409);await tpjApplyInvoiceInventory(env,id);return view();}
  const candidate=await tpjInvoiceInventoryCandidate(env,invoice,b.mode,b.lines);
  if(candidate.issues.length)throw tpjError('Some items lack a reliable mapping. Confirm a manual inventory plan instead.',422);
  if(b.mode==='catalog'&&candidate.fingerprint!==b.fingerprint)throw tpjError('Saved inventory mapping changed. Reopen and verify the plan.',409);
  try{await db.prepare('INSERT INTO tpj_invoice_inventory_plans(invoice_id,environment,mode,lines_json,confirmed_at,updated_at) VALUES(?,?,?,?,?,?)').bind(id,environment,b.mode,JSON.stringify(candidate.lines),now,now).run();}catch(e){throw tpjError('Inventory plan changed. Reopen and verify before continuing.',409);}
  await tpjApplyInvoiceInventory(env,id);return view();
 }
 if(b.action==='correct'){
  const note=tpj21Text(b.note,500,true),revision=tpj21Int(b.revision,1,Number.MAX_SAFE_INTEGER);
  if(!tpj21UUID(b.operationKey)||!note||!revision||!['catalog','manual'].includes(b.mode))throw tpjError('Enter a correction reason, mode and current plan version.',422);
  const prior=await db.prepare('SELECT * FROM tpj_invoice_inventory_corrections WHERE id=?').bind(b.operationKey).first();
  if(prior){const lines=JSON.parse(prior.new_lines_json);if(prior.invoice_id!==id||prior.environment!==environment||prior.expected_revision!==revision||prior.new_mode!==b.mode||prior.note!==note||(b.mode==='manual'&&tpjStable(lines.map(({id,quantityMilli})=>({id,quantityMilli})))!==tpjStable((Array.isArray(b.lines)?b.lines:[]).map(l=>({id:l.id,quantityMilli:l.quantityMilli})).sort((a,b)=>a.id.localeCompare(b.id))))||(b.mode==='catalog'&&b.fingerprint!==await tpjHash(tpjStable({invoice:id,mode:'catalog',lines,issues:[]}))))throw tpjError('Correction reference is already used.',409);return view();}
  const existing=await getPlan();if(!existing||existing.revision!==revision||!await db.prepare('SELECT revision FROM tpj_invoice_inventory_correctable WHERE invoice_id=? AND environment=?').bind(id,environment).first())throw tpjError('The plan changed or payment has begun. Corrections are only allowed before payment.',409);
  const candidate=await tpjInvoiceInventoryCandidate(env,invoice,b.mode,b.lines);
  if(candidate.issues.length)throw tpjError('Some items lack a reliable mapping. Use actual manual quantities.',422);
  if(b.mode==='catalog'&&candidate.fingerprint!==b.fingerprint)throw tpjError('Saved inventory mapping changed. Reopen and verify the plan.',409);
  try{await db.prepare('INSERT INTO tpj_invoice_inventory_corrections(id,invoice_id,environment,expected_revision,old_mode,old_lines_json,old_confirmed_at,new_mode,new_lines_json,note,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)').bind(b.operationKey,id,environment,revision,existing.mode,existing.lines_json,existing.confirmed_at,b.mode,JSON.stringify(candidate.lines),note,now).run();}catch(e){throw tpjError('Plan or payment changed. Reload and verify before correcting.',409);}return view();
 }
 if(b.action==='retry'){if(!await getPlan())throw tpjError('Confirm an inventory plan first.',409);await tpjApplyInvoiceInventory(env,id);return view();}
 if(b.action==='restore'){
  const note=tpj21Text(b.note,500,true),date=b.date,refund=tpj21Int(b.refundCents,1,1000000000);
  if(!tpj21UUID(b.operationKey)||!note||typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||date>TPJ_M.dateKey()||!Array.isArray(b.lines)||b.lines.length>500||new Set(b.lines.map(l=>l?.id)).size!==b.lines.length)throw tpjError('Enter valid stock restoration details.',422);
  const lines=b.lines.map(l=>{if(typeof l?.id!=='string'||!Number.isSafeInteger(l.quantityMilli)||l.quantityMilli<1||l.quantityMilli>1000000000)throw tpjError('Enter valid returned quantities.',422);return {id:l.id,quantityMilli:l.quantityMilli};}).sort((a,b)=>a.id.localeCompare(b.id)),json=JSON.stringify(lines),prior=await db.prepare('SELECT * FROM tpj_invoice_inventory_returns WHERE id=?').bind(b.operationKey).first();
  if(prior){if(prior.invoice_id!==id||prior.environment!==environment||prior.refund_cents!==refund||prior.lines_json!==json||prior.note!==note||prior.work_date!==date)throw tpjError('Return operation reference is already used.',409);return view();}
  try{await db.prepare('INSERT INTO tpj_invoice_inventory_returns(id,invoice_id,environment,refund_cents,lines_json,note,work_date,created_at) VALUES(?,?,?,?,?,?,?,?)').bind(b.operationKey,id,environment,refund,json,note,date,now).run();}catch(e){throw tpjError('Refund review or stock changed. Reload and verify physical returns.',409);}return view();
 }
 throw tpjError('Choose an invoice inventory action.',422);
}

async function tpjIndependentInvoices(request,env){
 await tpjAdmin(request,env);const db=env.DB,environment=String(env.SQUARE_ENVIRONMENT||'production').trim().toLowerCase();
 if(!['sandbox','production'].includes(environment))throw tpjError('Payment environment not configured.',503);
 const find=id=>db.prepare('SELECT * FROM tpj_independent_invoice_balances WHERE environment=? AND id=?').bind(environment,id).first();
 const valid=id=>{if(!tpj21UUID(id))throw tpjError('Invalid invoice reference.',422);};
 const view=async id=>{valid(id);const row=await find(id);if(!row)throw tpjError('Issued invoice not found.',404);const {content_json,...invoice}=row;const gratuity=await db.prepare("SELECT COALESCE(SUM(tip_cents),0) received,COALESCE(SUM(tip_refunded_cents),0) refunded FROM tpj_card_collection_attempts WHERE invoice_id=? AND environment=? AND state='paid'").bind(id,environment).first();invoice.tip_cents=gratuity.received;invoice.tip_refunded_cents=gratuity.refunded;const archive=await db.prepare('SELECT sequence,archived_at FROM tpj_invoice_archive_state WHERE invoice_id=? AND environment=?').bind(id,environment).first();const archiveHistory=(await db.prepare('SELECT action,created_at FROM tpj_invoice_archive_events WHERE invoice_id=? AND environment=? ORDER BY sequence').bind(id,environment).all()).results;const acknowledgment=await db.prepare('SELECT name,accepted_at FROM tpj_invoice_acknowledgments WHERE invoice_id=? AND environment=?').bind(id,environment).first();const activity=(await db.prepare('SELECT * FROM tpj_invoice_activity WHERE environment=? AND invoice_id=? ORDER BY sequence').bind(environment,id).all()).results;const mail=(await db.prepare("SELECT id,kind,state,scheduled_at,created_at,sent_at,last_error FROM tpj_invoice_mail_jobs WHERE environment=? AND invoice_id=? ORDER BY created_at,id").bind(environment,id).all()).results;const gifts=(await db.prepare('SELECT id,amount_cents,refunded_cents,created_at FROM tpj_invoice_gift_refundable WHERE invoice_id=? AND environment=? ORDER BY created_at,id').bind(id,environment).all()).results;const giftRefunds=(await db.prepare('SELECT id,payment_id,amount_cents,reason,created_at FROM tpj_invoice_gift_refunds WHERE invoice_id=? AND environment=? ORDER BY created_at,id').bind(id,environment).all()).results;return tpjJSON({ok:true,gifts,giftRefunds,giftEnabled:tpjGiftEnabled(env),invoice:{...invoice,reference:tpjInvoiceReference(row),content:JSON.parse(content_json)},activity,mail,archive,archiveHistory,acknowledgment,reviewEnabled:tpjInvoiceReviewEnabled(env),reminderEnabled:tpjInvoiceReminderEnabled(env),emailEnabled:tpjInvoiceMailEnabled(env),cardCollectionsEnabled:tpjCardCollectionsEnabled(env)});};
 if(request.method==='GET')return view(new URL(request.url).searchParams.get('id'));
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const b=await tpjReadJSON(request,8192),id=b.id;valid(id);
 if(b.acknowledged!==true)throw tpjError('Confirm this action.',422);
 const now=new Date().toISOString();
 if(b.action==='gift-refund'){await tpjInvoiceGiftRefund(env,id,b,now);await tpjApplyInvoiceInventory(env,id);return view(id);}
 if(b.action==='issue'){
  const version=tpj21Int(b.version,1,Number.MAX_SAFE_INTEGER),existing=await find(id);
  if(existing){if(existing.draft_version!==version)throw tpjError('Invoice already issued from a different version.',409);return view(id);}
  const draft=await db.prepare('SELECT * FROM tpj_invoice_drafts WHERE environment=? AND id=?').bind(environment,id).first();
  if(!draft||draft.archived_at||draft.version!==version)throw tpjError('Reopen the current saved draft before issuing.',409);
  const c=JSON.parse(draft.content_json);
  if(!c.customer?.trim()||!c.email?.trim()||!c.dueDate||!c.lines?.length||draft.total_cents<1||draft.total_cents>5000000)throw tpjError('Issue requires a customer, email, due date, at least one item, and a positive total up to $50,000.',422);
  try{await db.prepare('INSERT INTO tpj_independent_invoices(id,environment,draft_version,content_json,total_cents,issued_at) SELECT id,environment,version,content_json,total_cents,? FROM tpj_invoice_drafts WHERE id=? AND environment=? AND version=? AND archived_at IS NULL ON CONFLICT(id) DO NOTHING').bind(now,id,environment,version).run();}catch(e){if(/Invoice is scheduled for issuance/.test(String(e)))throw tpjError('Cancel the scheduled issuance before issuing manually.',409);if(/LOYALTY_REWARD_CONFLICT|UNIQUE constraint failed: tpj_loyalty_reward_claims/.test(String(e)))throw tpjError('The converted reward was used, expired or is unavailable. Review the draft discount before issuing.',409);if(/Invoice issue conflict/.test(String(e)))throw tpjError('Draft changed. Reopen before issuing.',409);throw e;}
  const issued=await find(id);if(!issued||issued.draft_version!==version)throw tpjError('Draft changed. Reopen before issuing.',409);return view(id);
 }
 if(['archive','restore'].includes(b.action)){
  if(!tpj21UUID(b.operationKey)||!Number.isSafeInteger(b.archiveVersion)||b.archiveVersion<0)throw tpjError('Invalid archive operation.',422);
  const event=()=>db.prepare('SELECT * FROM tpj_invoice_archive_events WHERE id=?').bind(b.operationKey).first();let old=await event();
  if(!old){if(!await find(id))throw tpjError('Issued invoice not found.',404);try{await db.prepare('INSERT INTO tpj_invoice_archive_events(id,invoice_id,environment,sequence,action,created_at) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(b.operationKey,id,environment,b.archiveVersion+1,b.action,now).run();}catch(err){if(!await event()){if(/Invoice archive conflict|UNIQUE/.test(String(err)))throw tpjError('Only settled or canceled invoices with no pending collection or email may be archived. Reopen to review.',409);throw err;}}old=await event();}
  if(!old||old.invoice_id!==id||old.environment!==environment||old.action!==b.action||old.sequence!==b.archiveVersion+1)throw tpjError('Archive operation reference is already used.',409);return view(id);
 }
 if(!['cash','refund','delivery','cancel'].includes(b.action)||!tpj21UUID(b.operationKey))throw tpjError('Choose a valid invoice action.',422);
 const version=tpj21Int(b.version,0,Number.MAX_SAFE_INTEGER-1),amount=['cash','refund'].includes(b.action)?tpj21Int(b.amountCents,1,5000000):0;
 const receipt=b.action==='refund'?b.receiptId:null;if(receipt!==null)valid(receipt);
 const note=b.action==='cash'?'':tpj21Text(b.note,200,true);
 if(b.action!=='cash'&&(note.length<3||/[\x00-\x1f\x7f]/.test(note)||/(?:\d[ -]?){12,}/.test(note)))throw tpjError('Enter a brief reason or delivery note, without card details.',422);
 const getEvent=()=>db.prepare('SELECT * FROM tpj_invoice_activity WHERE environment=? AND id=?').bind(environment,b.operationKey).first();
 let event=await getEvent();
 if(!event){if(!await find(id))throw tpjError('Issued invoice not found.',404);try{await db.prepare('INSERT INTO tpj_invoice_activity(environment,id,invoice_id,sequence,action,amount_cents,receipt_id,note,created_at) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(environment,id) DO NOTHING').bind(environment,b.operationKey,id,version+1,b.action,amount,receipt,note,now).run();}catch(e){event=await getEvent();if(!event){if(/Invoice activity conflict|Invoice email in progress|Invoice card collection pending|UNIQUE constraint/.test(String(e)))throw tpjError('Invoice changed or action exceeds the available balance. Reopen and review.',409);throw e;}}event=await getEvent();}
 if(!event||event.invoice_id!==id||event.sequence!==version+1||event.action!==b.action||event.amount_cents!==amount||event.receipt_id!==receipt||event.note!==note)throw tpjError('This operation reference is already used for different details.',409);
 if(['cash','refund','cancel'].includes(b.action))await tpjApplyInvoiceInventory(env,id);
 return view(id);
}

async function tpjInvoiceCatalogChoices(env,state=null){
 state=state||await TPJBusiness.load(env);const config=state.config,catalog=TPJBusiness.catalog(state),model=ownerCatalogModel(catalog),disabled=[...new Set([...(config.disabled||[]),...(config.removed||[]),...(config.deletedItems||[])])],availability={disabled},choices=[];
 const add=(key,sku,category,item,unitKind,unitsPerPackage)=>{
  if(disabled.includes(key)||!category||disabled.includes('category:'+category))return;
  try{
   const q=model.quote(item,availability),name=(item.category==='custom'?q.title:item.category==='cakes'?q.title+' · '+item.layers+' layers':q.title+' · '+(catalog.productPresentation?.[key]?.name||catalog.flavors[item.flavor]||item.flavor));
   if(!Number.isSafeInteger(q.unitCents)||q.unitCents<1||name.length>200)return;
   choices.push({sku,key,version:state.version,name,category,unitCents:q.unitCents,unitKind,unitsPerPackage,description:(q.details||[]).join('\n').slice(0,1000)});
  }catch{ /* Not an eligible fixed configuration at this time. */ }
 };
 for(const [group,definition] of Object.entries(catalog.categories)){
  if(!['cupcakes','jars','apples','cakes'].includes(group))continue;
  for(const flavor of definition.flavors||[])for(const size of Object.keys(definition.prices||{}).map(Number)){
   const key='product:'+group+':'+flavor,category=config.productPresentation?.[key]?.category||group;
   if(group==='cakes')add(key,key+':layers:'+size,category,{category:group,flavor,layers:size,quantity:1},'cake',1);
   else add(key,key+':pack:'+size,category,{category:group,flavor,size,mix:{[flavor]:size},quantity:1},'pack',size);
  }
 }
 for(const [id,p] of Object.entries(catalog.customProducts||{})){
  const key='custom:'+id,r=catalog.productOrdering?.[id];if(r&&(r.box||r.mix||r.mode==='assortment'))continue;add(key,key,p.category,{category:'custom',product:id,quantity:1},'item',1);
 }
 const selectable=(group,flavor)=>model.available(group,flavor,availability);
 const packGroups=['cupcakes','jars','apples'].map(group=>({group,name:catalog.categories[group].name,sizes:Object.keys(catalog.categories[group].prices).map(Number),flavors:catalog.categories[group].flavors.filter(f=>selectable(group,f)).map(f=>({id:f,name:model.productName(group,f)}))})).filter(g=>g.flavors.length>1);
 const cakeFlavors=catalog.categories.cakes.flavors.filter(f=>selectable('cakes',f)).map(f=>({id:f,name:model.productName('cakes',f)}));
 const halves=['half',...Object.keys(catalog.extraHalves||{})].filter(id=>model.halfAvailable(id,availability)&&cakeFlavors.length>1).map(id=>({id,name:model.halfName(id),sizes:Object.keys(catalog.half.prices).map(Number)}));
 const chocolate=catalog.chocolate,treats=disabled.includes('category:chocolate')?[]:Object.entries(chocolate.treats).filter(([id])=>model.enabled(availability,'treat:'+id)).map(([id,t])=>({id,name:t.name}));
 const bases=Object.entries(chocolate.bases).filter(([id])=>model.enabled(availability,'base:'+id)).map(([id,name])=>({id,name})),toppings=Object.entries(chocolate.toppings).filter(([id])=>model.enabled(availability,'topping:'+id)&&model.enabled(availability,'flavor:'+id)).map(([id,name])=>({id,name}));
 const builder=await tpjBuilderPrices(env);
 const invoiceBuilder=tpjInvoiceBuilderOptions(builder);
 const configuredPackages=[];
 for(const [id,rules] of Object.entries(catalog.productOrdering||{})){
  if(!(rules.box||rules.mix||rules.mode==='assortment'))continue;
  const p=catalog.customProducts[id];if(!p||!model.packageComponent(id,availability))continue;
  const products=Object.fromEntries(rules.choices.flatMap(c=>{const child=model.packageComponent(c.product,availability);if(!child)return [];const media=catalog.customProducts[c.product]?.image||catalog.productPresentation?.[c.product]?.image||'';return [[c.product,{name:child.name,image:media}]];}));
  // Fixed assortments cannot silently lose an unavailable component.
  if(rules.mode==='assortment'&&rules.choices.some(c=>!Object.hasOwn(products,c.product)))continue;
  const eligible=rules.choices.filter(c=>Object.hasOwn(products,c.product));
  const minimum=rules.full?rules.slots:rules.minimum,capacity=eligible.reduce((n,c)=>n+Math.min(c.limit,rules.repeat?rules.slots:1),0);
  if(rules.mode!=='assortment'&&(capacity<minimum||!rules.mix&&!eligible.some(c=>Math.min(c.limit,rules.repeat?rules.slots:1)>=minimum)))continue;
  configuredPackages.push({id,name:p.name,priceCents:p.price,rules:{...rules,choices:eligible},products});
 }
 const configurationOptions={packGroups,halves,cakeFlavors,treats,bases,toppings,treatSizes:Object.keys(chocolate.discounts).map(Number),builder:invoiceBuilder,configuredPackages};
 const configurableKeys=[...new Set([...configuredPackages.flatMap(p=>['custom:'+p.id,...Object.keys(p.products).map(id=>id.startsWith('product:')?id:'custom:'+id)]),...packGroups.flatMap(g=>g.flavors.map(f=>'product:'+g.group+':'+f.id)),...halves.map(h=>'product:cakes:'+h.id),...(bases.length&&toppings.length?treats.map(t=>'treat:'+t.id):[]),...invoiceBuilder.products.map(p=>'builder:'+p.id),...builder.options.filter(o=>o.enabled&&/^data-(extra|product)-name:/.test(o.id)&&invoiceBuilder.products.some(p=>!(p.shape==='cupcakes'&&/^data-extra-name:\d+ Gourmet Cupcakes$/.test(o.id)))).map(o=>'builder-addon:'+o.id)])];
 return {version:state.version,items:choices.sort((a,b)=>a.name.localeCompare(b.name)||a.sku.localeCompare(b.sku)),configurationOptions,configurableKeys};
}

function tpjMenuExactRecipeUnits(q){
 const out=new Map(),add=(key,n)=>out.set(key,(out.get(key)||0)+n);
 if(q.category==='half')add('variant:half:'+JSON.stringify([q.halfId||'half',q.layers,...[q.one,q.two].sort()]),q.quantity);
 else if(q.category==='chocolate')for(const p of q.pieces)add('variant:treat:'+JSON.stringify([p.type,p.base,p.topping]),q.quantity);
 return [...out].map(([recipeKey,count])=>({recipeKey,count}));
}

function tpjInvoiceBuilderOptions(builder){
 const prefixes=['cakeFlavor','cakeFilling','data-premium-filling','data-decoration-id','data-extra-name','data-product-name','buttercreamStyle','cakeFinish','cakeBorderStyle','topperType'];
 const products=builder.products.filter(p=>p.enabled).map(p=>({id:p.id,name:p.name,shape:p.shape,tallAvailable:p.tallAvailable===true,standardCents:p.standardCents,tallCents:p.tallCents,characterCount:p.characterCount??null,bento:(p.templateId||p.id)==='heart-5-bento'}));
 const groups=Object.fromEntries(prefixes.map(prefix=>[prefix,builder.options.filter(o=>o.enabled&&o.id.startsWith(prefix+':')).map(o=>({id:o.id.slice(prefix.length+1),name:o.label,priceCents:o.priceCents}))]));
 return {version:builder.version,products,groups,jarFlavors:TPJ_BUILDER_JAR_FLAVORS,jarOmissions:TPJ_BUILDER_JAR_OMISSIONS,jarCookies:TPJ_BUILDER_JAR_COOKIES};
}

const TPJ_BUILDER_JAR_FLAVORS={'Banana Pudding Jars':['Classic Banana Pudding','Strawberry Banana Pudding'],'Cheesecake Jars':['Original Cheesecake','Strawberry Cheesecake']};

const TPJ_BUILDER_JAR_OMISSIONS={'Banana Pudding Jars':['Cookies','Fresh Bananas','Strawberries','Whipped Topping'],'Cheesecake Jars':['Graham Cracker Crust','Whipped Topping','Strawberries'],'Strawberry Shortcake Jars':['Filling','Fresh Strawberries','Strawberry Topping','Whipped Topping']};

const TPJ_BUILDER_JAR_COOKIES=['Chessmen Cookies','Vanilla Wafers','No Cookies'];

function tpjBuilderExtraNeedsChocolate(name){return name==='Cakesicles'||name.startsWith('Chocolate Covered')||name==='Chocolate Heart Cupcake Toppers';}

function tpjBuilderExtraLabels(custom){return [custom?.flavor,custom?.cookie,custom?.omissions?.length?'Omit: '+custom.omissions.join(', '):'',custom?.chocolate?custom.chocolate+' chocolate':'',custom?.matchCake===false?'Separate design requested':'',custom?.notes?'Requests: '+custom.notes:''].filter(Boolean);}

function tpjBuilderJarPremium(name,flavor){return name==='Banana Pudding Jars'&&flavor==='Strawberry Banana Pudding'||name==='Cheesecake Jars'&&flavor==='Strawberry Cheesecake';}

function tpjBuilderJarRecipeKey(key,flavor){return 'variant:'+key+':'+flavor;}

const TPJ_NUMBER_STYLES=['Smooth Finish','Layered Piped','Fully Frosted'];

const TPJ_COVERAGE_SHAPES=['round','heart','star','square','tier'];

function tpjBuilderFlowerRecipe(design){
 if(design.flowerSource==='Customer Supplied')return 'design:flowers:customer';
 if(design.flowerSource==='Supplied by The Pastry Junkie'&&design.flowerMaterial==='Fresh Flowers')return 'design:flowers:fresh';
 if(design.flowerSource==='Supplied by The Pastry Junkie'&&design.flowerMaterial==='Artificial Flowers')return 'design:flowers:artificial';
 return null;
}

function tpjBuilderDesignRecipes(product,physicalKey,design){
 const units=[],add=(id,count=1)=>units.push({recipeKey:tpjBuilderComponentKey(physicalKey,id),count});
 const coverage=TPJ_COVERAGE_SHAPES.includes(product.shape)?design.cakeCoverage:null;
 const base=coverage==='naked'||coverage==='semi-naked'?'design:base:'+coverage:'base';
 add(base);
 if((product.templateId||product.id)==='heart-5-bento'&&design.bentoCupcakeCount===8)add('design:bento:extra-four');
 if(product.shape==='numberLetter'&&TPJ_NUMBER_STYLES.includes(design.numberLetterStyle))add('design:number-style:'+design.numberLetterStyle);
 if(product.shape!=='cupcakes'&&design.buttercreamStyle)add('buttercreamStyle:'+design.buttercreamStyle);
 if(product.shape!=='cupcakes'&&design.cakeFinish&&product.shape!=='numberLetter')add('cakeFinish:'+design.cakeFinish);
 if(product.shape!=='cupcakes'&&design.cakeBorderStyle)add('cakeBorderStyle:'+design.cakeBorderStyle);
 if(product.shape!=='cupcakes'&&design.fondantEnabled===true&&(design.cakeCoverage??'full')==='full')add('design:fondant');
 if(design.cakeTopperEnabled===true&&design.topperType)add('topperType:'+design.topperType);
 if(design.edibleImageEnabled===true&&Number.isSafeInteger(design.edibleImageQuantity)&&design.edibleImageQuantity>0)add('design:edible-image',design.edibleImageQuantity);
 if(product.shape!=='cupcakes'&&(product.templateId||product.id)!=='heart-5-bento'&&design.matchBoardToCakePalette===true)add('design:palette-board');
 return units;
}

function tpjInvoiceBuilderDetails(p,groups,raw){
 const d=raw??{};if(!d||typeof d!=='object'||Array.isArray(d))throw tpjError('Check the structured design details.',422);
 const permitted=['bentoCupcakeCount','numberLetterKind','characters','numberLetterStyle','cakeCoverage','buttercreamStyle','cakeFinish','cakeBorderStyle','fondantEnabled','topperType','topperWording','edibleImageQuantity','matchBoardToCakePalette','designNotes','customFlavor','customFilling','flowerSource','flowerMaterial'];
 if(Object.keys(d).some(k=>!permitted.includes(k)))throw tpjError('Unsupported cake design detail.',422);
 const result={},design={},labels=[];let manual=false;
 const invalid=()=>{throw tpjError('Check the design choices for this cake configuration.',422);};
 const text=(k,max)=>{if(d[k]===undefined||d[k]==='')return '';if(typeof d[k]!=='string'||d[k].length>max)invalid();return d[k].trim();};
 const option=(k,group=k)=>{const value=d[k];if(value===undefined||value==='')return;if(typeof value!=='string'||!groups[group].some(x=>x.id===value))invalid();result[k]=value;design[k]=value;labels.push(groups[group].find(x=>x.id===value).name);};
 if(p.bento){if(![4,8].includes(d.bentoCupcakeCount))invalid();result.bentoCupcakeCount=design.bentoCupcakeCount=d.bentoCupcakeCount;labels.push(d.bentoCupcakeCount+' included cupcakes');}
 else if(d.bentoCupcakeCount!==undefined)invalid();
 if(p.shape==='numberLetter'){
  const kind=d.numberLetterKind,chars=text('characters',2).toUpperCase(),style=d.numberLetterStyle;
  if(!['number','letter'].includes(kind)||chars.length!==p.characterCount||!(kind==='number'?/^[0-9]+$/:/^[A-Z]+$/).test(chars)||!TPJ_NUMBER_STYLES.includes(style))invalid();
  Object.assign(result,{numberLetterKind:kind,characters:chars,numberLetterStyle:style});Object.assign(design,{numberLetterKind:kind,numberLetterStyle:style});labels.push((kind==='number'?'Number ':'Letter ')+chars,style);
 }else if(d.numberLetterKind!==undefined||d.characters!==undefined||d.numberLetterStyle!==undefined)invalid();
 if(d.cakeCoverage!==undefined){if(!TPJ_COVERAGE_SHAPES.includes(p.shape)||!['full','semi-naked','naked'].includes(d.cakeCoverage))invalid();result.cakeCoverage=design.cakeCoverage=d.cakeCoverage;labels.push('Coverage: '+d.cakeCoverage);}
 if(p.shape==='cupcakes'&&['buttercreamStyle','cakeFinish','cakeBorderStyle','fondantEnabled','matchBoardToCakePalette'].some(k=>d[k]!==undefined))invalid();
 option('buttercreamStyle');if((p.shape==='numberLetter'||d.cakeCoverage&&d.cakeCoverage!=='full')&&d.cakeFinish!==undefined)invalid();option('cakeFinish');option('cakeBorderStyle');
 if(d.fondantEnabled!==undefined){if(d.fondantEnabled!==true||p.shape==='cupcakes'||(d.cakeCoverage??'full')!=='full')invalid();result.fondantEnabled=design.fondantEnabled=true;labels.push('Fondant coating');}
 // For sheet/character cakes pricing uses full coverage but the public coverage picker is not shown.
 if(result.fondantEnabled&&design.cakeCoverage===undefined)design.cakeCoverage='full';
 if(d.matchBoardToCakePalette!==undefined){if(d.matchBoardToCakePalette!==true||p.bento||p.shape==='cupcakes')invalid();result.matchBoardToCakePalette=design.matchBoardToCakePalette=true;labels.push('Color-matched cake board');}
 option('topperType');if(result.topperType){design.cakeTopperEnabled=true;const wording=text('topperWording',80);if(wording){result.topperWording=wording;labels.push('Topper wording: '+wording);manual=true;}}else if(d.topperWording!==undefined&&d.topperWording!=='')invalid();
 if(d.edibleImageQuantity!==undefined){if(!Number.isSafeInteger(d.edibleImageQuantity)||d.edibleImageQuantity<1||d.edibleImageQuantity>1000)invalid();result.edibleImageQuantity=design.edibleImageQuantity=d.edibleImageQuantity;design.edibleImageEnabled=true;labels.push('Edible images × '+d.edibleImageQuantity);}
 for(const [field,label] of [['customFlavor','Custom flavor'],['customFilling','Custom filling']]){const v=text(field,100);if(v){result[field]=v;labels.push(label+': '+v);manual=true;}}
 if(d.flowerSource!==undefined){if(!['Supplied by The Pastry Junkie','Customer Supplied'].includes(d.flowerSource))invalid();result.flowerSource=design.flowerSource=d.flowerSource;labels.push('Flower source: '+d.flowerSource);if(d.flowerSource==='Supplied by The Pastry Junkie'){if(!['Fresh Flowers','Artificial Flowers'].includes(d.flowerMaterial))invalid();result.flowerMaterial=design.flowerMaterial=d.flowerMaterial;labels.push(d.flowerMaterial);}else if(d.flowerMaterial!==undefined)invalid();}else if(d.flowerMaterial!==undefined)invalid();
 const notes=text('designNotes',250);if(notes){result.designNotes=notes;labels.push('Design notes: '+notes);manual=true;}
 return {result,design,labels,manual};
}

async function tpjInvoiceBuilderChoice(env,state,input){
 const builder=await tpjBuilderPrices(env),available=tpjInvoiceBuilderOptions(builder),p=available.products.find(p=>p.id===input.productId);
 if(input.builderVersion!==builder.version)throw tpjError('Cake Builder pricing changed. Reopen the catalog picker.',409);
 if(!p||typeof input.tall!=='boolean'||input.tall&&!p.tallAvailable)throw tpjError('Choose an available cake size and height.',422);
 const cupcake=p.shape==='cupcakes',groups=available.groups,details=tpjInvoiceBuilderDetails(p,groups,input.designDetails);
 const find=(g,id)=>{const o=groups[g].find(x=>x.id===id);if(!o)throw tpjError('Choose an available '+g+' option.',422);return o;};
 const flavor=find('cakeFlavor',input.flavor),filling=cupcake?null:find('cakeFilling',input.filling);
 if(cupcake&&input.filling!=null)throw tpjError('Cupcake configurations do not include a cake filling.',422);
 if((flavor.id==='Custom Flavor')!==Boolean(details.result.customFlavor)||(filling?.id==='Custom Filling')!==Boolean(details.result.customFilling))throw tpjError('Enter the custom flavor or filling only when that option is selected.',422);
 const list=(g,values,quantified,max)=>{if(!Array.isArray(values)||values.length>max)throw tpjError('Check the selected cake options.',422);const seen=new Set();return values.map(v=>{const id=quantified?v?.id:v,o=find(g,id),count=quantified?v.quantity:1;if(seen.has(id)||!Number.isSafeInteger(count)||count<1||count>1000)throw tpjError('Choose each option once with a valid quantity.',422);seen.add(id);return {id,count,label:o.name,price:o.priceCents??0};}).sort((a,b)=>a.id.localeCompare(b.id));};
 const fillings=list('data-premium-filling',input.premiumFillings??[],false,3),decorations=list('data-decoration-id',input.decorations??[],true,9),bundles=list('data-extra-name',input.bundles??[],false,3),extras=list('data-product-name',input.extras??[],true,9);
 if(cupcake&&(fillings.length||bundles.length))throw tpjError('Cupcake configurations do not include cake filling or cupcake bundles.',422);
 if(decorations.some(o=>o.id==='flowersDecoration')!==Boolean(details.result.flowerSource))throw tpjError('Choose the flower source and material only for selected flowers.',422);
 const customization=input.extraCustomization??{};
 if(!customization||typeof customization!=='object'||Array.isArray(customization)||Object.keys(customization).length>9)throw tpjError('Check the selected add-on customizations.',422);
 const extraCustomization={};let manualExtra=false;
 for(const name of Object.keys(customization).sort()){
   const settings=customization[name],selected=extras.find(o=>o.id===name),jar=TPJ_BUILDER_JAR_OMISSIONS[name],allowed=TPJ_BUILDER_JAR_FLAVORS[name],invalid=()=>{throw tpjError('Choose valid customization options for a selected add-on.',422);};
   if(!selected||!settings||typeof settings!=='object'||Array.isArray(settings))invalid();const out={};
   if(jar){if(Object.keys(settings).some(k=>!['flavor','cookie','omissions'].includes(k)))invalid();
     if(settings.flavor!==undefined){if(!allowed?.includes(settings.flavor))invalid();out.flavor=settings.flavor;}
     if(settings.cookie!==undefined){if(name!=='Banana Pudding Jars'||!TPJ_BUILDER_JAR_COOKIES.includes(settings.cookie))invalid();out.cookie=settings.cookie;if(settings.cookie!=='Chessmen Cookies')manualExtra=true;}
     if(settings.omissions!==undefined){if(!Array.isArray(settings.omissions)||new Set(settings.omissions).size!==settings.omissions.length||settings.omissions.some(x=>!jar.includes(x)))invalid();if(settings.omissions.length){out.omissions=jar.filter(x=>settings.omissions.includes(x));manualExtra=true;}}
   }else{if(Object.keys(settings).some(k=>!['chocolate','matchCake','notes'].includes(k)))invalid();
     if(settings.chocolate!==undefined){if(!tpjBuilderExtraNeedsChocolate(name)||!['Milk','White','Dark'].includes(settings.chocolate))invalid();out.chocolate=settings.chocolate;manualExtra=true;}
     if(settings.matchCake!==undefined){if(typeof settings.matchCake!=='boolean')invalid();if(settings.matchCake===false){out.matchCake=false;manualExtra=true;}}
     if(settings.notes!==undefined){if(typeof settings.notes!=='string'||settings.notes.length>250)invalid();if(settings.notes.trim()){out.notes=settings.notes.trim();manualExtra=true;}}
   }
   if(Object.keys(out).length)extraCustomization[name]=out;
 }
 const configuration={category:'builder',builderVersion:builder.version,productId:p.id,tall:input.tall,flavor:flavor.id,...(filling?{filling:filling.id}:{}),premiumFillings:fillings.map(o=>o.id),decorations:decorations.map(o=>({id:o.id,quantity:o.count})),bundles:bundles.map(o=>o.id),extras:extras.map(o=>({id:o.id,quantity:o.count})),...(Object.keys(details.result).length?{designDetails:details.result}:{}),...(Object.keys(extraCustomization).length?{extraCustomization}:{})};
 const design={cakeProductId:p.id,publishedPricingVersion:builder.version,isTall:input.tall,cakeFlavor:flavor.id,...(filling?{cakeFilling:filling.id}:{}),premiumFillings:fillings.map(o=>({name:o.id})),decorations:decorations.map(o=>({id:o.id})),decorationQuantities:Object.fromEntries(decorations.map(o=>[o.id,o.count])),extras:bundles.map(o=>({name:o.id})),quantityExtras:extras.map(o=>({name:o.id,quantity:o.count})),fulfillmentMethod:'Pickup',...details.design,extraCustomization};
 // Fees are explicit invoice fields, not inferred from an unbooked cake design.
 const estimate=tpjComputeBuilderEstimate(builder,design,'2099-01-01',false).expected,unitCents=estimate.cakeSubtotal+estimate.extrasSubtotal;
 if(!Number.isSafeInteger(unitCents)||unitCents<1||unitCents>5000000)throw tpjError('Configuration exceeds invoice price limits.',422);
 const key='builder:'+p.id,physicalKey=key+':'+(input.tall?'tall':'standard'),name=p.name+(p.tallAvailable?(input.tall?' · Tall':' · Standard'):''),product=builder.products.find(x=>x.id===p.id);
 const description=[flavor.label+(filling?' · '+filling.label:''),...fillings.map(o=>o.label),...decorations.map(o=>o.label+' × '+o.count),...bundles.map(o=>o.label),...extras.map(o=>o.label+' × '+o.count+(tpjBuilderExtraLabels(extraCustomization[o.id]).length?' · '+tpjBuilderExtraLabels(extraCustomization[o.id]).join(' · '):'')),...details.labels].join('\n');
 if(name.length>200||description.length>1000)throw tpjError('Configuration exceeds invoice description limits.',422);
 const components=[{key,physicalKey,count:1,label:name,recipeKey:physicalKey,weight:estimate.cakeSubtotal}],exactRecipeUnits=[...tpjBuilderDesignRecipes(product,physicalKey,design),{recipeKey:tpjBuilderComponentKey(physicalKey,'cakeFlavor:'+flavor.id),count:1},...(filling?[{recipeKey:tpjBuilderComponentKey(physicalKey,'cakeFilling:'+filling.id),count:1}]:[]),...fillings.map(o=>({recipeKey:tpjBuilderComponentKey(physicalKey,'data-premium-filling:'+o.id),count:1})),...decorations.map(o=>({recipeKey:tpjBuilderComponentKey(physicalKey,o.id==='flowersDecoration'?tpjBuilderFlowerRecipe(design):'data-decoration-id:'+o.id),count:o.count}))];
 for(const [prefix,options] of [['data-extra-name',bundles],['data-product-name',extras]])for(const o of options){const k='builder-addon:'+prefix+':'+o.id,flavor=extraCustomization[o.id]?.flavor,recipeKey=flavor?tpjBuilderJarRecipeKey(k,flavor):k,price=o.price+(tpjBuilderJarPremium(o.id,flavor)?200:0);components.push({key:k,physicalKey:k,count:o.count,label:o.label,recipeKey,weight:price*o.count});exactRecipeUnits.push({recipeKey,count:o.count});}
 return {sku:'configured:'+await tpjHash(tpjStable(configuration)),key,version:state.version,name,category:product.category||'Cake Builder',unitCents,unitKind:'configured',unitsPerPackage:components.reduce((n,c)=>n+c.count,0),description,configuration,components,exactRecipeUnits,...((details.manual||manualExtra)?{requiresManualInventory:true}:{})};
}

async function tpjInvoiceConfiguredChoice(state,input,env){
 if(input?.category==='builder')return tpjInvoiceBuilderChoice(env,state,input);
 if(!input||typeof input!=='object'||!['cupcakes','jars','apples','half','chocolate','custom'].includes(input.category))throw tpjError('Choose a supported Menu configuration.',422);
 const catalog=TPJBusiness.catalog(state),model=ownerCatalogModel(catalog),disabled=[...new Set([...(state.config.disabled||[]),...(state.config.removed||[]),...(state.config.deletedItems||[])])];
 let raw={category:input.category,quantity:1};
 if(input.category==='custom'){
   const r=catalog.productOrdering?.[input.product];if(!r||!(r.box||r.mix||r.mode==='assortment'))throw tpjError('Choose a configured dessert package.',422);
   raw={...raw,product:input.product,boxContents:input.boxContents,...(input.boxSlots!==undefined?{boxSlots:input.boxSlots}:{})};
 }else if(['cupcakes','jars','apples'].includes(input.category)){
   if(!input.mix||typeof input.mix!=='object'||Array.isArray(input.mix)||Object.keys(input.mix).length>100||!Number.isSafeInteger(input.size)||input.size<1||typeof input.flavor!=='string'||!(input.mix[input.flavor]>0))throw tpjError('Choose a starting flavor included in a complete pack.',422);
   raw={...raw,flavor:input.flavor,size:input.size,mix:Object.fromEntries(Object.entries(input.mix).sort(([a],[b])=>a.localeCompare(b)))};
 }else if(input.category==='half')raw={...raw,halfId:input.halfId??'half',layers:input.layers,one:input.one,two:input.two};
 else {if(!Array.isArray(input.pieces)||input.pieces.length>12)throw tpjError('Choose every treat in the box.',422);raw={...raw,size:input.size,pieces:input.pieces};}
 let q;try{q=model.quoteCart([raw],{disabled})[0];}catch(e){throw tpjError(e.message||'Configuration is unavailable.',422);}
 const {id,quantity,title,details,unitCents,totalCents,catalogPriceWeights,...configuration}=q;
 const labels=new Map(model.availabilityTargets()),components=model.catalogUnits(q).map(([key,count])=>({key,count,label:labels.get(key)||key,recipeKey:key.startsWith('product:cakes:')&&[2,3].includes(q.layers)?'variant:'+key+':'+q.layers:key,weight:catalogPriceWeights?.[key]||count})).sort((a,b)=>a.key.localeCompare(b.key));
 const description=details.join('\n');if(!Number.isSafeInteger(unitCents)||unitCents<1||title.length>200||description.length>1000)throw tpjError('The configuration exceeds invoice limits.',422);
 const key=q.category==='custom'?'custom:'+q.product:components[0].key,category=q.category==='custom'?catalog.customProducts[q.product].category:state.config.productPresentation?.[key]?.category||(q.category==='half'?'cakes':q.category);
 // Package packaging is an independent stock identity; component weights carry the
 // price allocation. A parent-targeted discount covers the complete package.
 if(q.category==='custom')components.unshift({key,count:1,label:title,recipeKey:key,weight:0});
 return {sku:'configured:'+await tpjHash(tpjStable(configuration)),key,version:state.version,name:title,category,unitCents,unitKind:'configured',unitsPerPackage:q.category==='custom'?q.boxContents.length:components.reduce((n,c)=>n+c.count,0),description,configuration,components,exactRecipeUnits:tpjMenuExactRecipeUnits(q)};
}

async function tpjInvoiceCatalog(request,env){
 await tpjAdmin(request,env);if(!['GET','POST'].includes(request.method))throw tpjError('Method not allowed.',405);
 const state=await TPJBusiness.load(env),saved=await env.DB.prepare('SELECT version,groups_json FROM tpj_modifier_config WHERE id=1').first(),groups=saved?JSON.parse(saved.groups_json):[];
 if(request.method==='POST'){
  const body=await tpjReadJSON(request,32000);if(body.version!==state.version)throw tpjError('Catalog changed. Reopen the picker.',409);
  const item=await tpjInvoiceConfiguredChoice(state,body.configuration,env);
  const components=item.configuration?.category==='custom'?((state.config.productOrdering?.published?.[item.configuration.product]?.modifiers!==false)?item.components.filter(c=>c.key===item.key):[]):item.components;
  const modifierGroups=components.flatMap(c=>groups.filter(g=>g.items.includes(c.key)).map(g=>({id:g.id,name:g.name,required:g.required===true,options:g.options,prices:g.prices||{},target:c.key,targetLabel:c.label})));
  return tpjJSON({ok:true,item,modifierRevision:saved?.version||0,modifierGroups});
 }
 const catalog=await tpjInvoiceCatalogChoices(env,state),keys=new Set([...catalog.items.map(x=>x.key),...catalog.configurableKeys]),modifierGroups=Object.create(null);
 for(const g of groups)for(const key of g.items)if(keys.has(key)&&(!key.startsWith('custom:')||state.config.productOrdering?.published?.[key.slice(7)]?.modifiers!==false)){
   (modifierGroups[key]??=[]).push({id:g.id,name:g.name,options:g.options,required:g.required===true,prices:g.prices||{}});
 }
 return tpjJSON({ok:true,...catalog,modifierRevision:saved?.version||0,modifierGroups});
}

function tpjInvoiceModifierKeys(selections){
 if(!Array.isArray(selections)||selections.length>50)throw tpjError('Choose up to 50 product modifiers per invoice line.',422);
 const seen=new Set();return selections.map(x=>{const target=x?.target;if(!x||!tpj21UUID(x.id)||typeof x.option!=='string'||x.option.length>100||(target!==undefined&&(typeof target!=='string'||target.length>240)))throw tpjError('Choose one valid option per product modifier.',422);const key=(target||'')+'|'+x.id;if(seen.has(key))throw tpjError('Choose one valid option per product modifier.',422);seen.add(key);return {id:x.id,option:x.option,...(target!==undefined?{target}:{})};}).sort((a,b)=>(a.target||'').localeCompare(b.target||'')||a.id.localeCompare(b.id));
}

async function tpjInvoiceRuleDiscount(env,selection,lines,email,taxCents,prior,now=new Date()){
 if(!selection||typeof selection!=='object'||!['automatic','code','manual'].includes(selection.mode))throw tpjError('Select a valid invoice discount mode.',422);
 const code=typeof selection.code==='string'?selection.code.trim().toUpperCase():'';
 if(selection.mode!=='automatic'&&!/^[A-Z0-9-]{3,24}$/.test(code))throw tpjError('Choose a saved invoice discount.',422);
 if(selection.mode==='automatic'&&(code||selection.value!=null))throw tpjError('Automatic discounts cannot override the rule.',422);
 const isReward=tpjRewardCode(code);if(isReward&&(selection.mode!=='code'||selection.eligiblePurchase!==true||selection.value!=null))throw tpjError('Confirm that this invoice contains only eligible goods or services, not gift-card or stored-value purchases.',422);
 const choice={mode:selection.mode,...(code?{code}:{}),...(selection.value!=null?{value:selection.value}:{}),...(isReward?{eligiblePurchase:true}:{})};
 const basis=await tpjHash(tpjStable({email:email.toLowerCase(),lines:lines.map(({discountCents,...l})=>l)}));
 if(prior&&prior.basis===basis&&tpjStable(prior.choice)===tpjStable(choice))return prior;
 const state=await TPJBusiness.load(env),offers=(state.config.discountCodes||[]).filter(o=>o.scope==='invoice'&&(o.applicationMode||'code')===choice.mode);
 const reward=isReward?await tpjAvailableReward(env,code,tpjCustomerEmail(email),now):null;if(reward){tpjRewardSpend(reward,lines.reduce((n,l)=>n+l.unitCents*l.quantity,0));if(lines.some(l=>l.catalogRef?.key?.startsWith('gift:')))throw tpjError('Converted rewards cannot purchase stored value.',422);offers.push(tpjRewardRule(reward,'invoice'));}
 const evaluate=o=>{
  if(!o||o.customerEmail&&o.customerEmail!==email.toLowerCase())throw tpjError('This invoice discount is unavailable for this customer.',422);
  const type=o.amountType||'percentage',variable=type.startsWith('variable_'),fixed=type==='fixed'||type==='variable_fixed';
  if(variable&&(!Number.isSafeInteger(choice.value)||choice.value<1||choice.value>(fixed?5000000:99))||!variable&&choice.value!=null)throw tpjError('Enter the configured discount amount or percentage.',422);
  const offer={...o,amountType:fixed?'fixed':'percentage',...(fixed?{fixedCents:variable?choice.value:o.fixedCents}:{percent:variable?choice.value:o.percent})};
  // Use physical product weights for configured packs; never discount unrelated pieces.
  const result=tpjCalculateMenuDiscount(offer,o.code,lines,now,(item,price,targets)=>{
    if(price<=0)return {unit:0,quantity:0,capacity:0};
    if(!targets?.length)return {unit:price,quantity:item.quantity,capacity:price-1};
    const ref=item.catalogRef;if(ref?.unitKind==='configured'){
      if(ref.configuration?.category==='custom'&&targets.includes(ref.key))return {unit:price,quantity:item.quantity,capacity:price-1};
      const chosen=ref.components.filter(c=>targets.includes(c.key)),all=ref.components.reduce((n,c)=>n+c.weight,0),weight=chosen.reduce((n,c)=>n+c.weight,0),unit=all>0?Math.floor(price*weight/all):0;
      return {unit,quantity:item.quantity*chosen.reduce((n,c)=>n+c.count,0),capacity:Math.min(unit,price-1)};
    }
    return targets.includes(ref?.key)?{unit:price,quantity:item.quantity*(ref.unitsPerPackage||1),capacity:price-1}:{unit:0,quantity:0,capacity:0};
  });
  const allocations=lines.map((l,i)=>result.allocations?result.allocations[i].unit*l.quantity+result.allocations[i].extra:(result.unitDiscounts[i]||0)*l.quantity);
  if(reward&&result.cents!==reward.value_cents)throw tpjError('Invoice items must support the full reward.',422);
  return {code:o.code,name:o.name,choice,basis,cents:result.cents,...(reward?{rewardId:reward.id}:{}),allocations:o.afterTax?lines.map(()=>0):allocations,...(o.afterTax?{postTaxCents:result.cents,eligibleAllocations:allocations}:{}),rule:{...o},configurationVersion:state.version};
 };
 let selected=null;
 if(choice.mode==='automatic'){for(const o of offers){try{const r=evaluate(o);if(!selected||r.cents>selected.cents||r.cents===selected.cents&&r.code<selected.code)selected=r;}catch(e){if(e.status!==422)throw e;}}if(!selected)throw tpjError('No automatic invoice discount is eligible.',422);}else selected=evaluate(offers.find(o=>o.code===code));
 return {...selected,fingerprint:await tpjHash(tpjStable(selected))};
}

async function tpjInvoiceDrafts(request,env) {
  await tpjAdmin(request,env);
  const environment = String(env.SQUARE_ENVIRONMENT || "production").trim().toLowerCase();
  const db = env.DB;
  const idPattern = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
  if (request.method==="GET") {
    const query = new URL(request.url).searchParams;
    const id = query.get("id");
    if (id) {
      const row = await db.prepare("SELECT id,version,content_json,archived_at,(SELECT issued_at FROM tpj_independent_invoices i WHERE i.id=tpj_invoice_drafts.id) AS issued_at FROM tpj_invoice_drafts WHERE environment=? AND id=?").bind(environment,id).first();
      if (!row) throw tpjError("Invoice draft not found.",404);
      return tpjJSON({ok:true,id:row.id,version:row.version,content:JSON.parse(row.content_json),archivedAt:row.archived_at,issuedAt:row.issued_at});
    }
    const offset = Number(query.get("offset")||0);
    if(!Number.isSafeInteger(offset)||offset<0) throw tpjError("Invalid page.");
    const rows = await db.prepare(`SELECT id,version,total_cents,updated_at,archived_at,
      json_extract(content_json,'$.title') AS title,json_extract(content_json,'$.customer') AS customer
      FROM tpj_invoice_drafts WHERE environment=? AND archived_at IS NULL AND NOT EXISTS(SELECT 1 FROM tpj_independent_invoices i WHERE i.id=tpj_invoice_drafts.id) ORDER BY updated_at DESC,id LIMIT 51 OFFSET ?`).bind(environment,offset).all();
    return tpjJSON({ok:true,rows:rows.results.slice(0,50),more:rows.results.length>50});
  }
  if (request.method!=="POST") throw tpjError("Method not allowed.",405);
  const {id,version,content,action} = await tpjReadJSON(request,350000);
  if(idPattern.test(id)&&await db.prepare("SELECT id FROM tpj_independent_invoices WHERE environment=? AND id=?").bind(environment,id).first())throw tpjError("Issued invoices cannot be edited or archived as drafts.",409);
  if(action!==undefined&&action!=='preview-discount'){
    if(!idPattern.test(id)||!Number.isSafeInteger(version)||version<1||!["archive","restore"].includes(action))throw tpjError("Invalid invoice draft action.");
    const now=new Date().toISOString(), archived=action==="archive";
    const result=await db.prepare(`UPDATE tpj_invoice_drafts SET archived_at=?,updated_at=?,version=version+1 WHERE environment=? AND id=? AND version=? AND archived_at IS ${archived?"NULL":"NOT NULL"} AND NOT EXISTS(SELECT 1 FROM tpj_independent_invoices i WHERE i.id=tpj_invoice_drafts.id)`).bind(archived?now:null,now,environment,id,version).run();
    if(!result.meta.changes)throw tpjError("This draft changed. Reopen it before continuing.",409);
    return tpjJSON({ok:true,id,version:version+1,archivedAt:archived?now:null});
  }
  if (!idPattern.test(id)||!Number.isSafeInteger(version)||version<0||!content||typeof content!=="object")
    throw tpjError("Invalid invoice draft.");
  function field(value,max,label,required=false) {
    if(typeof value!=="string" || value.length>max || (required&&!value.trim())) throw tpjError("Check "+label+".");
    return value.trim();
  }
  function day(value) {
    if(value==="") return "";
    if(typeof value!=="string" || !/^\d{4}-\d\d-\d\d$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0,10)!==value)
      throw tpjError("Choose a valid date.");
    return value;
  }
  function integer(value,min,max,label) {
    if(!Number.isSafeInteger(value)||value<min||value>max) throw tpjError("Check "+label+".");
    return value;
  }
  const title=field(content.title,160,"the invoice title",true);
  // Custom display identifiers are unique within an environment. No collision with
  // the longer UUID-based system identifiers, and no change to ledger references.
  const invoiceReference=field(content.invoiceReference??'',32,'the invoice ID').toUpperCase();
  if(invoiceReference&&!/^INV-[A-Z0-9][A-Z0-9-]{0,27}$/.test(invoiceReference))throw tpjError('Use INV- followed by 1–28 letters, digits or hyphens, or leave blank for an automatic ID.',422);
  if(invoiceReference&&await db.prepare("SELECT id FROM tpj_invoice_drafts WHERE environment=? AND json_extract(content_json,'$.invoiceReference')=? AND id<>?").bind(environment,invoiceReference,id).first())throw tpjError('This invoice ID is already in use.',409);
  const customer=field(content.customer,150,"the customer name");
  const email=field(content.email,254,"the email address");
  if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw tpjError("Check the customer email.");
  if(!Array.isArray(content.lines)||content.lines.length>100) throw tpjError("Use up to 100 invoice lines.");
  // Preserve server-normalized historical catalog snapshots when editing a draft.
  // New associations must match an eligible, current catalog selection. A saved
  // invoice price is owner-controlled and never recalculated from the current catalog.
  const priorDraft=version>0||content.lines.some(x=>x?.catalogRef)?await db.prepare('SELECT version,content_json FROM tpj_invoice_drafts WHERE id=? AND environment=?').bind(id,environment).first():null;
  const priorLines=priorDraft&&[version,version+1].includes(priorDraft.version)?(JSON.parse(priorDraft.content_json).lines||[]):[],priorCatalog=priorLines.map(x=>x.catalogRef).filter(Boolean);
  const modifierRow=content.lines.some(l=>l?.catalogRef)?await db.prepare('SELECT version,groups_json FROM tpj_modifier_config WHERE id=1').first():null,modifierGroups=modifierRow?JSON.parse(modifierRow.groups_json):[];
  let checkedModifierVersion=null;
  const packageModifierState=content.lines.some(l=>String(l?.catalogRef?.key||'').startsWith('custom:'))?await TPJBusiness.load(env):null;
  const newRefs=content.lines.filter(x=>x?.catalogRef&&!priorCatalog.some(r=>r.sku===x.catalogRef.sku&&r.version===x.catalogRef.version)).map(x=>x.catalogRef);
  const catalogState=newRefs.length?await TPJBusiness.load(env):null,choices=catalogState?await tpjInvoiceCatalogChoices(env,catalogState):null,configuredChoices=new Map();
  for(const ref of newRefs)if(ref.configuration){
    if(ref.version!==catalogState.version)throw tpjError('Catalog selection changed. Choose the configuration again.',409);
    const verified=await tpjInvoiceConfiguredChoice(catalogState,ref.configuration,env);
    if(verified.sku!==ref.sku)throw tpjError('Configuration does not match its catalog identity.',422);
    configuredChoices.set(ref.sku,verified);
  }
  let total=0;
  const retained=[...priorLines];
  const lines=content.lines.map(line=>{
    const name=field(line?.name,200,"the item name",true);
    const quantity=integer(line.quantity,1,1000,"the quantity");
    const unitCents=integer(line.unitCents,0,5000000,"the item price");
    const discountCents=integer(line.discountCents,0,unitCents*quantity,"the item discount");
    total+=unitCents*quantity-discountCents;
    const description=field(line.description??"",1000,"the item description");
    let catalogRef=null;
    if(line.catalogRef!=null){
     const ref=line.catalogRef;
     if(!ref||typeof ref.sku!=='string'||ref.sku.length>240||!Number.isSafeInteger(ref.version)||ref.version<0)throw tpjError('Invalid catalog selection.',422);
     catalogRef=priorCatalog.find(r=>r.sku===ref.sku&&r.version===ref.version)||choices?.items.find(r=>r.sku===ref.sku&&r.version===ref.version)||(configuredChoices.get(ref.sku)?.version===ref.version?configuredChoices.get(ref.sku):null);
     if(!catalogRef)throw tpjError('Catalog selection changed or is unavailable. Choose the item again, or detach the catalog reference.',409);
     if(name!==catalogRef.name)throw tpjError('Keep the selected catalog name or detach the catalog reference to rename it.',422);
     if(catalogRef.unitKind==='configured'&&description!==catalogRef.description)throw tpjError('Keep the verified configuration description. Detach the item to use a custom description.',422);
    }
    const selected=tpjInvoiceModifierKeys(line.modifierSelections??[]);
    // Keep existing snapshots stable. Validate every new line, including submissions
    // where the client removed the entire required selections array.
    const retainedIndex=catalogRef?retained.findIndex(l=>l.catalogRef?.sku===catalogRef.sku&&l.catalogRef.version===catalogRef.version&&
      l.unitCents===unitCents&&l.modifierRevision===line.modifierRevision&&tpjStable(tpjInvoiceModifierKeys(l.modifierSelections??[]))===tpjStable(selected)):-1;
    const retainedLine=retainedIndex<0?null:retained.splice(retainedIndex,1)[0];
    const configured=catalogRef?.unitKind==='configured';
    const allowedComponents=!catalogRef?[]:catalogRef.key.startsWith('custom:')?
      (packageModifierState?.config.productOrdering?.published?.[catalogRef.key.slice(7)]?.modifiers===false?[]:[{key:catalogRef.key,count:1}]):configured?catalogRef.components:[{key:catalogRef.key,count:catalogRef.unitsPerPackage}];
    if(catalogRef&&!retainedLine){
      checkedModifierVersion=modifierRow?.version||0;
      for(const component of allowedComponents)for(const group of modifierGroups){
        if(group.required&&group.items.includes(component.key)&&!selected.some(c=>c.id===group.id&&(c.target??catalogRef.key)===component.key))
          throw tpjError('Choose a required option for '+group.name+'.',422);
      }
    }
    let modifierData={};
    if(selected.length){
      if(!catalogRef||!Number.isSafeInteger(line.modifierRevision)||line.modifierRevision<1)throw tpjError('Choose modifiers from a saved catalog item.',422);
      const previous=retainedLine;
      if(previous)modifierData={modifierRevision:previous.modifierRevision,modifierSelections:previous.modifierSelections,modifierEvidence:previous.modifierEvidence};
      else {
        if(!modifierRow||line.modifierRevision!==modifierRow.version)throw tpjError('Product modifiers changed. Reload the options before saving.',409);
        checkedModifierVersion=modifierRow.version;
        const configured=catalogRef.unitKind==='configured',targets=configured?new Map(catalogRef.components.map(c=>[c.key,c.label])):new Map([[catalogRef.key,catalogRef.name]]),modifierSelections=[],modifierEvidence=[];
        for(const choice of selected){
          const target=configured?choice.target:catalogRef.key;
          if(!allowedComponents.some(c=>c.key===target)||!targets.has(target)||(!configured&&choice.target!==undefined))throw tpjError('Select a modifier for a product in this configuration.',422);
          if(catalogRef.configuration?.category==='custom'&&(target!==catalogRef.key||packageModifierState?.config.productOrdering?.published?.[catalogRef.configuration.product]?.modifiers===false))throw tpjError('Choose an enabled package-level modifier.',422);
          const group=modifierGroups.find(g=>g.id===choice.id);
          if(!group?.items.includes(target)||!group.options.includes(choice.option))throw tpjError('This modifier option is not assigned to the selected product.',422);
          const recipe=group.inventory?.[target]?.[choice.option],profile=group.disclosures?.[target]?.[choice.option];
          const extraCents=(group.prices?.[choice.option]||0)*allowedComponents.find(c=>c.key===target).count;
          modifierSelections.push({...choice,...(extraCents?{extraCents}:{}),name:configured?targets.get(target)+' — '+group.name:group.name});
          modifierEvidence.push({...choice,target,recipe:Array.isArray(recipe)?recipe:null,disclosure:{reviewed:profile?.reviewed===true,contains:profile?.contains||[],additionalInfo:profile?.additionalInfo||'',refrigerated:profile?.refrigerated===true}});
        }
        const surcharge=modifierSelections.reduce((sum,c)=>sum+(c.extraCents||0),0);
        if(surcharge&&unitCents!==catalogRef.unitCents+surcharge)throw tpjError('The selected modifier price changed. Reopen the catalog item.',409);
        modifierData={modifierRevision:modifierRow.version,modifierSelections,modifierEvidence};
      }
    }
    return {name,quantity,unitCents,discountCents,...(description?{description}:{}),...(catalogRef?{catalogRef}:{}),...modifierData};
  });
  const internalNote=field(content.internalNote??"",5000,"the private note");
  const suppliedFields=content.customFields??[];
  if(!Array.isArray(suppliedFields)||suppliedFields.length>30) throw tpjError("Use up to 30 custom fields.");
  const customFields=suppliedFields.map(entry=>({
    label:field(entry?.label,100,"the custom field label",true),
    value:field(entry?.value,1000,"the custom field value",true)
  }));
  const taxCents=integer(content.taxCents??0,0,5000000,"the tax"),deliveryCents=integer(content.deliveryCents??0,0,5000000,"the delivery fee"),rushCents=integer(content.rushCents??0,0,5000000,"the rush fee");
  const priorRule=priorDraft&&[version,version+1].includes(priorDraft.version)?JSON.parse(priorDraft.content_json).ruleDiscount:null;
  let ruleDiscount=null;
  if(action==='preview-discount'){
    if(!content.discountSelection||lines.some(l=>l.discountCents!==0))throw tpjError('Clear manual line discounts before previewing a shared rule.',422);
    ruleDiscount=await tpjInvoiceRuleDiscount(env,content.discountSelection,lines,email,taxCents,null);
    return tpjJSON({ok:true,ruleDiscount,totalCents:total+taxCents+deliveryCents+rushCents-ruleDiscount.cents});
  }
  if(priorRule&&content.discountSelection===undefined)throw tpjError('Reopen this draft to review or remove its saved discount rule.',409);
  if(content.discountSelection!=null){
    ruleDiscount=await tpjInvoiceRuleDiscount(env,content.discountSelection,lines,email,taxCents,content.discountFingerprint===priorRule?.fingerprint?priorRule:null);
    if(content.discountFingerprint!==ruleDiscount.fingerprint||lines.some((l,i)=>l.discountCents!==ruleDiscount.allocations[i]))throw tpjError('Invoice discount changed. Preview the rule again before saving.',409);
  }

  const layout=content.layout??"Modern",accent=content.accent??"#A52E54";
  if(!["Modern","Classic","Customizable"].includes(layout)||!/^#[0-9a-f]{6}$/i.test(accent)||typeof (content.partialPayment??false)!=="boolean"||typeof (content.tips??false)!=="boolean")throw tpjError("Check invoice customization and payment preferences.");
  let branding=null;
  if(content.branding!==undefined){const b=content.branding,fonts=['sans','serif','classic','mono'];if(!b||typeof b!=='object'||Array.isArray(b)||!fonts.includes(b.font)||!fonts.includes(b.headingFont)||!['left','center','right'].includes(b.alignment)||!Number.isSafeInteger(b.fontSize)||b.fontSize<12||b.fontSize>18||!Number.isSafeInteger(b.logoWidth)||b.logoWidth<60||b.logoWidth>240)throw tpjError('Check invoice typography, alignment and logo size.',422);branding={font:b.font,headingFont:b.headingFont,fontSize:b.fontSize,alignment:b.alignment,logoWidth:b.logoWidth};}
  const imageSnapshot=(v,max)=>{if(v==null)return null;if(!v||typeof v!=='object')throw tpjError('Invalid invoice image.');const name=field(v.name,100,'image name',true);tpjImageBytes(v.base64,v.contentType,max);return {name,contentType:v.contentType,base64:v.base64};};
  const logo=imageSnapshot(content.logo,24000);
  const inputImages=content.images??[];if(!Array.isArray(inputImages)||inputImages.length>2||inputImages.some(x=>!x))throw tpjError('Choose up to two invoice images.');
  const images=inputImages.map(v=>imageSnapshot(v,32000));
  let contract=null;
  if(content.contractRef){const ref=content.contractRef;if(!tpj21UUID(ref.id)||!Number.isSafeInteger(ref.version)||ref.version<1)throw tpjError('Invalid contract template reference.');
   const previous=version>0?await db.prepare('SELECT content_json FROM tpj_invoice_drafts WHERE id=? AND environment=? AND version=?').bind(id,environment,version).first():null;
   const prior=previous?JSON.parse(previous.content_json).contract:null;
   if(prior&&prior.id===ref.id&&prior.version===ref.version)contract=prior;
   else {const template=await db.prepare('SELECT id,version,title,clauses_json FROM tpj_contract_templates WHERE id=? AND environment=? AND version=?').bind(ref.id,environment,ref.version).first();if(!template)throw tpjError('Contract template changed. Choose its current version.',409);if(template.clauses_json.length>40000)throw tpjError('Contract attachment exceeds 40,000 characters.');contract={id:template.id,version:template.version,title:template.title,clauses:JSON.parse(template.clauses_json)};}
  }
  total+=taxCents+deliveryCents+rushCents-(ruleDiscount?.postTaxCents||0);
  const contentJSON=JSON.stringify({title,customer,email,...(invoiceReference?{invoiceReference}:{}),serviceDate:day(content.serviceDate),dueDate:day(content.dueDate),message:field(content.message,5000,"the message"),lines,taxCents,deliveryCents,rushCents,layout,accent,...(branding?{branding}:{}),partialPayment:content.partialPayment??false,tips:content.tips??false,...(internalNote?{internalNote}:{}),...(customFields.length?{customFields}:{}),...(logo?{logo}:{}),...(images.length?{images}:{}),...(contract?{contract}:{}),...(ruleDiscount?{ruleDiscount}:{}),...(ruleDiscount?.postTaxCents?{postTaxDiscount:{name:ruleDiscount.name,cents:ruleDiscount.postTaxCents}}:{})});
  const now=new Date().toISOString();
  // Only a newly evaluated rule is tied to the current configuration. Saved snapshots
  // remain immutable, but a concurrent config edit must not accept a new stale preview.
  const ruleVersion=ruleDiscount&&ruleDiscount!==priorRule?ruleDiscount.configurationVersion:null;
  const catalogVersion=catalogState?.version??null;
  const builderVersions=[...new Set([...configuredChoices.values()].filter(r=>r.configuration?.category==='builder').map(r=>r.configuration.builderVersion))];
  if(builderVersions.length>1)throw tpjError('Cake Builder prices changed. Reopen the picker.',409);
  const builderVersion=builderVersions[0]??null;
  const ruleGuard="(? IS NULL OR COALESCE((SELECT version FROM tpj_business_config WHERE id=1),0)=?) AND (? IS NULL OR COALESCE((SELECT version FROM tpj_modifier_config WHERE id=1),0)=?) AND (? IS NULL OR COALESCE((SELECT version FROM tpj_business_config WHERE id=1),0)=?) AND (? IS NULL OR (SELECT published_id FROM tpj_builder_config WHERE id=1)=?)";
  let result;try{result = version===0
    ? await db.prepare("INSERT INTO tpj_invoice_drafts(id,environment,version,content_json,total_cents,created_at,updated_at) SELECT ?,?,1,?,?,?,? WHERE "+ruleGuard+" ON CONFLICT(id) DO NOTHING").bind(id,environment,contentJSON,total,now,now,ruleVersion,ruleVersion,checkedModifierVersion,checkedModifierVersion,catalogVersion,catalogVersion,builderVersion,builderVersion).run()
    : await db.prepare("UPDATE tpj_invoice_drafts SET version=version+1,content_json=?,total_cents=?,updated_at=? WHERE id=? AND environment=? AND version=? AND archived_at IS NULL AND NOT EXISTS(SELECT 1 FROM tpj_independent_invoices i WHERE i.id=tpj_invoice_drafts.id) AND "+ruleGuard).bind(contentJSON,total,now,id,environment,version,ruleVersion,ruleVersion,checkedModifierVersion,checkedModifierVersion,catalogVersion,catalogVersion,builderVersion,builderVersion).run();}catch(e){if(/UNIQUE constraint failed.*tpj_invoice_reference_unique/i.test(String(e)))throw tpjError('This invoice ID is already in use.',409);throw e;}
  if(!result.meta.changes) {
    const previous=await db.prepare("SELECT version,content_json,archived_at FROM tpj_invoice_drafts WHERE environment=? AND id=?").bind(environment,id).first();
    if(previous?.archived_at||previous?.version!==version+1||previous.content_json!==contentJSON) throw tpjError("This draft changed. Reopen it before saving.",409);
  }
  return tpjJSON({ok:true,id,version:version+1,totalCents:total,lines,...(ruleDiscount?{ruleDiscount}:{})});
}

async function tpjInvoiceActivityFeed(request,env){
 await tpjAdmin(request,env);if(request.method!=='GET')throw tpjError('Method not allowed.',405);
 const p=new URL(request.url).searchParams,{offset,q,from,to}=tpjOwnerRecordFilters(p),environment=tpjOwnerEnv(env),activity=p.get('activity')||'All',feed=p.get('feed')||'All';
 if(!['All','Overdue','Accepted','Failed'].includes(activity)||!['All','Paid','Accepted','Canceled','Failed','Reminders & Viewed only'].includes(feed))throw tpjError('Invalid activity filter.');
 const today=TPJWorkflow.plan.day();
 const sql=`WITH invoices AS (
 SELECT id,request_id,reference,customer_name,title,environment,accepted_at,created_at,due_date,paid_cents,total_cents,CASE WHEN canceled OR status='CLOSED' THEN 1 ELSE 0 END canceled,needs_review,'order' kind FROM tpj_invoice_register WHERE environment=? AND (is_test=0 OR environment='sandbox')
 UNION ALL SELECT id,NULL,COALESCE(json_extract(content_json,'$.invoiceReference'),'INV-'||id),json_extract(content_json,'$.customer'),json_extract(content_json,'$.title'),environment,(SELECT accepted_at FROM tpj_invoice_acknowledgments a WHERE a.invoice_id=i.id),issued_at,json_extract(content_json,'$.dueDate'),net_cents,total_cents,canceled_at IS NOT NULL,0,'independent' FROM tpj_independent_invoice_balances i WHERE environment=?
 ), events AS (
 ${tpjUnionRows([
  `SELECT id invoice_id,'issued:'||id event_id,created_at occurred_at,'Issued' event,'Invoice issued' detail,NULL amount_cents FROM invoices`,
  `SELECT id,'accepted:'||id,accepted_at,'Accepted',CASE kind WHEN 'order' THEN 'Agreement accepted' ELSE 'Customer invoice acknowledged (not contract signature)' END,NULL FROM invoices WHERE accepted_at IS NOT NULL`,
  `SELECT i.id,'tx:'||t.id,t.occurred_at,CASE t.kind WHEN 'payment' THEN 'Paid' ELSE 'Refunded' END,t.detail,t.amount_cents FROM invoices i JOIN tpj_transactions t ON t.environment=i.environment AND t.request_id=i.request_id WHERE i.kind='order' AND (EXISTS(SELECT 1 FROM tpj_payment_intents p JOIN tpj_payment_attempts a ON a.intent_id=p.id WHERE p.offer_id=i.id AND (t.id='card:'||a.id OR t.id LIKE 'card-refund:'||a.id||':%')) OR EXISTS(SELECT 1 FROM tpj_cash_receipts c WHERE c.offer_id=i.id AND t.id='cash:'||c.id) OR EXISTS(SELECT 1 FROM tpj_gift_redemptions g WHERE g.offer_id=i.id AND t.id='gift-redeem:'||g.id) OR EXISTS(SELECT 1 FROM tpj_tender_refunds f WHERE f.offer_id=i.id AND t.id='tender-refund:'||f.id))`,
  `SELECT i.id,'order-failed:'||a.id,a.updated_at,'Failed','Card attempt failed',NULL FROM invoices i JOIN tpj_payment_intents p ON p.offer_id=i.id JOIN tpj_payment_attempts a ON a.intent_id=p.id WHERE i.kind='order' AND a.status='FAILED'`,
  `SELECT i.id,'order-review:'||a.id,a.updated_at,'Review','Provider payment requires review',NULL FROM invoices i JOIN tpj_payment_intents p ON p.offer_id=i.id JOIN tpj_payment_attempts a ON a.intent_id=p.id WHERE i.kind='order' AND a.status='REVIEW'`,
  `SELECT i.id,'closed:'||e.id,e.created_at,'Canceled','Order approval closed',NULL FROM invoices i JOIN tpj_request_events e ON e.request_id=i.request_id AND json_extract(e.details_json,'$.offerId')=i.id WHERE i.kind='order' AND e.event_type='approval_closed'`,
  `SELECT i.id,'notification:'||n.id,COALESCE(n.sent_at,n.created_at),CASE WHEN n.state='failed' THEN 'Failed' WHEN n.event_key LIKE 'wf:'||i.id||':manual:%' OR n.event_key LIKE 'wf:'||i.id||':balance:%' THEN 'Reminder' ELSE 'Delivery' END,CASE WHEN n.event_key LIKE 'wf:'||i.id||':manual:%' OR n.event_key LIKE 'wf:'||i.id||':balance:%' THEN 'Order reminder: ' ELSE 'Order email: ' END||n.state,NULL FROM invoices i JOIN tpj_notifications n ON n.request_id=i.request_id AND json_extract(n.payload_json,'$.offerId')=i.id WHERE i.kind='order' AND n.recipient_type='customer'`,
  `SELECT i.id,'tx:'||t.id,t.occurred_at,CASE t.kind WHEN 'payment' THEN 'Paid' ELSE 'Refunded' END,CASE t.method WHEN 'gift_card' THEN 'Gift card' WHEN 'cash' THEN 'Cash' ELSE 'Card' END||CASE t.kind WHEN 'payment' THEN ' payment recorded' ELSE ' refund recorded' END,t.amount_cents FROM invoices i JOIN tpj_transactions t ON t.reference='INV-'||i.id AND t.environment=i.environment AND t.source='independent_invoice' WHERE i.kind='independent' AND t.status<>'waiting'`,
  `SELECT i.id,'activity:'||a.id,a.created_at,CASE a.action WHEN 'cancel' THEN 'Canceled' ELSE 'Delivery' END,CASE a.action WHEN 'cancel' THEN 'Invoice canceled' ELSE 'Manual delivery recorded' END,NULL FROM invoices i JOIN tpj_invoice_activity a ON a.invoice_id=i.id AND a.environment=i.environment WHERE i.kind='independent' AND a.action IN('cancel','delivery')`,
  `SELECT i.id,'order-view:'||v.offer_id,v.first_view_at,'Viewed','Private order link first viewed',NULL FROM invoices i JOIN tpj_order_invoice_first_views v ON v.offer_id=i.id WHERE i.kind='order'`,
  `SELECT i.id,'view:'||l.id,l.first_view_at,'Viewed','Private invoice link first viewed',NULL FROM invoices i JOIN tpj_invoice_review_links l ON l.invoice_id=i.id AND l.environment=i.environment WHERE i.kind='independent' AND l.first_view_at IS NOT NULL`,
  `SELECT i.id,'mail:'||j.id,COALESCE(j.sent_at,j.created_at),CASE WHEN j.state='failed' THEN 'Failed' WHEN j.kind='reminder' THEN 'Reminder' ELSE 'Delivery' END,CASE j.kind WHEN 'reminder' THEN 'Reminder: ' ELSE 'Invoice email: ' END||j.state,NULL FROM invoices i JOIN tpj_invoice_mail_jobs j ON j.invoice_id=i.id AND j.environment=i.environment WHERE i.kind='independent'`,
  `SELECT i.id,'archive:'||a.id,a.created_at,'Archive',CASE a.action WHEN 'archive' THEN 'Invoice archived' WHEN 'refund_restore' THEN 'Restored after refund' ELSE 'Invoice restored' END,NULL FROM invoices i JOIN tpj_invoice_archive_events a ON a.invoice_id=i.id AND a.environment=i.environment WHERE i.kind='independent'`
])}
 ) SELECT e.*,i.request_id,i.reference,i.customer_name,i.title,i.kind FROM events e JOIN invoices i ON i.id=e.invoice_id WHERE (?='' OR instr(lower(i.reference||' '||i.customer_name||' '||i.title),?)>0) AND (?='' OR substr(e.occurred_at,1,10)>=?) AND (?='' OR substr(e.occurred_at,1,10)<=?) AND (?='All' OR ?='Overdue' AND i.canceled=0 AND i.needs_review=0 AND i.accepted_at IS NOT NULL AND i.paid_cents<i.total_cents AND i.due_date<? OR ?='Overdue' AND i.kind='independent' AND i.canceled=0 AND i.paid_cents<i.total_cents AND i.due_date<? OR ?='Accepted' AND i.accepted_at IS NOT NULL OR ?='Failed' AND e.event='Failed') AND (?='All' OR ?='Reminders & Viewed only' AND e.event IN('Reminder','Viewed') OR e.event=?) ORDER BY e.occurred_at DESC,e.event_id LIMIT 51 OFFSET ?`;
 const rows=(await env.DB.prepare(sql).bind(environment,environment,q,q,from,from,to,to,activity,activity,today,activity,today,activity,activity,feed,feed,feed,offset).all()).results;
 return tpjJSON({ok:true,rows:rows.slice(0,50),more:rows.length>50});
}

async function tpjInvoiceRegister(request, env) {
  await tpjAdmin(request, env);
  if (request.method !== "GET") throw tpjError("Method not allowed.",405);
  const params = new URL(request.url).searchParams;
  const statuses = ["All","Paid","Pending approval","Outstanding","Accepted","Overdue","Archived","Closed","Payment review","Refunded","Drafts","Issued","Sent","Canceled","Scheduled","Recurring","Undelivered"];
  const filter = params.get("status") || "All";
  const offset = Number(params.get("offset") || 0);
  if (!statuses.includes(filter) || !Number.isSafeInteger(offset) || offset<0) throw tpjError("Invalid invoice filter.");
  const now = new Date();
  const today = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).format(now);
  const environment = String(env.SQUARE_ENVIRONMENT || "production").trim().toLowerCase();
  const {q:search,from,to}=tpjOwnerRecordFilters(params);
  const source = `WITH ledger AS (
    SELECT id,request_id,reference,customer_name,customer_email,customer_phone,created_at,title,total_cents,paid_cents,refunded_cents,due_date,archived_at,snapshot_json,'order' AS record_kind, NULL AS delivery_state, MAX(0,total_cents-paid_cents) AS balance,
      CASE WHEN needs_review THEN 'Payment review'
           WHEN refunded_cents>0 THEN 'Refunded'
           WHEN paid_cents>=total_cents THEN 'Paid'
           WHEN canceled OR status='CLOSED' THEN 'Closed'
           WHEN accepted_at IS NULL AND expires_at<=? THEN 'Closed'
           WHEN accepted_at IS NULL THEN 'Pending approval'
           WHEN due_date<? THEN 'Overdue' ELSE 'Accepted' END AS state
    FROM tpj_invoice_register WHERE environment=? AND (is_test=0 OR environment='sandbox')
    UNION ALL SELECT id,NULL,COALESCE(json_extract(content_json,'$.invoiceReference'),id),COALESCE(json_extract(content_json,'$.customer'),''),COALESCE(json_extract(content_json,'$.email'),''),'',created_at,COALESCE(json_extract(content_json,'$.title'),''),total_cents,NULL,NULL,json_extract(content_json,'$.dueDate'),archived_at,content_json,'draft',NULL,NULL,'Drafts'
    FROM tpj_invoice_drafts WHERE environment=? AND NOT EXISTS(SELECT 1 FROM tpj_independent_invoices i WHERE i.id=tpj_invoice_drafts.id)
    UNION ALL SELECT id,NULL,COALESCE(json_extract(content_json,'$.invoiceReference'),'INV-'||id),json_extract(content_json,'$.customer'),json_extract(content_json,'$.email'),'',issued_at,json_extract(content_json,'$.title'),total_cents,net_cents,refunded_cents,json_extract(content_json,'$.dueDate'),(SELECT archived_at FROM tpj_invoice_archive_state a WHERE a.invoice_id=tpj_independent_invoice_balances.id),content_json,'independent',CASE WHEN canceled_at IS NOT NULL THEN NULL WHEN delivered_at IS NOT NULL OR EXISTS(SELECT 1 FROM tpj_invoice_mail_jobs j WHERE j.invoice_id=tpj_independent_invoice_balances.id AND j.state='sent' AND j.kind='invoice') THEN 'Sent' WHEN EXISTS(SELECT 1 FROM tpj_invoice_mail_jobs j WHERE j.invoice_id=tpj_independent_invoice_balances.id AND j.state='pending' AND j.kind='invoice' AND j.scheduled_at>?) THEN 'Scheduled' WHEN EXISTS(SELECT 1 FROM tpj_invoice_mail_jobs j WHERE j.invoice_id=tpj_independent_invoice_balances.id AND j.state='processing' AND j.kind='invoice') THEN 'Sending' WHEN EXISTS(SELECT 1 FROM tpj_invoice_mail_jobs j WHERE j.invoice_id=tpj_independent_invoice_balances.id AND j.state='pending' AND j.kind='invoice') THEN 'Queued' ELSE 'Undelivered' END,CASE WHEN canceled_at IS NOT NULL THEN 0 ELSE balance END,CASE WHEN canceled_at IS NOT NULL THEN 'Canceled' WHEN balance=0 THEN 'Paid' WHEN json_extract(content_json,'$.dueDate')<? THEN 'Overdue' WHEN delivered_at IS NOT NULL OR EXISTS(SELECT 1 FROM tpj_invoice_mail_jobs j WHERE j.invoice_id=tpj_independent_invoice_balances.id AND j.state='sent' AND j.kind='invoice') THEN 'Sent' ELSE 'Issued' END FROM tpj_independent_invoice_balances WHERE environment=?
    UNION ALL SELECT id,NULL,'SCHED-'||id,json_extract(content_json,'$.customer'),json_extract(content_json,'$.email'),'',next_at,json_extract(content_json,'$.title'),total_cents,NULL,NULL,NULL,NULL,content_json,'schedule',state,NULL,CASE WHEN frequency='once' THEN 'Scheduled' ELSE 'Recurring' END FROM tpj_invoice_schedules WHERE environment=? AND state IN('active','paused','blocked')
  ), matches AS (
    SELECT * FROM ledger WHERE (?='' OR instr(lower(id||' '||reference||' '||title||' '||customer_name||' '||customer_email||' '||customer_phone),?)>0
      OR EXISTS (SELECT 1 FROM json_each(snapshot_json,CASE WHEN record_kind IN ('draft','independent','schedule') THEN '$.lines' ELSE '$.quote.lines' END) line WHERE instr(lower(COALESCE(json_extract(line.value,'$.title'),json_extract(line.value,'$.name'),'')||' '||COALESCE(json_extract(line.value,'$.description'),'')),?)>0)) AND (?='' OR substr(created_at,1,10)>=?) AND (?='' OR substr(created_at,1,10)<=?)
  ) `;
  const args = [now.toISOString(),today,environment,environment,now.toISOString(),today,environment,environment,search,search,search,from,from,to,to];
  const predicate = filter==="Archived" ? "archived_at IS NOT NULL" :
    "archived_at IS NULL" + (filter==="All" ? "" : filter==="Outstanding" ? " AND state IN ('Overdue','Accepted','Issued','Sent')" : filter==="Accepted" ? " AND (state=? OR record_kind='independent' AND EXISTS(SELECT 1 FROM tpj_invoice_acknowledgments a WHERE a.invoice_id=matches.id))" : filter==="Scheduled"?" AND (state='Scheduled' OR delivery_state=?)":["Sent","Undelivered"].includes(filter)?" AND delivery_state=?":" AND state=?");
  const selected = [...args,...(["All","Archived","Outstanding"].includes(filter) ? [] : [filter])];
  if (params.get("report")==="outstanding") {
    const report = await env.DB.prepare(source+`SELECT customer_name,id,reference,title,total_cents,balance,due_date,
      CASE WHEN due_date<? THEN CAST(julianday(?)-julianday(due_date) AS INTEGER) ELSE 0 END AS days_overdue
      FROM matches WHERE archived_at IS NULL AND state IN ('Overdue','Accepted','Issued','Sent')
      ORDER BY due_date IS NULL,due_date,customer_name,id`).bind(...args,today,today).all();
    return tpjJSON({ok:true,asOf:today,rows:report.results});
  }
  const [rows,counts,aging,accepted,overview] = await env.DB.batch([
    env.DB.prepare(source+`SELECT id,request_id,reference,customer_name,customer_email,created_at,title,state,total_cents,paid_cents,refunded_cents,balance,due_date,record_kind,delivery_state,archived_at,(SELECT accepted_at FROM tpj_invoice_acknowledgments a WHERE a.invoice_id=matches.id AND matches.record_kind='independent') AS acknowledged_at FROM matches WHERE ${predicate} ORDER BY created_at DESC,id LIMIT 51 OFFSET ?`).bind(...selected,offset),
    env.DB.prepare(source+"SELECT state,COUNT(*) AS count,SUM(total_cents) AS amount,SUM(balance) AS balance FROM matches WHERE (archived_at IS NULL OR record_kind='independent') AND record_kind NOT IN('draft','schedule') GROUP BY state").bind(...args),
    env.DB.prepare(source+`SELECT CASE WHEN state IN ('Accepted','Issued','Sent') THEN 'Current' WHEN julianday(?)-julianday(due_date)<=30 THEN '1–30 days' WHEN julianday(?)-julianday(due_date)<=60 THEN '31–60 days' WHEN julianday(?)-julianday(due_date)<=90 THEN '61–90 days' ELSE '91+ days' END AS bucket,COUNT(*) AS count,SUM(balance) AS balance FROM matches WHERE archived_at IS NULL AND state IN ('Accepted','Overdue','Issued','Sent') GROUP BY bucket`).bind(...args,today,today,today),
    env.DB.prepare(source+"SELECT COUNT(*) count,COALESCE(SUM(total_cents),0) amount FROM matches WHERE archived_at IS NULL AND (state='Accepted' OR record_kind='independent' AND EXISTS(SELECT 1 FROM tpj_invoice_acknowledgments a WHERE a.invoice_id=matches.id))").bind(...args),
    env.DB.prepare(source+"SELECT state,COUNT(*) AS count,SUM(total_cents) AS amount,SUM(balance) AS balance FROM matches WHERE archived_at IS NULL AND record_kind NOT IN('draft','schedule') GROUP BY state").bind(...args)
  ]);
  return tpjJSON({ok:true,rows:rows.results.slice(0,50),more:rows.results.length>50,counts:counts.results,overviewCounts:overview.results,accepted:accepted.results[0],aging:aging.results,emailEnabled:tpjInvoiceMailEnabled(env)});
}

const TPJ_RECIPE_COMPONENTS = ['cakeFlavor','cakeFilling','data-premium-filling','data-decoration-id','buttercreamStyle','cakeFinish','cakeBorderStyle','topperType'];

function tpjBuilderComponentKey(base,optionId){return 'component:'+base+':'+optionId;}

function tpjBuilderComponentTargets(builder){
  const result=[];
  for(const p of builder.products.filter(p=>(p.catalogState??'active')==='active'))for(const height of p.tallAvailable?['standard','tall']:['standard']){
    const base='builder:'+p.id+':'+height,label=p.name+' — '+height;
    result.push([tpjBuilderComponentKey(base,'base'),label+' — Component base (excludes separately mapped selections; bento includes four cupcakes)']);
    const extra=(id,name)=>result.push([tpjBuilderComponentKey(base,id),label+' — '+name]);
    if(TPJ_COVERAGE_SHAPES.includes(p.shape))for(const c of ['naked','semi-naked'])extra('design:base:'+c,'Replacement component base: '+c+' (not an extra on top of standard base)');
    if((p.templateId||p.id)==='heart-5-bento')extra('design:bento:extra-four','Bento upgrade: four additional cupcakes');
    if(p.shape==='numberLetter')for(const style of TPJ_NUMBER_STYLES)extra('design:number-style:'+style,'Number / letter finish: '+style);
    if(p.shape!=='cupcakes')extra('design:fondant','Fondant coating');
    extra('design:edible-image','Edible image (per printed piece)');
    for(const [id,name] of [['customer','Customer-supplied flowers'],['fresh','TPJ fresh flowers'],['artificial','TPJ artificial flowers']])extra('design:flowers:'+id,name+' (per selected bundle)');
    if(p.shape!=='cupcakes'&&(p.templateId||p.id)!=='heart-5-bento')extra('design:palette-board','Color-matched cake board');
    for(const o of builder.options.filter(o=>TPJ_RECIPE_COMPONENTS.some(prefix=>o.id.startsWith(prefix+':')))){
      result.push([tpjBuilderComponentKey(base,o.id),label+' — '+o.group+': '+o.label]);
    }
  }
  return result;
}

async function tpjInventoryTargets(env){
  const state=await TPJBusiness.load(env),catalog=TPJBusiness.catalog(state);
  const targets=ownerCatalogModel(catalog).availabilityTargets().filter(([key])=>/^(product:|custom:|treat:)/.test(key)&&!state.config.removed?.includes(key)&&!state.config.deletedItems?.includes(key));
  const builder=await tpjBuilderPrices(env);
  for(const p of builder.products.filter(p=>(p.catalogState??'active')==='active')){targets.push(['builder:'+p.id+':standard',p.name+(p.tallAvailable?' — Standard':'')]);if(p.tallAvailable)targets.push(['builder:'+p.id+':tall',p.name+' — Tall']);}
  for(const o of builder.options.filter(o=>/^(data-extra-name|data-product-name):/.test(o.id)))targets.push(['builder-addon:'+o.id,o.label+' (Cake Builder add-on)']);
  const recipeTargets=[...targets];
  for(const [name,flavors] of Object.entries(TPJ_BUILDER_JAR_FLAVORS)){const key='builder-addon:data-product-name:'+name;if(targets.some(([k])=>k===key))for(const flavor of flavors)recipeTargets.push([tpjBuilderJarRecipeKey(key,flavor),name+' — '+flavor+' (exact jar recipe)']);}
  for(const [key,label] of targets.filter(([k])=>k.startsWith('product:cakes:')))for(const layers of [2,3])recipeTargets.push(['variant:'+key+':'+layers,label+' — '+layers+' layers']);
  const model=ownerCatalogModel(catalog),targetIds=new Set(targets.map(([k])=>k));
  const flavors=catalog.categories.cakes.flavors.filter(f=>targetIds.has('product:cakes:'+f));
  for(const halfId of ['half',...Object.keys(catalog.extraHalves||{})])if(targetIds.has('product:cakes:'+halfId))for(const layers of Object.keys(catalog.half.prices).map(Number))for(let a=0;a<flavors.length;a++)for(let b=a+1;b<flavors.length;b++){
    const q={category:'half',halfId,layers,one:flavors[a],two:flavors[b],quantity:1};recipeTargets.push([tpjMenuExactRecipeUnits(q)[0].recipeKey,model.halfName(halfId)+' — '+layers+' layers — '+model.productName('cakes',q.one)+' / '+model.productName('cakes',q.two)+' (exact whole cake)']);
  }
  for(const [type,treat] of Object.entries(catalog.chocolate.treats))if(targetIds.has('treat:'+type))for(const [base,baseLabel] of Object.entries(catalog.chocolate.bases))for(const [topping,toppingLabel] of Object.entries(catalog.chocolate.toppings)){
    const q={category:'chocolate',quantity:1,pieces:[{type,base,topping}]};recipeTargets.push([tpjMenuExactRecipeUnits(q)[0].recipeKey,treat.name+' — '+baseLabel+' — '+toppingLabel+' (exact piece)']);
  }
  recipeTargets.push(...tpjBuilderComponentTargets(builder));
  return {targets,recipeTargets};
}

function orderUnits(item) {
            const fail=message=>{throw tpjError(message)},halfKey=id=>'product:cakes:'+id;
            const count=item.quantity;
            if (!Number.isSafeInteger(count)||count<1||count>99) fail('Invalid catalog quantity.');
            const units=new Map();
            const add=(key,n)=>{if(!Number.isSafeInteger(n)||n<1||n>100000)fail('Invalid catalog unit quantity.');units.set(key,(units.get(key)||0)+n);};
            if(item.category==='custom' && typeof item.product==='string' && item.product){if(item.boxContents!==undefined){if(!Array.isArray(item.boxContents)||!item.boxContents.length||item.boxContents.length>24||item.boxContents.some(id=>typeof id!=='string'||!(/^[a-z][a-z0-9_-]{1,60}$/.test(id)||/^product:(cupcakes|jars|apples):[a-z][a-z0-9_-]{1,60}$/.test(id))))fail('Invalid saved box contents.');for(const id of item.boxContents)add(id.startsWith('product:')?id:'custom:'+id,count);}else add('custom:'+item.product,count);}
            else if(['cupcakes','jars','apples'].includes(item.category)) {
                if(!item.mix||Array.isArray(item.mix)||!Number.isSafeInteger(item.size)||item.size<1)fail('Missing pack configuration.');
                let pieces=0;
                for(const [flavor,n] of Object.entries(item.mix)){if(!Number.isSafeInteger(n)||n<1)fail('Invalid pack configuration.');pieces+=n;add('product:'+item.category+':'+flavor,n*count);}
                if(pieces!==item.size)fail('Invalid pack size.');
            } else if(item.category==='cakes' && typeof item.flavor==='string' && [2,3].includes(item.layers)) add('product:cakes:'+item.flavor,count);
            else if(item.category==='half' && typeof item.one==='string' && typeof item.two==='string' && item.one!==item.two && [2,3].includes(item.layers)){const id=item.halfId??'half';if(typeof id!=='string'||!/^[a-z][a-z0-9_-]{1,60}$/.test(id))fail('Invalid Half & Half identity.');add(halfKey(id),count);}
            else if(item.category==='chocolate' && Array.isArray(item.pieces)&&item.pieces.length===item.size&&item.pieces.length) {
                for(const piece of item.pieces){if(!piece||typeof piece.type!=='string'||!piece.type)fail('Invalid treat configuration.');add('treat:'+piece.type,count);}
            } else fail('Unsupported catalog configuration.');
            return [...units];
        }

async function tpjPaidInventoryPlan(env,row,quote,offerId,created,options={}) {
  if(!['shop','cake_builder'].includes(row.source)||tpjOwnerEnv(env)!=='production')return null;
  if(await env.DB.prepare('SELECT 1 FROM tpj_owner_test_history WHERE request_id=? UNION ALL SELECT 1 FROM tpj_order_management WHERE request_id=? AND is_test=1').bind(row.id,row.id).first())return null;
  const payload=JSON.parse(row.payload_json),items=payload.order?.items;
  let state='planned',reason='',lines=[],units=[];
  if(row.source==='cake_builder' && !['whole','components','order'].includes(options.builderRecipeMode??'whole'))throw tpjError('Choose a valid Cake Builder inventory mapping.');
  const ownerMapped = row.source==='cake_builder' && options.builderRecipeMode==='order';
  if(ownerMapped){
    const selected=options.orderInventory;
    if(options.confirmBuilderInventory!==true || !Array.isArray(selected) || !selected.length || selected.length>100)
      throw tpjError('Confirm the complete inventory mapping for this order.');
    const stock=await env.DB.prepare('SELECT id,kind,unit,version,purchase_milli,purchase_cents FROM tpj_inventory_stock WHERE id IN (SELECT value FROM json_each(?))')
      .bind(JSON.stringify(selected.map(line=>line?.id))).all();
    const byId=new Map(stock.results.map(row=>[row.id,row]));
    if(byId.size!==selected.length) throw tpjError('Choose each existing inventory record once.');
    lines=selected.map(line=>{
      const record=byId.get(line?.id),amount=line?.quantityMilli;
      if(!record || !Number.isSafeInteger(amount)||amount<1||amount>1000000000||(record.unit==='Count' && amount%1000!==0))
        throw tpjError('Enter valid inventory quantities using the units shown.');
      return {id:record.id,kind:record.kind,quantityMilli:amount,recipeVersions:[],stockVersion:record.version,purchaseMilli:record.purchase_milli,purchaseCents:record.purchase_cents};
    });
  }else if(row.source==='cake_builder'){
    // Only a versioned design, explicitly confirmed by the owner as unchanged, can use a whole-configuration recipe.
    const design=payload.builderState,version=design?.publishedPricingVersion;
    const published=Number.isSafeInteger(version)?await env.DB.prepare('SELECT products,options FROM tpj_builder_versions WHERE id=?').bind(version).first():null;
    const product=published?JSON.parse(published.products).find(p=>p.id===design.cakeProductId):null;
    if(!product||design.isTall===true&&!product.tallAvailable||options.confirmBuilderInventory!==true||quote.lines.length!==1||quote.lines[0].quantity!==1||quote.lines[0].labelProduct===false){state='unmapped';reason='Confirm the unchanged Cake Builder design and mapped recipes before automatic inventory deduction.';}
    else {
      const key='builder:'+product.id+':'+(design.isTall===true?'tall':'standard');
      const componentMode=options.builderRecipeMode==='components';
      if(componentMode){const designUnits=tpjBuilderDesignRecipes(product,key,design);for(const [i,u] of designUnits.entries())units.push({key:i===0?key:null,count:u.count,recipeKey:u.recipeKey});}
      else units.push({key,count:1,recipeKey:key});
      const publishedOptions=new Map(JSON.parse(published.options).map(o=>[o.id,o]));
      const seen=new Set();
      try{
        if(componentMode){
          if((product.templateId||product.id)==='heart-5-bento'&&![4,8].includes(design.bentoCupcakeCount)||product.shape==='numberLetter'&&!TPJ_NUMBER_STYLES.includes(design.numberLetterStyle)||design.cakeTopperEnabled&&design.topperWording||design.edibleImageEnabled&&(!Number.isSafeInteger(design.edibleImageQuantity)||design.edibleImageQuantity<1||design.edibleImageQuantity>1000))throw Error('Incomplete design mapping');
          const addComponent=(id,count)=>{
            const option=publishedOptions.get(id);
            if(!option?.enabled||seen.has(id)||!Number.isSafeInteger(count)||count<1||count>1000)throw Error('Unmapped component');
            seen.add(id);units.push({key:null,count,recipeKey:tpjBuilderComponentKey(key,id)});
          };
          // Custom free-text flavors and unspecified choices must remain manual review.
          if(!design.cakeFlavor||design.cakeFlavor==='Custom Flavor')throw Error('Unmapped flavor');
          addComponent('cakeFlavor:'+design.cakeFlavor,1);
          if(product.shape!=='cupcakes'){
            if(!design.cakeFilling||design.cakeFilling==='Custom Filling')throw Error('Unmapped filling');
            addComponent('cakeFilling:'+design.cakeFilling,1);
            if(!Array.isArray(design.premiumFillings??[]))throw Error('Invalid fillings');
            for(const item of design.premiumFillings??[])addComponent('data-premium-filling:'+item.name,1);
          }
          if(!Array.isArray(design.decorations??[]))throw Error('Invalid decorations');
          for(const item of design.decorations??[]){const n=design.decorationQuantities?.[item.id]??1;if(item.id==='flowersDecoration'){const flowerKey=tpjBuilderFlowerRecipe(design);if(!flowerKey||!publishedOptions.get('data-decoration-id:flowersDecoration')?.enabled||seen.has(flowerKey)||!Number.isSafeInteger(n)||n<1||n>1000)throw Error('Unmapped flowers');seen.add(flowerKey);units.push({key:null,count:n,recipeKey:tpjBuilderComponentKey(key,flowerKey)});}else addComponent('data-decoration-id:'+item.id,n);}
        }
        for(const [prefix,list] of [['data-extra-name',design.extras??[]],['data-product-name',design.quantityExtras??[]]]){
          if(!Array.isArray(list))throw Error('Invalid extras');
          for(const item of list){
            const id=prefix+':'+item.name,o=publishedOptions.get(id),count=prefix==='data-extra-name'?1:item.quantity;
            if(!o?.enabled||seen.has(id)||!Number.isSafeInteger(count)||count<0||count>1000)throw Error('Unmapped extra');seen.add(id);
            if(!count||product.shape==='cupcakes'&&prefix==='data-extra-name'&&/^\d+ Gourmet Cupcakes$/.test(item.name))continue;
            const key='builder-addon:'+id,customization=design.extraCustomization?.[item.name],flavor=customization?.flavor;
            if(customization&&(customization.omissions?.length||customization.notes?.trim()||customization.cookie&&customization.cookie!=='Chessmen Cookies'||customization.chocolate||customization.matchCake===false))throw Error('Customized extra requires review');
            if(flavor&&(!TPJ_BUILDER_JAR_FLAVORS[item.name]?.includes(flavor)))throw Error('Unmapped jar flavor');
            units.push({key,count,recipeKey:flavor?tpjBuilderJarRecipeKey(key,flavor):key});
          }
        }
      }catch{state='unmapped';reason='Cake Builder component or add-on selections require manual inventory review.';}
    }
  }else if(!Array.isArray(items)||!items.length||items.length!==quote.lines.length||items.some((x,i)=>x.title!==quote.lines[i].title||x.quantity!==quote.lines[i].quantity||JSON.stringify(x.details||[])!==JSON.stringify(quote.lines[i].details||[])||quote.lines[i].labelProduct===false)){
    state='unmapped';reason='Approved items do not exactly match original Menu items. Review stock manually.';
  }else{
    try{const savedRecipes=new Set((await env.DB.prepare('SELECT item_id FROM tpj_inventory_recipes').all()).results.map(r=>r.item_id));for(const x of items){
      const exact=tpjMenuExactRecipeUnits(x),useExact=exact.some(u=>savedRecipes.has(u.recipeKey));
      if(useExact&&exact.some(u=>!savedRecipes.has(u.recipeKey)))throw Error('Incomplete exact recipe mapping');
      for(const [key,count] of orderUnits(x))units.push({key,count,recipeKey:key.startsWith('product:cakes:')&&[2,3].includes(x.layers)?'variant:'+key+':'+x.layers:key,skipRecipe:useExact});
      if(x.category==='custom'&&x.boxContents)units.push({key:'custom:'+x.product,count:x.quantity,recipeKey:'custom:'+x.product});
      if(useExact)for(const u of exact)units.push({key:null,count:u.count,recipeKey:u.recipeKey});
    }}catch{state='unmapped';reason='Inventory mapping is incomplete. Review stock manually.';}
  }
  let modifierLines=[];
  if(state==='planned'&&!ownerMapped&&(row.source==='shop'||row.source==='cake_builder'))try{
    const saved=await env.DB.prepare('SELECT groups_json FROM tpj_modifier_config WHERE id=1').first(),groups=saved?JSON.parse(saved.groups_json):[];
    const selections=row.source==='cake_builder'?(payload.builderState?.builderModifierSelections||[]):null;
    const addChoices=(choices,unitsByTarget,item=null)=>{for(const choice of choices||[]){const target=choice.target||(row.source==='cake_builder'?'builder:'+payload.builderState.cakeProductId:item?.category==='custom'?'custom:'+item.product:null),group=groups.find(g=>g.id===choice.id),count=unitsByTarget.get(target)??(item?.boxContents&&target==='custom:'+item.product?item.quantity:undefined),frozen=Array.isArray(payload.modifierRecipeEvidence)?payload.modifierRecipeEvidence.find(e=>e.id===choice.id&&e.target===target&&e.option===choice.option):null,recipe=Array.isArray(payload.modifierRecipeEvidence)?frozen?.lines:group?.inventory?.[target]?.[choice.option];if(!target||(!Array.isArray(payload.modifierRecipeEvidence)&&(!group?.items.includes(target)||!group.options.includes(choice.option)))||!count||!Array.isArray(recipe))throw new Error('Missing modifier inventory map');for(const line of recipe)modifierLines.push({ingredientId:line.ingredientId,quantityMilli:line.quantityMilli*count});}};
    if(row.source==='shop')for(const item of items||[])addChoices(item.modifierSelections,new Map(orderUnits(item)),item);
    else if(selections?.length){const counts=new Map([['builder:'+payload.builderState.cakeProductId,1]]);for(const u of units)if(u.key?.startsWith('builder-addon:'))counts.set(u.key,(counts.get(u.key)||0)+u.count);addChoices(selections,counts);}
  }catch{state='unmapped';reason='A selected modifier needs an explicit ingredient map or a saved no-extra-usage choice. Review inventory manually.';}
  if(state==='planned' && !ownerMapped){
    const [stock,recipes]=await env.DB.batch([env.DB.prepare('SELECT id,kind,unit,version,purchase_milli,purchase_cents FROM tpj_inventory_stock'),env.DB.prepare('SELECT item_id,lines_json,version FROM tpj_inventory_recipes')]);
    const stocks=new Map(stock.results.map(x=>[x.id,x])),mapped=new Map(recipes.results.map(x=>[x.item_id,JSON.parse(x.lines_json)])),totals=new Map();
    const add=(id,kind,amount,divisor)=>tpjAccumulateUsage(totals,stocks,id,amount,kind,divisor);
    try{for(const {key,count,recipeKey,skipRecipe} of units){if(stocks.has(key))add(key,'item',count*1000);if(skipRecipe)continue;if((row.source==='cake_builder'||key===null)&&!mapped.has(recipeKey))throw new Error('Missing whole configuration recipe');for(const l of mapped.get(recipeKey)||mapped.get(key)||[])add(l.ingredientId,'ingredient',l.quantityMilli*count,l.yieldCount);}for(const line of modifierLines)add(line.ingredientId,'ingredient',line.quantityMilli);lines=[...totals.values()].map(line=>{
      const s=stocks.get(line.id);
      const versions=recipes.results.filter(r=>units.some(u=>(u.recipeKey===r.item_id||u.key===r.item_id)&&!u.skipRecipe)&&mapped.get(r.item_id).some(l=>l.ingredientId===line.id)).map(r=>[r.item_id,r.version]);
      return {...line,recipeVersions:versions,stockVersion:s.version,purchaseMilli:s.purchase_milli,purchaseCents:s.purchase_cents};
    });}
    catch{state='unmapped';reason='Inventory mapping is incomplete or exceeds the supported quantity. Review stock manually.';}
    if(state==='planned'&&!lines.length){state='unmapped';reason='No stock assignments at approval.';}
  }
  return env.DB.prepare('INSERT INTO tpj_paid_inventory(offer_id,request_id,lines_json,state,reason,updated_at) VALUES(?,?,?,?,?,?)').bind(offerId,row.id,JSON.stringify(lines),state,reason,created);
}
async function tpjApplyPaidInventory(env,offerId,paidAt) {
  const db=env.DB,now=new Date().toISOString();
  let day;
  // Reconciliation may be called again after a shortage; no additional payment is created.
  try{
    const settlement=await db.prepare("SELECT MAX(paid_at) AS settled FROM tpj_payment_intents WHERE offer_id=? AND status='PAID'").bind(offerId).first();
    day=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(settlement?.settled||paidAt));
    await db.prepare("UPDATE tpj_paid_inventory SET state='pending',paid_date=?,updated_at=? WHERE offer_id=? AND state='planned' AND EXISTS(SELECT 1 FROM tpj_inventory_fully_paid WHERE offer_id=?)").bind(day,now,offerId,offerId).run();
    await db.prepare("UPDATE tpj_paid_inventory SET paid_date=?,updated_at=? WHERE offer_id=? AND state='unmapped' AND EXISTS(SELECT 1 FROM tpj_inventory_fully_paid WHERE offer_id=?)").bind(day,now,offerId,offerId).run();
    await db.prepare("UPDATE tpj_paid_inventory SET state='applied',reason='',paid_date=?,updated_at=? WHERE offer_id=? AND state IN ('pending','blocked')").bind(day,now,offerId).run();
  }catch(err){
    // An inventory fault never reverses a confirmed payment. Leave a durable review record.
    try{await db.prepare("UPDATE tpj_paid_inventory SET state='blocked',reason=?,paid_date=COALESCE(?,paid_date),updated_at=? WHERE offer_id=? AND state IN ('pending','blocked')").bind(/Inventory payment no longer eligible/.test(String(err))?'Payment or order requires review.':'Stock is insufficient, mapping is invalid, or inventory could not be updated. Review counts and reconcile payment again.',day||null,now,offerId).run();}catch{ /* pending remains available for reconciliation */ }
  }
}

async function tpjModifiers(request,env) {
  await tpjAdmin(request,env);
  const db=env.DB;
  const state=await TPJBusiness.load(env);
  const targets=TPJ_M.withCatalog(TPJBusiness.catalog(state)).availabilityTargets().filter(([k])=>/^(product:|custom:|treat:)/.test(k)&&!state.config.removed?.includes(k)&&!state.config.deletedItems?.includes(k));
  const saved=await db.prepare('SELECT version,groups_json FROM tpj_modifier_config WHERE id=1').first();
  const groups=saved?JSON.parse(saved.groups_json):[],version=saved?.version||0;
  const builder=await tpjBuilderPrices(env);
  for(const p of builder.products)if((p.catalogState??'active')==='active')targets.push(['builder:'+p.id,p.name]);
  for(const o of builder.options)if(/^data-(extra|product)-name:/.test(o.id))targets.push(['builder-addon:'+o.id,o.label+' (Cake Builder add-on)']);
  const sources=Object.fromEntries(targets.map(([k])=>[k,(k.startsWith('builder:')||k.startsWith('builder-addon:'))?'Cake Builder':k.startsWith('custom:')?({seasonal:'Seasonal Items',sale:'Sale Items'}[state.config.customProducts[k.slice(7)]?.channel]||'Menu'):'Menu']));
  const catalog=TPJBusiness.catalog(state),model=ownerCatalogModel(catalog),today=TPJ_M.dateKey(),observedAt=new Date().toISOString();
  const within=rule=>!rule?.preorder||(rule.preorder.start<=today&&rule.preorder.end>=today);
  const liveTargets=next=>[
    ...Object.keys(tpjPublicModifiers(state,catalog,next)).filter(id=>within(catalog.customProducts[id])).map(id=>'custom:'+id),
    ...Object.keys(tpjConfigurableModifiers(state,catalog,next)).filter(k=>within(state.config.productRules?.[k])),
    ...Object.keys(tpjBuilderModifierProjection(builder.products,next)).map(id=>'builder:'+id),
    ...Object.keys(tpjBuilderAddonProjection(builder.products,builder.options,next))
  ];
  // Offers inherit the assigned underlying items. Report the saved placement and its
  // ordering state separately; a draft or unavailable flavor is not a live selector.
  const {results:saleRows}=await db.prepare(`SELECT s.*,COALESCE(SUM(c.packs),0) AS requested_packs FROM tpj_menu_sales s LEFT JOIN tpj_menu_sale_claims c ON c.sale_id=s.id WHERE s.campaign_id IS NULL AND s.archived_at IS NULL GROUP BY s.id`).all();
  const {results:campaignRows}=await db.prepare(`SELECT p.*,COALESCE(SUM(c.packs),0) AS requested_packs FROM tpj_menu_campaigns p LEFT JOIN tpj_menu_sales s ON s.campaign_id=p.id LEFT JOIN tpj_menu_sale_claims c ON c.sale_id=s.id WHERE p.archived_at IS NULL GROUP BY p.id`).all();
  const activeOffers=await tpjActiveMenuSales(env,TPJBusiness.catalog(state),state.config.disabled);
  const activeIds=new Set(activeOffers.map(o=>o.id));
  const {results:children}=await db.prepare('SELECT id,campaign_id,category FROM tpj_menu_sales WHERE campaign_id IS NOT NULL AND closed_at IS NULL').all();
  const activeCampaignGroups=new Set(children.filter(r=>activeIds.has(r.id)).map(r=>r.campaign_id+':'+r.category));
  const offerState=(r,group,baseLive,campaign=false)=>r.closed_at||r.state==='closed'||r.ends_at<=observedAt?'Ended':r.state==='draft'?'Draft':r.starts_at>observedAt?'Scheduled':!baseLive?'Not customer-selectable':r.pack_limit!=null&&r.requested_packs>=r.pack_limit?'Sold Out':(campaign?activeCampaignGroups.has(r.id+':'+group):activeIds.has(r.id))?'Active':'Not customer-selectable';
  const invoiceCatalog=await tpjInvoiceCatalogChoices(env),invoiceKeys=new Set([...invoiceCatalog.items.map(x=>x.key),...invoiceCatalog.configurableKeys]);
  function placements(next){
    const live=new Set(liveTargets(next)),result=Object.create(null);
    for(const key of new Set(next.flatMap(g=>g.items))){
      const [kind,group,variant]=key.split(':'),baseLive=live.has(key);
      const list=[{source:sources[key]||'Unavailable catalog item',state:baseLive?'Customer-selectable':'Not customer-selectable'}];
      if(invoiceKeys.has(key))list.push({source:'Invoices',state:'Available in owner invoice picker'});
      if(kind==='product'||kind==='custom'){
        const packGroup=kind==='custom'?key:group==='cakes'&&model.halfName(variant)?'half':group;
        for(const r of saleRows.filter(x=>x.category===packGroup))list.push({source:'Sale Items',id:r.id,name:r.offer_name||((tpjSalePriceGroup(catalog,packGroup)?.name||packGroup)+' · '+r.pack_size),state:offerState(r,packGroup,baseLive)});
        for(const r of campaignRows){let variants;try{variants=JSON.parse(r.variants);}catch{continue;}if(Array.isArray(variants)&&variants.some(v=>typeof v==='string'&&v.slice(0,v.lastIndexOf(':'))===packGroup))list.push({source:'Seasonal Items',id:r.id,name:r.name,state:offerState(r,packGroup,baseLive,true)});}
      }
      result[key]=list;
    }
    return result;
  }
  if(request.method==='GET')return tpjJSON({ok:true,version,groups,targets,sources,liveTargets:liveTargets(groups),placements:placements(groups)});
  if(request.method!=='PUT')throw tpjError('Method not allowed.',405);
  const body=await tpjReadJSON(request,150000);
  if(body.version!==version)throw tpjError('Modifiers changed. Reload before saving.',409);
  if(!Array.isArray(body.groups)||body.groups.length>50)throw tpjError('Use up to 50 reusable modifiers.');
  const text=(value,max,required=false)=>{if(typeof value!=='string'||value.trim().length>max||(required&&!value.trim()))throw tpjError('Check the modifier name, details and options.');return value.trim();};
  const inventoryStock=body.groups.some(g=>g?.inventory!==undefined)?new Map((await db.prepare("SELECT id,kind,unit FROM tpj_inventory_stock WHERE kind='ingredient'").all()).results.map(x=>[x.id,x])):new Map();
  const allowed=new Set(targets.map(([key])=>key)),ids=new Set(),names=new Set(),next=[];
  for(const g of body.groups){
    if(!g||typeof g.id!=='string'||!/^[a-f0-9-]{36}$/.test(g.id)||ids.has(g.id))throw tpjError('Invalid or duplicate modifier identifier.');
    const name=text(g.name,100,true),details=text(g.details??'',500),normalized=name.toLowerCase();
    if(names.has(normalized))throw tpjError('Use distinct modifier names.');
    names.add(normalized);ids.add(g.id);
    if(!Array.isArray(g.options)||g.options.length<1||g.options.length>30)throw tpjError('Enter between 1 and 30 options.');
    const options=g.options.map(v=>text(v,100,true));
    if(new Set(options.map(v=>v.toLowerCase())).size!==options.length)throw tpjError('Use distinct options within a modifier.');
    const previous=groups.find(x=>x.id===g.id);
    const prices=g.prices??previous?.prices??{};
    if(!prices||typeof prices!=='object'||Array.isArray(prices)||Object.entries(prices).some(([k,v])=>!options.includes(k)||!Number.isSafeInteger(v)||v<0||v>5000000))throw tpjError('Enter a valid option price in cents.');
    const prior=new Set(previous?.items||[]);
    if(!Array.isArray(g.items)||g.items.length>500||new Set(g.items).size!==g.items.length||g.items.some(k=>typeof k!=='string'||(!allowed.has(k)&&!prior.has(k))))throw tpjError('Select valid catalog items.');
    let inventory;
    if(g.inventory!==undefined){if(!g.inventory||typeof g.inventory!=='object'||Array.isArray(g.inventory)||Object.keys(g.inventory).some(target=>!g.items.includes(target)))throw tpjError('Choose valid assigned items for modifier inventory.');inventory={};for(const [target,byOption] of Object.entries(g.inventory)){if(!byOption||typeof byOption!=='object'||Array.isArray(byOption)||Object.keys(byOption).some(option=>!options.includes(option)))throw tpjError('Choose valid inventory handling for each modifier option.');inventory[target]=Object.create(null);for(const [option,rows] of Object.entries(byOption)){if(!Array.isArray(rows)||rows.length>100)throw tpjError('Use up to 100 ingredient records per modifier option.');const seen=new Set();inventory[target][option]=rows.map(line=>{const item=inventoryStock.get(line?.ingredientId),quantityMilli=line?.quantityMilli;if(!item||seen.has(item.id)||!Number.isSafeInteger(quantityMilli)||quantityMilli<1||quantityMilli>1000000000||(item.unit==='Count'&&quantityMilli%1000!==0))throw tpjError('Choose distinct existing ingredients and valid quantities using their listed units.');seen.add(item.id);return {ingredientId:item.id,quantityMilli};});}}}
    let disclosures;
    if(g.disclosures!==undefined){
      if(!g.disclosures||typeof g.disclosures!=='object'||Array.isArray(g.disclosures)||Object.keys(g.disclosures).some(target=>!g.items.includes(target)))throw tpjError('Choose valid assigned items for modifier disclosures.');
      disclosures=Object.create(null);
      for(const [target,byOption] of Object.entries(g.disclosures)){
        if(!byOption||typeof byOption!=='object'||Array.isArray(byOption)||Object.keys(byOption).some(option=>!options.includes(option)))throw tpjError('Choose valid modifier options for disclosure review.');
        disclosures[target]=Object.create(null);
        for(const [option,profile] of Object.entries(byOption)){
          if(!profile||!Array.isArray(profile.contains)||profile.contains.some(a=>!TPJBusiness.allergens.includes(a))||typeof profile.reviewed!=='boolean'||typeof profile.refrigerated!=='boolean')throw tpjError('Review the modifier allergens and storage requirements.');
          disclosures[target][option]={contains:[...new Set(profile.contains)],additionalInfo:text(profile.additionalInfo??'',500),reviewed:profile.reviewed,refrigerated:profile.refrigerated};
        }
      }
    }
    if(g.required!==undefined&&typeof g.required!=='boolean')throw tpjError('Choose whether this modifier group is required.');
    next.push({id:g.id,name,details,required:g.required===true,options,...(Object.keys(prices).length?{prices}:{}),items:g.items,...(inventory?{inventory}:{}),...(disclosures?{disclosures}:{})});
  }
  const now=new Date().toISOString();
  const result=version===0?await db.prepare('INSERT INTO tpj_modifier_config(id,version,groups_json,updated_at) VALUES(1,1,?,?) ON CONFLICT(id) DO NOTHING').bind(JSON.stringify(next),now).run():await db.prepare('UPDATE tpj_modifier_config SET groups_json=?,version=version+1,updated_at=? WHERE id=1 AND version=?').bind(JSON.stringify(next),now,version).run();
  if(!result.meta.changes)throw tpjError('Modifiers changed. Reload before saving.',409);
  return tpjJSON({ok:true,version:version+1,groups:next,targets,sources,liveTargets:liveTargets(next),placements:placements(next)});
}

async function tpjInventory(request,env) {
  await tpjAdmin(request,env);
  const db=env.DB;
  const isDay=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const targets=async()=>(await tpjInventoryTargets(env)).targets;
  if(request.method==='GET') {
    const params=new URL(request.url).searchParams;
    const prefs=await db.prepare("SELECT value_json FROM tpj_settings WHERE key='owner-commerce-meta-v1'").first();
    const types=prefs?JSON.parse(prefs.value_json).stock:{};
    const classify=s=>({...s,stockType:types?.[s.id]?.kind??(s.kind==='item'?'item':s.cost_class||'ingredient')});
    if(params.get('view')==='mapping'){
      const {results:stock}=await db.prepare('SELECT id,kind,name,unit,cost_class FROM tpj_inventory_stock ORDER BY kind,name COLLATE NOCASE,id').all();
      return tpjJSON({ok:true,stock:stock.map(classify)});
    }
    if(params.has('item')){
      const id=params.get('item'),target=(await targets()).find(([k])=>k===id);
      if(!target)throw tpjError('Select an existing catalog item.',404);
      const stock=await db.prepare("SELECT id,quantity_milli,version FROM tpj_inventory_stock WHERE id=? AND kind='item'").bind(id).first();
      return tpjJSON({ok:true,stock:stock||null,today});
    }
    const from=params.get('from')||today.slice(0,8)+'01',through=params.get('through')||today;
    if(!isDay(from)||!isDay(through)||from>through||Date.parse(through)-Date.parse(from)>366*86400000)throw tpjError('Select a valid period of up to 367 days.');
    const group=params.get('group')||'period';
    const groupSQL={period:"''",day:'m.work_date',week:"date(m.work_date,'-' || ((CAST(strftime('%w',m.work_date) AS INTEGER)+6)%7) || ' days')",month:"substr(m.work_date,1,7)",order:"m.order_ref"};
    if(!Object.hasOwn(groupSQL,group))throw tpjError('Choose a valid usage grouping.');
    const bucket=groupSQL[group];
    const [stock,movements,summary,recipes,automatic,supplierHistory]=await db.batch([
      db.prepare('SELECT * FROM tpj_inventory_stock ORDER BY kind,name COLLATE NOCASE,id'),
      db.prepare('SELECT m.*,s.name,s.unit,s.kind AS stock_kind FROM tpj_inventory_movements m JOIN tpj_inventory_stock s ON s.id=m.stock_id WHERE work_date BETWEEN ? AND ? ORDER BY work_date DESC,m.created_at DESC,m.id LIMIT 501').bind(from,through),
      db.prepare(`SELECT ${bucket} AS bucket,m.stock_id,s.name,s.unit,SUM(-m.delta_milli) AS used_milli,SUM(m.cost_cents) AS known_cost_cents,SUM(CASE WHEN m.cost_cents IS NULL THEN 1 ELSE 0 END) AS missing_cost_entries FROM tpj_inventory_movements m JOIN tpj_inventory_stock s ON s.id=m.stock_id WHERE m.kind='usage' AND s.kind='ingredient' AND m.work_date BETWEEN ? AND ? GROUP BY bucket,m.stock_id,s.name,s.unit ORDER BY bucket,s.name`).bind(from,through),
      db.prepare("SELECT * FROM tpj_inventory_recipes ORDER BY item_id"),
      db.prepare("SELECT p.offer_id,p.request_id,p.state,p.reason,p.paid_date,p.updated_at,EXISTS(SELECT 1 FROM tpj_paid_inventory_review_eligible e WHERE e.offer_id=p.offer_id) AS can_review,(SELECT COUNT(*) FROM tpj_paid_inventory_reviews v WHERE v.offer_id=p.offer_id) AS review_count FROM tpj_paid_inventory p JOIN tpj_offers o ON o.id=p.offer_id WHERE o.environment=? AND (p.paid_date BETWEEN ? AND ? OR (p.paid_date IS NOT NULL AND p.state IN('unmapped','blocked','pending'))) ORDER BY p.paid_date DESC,p.offer_id LIMIT 501").bind(tpjOwnerEnv(env),from,through),
      db.prepare(`SELECT h.*,s.name,s.unit FROM tpj_inventory_supplier_history h JOIN tpj_inventory_stock s ON s.id=h.stock_id WHERE h.work_date BETWEEN ? AND ? ORDER BY h.work_date DESC,h.created_at DESC,h.id LIMIT 501`).bind(from,through)
    ]);
    const start=new Date(TPJWorkflow.plan.localMS(from)).toISOString(),end=new Date(TPJWorkflow.plan.localMS(TPJWorkflow.plan.shiftDay(through,1))).toISOString();
    const refunds=await db.prepare(`SELECT p.offer_id,p.request_id,t.refund_cents,t.refund_at,EXISTS(SELECT 1 FROM tpj_inventory_refund_reviews v WHERE v.offer_id=p.offer_id AND v.refund_cents=t.refund_cents) AS reviewed,
      (SELECT json_group_array(json_object('id',m.stock_id,'name',s.name,'unit',s.unit,'deducted_milli',-m.delta_milli,'restored_milli',COALESCE((SELECT SUM(x.delta_milli) FROM tpj_inventory_movements x JOIN tpj_inventory_refund_reviews v ON x.id='refund-stock:'||v.id||':'||x.stock_id WHERE v.offer_id=p.offer_id AND x.stock_id=m.stock_id),0))) FROM tpj_inventory_movements m JOIN tpj_inventory_stock s ON s.id=m.stock_id WHERE m.id='paid:'||p.offer_id||':'||m.stock_id) AS lines_json
      FROM tpj_paid_inventory p JOIN tpj_owner_reversals t ON t.offer_id=p.offer_id JOIN tpj_offers o ON o.id=p.offer_id WHERE p.state='applied' AND o.environment=? AND julianday(t.refund_at)>=julianday(?) AND julianday(t.refund_at)<julianday(?) ORDER BY t.refund_at DESC LIMIT 501`).bind(String(env.SQUARE_ENVIRONMENT||'production').trim().toLowerCase(),start,end).all();
    for(const r of refunds.results){r.lines=JSON.parse(r.lines_json||'[]');delete r.lines_json;}
    const invoicePlans=await db.prepare(`SELECT p.invoice_id,p.state,p.reason,p.paid_date,p.confirmed_at,i.refunded_cents AS refund_cents,i.canceled_at,i.balance,EXISTS(SELECT 1 FROM tpj_invoice_inventory_returns r WHERE r.invoice_id=p.invoice_id AND r.refund_cents=i.refunded_cents) AS reviewed FROM tpj_invoice_inventory_plans p JOIN tpj_independent_invoice_balances i ON i.id=p.invoice_id AND i.environment=p.environment WHERE p.environment=? AND (p.paid_date BETWEEN ? AND ? OR (p.state<>'applied' AND p.confirmed_at>=? AND p.confirmed_at<?) OR (p.state='applied' AND i.refunded_cents>0 AND NOT EXISTS(SELECT 1 FROM tpj_invoice_inventory_returns r WHERE r.invoice_id=p.invoice_id AND r.refund_cents=i.refunded_cents))) ORDER BY COALESCE(p.paid_date,p.confirmed_at) DESC,p.invoice_id LIMIT 501`).bind(tpjOwnerEnv(env),from,through,start,end).all();
    return tpjJSON({ok:true,stock:stock.results.map(classify),...await tpjInventoryTargets(env),movements:movements.results.slice(0,500),more:movements.results.length>500,summary:summary.results,recipes:recipes.results.map(r=>({...r,lines:JSON.parse(r.lines_json),lines_json:undefined})),automatic:automatic.results.slice(0,500),automaticMore:automatic.results.length>500,supplierHistory:supplierHistory.results.slice(0,500),refunds:refunds.results.slice(0,500),refundsMore:refunds.results.length>500,invoicePlans:invoicePlans.results.slice(0,500),invoicePlansMore:invoicePlans.results.length>500,from,through,group});
  }
  if(request.method!=='POST')throw tpjError('Method not allowed.',405);
  const b=await tpjReadJSON(request,12000), now=new Date().toISOString();
  const text=(v,max)=>{if(typeof v!=='string'||v.trim().length>max)throw tpjError('Check the text fields.');return v.trim();};
  const integer=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
  const uuid=v=>typeof v==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(v);
  const id=text(b.id,200);
  if(b.action==='supplier-history'){
    const stock=await db.prepare('SELECT id,name FROM tpj_inventory_stock WHERE id=?').bind(id).first();
    if(!stock||!uuid(b.movementId)||typeof b.supplier!=='string'||b.supplier.trim().length>200||!integer(b.purchaseMilli,1,1000000000)||!integer(b.purchaseCents,0,100000000)||!isDay(b.date)||b.date>today)throw tpjError('Enter a valid supplier purchase record.');
    const prior=await db.prepare('SELECT * FROM tpj_inventory_supplier_history WHERE id=?').bind(b.movementId).first();
    const supplier=b.supplier.trim(),reference=text(b.reference??'',200),note=text(b.note??'',500);
    if(prior){
      if(prior.stock_id===id&&prior.supplier===supplier&&prior.purchase_milli===b.purchaseMilli&&prior.purchase_cents===b.purchaseCents&&prior.reference===reference&&prior.note===note&&prior.work_date===b.date)return tpjJSON({ok:true});
      throw tpjError('This supplier history reference is already used.',409);
    }
    await db.prepare('INSERT INTO tpj_inventory_supplier_history(id,stock_id,supplier,purchase_milli,purchase_cents,reference,note,work_date,created_at) VALUES(?,?,?,?,?,?,?,?,?)')
      .bind(b.movementId,id,supplier,b.purchaseMilli,b.purchaseCents,reference,note,b.date,now).run();
    return tpjJSON({ok:true});
  }
  if(b.action==='paid-plan-review'){
    const offerId=text(b.offerId,200),note=text(b.note,500),expected=text(b.expectedUpdatedAt,80),environment=tpjOwnerEnv(env);
    if(environment!=='production')throw tpjError('Inventory review is unavailable in this environment.',403);
    if(!uuid(id)||note.length<3||b.acknowledged!==true||!expected||!Array.isArray(b.lines)||b.lines.length<1||b.lines.length>100)throw tpjError('Confirm the full stock usage and a reason.');
    const stock=new Map((await db.prepare('SELECT id,kind,unit FROM tpj_inventory_stock').all()).results.map(x=>[x.id,x])),seen=new Set(),lines=[];
    for(const l of b.lines){const st=stock.get(l?.id);if(!st||seen.has(st.id)||!integer(l.quantityMilli,1,1000000000)||st.unit==='Count'&&l.quantityMilli%1000!==0)throw tpjError('Choose distinct stock records and valid quantities.');seen.add(st.id);lines.push({id:st.id,kind:st.kind,quantityMilli:l.quantityMilli});}
    lines.sort((a,b)=>a.id.localeCompare(b.id));const json=JSON.stringify(lines),prior=await db.prepare('SELECT * FROM tpj_paid_inventory_reviews WHERE id=?').bind(id).first();
    if(prior){if(prior.offer_id!==offerId||prior.environment!==environment||prior.lines_json!==json||prior.reason!==note||prior.expected_updated_at!==expected)throw tpjError('Review reference already used.',409);}
    else{const p=await db.prepare('SELECT * FROM tpj_paid_inventory_review_eligible WHERE offer_id=? AND environment=?').bind(offerId,environment).first();if(!p||p.updated_at!==expected)throw tpjError('Order or payment review changed. Reload before saving.',409);
      try{await db.prepare('INSERT INTO tpj_paid_inventory_reviews(id,offer_id,environment,expected_updated_at,old_state,old_lines_json,lines_json,reason,created_at) VALUES(?,?,?,?,?,?,?,?,?)').bind(id,offerId,environment,expected,p.state,p.lines_json,json,note,now).run();}catch{throw tpjError('Order or stock review changed. Reload before saving.',409);}}
    await tpjApplyPaidInventory(env,offerId,now);const plan=await db.prepare('SELECT state,reason,paid_date FROM tpj_paid_inventory WHERE offer_id=?').bind(offerId).first();return tpjJSON({ok:true,plan});
  }
  if(b.action==='refund-review'||b.action==='cancel-review'){
    const note=text(b.note,500),offerId=text(b.offerId,200);
    if(!uuid(id)||!note||!(b.action==='cancel-review'?b.refundCents===0:integer(b.refundCents,1,1000000000))||!isDay(b.date)||b.date>today||!Array.isArray(b.lines)||b.lines.length>500)throw tpjError('Enter a valid refund review and explanation.');
    const seen=new Set(),lines=[];
    for(const l of b.lines){const key=text(l.id,200);if(!key||seen.has(key)||!integer(l.quantityMilli,1,1000000000))throw tpjError('Enter distinct stock records and positive quantities.');seen.add(key);lines.push({id:key,quantityMilli:l.quantityMilli});}
    if(!await db.prepare('SELECT id FROM tpj_offers WHERE id=? AND environment=?').bind(offerId,String(env.SQUARE_ENVIRONMENT||'production').trim().toLowerCase()).first())throw tpjError('Order not found.',404);
    const json=JSON.stringify(lines), prior=await db.prepare('SELECT * FROM tpj_inventory_refund_reviews WHERE id=?').bind(id).first();
    if(prior){if(prior.offer_id===offerId&&prior.refund_cents===b.refundCents&&prior.lines_json===json&&prior.note===note&&prior.work_date===b.date)return tpjJSON({ok:true});throw tpjError('Review reference already used.',409);}
    try{await db.prepare('INSERT INTO tpj_inventory_refund_reviews(id,offer_id,refund_cents,lines_json,note,work_date,created_at) VALUES(?,?,?,?,?,?,?)').bind(id,offerId,b.refundCents,json,note,b.date,now).run();}catch(e){throw tpjError('Refund review or stock changed. Reload and verify quantities.',409);}
    return tpjJSON({ok:true});
  }
  if(b.action==='item-count'){
    const target=(await targets()).find(([k])=>k===id);
    if(!target||!uuid(b.movementId)||!integer(b.version,0,1000000000)||!integer(b.quantityMilli,0,1000000000)||b.quantityMilli%1000!==0||!isDay(b.date)||b.date>today)throw tpjError('Select an existing catalog item and a valid whole-number count and date.');
    if(b.version===0){
      const existing=await db.prepare('SELECT * FROM tpj_inventory_movements WHERE id=?').bind(b.movementId).first();
      if(existing){if(existing.stock_id===id&&existing.expected_version===1&&existing.kind==='count'&&existing.delta_milli===b.quantityMilli&&existing.after_milli===b.quantityMilli&&existing.work_date===b.date&&existing.note==='Initial item count')return tpjJSON({ok:true});throw tpjError('This inventory entry identifier is already used.',409);}
      // Initial stock and its audit movement commit together. A concurrent creator must reload.
      try{await db.batch([
        db.prepare("INSERT INTO tpj_inventory_stock(id,kind,name,unit,created_at) VALUES (?,'item',?,'Count',?)").bind(id,target[1],now),
        db.prepare("INSERT INTO tpj_inventory_movements(id,stock_id,expected_version,kind,delta_milli,after_milli,cost_cents,order_ref,note,work_date,created_at) VALUES (?,?,1,'count',?,?,NULL,'','Initial item count',?,?)").bind(b.movementId,id,b.quantityMilli,b.quantityMilli,b.date,now)
      ]);}catch(e){if(await db.prepare('SELECT id FROM tpj_inventory_stock WHERE id=?').bind(id).first())throw tpjError('Inventory changed. Reload before saving.',409);throw e;}
      return tpjJSON({ok:true});
    }
    b.action='count';b.orderRef='';b.note='';
  }
  if(b.action==='track-item'){
    const target=(await targets()).find(([k])=>k===id);if(!target)throw tpjError('Select an existing catalog item.');
    await db.prepare("INSERT INTO tpj_inventory_stock(id,kind,name,unit,created_at) VALUES (?,'item',?,'Count',?) ON CONFLICT(id) DO NOTHING").bind(id,target[1],now).run();
  }else if(b.action==='recipe'){
    const target=(await tpjInventoryTargets(env)).recipeTargets.find(([k])=>k===id);
    if(!target||!integer(b.version,0,1000000000)||!Array.isArray(b.lines)||b.lines.length>50)throw tpjError('Select an existing catalog item and up to 50 ingredients.');
    const ingredients=new Map((await db.prepare("SELECT id,unit FROM tpj_inventory_stock WHERE kind='ingredient'").all()).results.map(r=>[r.id,r.unit]));
    const seen=new Set(),lines=[];
    for(const line of b.lines){
      const unit=ingredients.get(line?.ingredientId);
      if(!unit||seen.has(line.ingredientId)||!integer(line.quantityMilli,1,1000000000)||(unit==='Count'&&line.quantityMilli%1000!==0))throw tpjError('Choose distinct ingredients and valid quantities in their recorded units.');
      if(line.yieldCount!==undefined&&!integer(line.yieldCount,1,10000))throw tpjError('Check the recipe batch yield.');
      seen.add(line.ingredientId);lines.push({ingredientId:line.ingredientId,quantityMilli:line.quantityMilli,...(line.yieldCount>1?{yieldCount:line.yieldCount}:{})});
    }
    const result=b.version===0?await db.prepare('INSERT INTO tpj_inventory_recipes(item_id,lines_json,updated_at) VALUES (?,?,?) ON CONFLICT(item_id) DO NOTHING').bind(id,JSON.stringify(lines),now).run():await db.prepare('UPDATE tpj_inventory_recipes SET lines_json=?,version=version+1,updated_at=? WHERE item_id=? AND version=?').bind(JSON.stringify(lines),now,id,b.version).run();
    if(!result.meta.changes)throw tpjError('Recipe changed. Reload before saving.',409);
  }else if(b.action==='ingredient'){
    const name=text(b.name,120),unit=b.unit,costClass=b.costClass??null;
    if(costClass!==null&&! ['ingredient','packaging'].includes(costClass))throw tpjError('Choose an ingredient or packaging cost class.');
    if(!uuid(id)||!name||!['Count','Oz','Pound'].includes(unit)||!integer(b.purchaseMilli,1,1000000000)||(unit==='Count'&&b.purchaseMilli%1000!==0)||(b.purchaseCents!==null&&!integer(b.purchaseCents,0,100000000))||!integer(b.version,0,1000000000))throw tpjError('Enter a valid ingredient, purchase quantity, unit and cost.');
    if(b.version===0 && b.stockType!==undefined){
      const kind=b.stockType,initial=b.initialMilli??0;
      if(!['ingredient','packaging','item','supply'].includes(kind)||!integer(initial,0,1000000000)||unit==='Count'&&initial%1000||typeof b.category!=='string'||typeof b.supplier!=='string'||b.category.length>100||b.supplier.length>200)throw tpjError('Check type, category, supplier and initial count.');
      const info=JSON.stringify({kind,category:b.category.trim(),supplier:b.supplier.trim(),targetMilli:null,reorderMilli:null});
      const statements=[
        db.prepare("INSERT INTO tpj_inventory_stock(id,kind,name,unit,purchase_milli,purchase_cents,created_at,cost_class) SELECT ?,'ingredient',?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM tpj_inventory_stock WHERE lower(trim(name))=lower(?) AND kind='ingredient')").bind(id,name,unit,b.purchaseMilli,b.purchaseCents,now,kind==='packaging'?'packaging':'ingredient',name),
        db.prepare(`INSERT INTO tpj_settings(key,value_json,updated_at)
          SELECT 'owner-commerce-meta-v1',json_object('version',1,'folders',json_array(),'stock',json_object(?,json(?))),? WHERE changes()=1
          ON CONFLICT(key) DO UPDATE SET value_json=json_set(value_json,'$.version',json_extract(value_json,'$.version')+1,?,json(?)),updated_at=excluded.updated_at`).bind(id,info,now,'$.stock.'+id,info)
      ];
      if(initial)statements.push(db.prepare(`INSERT INTO tpj_inventory_movements(id,stock_id,expected_version,kind,delta_milli,after_milli,cost_cents,order_ref,note,work_date,created_at)
        SELECT ?,?,1,'count',?,?,NULL,'','Opening balance',?,? WHERE changes()=1`).bind(crypto.randomUUID(),id,initial,initial,today,now));
      const [created]=await db.batch(statements);
      if(!created.meta.changes)throw tpjError('Stock name already exists. Select the existing record.',409);
      return tpjJSON({ok:true,id});
    }
    const result=b.version===0?await db.prepare("INSERT INTO tpj_inventory_stock(id,kind,name,unit,purchase_milli,purchase_cents,created_at,cost_class) VALUES (?,'ingredient',?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING").bind(id,name,unit,b.purchaseMilli,b.purchaseCents,now,costClass||'ingredient').run():await db.prepare("UPDATE tpj_inventory_stock SET name=?,purchase_milli=?,purchase_cents=?,cost_class=COALESCE(?,cost_class),version=version+1 WHERE id=? AND kind='ingredient' AND unit=? AND version=? AND (? IS NULL OR cost_class=? OR NOT EXISTS(SELECT 1 FROM tpj_inventory_movements WHERE stock_id=? AND kind='usage'))").bind(name,b.purchaseMilli,b.purchaseCents,costClass,id,unit,b.version,costClass,costClass,id).run();
    if(!result.meta.changes)throw tpjError('Stock changed, or recorded usage prevents changing its cost class or unit. Reload the inventory.',409);
  }else if(['count','usage','waste'].includes(b.action)){
    const waste=b.action==='waste';
    if(waste){
      if(typeof b.note!=='string'||!b.note.trim()||b.note.length>493||b.orderRef)throw tpjError('Explain the waste without an order reference.');
      b.note='Waste: '+b.note.trim();b.action='usage';
    }
    const movementId=b.movementId,order=text(b.orderRef??'',100),note=text(b.note??'',500),date=b.date;
    if(!uuid(movementId)||!integer(b.version,1,1000000000)||!integer(b.quantityMilli,b.action==='usage'?1:0,1000000000)||!isDay(date)||date>today)throw tpjError('Enter a valid quantity and date.');
    const existing=await db.prepare('SELECT * FROM tpj_inventory_movements WHERE id=?').bind(movementId).first();
    if(existing){if(existing.stock_id===id&&existing.expected_version===b.version&&existing.kind===b.action&&existing.work_date===date&&existing.order_ref===order&&existing.note===note&&(b.action==='count'?existing.after_milli===b.quantityMilli:existing.delta_milli===-b.quantityMilli))return tpjJSON({ok:true});throw tpjError('This inventory entry identifier is already used.',409);}
    const current=await db.prepare('SELECT * FROM tpj_inventory_stock WHERE id=?').bind(id).first();
    if(!current)throw tpjError('Inventory record not found.',404);
    if(current.version!==b.version)throw tpjError('Inventory changed. Reload before saving.',409);
    const stockPrefs=await db.prepare("SELECT value_json FROM tpj_settings WHERE key='owner-commerce-meta-v1'").first();
    if((current.kind==='item'||(stockPrefs&&JSON.parse(stockPrefs.value_json).stock?.[id]?.kind==='item'))&&b.quantityMilli%1000!==0)throw tpjError('Finished products must be counted in whole units.');
    if(b.action==='usage'&&!waste&&current.kind!=='ingredient')throw tpjError('Usage entries are for ingredients.');
    const after=b.action==='count'?b.quantityMilli:current.quantity_milli-b.quantityMilli;
    if(after<0)throw tpjError('Usage exceeds recorded stock. Correct the inventory count first.',409);
    const cost=b.action==='usage'&&current.purchase_cents!==null?Number((BigInt(b.quantityMilli)*BigInt(current.purchase_cents)*2n+BigInt(current.purchase_milli))/(BigInt(current.purchase_milli)*2n)):null;
    if(cost!==null&&!Number.isSafeInteger(cost))throw tpjError('Usage cost exceeds the supported range.');
    const result=await db.prepare(`INSERT INTO tpj_inventory_movements(id,stock_id,expected_version,kind,delta_milli,after_milli,cost_cents,order_ref,note,work_date,created_at)
      SELECT ?,id,version,?, ?,?,?,?,?,?,? FROM tpj_inventory_stock WHERE id=? AND version=? ON CONFLICT(id) DO NOTHING`).bind(movementId,b.action,after-current.quantity_milli,after,cost,order,note,date,now,id,b.version).run();
    if(!result.meta.changes)throw tpjError('Inventory changed. Reload before saving.',409);
  }else throw tpjError('Choose an inventory action.');
  return tpjJSON({ok:true});
}

async function tpjDirectCostReport(request,env){
 await tpjAdmin(request,env);if(request.method!=='GET')throw tpjError('Method not allowed.',405);
 const q=new URL(request.url).searchParams,today=TPJWorkflow.plan.day(),from=q.get('from')||today.slice(0,7)+'-01',to=q.get('to')||today,group=q.get('group')||'order',offset=Number(q.get('offset')||0),environment=tpjOwnerEnv(env),db=env.DB;
 const valid=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+'T00:00:00Z'))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
 if(!valid(from)||!valid(to)||from>to||Date.parse(to)-Date.parse(from)>365*86400000||!['order','day','week','product'].includes(group)||!Number.isSafeInteger(offset)||offset<0||offset>1000000)throw tpjError('Choose a valid direct-cost reporting period and grouping.',422);
 const shift=TPJWorkflow.plan.shiftDay,utc=d=>new Date(TPJWorkflow.plan.localMS(d,'00:00')).toISOString(),end=shift(to,1),startAt=utc(from),endAt=utc(end),periods=[];
 for(let d=from;d<end;){let next=group==='week'?shift(d,7-((new Date(d+'T00:00:00Z').getUTCDay()+6)%7)):shift(d,1);if(next>end)next=end;periods.push({label:d,start:utc(d),end:utc(next)});d=next;}
 let dbRows;
 if(group==='order'){
   dbRows=await db.prepare(`SELECT e.*,1 orders FROM tpj_order_direct_cost_evidence e WHERE e.environment=? AND julianday(e.handoff_at)>=julianday(?) AND julianday(e.handoff_at)<julianday(?) AND NOT EXISTS(SELECT 1 FROM tpj_owner_test_history h WHERE h.request_id=e.request_id) AND NOT EXISTS(SELECT 1 FROM tpj_order_management m WHERE m.request_id=e.request_id AND m.is_test=1) ORDER BY julianday(e.handoff_at) DESC,e.request_id LIMIT 101 OFFSET ?`).bind(environment,startAt,endAt,offset).all();
 }else if(group==='product'){
   // Use signed line totals, including accepted changes. Never price an inquiry as a sale.
   dbRows=await db.prepare(`WITH items AS (
     SELECT e.request_id,e.direct_result_cents,
       COALESCE(NULLIF(json_extract(j.value,'$.title'),''),'Unnamed product') reference,
       json_extract(j.value,'$.quantity') quantity,json_extract(j.value,'$.totalCents') cents,
       o.id offer_id,CAST(j.key AS INTEGER) line
     FROM tpj_order_direct_cost_evidence e
     JOIN tpj_offers o ON o.request_id=e.request_id AND o.environment=e.environment AND o.status='SIGNED'
     LEFT JOIN tpj_order_changes c ON c.offer_id=o.id
     JOIN json_each(o.snapshot_json,'$.quote.lines') j
     WHERE e.qualified=1 AND c.voided_at IS NULL AND e.environment=?
       AND julianday(e.handoff_at)>=julianday(?) AND julianday(e.handoff_at)<julianday(?)
       AND NOT EXISTS(SELECT 1 FROM tpj_owner_test_history h WHERE h.request_id=e.request_id)
       AND NOT EXISTS(SELECT 1 FROM tpj_order_management m WHERE m.request_id=e.request_id AND m.is_test=1)
   ), weighted AS (
     SELECT *,SUM(cents) OVER(PARTITION BY request_id) total,
       SUM(cents) OVER(PARTITION BY request_id ORDER BY offer_id,line) cumulative FROM items
   ), allocated AS (
     SELECT *,CAST(round(1.0*direct_result_cents*cumulative/total)-round(1.0*direct_result_cents*(cumulative-cents)/total) AS INTEGER) result FROM weighted
   ) SELECT reference,SUM(quantity) orders,SUM(cents) revenue_cents,
       CASE WHEN COUNT(result)=COUNT(*) THEN SUM(result) END direct_result_cents
     FROM allocated GROUP BY reference ORDER BY revenue_cents DESC,reference LIMIT 101 OFFSET ?`).bind(environment,startAt,endAt,offset).all();
 }else{
   dbRows=await db.prepare(`WITH periods AS (SELECT json_extract(value,'$.label') label,json_extract(value,'$.start') start,json_extract(value,'$.end') end FROM json_each(?)) SELECT p.label reference,COUNT(*) orders,SUM(e.qualified) qualified,SUM(e.revenue_cents) revenue_cents,SUM(e.labor_cents) labor_cents,SUM(e.owner_cents) owner_cents,SUM(e.ingredient_cents) ingredient_cents,SUM(e.packaging_cents) packaging_cents,SUM(e.shifts) shifts,SUM(e.unknown_roles) unknown_roles,SUM(e.ingredient_entries) ingredient_entries,SUM(e.packaging_entries) packaging_entries,SUM(e.missing_ingredient_costs) missing_ingredient_costs,SUM(e.missing_packaging_costs) missing_packaging_costs,SUM(e.comparable) comparable,CASE WHEN SUM(e.comparable)=COUNT(*) THEN SUM(e.direct_result_cents) END direct_result_cents FROM periods p JOIN tpj_order_direct_cost_evidence e ON julianday(e.handoff_at)>=julianday(p.start) AND julianday(e.handoff_at)<julianday(p.end) WHERE e.environment=? AND NOT EXISTS(SELECT 1 FROM tpj_owner_test_history h WHERE h.request_id=e.request_id) AND NOT EXISTS(SELECT 1 FROM tpj_order_management m WHERE m.request_id=e.request_id AND m.is_test=1) GROUP BY p.label ORDER BY p.label DESC LIMIT 101 OFFSET ?`).bind(JSON.stringify(periods),environment,offset).all();
 }
 const coverage=await db.prepare(`SELECT COUNT(*) handoffs,SUM(e.comparable) comparable,SUM(e.qualified) qualified FROM tpj_order_direct_cost_evidence e WHERE e.environment=? AND julianday(e.handoff_at)>=julianday(?) AND julianday(e.handoff_at)<julianday(?) AND NOT EXISTS(SELECT 1 FROM tpj_owner_test_history h WHERE h.request_id=e.request_id) AND NOT EXISTS(SELECT 1 FROM tpj_order_management m WHERE m.request_id=e.request_id AND m.is_test=1)`).bind(environment,startAt,endAt).first();
 // Unlinked/site-wide costs are deliberately not silently allocated into the handoff cohort.
 return tpjJSON({ok:true,group,environment,from,to,rows:dbRows.results.slice(0,100),more:dbRows.results.length>100,coverage,basis:'Recorded handoff cohort by Central date. Costs linked to the exact unique order reference across all recorded work dates; no cross-environment or unlinked allocation. Reported direct result is documented product and service revenue less recorded labor, ingredients and packaging. Tax, tips, overhead, unrecorded costs and unlinked work are excluded. No result where a cost class or owner rate evidence is missing, or revenue is unresolved. This is not total business profit.'});
}

function tpjProductionSplit(total,weights){
  const sum=weights.reduce((n,w)=>n+w.units,0);
  let prior=0,used=0;
  return weights.map(w=>{
    used+=w.units;
    const cumulative=Number((BigInt(total)*BigInt(used)+BigInt(Math.floor(sum/2)))/BigInt(sum));
    const share=cumulative-prior;
    prior=cumulative;
    return share;
  });
}

async function tpjProduction(request,env){
  await tpjAdmin(request,env);
  const db=env.DB,now=Date.now();
  const catalog=await tpjSetting(env,'owner-recipe-library-v1',{recipes:[]});
  const policy=catalog.policy||tpjPlanningDefaults();
  const sources=(await db.prepare(`SELECT 'order:'||r.id id,COALESCE(d.reference,r.id) label,r.source,
      e.revenue_cents revenue,e.direct_result_cents direct,e.ingredient_cents ingredients,e.packaging_cents packaging,
      e.missing_ingredient_costs missingIngredients,e.missing_packaging_costs missingPackaging,
      e.labor_cents labor,e.owner_cents owner,NULL paid,NULL refunded
    FROM tpj_requests r LEFT JOIN tpj_display_references d ON d.request_id=r.id
    LEFT JOIN tpj_order_direct_cost_evidence e ON e.request_id=r.id AND e.environment=?
    WHERE NOT EXISTS (SELECT 1 FROM tpj_owner_test_history h WHERE h.request_id=r.id) AND NOT EXISTS (SELECT 1 FROM tpj_order_management m WHERE m.request_id=r.id AND m.is_test=1)
    UNION ALL SELECT 'invoice:'||i.id,COALESCE(json_extract(i.content_json,'$.invoiceReference'),i.id),'invoice',
    NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,i.paid_cents,i.refunded_cents
    FROM tpj_independent_invoice_balances i WHERE i.environment=?`).bind(tpjOwnerEnv(env),tpjOwnerEnv(env)).all()).results;
  const records=new Map(sources.map(s=>[s.id,s]));
  const members=(await db.prepare('SELECT id,name,kind,hourly_cents FROM tpj_labor_members WHERE active=1').all()).results;
  if(request.method==='GET'){
    const rows=(await db.prepare('SELECT * FROM tpj_production_time ORDER BY started DESC').all()).results;
    const sessions=rows.map(({allocation_json,recipe_json,...r})=>{
      const weights=JSON.parse(allocation_json),recipe=JSON.parse(recipe_json);
      const cents=Math.round(r.active_ms*r.rate/3600000);
      const charges=tpjProductionSplit(cents,weights),times=tpjProductionSplit(r.active_ms,weights);
      const split=weights.map((w,i)=>({...w,cents:charges[i],ms:times[i]}));
      return {...r,recipe,split,cents};
    });
    const costs=(await db.prepare(`SELECT * FROM tpj_production_costs ORDER BY reference,revision DESC`).all()).results;
    for(const c of costs){
      const s=records.get(c.reference);
      if(s){
        const values=JSON.parse(c.data_json);
        (s.costHistory??=[]).push({revision:c.revision,recorded:c.recorded,values});
        if(!s.version){s.costs=values;s.version=c.revision;}
      }
    }
    const shifts=(await db.prepare('SELECT s.*,m.name FROM tpj_labor_shifts s JOIN tpj_labor_members m ON m.id=s.member_id ORDER BY s.work_date DESC,s.start_min DESC LIMIT 200').all()).results;
    return tpjJSON({ok:true,sources,members,sessions,shifts,policy,now,recipes:catalog.recipes.filter(r=>!r.archived).map(r=>({id:r.id,name:r.name}))});
  }
  if(request.method!=='POST')throw tpjError('Method not allowed.',405);
  const b=await tpjReadJSON(request,12000);
  if(b.action==='cost'){
    if(!records.has(b.reference)||!Number.isSafeInteger(b.version)||b.version<0)throw tpjError('Select an existing order or invoice.');
    const values={};
    for(const k of ['revenue','ingredients','packaging','supplies','overhead','fees','target']){
      const n=b[k]??null;
      if(n!==null&&(!Number.isSafeInteger(n)||n<0||n>1000000000))throw tpjError('Review the actual cost amounts.');
      values[k]=n;
    }
    const result=await db.prepare(`INSERT INTO tpj_production_costs(reference,revision,recorded,data_json)
      SELECT ?,?,?,? WHERE COALESCE((SELECT MAX(revision) FROM tpj_production_costs WHERE reference=?),0)=?
      ON CONFLICT DO NOTHING`).bind(b.reference,b.version+1,now,JSON.stringify(values),b.reference,b.version).run();
    if(!result.meta.changes)throw tpjError('Cost record changed. Reload before saving.',409);
    return tpjJSON({ok:true});
  }
  if(b.action==='start'){
    const operator=b.operator==='owner'?{id:'owner',name:'Business owner',hourly_cents:policy.rateCents,kind:'Owner'}:members.find(m=>m.id===b.operator);
    const recipe=catalog.recipes.find(r=>r.id===b.recipe&&!r.archived);
    if(!operator||b.recipe&&!recipe||typeof b.label!=='string'||!b.label.trim()||b.label.length>120)throw tpjError('Check operator, batch and recipe.');
    const weights=b.weights;
    if(!Array.isArray(weights)||weights.length>100||weights.some(w=>!records.has(w?.id)||!Number.isInteger(w.units)||w.units<1||w.units>10000)||new Set(weights.map(w=>w.id)).size!==weights.length)throw tpjError('Each order needs one positive unit count.');
    const frozen=recipe?{id:recipe.id,name:recipe.name,yieldCount:recipe.yieldCount,minutes:recipe.plan?.activeMinutes??null,passive:recipe.plan?.passiveMinutes??null,estimatedRate:policy.rateCents,version:catalog.version}:null;
    const r=await db.prepare(`INSERT INTO tpj_production_time(id,operator,label,kind,rate,recipe_json,allocation_json,started,changed,state)
      VALUES(?,?,?,?,?,?,?,?,?,'active') ON CONFLICT DO NOTHING`).bind(crypto.randomUUID(),operator.id,b.label.trim(),operator.kind,operator.hourly_cents,JSON.stringify(frozen),JSON.stringify(weights),now,now).run();
    if(!r.meta.changes)throw tpjError('Pause the running job for this person first.',409);
  }else{
    const states={pause:'paused',resume:'active',passive:'passive',stop:'stopped'};
    if(!Object.hasOwn(states,b.action)||typeof b.id!=='string'||!Number.isInteger(b.revision))throw tpjError('Choose a timer action.');
    const next=states[b.action];
    const r=await db.prepare(`UPDATE OR IGNORE tpj_production_time SET
      active_ms=active_ms+CASE WHEN state='active' THEN ?-changed ELSE 0 END,
      passive_ms=passive_ms+CASE WHEN state='passive' THEN ?-changed ELSE 0 END,
      changed=?,state=?,revision=revision+1 WHERE id=? AND revision=? AND changed<=? AND state<>'stopped' AND state<>?`)
      .bind(now,now,now,next,b.id,b.revision,now,next).run();
    if(!r.meta.changes)throw tpjError('Timer changed or another job is running. Refresh the time sheet.',409);
  }
  return tpjJSON({ok:true});
}

function tpjPlanningDefaults(){return {rateCents:2500,marginBps:2000,cakeMinutes:300};}

async function tpjLaborRecords(request,env) {
  await tpjAdmin(request,env);
  const db = env.DB;
  const validDay = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10)===value;
  if (request.method === "GET") {
    const params = new URL(request.url).searchParams;
    const from = params.get("from"), through = params.get("through");
    if (!validDay(from) || !validDay(through) || from>through || Date.parse(through)-Date.parse(from)>92*86400000)
      throw tpjError("Select a period of up to 93 days.");
    const [members,shifts] = await db.batch([
      db.prepare("SELECT * FROM tpj_labor_members ORDER BY active DESC,name COLLATE NOCASE,id"),
      db.prepare("SELECT s.*,m.name FROM tpj_labor_shifts s JOIN tpj_labor_members m ON m.id=s.member_id WHERE work_date BETWEEN ? AND ? ORDER BY work_date DESC,start_min DESC,id").bind(from,through)
    ]);
    return tpjJSON({ok:true,members:members.results,shifts:shifts.results});
  }
  if (request.method !== "POST") throw tpjError("Method not allowed.",405);
  const v = await tpjReadJSON(request,8000);
  const field = (name,max) => {
    const text = v?.[name] ?? "";
    if (typeof text !== "string" || text.trim().length>max) throw tpjError("Check the "+name+" field.");
    return text.trim();
  };
  const id = field("id",36);
  if (!/^[a-f0-9-]{36}$/.test(id)) throw tpjError("Invalid record identifier.");
  if (v.action === "member") {
    const name=field("name",120), role=field("role",100), kind=field("kind",12), email=field("email",254), phone=field("phone",40);
    if (!name || !["Owner","Staff","Volunteer"].includes(kind) ||
        !Number.isSafeInteger(v.rate) || v.rate<0 || v.rate>1000000 || typeof v.active!=="boolean" ||
        !Number.isSafeInteger(v.version) || v.version<0) throw tpjError("Enter a name, valid member type and hourly rate.");
    const args=[name,role,kind,email,phone,v.rate,Number(v.active)];
    const result=v.version===0
      ? await db.prepare("INSERT INTO tpj_labor_members(id,name,role,kind,email,phone,hourly_cents,active) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING").bind(id,...args).run()
      : await db.prepare("UPDATE tpj_labor_members SET name=?,role=?,kind=?,email=?,phone=?,hourly_cents=?,active=?,version=version+1 WHERE id=? AND version=?").bind(...args,id,v.version).run();
    if (!result.meta.changes) throw tpjError("The member record has changed. Reload the team list.",409);
  } else if (v.action === "shift") {
    const {date,start,end,rest,member}=v, note=field("note",1000), order=field("order",100);
    if (!validDay(date) || ![start,end,rest].every(Number.isInteger) || start<0 || end>1440 || end<=start || rest<0 || rest>=end-start)
      throw tpjError("Enter same-day start and end times and a break shorter than the shift.");
    const result=await db.prepare(`INSERT INTO tpj_labor_shifts(id,member_id,work_date,start_min,end_min,break_min,hourly_cents,note,order_ref,member_kind)
      SELECT ?,id,?,?,?,?,hourly_cents,?,?,kind FROM tpj_labor_members m WHERE m.id=? AND active=1 AND NOT EXISTS
      (SELECT 1 FROM tpj_labor_shifts s WHERE s.member_id=m.id AND s.work_date=? AND s.start_min<? AND s.end_min>?)
      ON CONFLICT(id) DO NOTHING`).bind(id,date,start,end,rest,note,order,member,date,end,start).run();
    if (!result.meta.changes) {
      const existing=await db.prepare("SELECT 1 FROM tpj_labor_shifts WHERE id=? AND member_id=? AND work_date=? AND start_min=? AND end_min=? AND break_min=? AND note=? AND order_ref=?").bind(id,member,date,start,end,rest,note,order).first();
      if (!existing) throw tpjError("Select an active member and a shift that does not overlap their recorded hours.",409);
    }
  } else throw tpjError("Choose a team or time entry action.");
  return tpjJSON({ok:true});
}

function tpjPublishedCollections(state, now=new Date()) {
  const disabled=new Set([...state.config.disabled,...(state.config.removed||[])]),day=TPJ_M.dateKey(now);
  return ['seasonal','sale'].filter(channel=>Object.entries(state.config.customProducts||{}).some(([id,p])=>p.channel===channel&&p.category&&p.visible!==false&&!disabled.has('custom:'+id)&&!disabled.has('category:'+p.category)&&p.preorder&&p.preorder.start<=day&&p.preorder.end>=day));
}

async function tpjListingHTML(env,{template,title,empty},draft=null) {
  if (!env.DB) throw tpjError("The website database is not connected.", 503);
  const { results: pages } = await env.DB.prepare(`
    SELECT route.slug,
      COALESCE(NULLIF(json_extract(page.content, '$.navLabel'), ''), json_extract(page.content, '$.title')) AS title
    FROM tpj_site_live_pages AS page
    JOIN tpj_site_page_routes AS route ON route.page_id = page.id AND route.canonical = 1
    WHERE page.template = ?
      AND json_extract(page.content, '$.listed') = 1
    ORDER BY COALESCE(json_extract(page.content, '$.navOrder'), 100), title, route.slug
  `).bind(template).all();
  const promotions = template === 'sale' ? await tpjActiveMenuSales(env, TPJBusiness.catalog(await TPJBusiness.load(env))) : [];
  const collections = template === 'sale' ? tpjPublishedCollections(await TPJBusiness.load(env)) : [];
  const money = cents => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
  const body = promotions.map(sale =>
    (sale.campaignName ? sale.campaignName + " · " : "") +
    sale.name + " (" + sale.packSize + (["cakes", "half"].includes(sale.category) ? " layers" : " per pack") +
    ") · " + money(sale.priceCents) +
    (sale.kind === "sale" ? " (regularly " + money(sale.regularCents) + ")" : "") +
    (sale.fulfillmentFrom ? " · Fulfillment " + sale.fulfillmentFrom + " through " + sale.fulfillmentThrough : "")
  ).join("\n");
  const saved=draft?null:await env.DB.prepare(`SELECT r.revision,r.design_json FROM tpj_existing_page_designs p JOIN tpj_existing_page_design_revisions r ON r.page_key=p.page_key AND r.revision=CASE WHEN p.scheduled_at<=? THEN p.scheduled_revision ELSE p.published_revision END WHERE p.page_key=?`).bind(new Date().toISOString(),template).first();
  const design=draft||(saved?JSON.parse(saved.design_json):{sections:{},order:[]});
  const presentation=await tpjPageCover(env.DB,{blocks:design.blocks||[],...(design.style?{style:design.style}:{}),...(design.typography?{typography:design.typography}:{})},!!draft);
  return tpjRenderPublicPage({title:design.sections?.intro?.heading||title,body:body||(pages.length||collections.length?"":empty),links:[...collections.map(channel=>({title:channel==='seasonal'?'Seasonal Items':'Sale Items',collection:channel})),...pages],presentation,listingDesign:design,listingKey:template,listingRevision:saved?.revision||0});
}

function tpjImageBytes(base64, contentType, maximum) {
  if (typeof base64 !== "string" || !base64.length || base64.length > Math.ceil(maximum / 3) * 4 ||
      !/^[A-Za-z0-9+/]+=*$/.test(base64)) throw tpjError("Choose a supported image within the size limit.");
  let data;
  try {
    data = Uint8Array.from(atob(base64), character => character.charCodeAt(0));
  } catch {
    throw tpjError("The image data could not be decoded.");
  }
  const begins = (...signature) => signature.every((byte, index) => data[index] === byte);
  const ascii = (offset, length) => String.fromCharCode(...data.subarray(offset, offset + length));
  const valid = contentType === "image/jpeg" ? begins(255, 216, 255)
    : contentType === "image/png" ? begins(137, 80, 78, 71, 13, 10, 26, 10)
    : contentType === "image/webp" && ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP";
  if (!valid || data.length > maximum) throw tpjError("Choose a valid JPEG, PNG, or WebP image.");
  return data;
}

// Cloudflare D1 limits each compound SELECT to five terms. Group independent sources.
const tpjCatalogImageReferences = `
  WITH product_sources AS (
  SELECT json_extract(item.value,'$.image') AS src
  FROM tpj_business_config c, json_each(c.config_json,'$.customProducts') item
  UNION ALL
  SELECT json_extract(flavor.value,'$.image') AS src
  FROM tpj_business_config c, json_each(c.config_json,'$.extraFlavors') flavor
  UNION ALL
  SELECT json_extract(p.value,'$.image') AS src
  FROM tpj_business_config c, json_each(c.config_json,'$.productPresentation') p
  UNION ALL
  SELECT photo.value AS src FROM tpj_business_config c,json_each(c.config_json,'$.productPhotos') product,json_each(product.value) photo
  ), builder_sources AS (
  SELECT json_extract(p.value,'$.image') AS src
  FROM tpj_builder_config c JOIN tpj_builder_versions v ON v.id=c.published_id, json_each(v.products) p
  WHERE json_extract(p.value,'$.enabled')=1
  UNION ALL SELECT json_extract(p.value,'$.image') FROM tpj_builder_config c JOIN tpj_builder_versions v ON v.id=c.published_id,json_each(v.options) p WHERE json_extract(p.value,'$.enabled')=1
  UNION ALL SELECT COALESCE(c.image,s.image) FROM tpj_menu_sales s
    LEFT JOIN tpj_menu_campaigns c ON c.id=s.campaign_id
    WHERE s.closed_at IS NULL AND s.starts_at<=strftime('%Y-%m-%dT%H:%M:%fZ','now')
      AND s.ends_at>strftime('%Y-%m-%dT%H:%M:%fZ','now') AND (c.id IS NULL OR c.state='published')
  ) SELECT src FROM product_sources UNION ALL SELECT src FROM builder_sources`;

// Share the same current revision set between the library and the archive guard.
const tpjOwnerMediaLinks = `
 SELECT 'website' route,p.page_key label,'/media/'||j.value src
 FROM tpj_existing_page_designs p JOIN tpj_existing_page_design_revisions r
 ON r.page_key=p.page_key AND r.revision IN(p.draft_revision,p.published_revision,p.scheduled_revision)
 JOIN json_tree(r.design_json) j WHERE j.key='assetId'
 UNION SELECT 'products','Catalog draft',j.value FROM tpj_owner_catalog c,json_tree(c.config_json) j
 WHERE c.revision=(SELECT MAX(revision) FROM tpj_owner_catalog)
 AND j.type='text' AND (j.value LIKE '/media/%' OR j.value LIKE '%images/%')
 UNION SELECT 'products','Published catalog',j.value FROM tpj_business_config c,json_tree(c.config_json) j
 WHERE j.type='text' AND (j.value LIKE '/media/%' OR j.value LIKE '%images/%')
 UNION SELECT 'website','Studio preset','/media/'||j.value FROM tpj_settings s,json_tree(s.value_json,'$.value') j
 WHERE s.key GLOB 'studio-library:*' AND j.key='assetId'`;

async function tpjSiteMediaRoute(request, env) {
  await tpjAdmin(request, env);
  if (!env.DB) throw tpjError("The media library is unavailable.", 503);
  const db = env.DB;
  const organizationEnabled = Boolean(env.SITE_MEDIA);
  if (request.method === "GET") {
    const original = new URL(request.url).searchParams.get("original");
    if (original !== null) {
      if (!/^[a-f0-9-]{36}$/.test(original) || !env.SITE_MEDIA) throw tpjError("Image not found.", 404);
      const record = await db.prepare("SELECT name, content_type FROM tpj_site_media WHERE id=? AND archived_at IS NULL AND existing_src IS NULL").bind(original).first();
      if (!record) throw tpjError("Image not found.", 404);
      const object = await env.SITE_MEDIA.get(original);
      if (!object) throw tpjError("Image not found.", 404);
      const bytes = new Uint8Array(await new Response(object.body).arrayBuffer());
      if (bytes.length > 5 * 1024 * 1024) throw tpjError("Image exceeds the editing size limit.", 422);
      let binary = "";
      for (let i=0;i<bytes.length;i+=32768) binary += String.fromCharCode(...bytes.subarray(i,i+32768));
      return tpjJSON({ok:true, name:record.name, contentType:record.content_type, base64:btoa(binary)});
    }
    const { results: assets } = await db.prepare(`
      SELECT m.id, m.name, m.existing_src, m.content_type, m.thumbnail, m.archived_at, m.source_asset_id, m.byte_size, m.created_at,
        settings.value_json AS crop_json FROM tpj_site_media m
        LEFT JOIN tpj_settings settings ON settings.key='catalog-crop:'||m.id ORDER BY m.created_at, m.id
    `).all();
    if (organizationEnabled) {
      const {results} = await db.prepare(`SELECT m.id,s.value_json FROM tpj_site_media m
        JOIN tpj_settings s ON s.key='owner-media:'||m.id WHERE m.archived_at IS NULL`).all();
      const details = new Map(results.map(r => [r.id,JSON.parse(r.value_json)]));
      const refs=await db.prepare(`
        WITH direct_links AS (
        SELECT 'cake' route,json_extract(p.value,'$.name') label,json_extract(p.value,'$.image') src
          FROM tpj_builder_config c JOIN tpj_builder_versions v ON v.id IN (c.draft_id,c.published_id),json_each(v.products) p
        UNION SELECT 'cake',json_extract(o.value,'$.label'),json_extract(o.value,'$.image') FROM tpj_builder_config c JOIN tpj_builder_versions v ON v.id IN(c.draft_id,c.published_id),json_each(v.options) o
        UNION SELECT 'seasonal',name,image FROM tpj_menu_campaigns WHERE archived_at IS NULL
        UNION SELECT 'menu',COALESCE(offer_name,category),image FROM tpj_menu_sales WHERE archived_at IS NULL
        UNION SELECT 'website',COALESCE(json_extract(r.content,'$.title'),p.id),'/media/'||j.value
          FROM tpj_site_pages p JOIN tpj_site_page_revisions r ON r.page_id=p.id AND r.revision IN (p.draft_revision,p.published_revision,p.scheduled_revision),json_tree(r.content) j
          WHERE p.archived_at IS NULL AND j.key='assetId'
        ), owner_links AS (${tpjOwnerMediaLinks})
        SELECT route,label,src FROM direct_links UNION SELECT route,label,src FROM owner_links`).all();
      const links=new Map();
      for(const {src,label,route} of refs.results)if(src){if(!links.has(src))links.set(src,[]);links.get(src).push({label,route});}
      for (const asset of assets){
        asset.organization = details.get(asset.id) || null;
        asset.references=[...(links.get('/media/'+asset.id)||[]),...(asset.existing_src?links.get(asset.existing_src)||[]:[])];
      }
    }
    return tpjJSON({ ok: true, assets:assets.map(({crop_json,...asset})=>crop_json?{...asset,crop:JSON.parse(crop_json)}:asset), uploadEnabled: Boolean(env.SITE_MEDIA), organizationEnabled });
  }
  if (request.method !== "POST") throw tpjError("Method not allowed.", 405);
  const input = await tpjReadJSON(request, 7200000);
  if (input?.action === "organize") {
    if (!organizationEnabled) throw tpjError("Organization is read only.", 403);
    const {id, version, details} = input;
    if (typeof id !== "string" || !/^[a-zA-Z0-9_-]{1,128}$/.test(id) ||
        !Number.isSafeInteger(version) || version < 0 || version >= Number.MAX_SAFE_INTEGER ||
        !details || typeof details.star !== "boolean") throw tpjError("Check image details.");
    const organization = {version:version+1, star:details.star};
    for (const [field, limit] of Object.entries({name:180,folder:140,tags:200,alt:500})) {
      const value = details[field];
      if (typeof value !== "string" || value.length > limit || /[\x00-\x1f]/.test(value) ||
          (field==="name" && !value.trim())) throw tpjError("Check image " + field + ".");
      organization[field] = value.trim();
    }
    const key = "owner-media:"+id;
    const result = await db.prepare(`INSERT INTO tpj_settings(key,value_json,updated_at)
      SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM tpj_site_media WHERE id=? AND archived_at IS NULL)
      AND coalesce((SELECT json_extract(value_json,'$.version') FROM tpj_settings WHERE key=?),0)=?
      ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json,updated_at=excluded.updated_at`)
      .bind(key,JSON.stringify(organization),new Date().toISOString(),id,key,version).run();
    if (result.meta.changes !== 1) throw tpjError("Image changed or is unavailable. Reload before editing.",409);
    return tpjJSON({ok:true,organization});
  }
  if (input?.action === "restore" || input?.action === "archive") {
    const archive = input.action === "archive";
    let result;
    try { result = await db.prepare(`
      UPDATE tpj_site_media SET archived_at = ? WHERE id = ? AND (? = 0 OR (NOT EXISTS (
        SELECT 1 FROM tpj_site_media crop WHERE crop.source_asset_id=tpj_site_media.id AND crop.archived_at IS NULL
        ) AND NOT EXISTS (SELECT 1 FROM tpj_site_pages p JOIN tpj_site_page_revisions r
          ON r.page_id = p.id AND r.revision IN (p.draft_revision, p.published_revision, p.scheduled_revision)
        JOIN json_tree(r.content) field
        WHERE p.archived_at IS NULL AND field.key = 'assetId' AND field.value = tpj_site_media.id
        ) AND NOT EXISTS (
          SELECT 1 FROM tpj_settings preset JOIN json_tree(preset.value_json,'$.value') field
          WHERE preset.key GLOB 'studio-library:*' AND field.key='assetId' AND field.value=tpj_site_media.id
        ) AND NOT EXISTS (SELECT 1 FROM (${tpjOwnerMediaLinks}) WHERE src='/media/'||tpj_site_media.id OR src=tpj_site_media.existing_src
        ) AND NOT EXISTS (SELECT 1 FROM (${tpjCatalogImageReferences}) WHERE src='/media/'||tpj_site_media.id OR src=tpj_site_media.existing_src
        ) AND NOT EXISTS (SELECT 1 FROM tpj_business_config c, json_tree(c.config_json,'$.productOrdering') j WHERE j.key='artwork' AND (j.value='/media/'||tpj_site_media.id OR j.value=tpj_site_media.existing_src)
        ) AND NOT EXISTS (SELECT 1 FROM tpj_menu_campaigns WHERE archived_at IS NULL AND image=COALESCE(tpj_site_media.existing_src,'/media/'||tpj_site_media.id)
        ) AND NOT EXISTS (SELECT 1 FROM tpj_menu_sales WHERE archived_at IS NULL AND image=COALESCE(tpj_site_media.existing_src,'/media/'||tpj_site_media.id)
        ) AND NOT EXISTS (SELECT 1 FROM tpj_builder_config c JOIN tpj_builder_versions v ON v.id IN (c.draft_id,c.published_id),json_each(v.options) p WHERE json_extract(p.value,'$.image')='/media/'||tpj_site_media.id
        ) AND NOT EXISTS (SELECT 1 FROM tpj_builder_config c JOIN tpj_builder_versions v ON v.id IN (c.draft_id,c.published_id),json_each(v.products) p WHERE json_extract(p.value,'$.image')='/media/'||tpj_site_media.id OR json_extract(p.value,'$.image')=tpj_site_media.existing_src
      )))
    `).bind(archive ? new Date().toISOString() : null, input.id ?? null, archive ? 1 : 0).run(); }
    catch (error) {
      if (archive && /EXISTING_PAGE_MEDIA_IN_USE/.test(String(error?.message || error))) throw tpjError("This image is used by an existing page revision.",409);
      if (archive && /COPY_MEDIA_IN_USE/.test(String(error?.message || error)))
        throw tpjError("This image is used by a saved business-copy revision.", 409);
      throw error;
    }
    if (!result.meta.changes) throw tpjError("This image is in use by a catalog item, Cake Builder revision, or published or scheduled page.", 409);
    return tpjJSON({ ok: true });
  }
  if (input?.action !== "upload") throw tpjError("Choose a media library action.");
  if (!env.SITE_MEDIA) throw tpjError("Image storage is not connected.", 503);
  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (!name || name.length > 180) throw tpjError("Enter a name for the image.");
  const sourceId=input.sourceAssetId??null;
  if(sourceId!==null && (typeof sourceId!=="string" || !await db.prepare("SELECT 1 FROM tpj_site_media WHERE id=? AND archived_at IS NULL").bind(sourceId).first()))
    throw tpjError("Choose an available source image.");
  let crop=null;
  if(input.crop!=null){
    const x=input.crop;
    if(!sourceId||!x||typeof x!=="object"||![0,1,1.3333333333,1.7777777778,0.75].includes(x.ratio)||!Number.isFinite(x.zoom)||x.zoom<1||x.zoom>3||![x.x,x.y].every(n=>Number.isFinite(n)&&n>=0&&n<=100))throw tpjError('Choose a valid crop and available original.');
    crop={ratio:x.ratio,zoom:x.zoom,x:x.x,y:x.y};
  }
  const data = tpjImageBytes(input.base64, input.contentType, 5 * 1024 * 1024);
  tpjImageBytes(input.thumbnail, "image/jpeg", 60 * 1024);
  let receiptKey, fingerprint;
  async function previousUpload(){
    const row=await db.prepare('SELECT value_json FROM tpj_settings WHERE key=?').bind(receiptKey).first();
    if(!row)return null;
    const saved=JSON.parse(row.value_json);
    if(saved.fingerprint!==fingerprint)throw tpjError('Upload reference already used for another file.',409);
    if(!await db.prepare('SELECT id FROM tpj_site_media WHERE id=? AND archived_at IS NULL').bind(saved.id).first())throw tpjError('The previous upload is no longer available.',409);
    return tpjJSON({ok:true,id:saved.id,replayed:true});
  }
  if(input.uploadId!==undefined){
    if(typeof input.uploadId!=='string'||! /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(input.uploadId))throw tpjError('Invalid upload reference.');
    receiptKey='media-upload:'+input.uploadId;
    fingerprint=await tpjHash(JSON.stringify([name,input.contentType,sourceId,crop,input.base64]));
    const replay=await previousUpload();
    if(replay)return replay;
  }
  const id = crypto.randomUUID();
  await env.SITE_MEDIA.put(id, data, { httpMetadata: { contentType: input.contentType } });
  try {
    const created=new Date().toISOString();const insert=db.prepare(`
      INSERT INTO tpj_site_media (id, name, content_type, byte_size, thumbnail, created_at,source_asset_id)
      VALUES (?, ?, ?, ?, ?, ?,?)
    `).bind(id, name, input.contentType, data.length, input.thumbnail, created,sourceId);
    const writes=[insert];
    const metadata=(key,value)=>db.prepare('INSERT INTO tpj_settings (key,value_json,updated_at) VALUES (?,?,?)').bind(key,JSON.stringify(value),created);
    if(crop)writes.push(metadata('catalog-crop:'+id,crop));
    if(receiptKey)writes.push(metadata(receiptKey,{id,fingerprint}));
    if(writes.length>1)await db.batch(writes);
    else await insert.run();
  } catch (error) {
    // A retry can race the first upload with a different fingerprint. Clean up
    // only this attempt's uncommitted object before resolving the receipt.
    const committed=await db.prepare('SELECT id FROM tpj_site_media WHERE id=?').bind(id).first();
    if(!committed)await env.SITE_MEDIA.delete(id);
    if(receiptKey){
      const replay=await previousUpload();
      if(replay)return replay;
    }
    if(committed)return tpjJSON({ok:true,id,replayed:true});
    throw error;
  }
  return tpjJSON({ ok: true, id }, 201);
}

function tpjRenderAnnouncement({title,body,presentation,slug,preview=false,privateNotice=false}) {
 const modal=!privateNotice&&presentation.placement==='modal',tag=modal?'dialog':'aside',id='notice-'+slug,scope='#'+id+'-container',href=presentation.link||(privateNotice?'':'/pages/offers/'+encodeURIComponent(slug));
 const typography=tpjPageTypography(presentation.typography),style=tpjPageStyle(presentation.style),rules=[],links=new Set(),selectors={headline:'h2',title:'h2',paragraph:'p:not(.tpj-announcement-subtitle)',label:'.tpj-announcement-subtitle',button:'a,button'};
 for(const f of typography?.uploads||[])rules.push(`@font-face{font-family:"${f.id}";src:url(data:font/woff2;base64,${f.data}) format("woff2");font-display:swap}`);
 for(const [role,r] of Object.entries(typography?.roles||{})){const family=r.font==='inherit'?'inherit':r.font==='system'?'system-ui':`"${r.font}"`;if(TPJ_PAGE_FONTS.includes(r.font))links.add('https://fonts.googleapis.com/css2?family='+encodeURIComponent(r.font)+'&display=swap');rules.push(`${selectors[role].split(',').map(v=>scope+' '+v).join(',')}{font-family:${family};font-size:${role==='headline'?`clamp(20px,6vw,${r.size}px)`:`${r.size}px`};font-style:${r.style};font-weight:${r.weight};line-height:${r.lineHeight};letter-spacing:${r.spacing}px;text-align:${r.align}}`);}
 if(style){const x=style;rules.push(`${scope}{background:${x.backgroundMode==='gradient'?`linear-gradient(135deg,${x.background},${x.gradientEnd})`:x.background};color:${x.text};border:1px solid ${x.border};border-radius:${x.cardRadius}px;text-align:${x.headerAlign};overflow:hidden}${scope} .tpj-announcement-copy{background:${x.card};padding:clamp(12px,4vw,${x.padding}px);display:grid;gap:${x.gap}px}${scope} p,${scope} h2{color:${x.text}}${scope} a{background:${x.button};color:${x.buttonText};border-radius:${x.buttonRadius}px;justify-self:${{left:'start',center:'center',right:'end'}[x.headerAlign]}}${scope} a:hover,${scope} a:focus-visible{background:${x.hover}}${scope} figure{margin:0;overflow:hidden;background:${x.header}}${scope} img{object-fit:${x.imageFit};object-position:${x.imageX}% ${x.imageY}%;transform:scale(${x.imageZoom/100});transform-origin:${x.imageX}% ${x.imageY}%}`);}
 else rules.push(`${scope}{text-align:${presentation.align||'left'}}${scope} h2{font-size:clamp(20px,6vw,${presentation.headlineSize||40}px)}${scope} a{border-radius:${presentation.corners==='square'?0:presentation.corners==='soft'?8:48}px}`);
 const hero=presentation.hero&&(presentation.hero.startsWith('data:')?presentation.hero:TPJ_SITE_ORIGIN+presentation.hero);
 return `<${tag} id="${tpjPageHTML(id+'-container')}" class="tpj-announcement ${privateNotice?'card tpj-private-notice':`tpj-announcement-${modal?'modal':'banner'}`}" aria-labelledby="${tpjPageHTML(id)}"${modal&&preview?' open':''}>${[...links].map(url=>`<link rel="stylesheet" href="${tpjPageHTML(url)}">`).join('')}<style>${rules.join('\n')}</style>${hero?`<figure><img src="${tpjPageHTML(hero)}" alt="${tpjPageHTML(presentation.alt)}"></figure>`:''}<div class="tpj-announcement-copy"><h2 id="${tpjPageHTML(id)}">${tpjPageHTML(title)}</h2>${presentation.subtitle?`<p class="tpj-announcement-subtitle">${tpjPageHTML(presentation.subtitle)}</p>`:''}${body?`<p>${tpjPageHTML(body)}</p>`:''}${href?`<a href="${tpjPageHTML(href)}">${tpjPageHTML(presentation.action||'Learn more')}</a>`:''}</div>${modal?'<button type="button">Close</button>':''}</${tag}>`;
}

const tpj21UUID=v=>typeof v==='string'&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(v);

const tpj21Int=(v,min,max)=>{if(!Number.isSafeInteger(v)||v<min||v>max)throw tpjError('Enter a valid amount or quantity.',422);return v;};

const tpj21Text=(v,max,required=true)=>{if(typeof v!=='string'||v.trim().length>max||(required&&!v.trim()))throw tpjError('Check the required text fields.',422);return v.trim();};

function tpjLoyaltyOffer(row){return {code:row.code,name:row.name,customerEmail:row.email,applicationMode:'manual',amountType:row.amount_type,...(row.amount_type==='fixed'?{fixedCents:row.amount}:{percent:row.amount}),minimum:row.minimum,maximumSpend:row.maximum_spend,minimumQuantity:1,starts:'2000-01-01T00:00:00.000Z',ends:'9999-01-01T00:00:00.000Z',enabled:true};}

async function tpjLoyaltyOffers(env,requestId,email){
 const result=await env.DB.prepare(`SELECT b.* FROM tpj_loyalty_benefits b JOIN tpj_loyalty_members m ON m.environment=b.environment AND m.email=b.email WHERE b.environment=? AND b.email=? AND b.enabled=1 AND m.deleted=0 AND m.applied=1 AND m.points>=b.points_required AND NOT EXISTS(SELECT 1 FROM tpj_loyalty_point_holds h WHERE h.environment=m.environment AND h.email=m.email) AND (b.request_id IS NULL OR b.request_id=?) ORDER BY b.code LIMIT 101`).bind(tpjOwnerEnv(env),email.toLowerCase(),requestId).all();return result.results.map(tpjLoyaltyOffer);
}

async function tpjSyncLoyalty(env,email=null){const db=env.DB,environment=tpjOwnerEnv(env);if(!await db.prepare('SELECT 1 FROM tpj_loyalty_earning_policies WHERE environment=? LIMIT 1').bind(environment).first())return {posted:0,conflicts:0,more:false};const due=(await db.prepare(`SELECT b.* FROM tpj_loyalty_earning_due b JOIN tpj_loyalty_members m ON m.environment=b.environment AND m.email=b.email WHERE b.environment=? AND (? IS NULL OR b.email=?) AND m.deleted=0 ORDER BY b.recognized_at,b.sale_id LIMIT 51`).bind(environment,email,email).all()).results;let posted=0,conflicts=0;for(const b of due.slice(0,50)){const m=await db.prepare('SELECT m.version,m.points,COALESCE(d.points,0) debt FROM tpj_loyalty_members m LEFT JOIN tpj_loyalty_point_debts d ON d.environment=m.environment AND d.email=m.email WHERE m.environment=? AND m.email=? AND m.deleted=0').bind(environment,b.email).first();if(!m){conflicts++;continue;}try{await db.prepare('INSERT INTO tpj_loyalty_earning_events VALUES(?,?,?,?,?,?,?,?,?,?,?)').bind(environment,b.sale_id,b.next_sequence,b.email,b.policy_id,b.prior_points,b.target_points,m.version,m.points,m.debt,new Date().toISOString()).run();posted++;}catch(e){if(/LOYALTY_EARNING_CONFLICT|UNIQUE constraint/.test(e.message)){conflicts++;continue;}throw e;}}return {posted,conflicts,more:due.length>50};}

async function tpjOwnerLoyalty(request,env){
 await tpjAdmin(request,env);const db=env.DB,environment=tpjOwnerEnv(env),p=new URL(request.url).searchParams;
 if(request.method==='GET'){
  if(p.has('order')){const order=await db.prepare('SELECT id,customer_email FROM tpj_requests WHERE id=?').bind(p.get('order')).first();if(!order)throw tpjError('Order not found.',404);return tpjJSON({ok:true,offers:await tpjLoyaltyOffers(env,order.id,order.customer_email)});}
  const {q,offset}=tpjOwnerRecordFilters(p),view=p.get('view')||'members';let result;
  if(view==='points'){const email=tpjCustomerEmail(p.get('email'));result=await db.prepare('SELECT member_version,kind,delta,balance,recorded_at FROM tpj_loyalty_point_history WHERE environment=? AND email=? ORDER BY member_version DESC LIMIT 51 OFFSET ?').bind(environment,email,offset).all();}
  else if(view==='rewards')result=await db.prepare(`SELECT r.*,c.request_id,c.claimed_at,v.voided_at,(SELECT a.purchase_id FROM tpj_ticket_active_reward_reservations a WHERE a.reward_id=r.id LIMIT 1) AS reserved_purchase,m.version AS current_version,m.deleted AS member_deleted FROM tpj_loyalty_rewards r JOIN tpj_loyalty_members m ON m.environment=r.environment AND m.email=r.email LEFT JOIN tpj_loyalty_reward_claims c ON c.reward_id=r.id LEFT JOIN tpj_loyalty_reward_voids v ON v.reward_id=r.id WHERE r.environment=? AND instr(lower(r.email||' '||r.code),?)>0 ORDER BY r.created_at DESC,r.id LIMIT 51 OFFSET ?`).bind(environment,q,offset).all();
  else if(view==='earning'){const email=tpjCustomerEmail(p.get('email'));result=await db.prepare('SELECT sale_id,sequence,prior_points,target_points,recorded_at FROM tpj_loyalty_earning_events WHERE environment=? AND email=? ORDER BY recorded_at DESC,sale_id,sequence DESC LIMIT 51 OFFSET ?').bind(environment,email,offset).all();}
  else if(view==='members')result=await db.prepare(`SELECT m.*,COALESCE(p.points_per_dollar,0) earning_rate,COALESCE(d.points,0) point_debt,(SELECT COUNT(*) FROM tpj_loyalty_point_holds h WHERE h.environment=m.environment AND h.email=m.email) point_holds FROM tpj_loyalty_members m LEFT JOIN tpj_loyalty_earning_policies p ON p.environment=m.environment AND p.email=m.email AND p.ended_at IS NULL LEFT JOIN tpj_loyalty_point_debts d ON d.environment=m.environment AND d.email=m.email WHERE m.environment=? AND m.deleted=0 AND instr(lower(m.name||' '||m.email||' '||m.phone),?)>0 ORDER BY m.name,m.email LIMIT 51 OFFSET ?`).bind(environment,q,offset).all();
  else if(view==='benefits')result=await db.prepare(`SELECT b.*,m.applied AS member_applied,m.deleted AS member_deleted,m.points AS member_points FROM tpj_loyalty_benefits b JOIN tpj_loyalty_members m ON m.environment=b.environment AND m.email=b.email WHERE b.environment=? AND instr(lower(b.name||' '||b.email||' '||b.code),?)>0 ORDER BY b.updated_at DESC,b.id LIMIT 51 OFFSET ?`).bind(environment,q,offset).all();
  else throw tpjError('Invalid loyalty view.');return tpjJSON({ok:true,rows:result.results.slice(0,50),more:result.results.length>50});
 }
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);const b=await tpjReadJSON(request,16000),now=new Date().toISOString(),version=tpj21Int(b.version,0,1000000000),email=tpjCustomerEmail(b.email);let r;
 if(b.action==='saveMember'){
  const name=tpj21Text(b.name,150),phone=tpj21Text(b.phone,40,false),points=tpj21Int(b.points,0,100000000);if(typeof b.applied!=='boolean')throw tpjError('Choose membership status.',422);
  r=version===0?await db.prepare(`INSERT INTO tpj_loyalty_members(environment,email,name,phone,points,applied,version,updated_at) VALUES(?,?,?,?,?,?,1,?) ON CONFLICT(environment,email) DO NOTHING`).bind(environment,email,name,phone,points,Number(b.applied),now).run():await db.prepare(`UPDATE tpj_loyalty_members SET name=?,phone=?,points=?,applied=?,version=version+1,updated_at=? WHERE environment=? AND email=? AND version=? AND deleted=0`).bind(name,phone,points,Number(b.applied),now,environment,email,version).run();
 }else if(b.action==='removeMember'||b.action==='applyMember'||b.action==='unapplyMember'){
  r=await db.prepare('UPDATE tpj_loyalty_members SET applied=?,deleted=?,version=version+1,updated_at=? WHERE environment=? AND email=? AND version=? AND deleted=0').bind(Number(b.action==='applyMember'),Number(b.action==='removeMember'),now,environment,email,version).run();
 }else if(b.action==='saveEarningPolicy'){if(!tpj21UUID(b.id)||b.confirmed!==true)throw tpjError('Confirm the prospective earning rate.',422);const rate=tpj21Int(b.rate,0,1000),existing=await db.prepare('SELECT * FROM tpj_loyalty_policy_changes WHERE id=? AND environment=?').bind(b.id,environment).first();if(existing){if(existing.email!==email||existing.rate!==rate||existing.member_version!==version)throw tpjError('This policy change is already recorded.',409);return tpjJSON({ok:true});}try{r=await db.prepare('INSERT INTO tpj_loyalty_policy_changes VALUES(?,?,?,?,?,?)').bind(b.id,environment,email,version,rate,now).run();}catch(e){if(/LOYALTY_POLICY_CONFLICT|UNIQUE constraint/.test(e.message))throw tpjError('Membership changed. Refresh before saving.',409);throw e;}
 }else if(b.action==='syncEarnings'){if(!await db.prepare('SELECT 1 FROM tpj_loyalty_members WHERE environment=? AND email=? AND deleted=0').bind(environment,email).first())throw tpjError('Member not found.',404);return tpjJSON({ok:true,...await tpjSyncLoyalty(env,email)});
 }else if(b.action==='convertPoints'){
  if(!tpj21UUID(b.id)||b.confirmed!==true)throw tpjError('Confirm a specific point conversion.',422);const points=tpj21Int(b.points,1,100000000),rate=tpj21Int(b.pointsPerDollar,1,100000000),threshold=tpj21Int(b.minimumPoints??0,0,100000000),value=points*100/rate;
  if(points<threshold||!Number.isSafeInteger(value)||value<1||value>5000000)throw tpjError('Choose enough points for an exact cent value at this conversion rate.',422);const minimum=tpj21Int(b.minimumSpend,value+1,5000000),maximum=b.maximumSpend==null?null:tpj21Int(b.maximumSpend,minimum,5000000),days=tpj21Int(b.validDays,1,365),expiry=new Date(Date.now()+days*86400000).toISOString(),code='RWD-'+b.id.replace(/-/g,'').slice(0,20).toUpperCase();
  const prior=await db.prepare('SELECT * FROM tpj_loyalty_rewards WHERE id=? AND environment=?').bind(b.id,environment).first();if(prior){if(prior.email!==email||prior.points!==points||prior.points_per_dollar!==rate||prior.minimum_cents!==minimum||prior.maximum_cents!==maximum||prior.member_version!==version||prior.minimum_points!==threshold||prior.valid_days!==days)throw tpjError('This conversion changed. Reopen the member.',409);return tpjJSON({ok:true,code:prior.code,valueCents:prior.value_cents});}
  try{await db.prepare('INSERT INTO tpj_loyalty_rewards VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(b.id,environment,email,code,version,points,rate,value,minimum,maximum,threshold,days,now,expiry).run();}catch(e){if(/LOYALTY_REWARD_CONFLICT|UNIQUE constraint/.test(e.message))throw tpjError('The member balance or conversion changed. Refresh before saving.',409);throw e;}return tpjJSON({ok:true,code,valueCents:value});
 }else if(b.action==='voidReward'){
  if(!tpj21UUID(b.id)||b.confirmed!==true)throw tpjError('Confirm the unused reward restoration.',422);const reason=tpj21Text(b.reason,300);const reward=await db.prepare('SELECT r.id,v.reward_id AS voided FROM tpj_loyalty_rewards r LEFT JOIN tpj_loyalty_reward_voids v ON v.reward_id=r.id WHERE r.id=? AND r.environment=? AND r.email=?').bind(b.id,environment,email).first();if(!reward)throw tpjError('Reward not found.',404);if(reward.voided)return tpjJSON({ok:true});
  try{r=await db.prepare('INSERT INTO tpj_loyalty_reward_voids VALUES(?,?,?,?)').bind(b.id,version,reason,now).run();}catch(e){if(/LOYALTY_REWARD_CONFLICT|UNIQUE constraint/.test(e.message))throw tpjError('Only unused rewards can be restored; refresh the member.',409);throw e;}
 }else if(b.action==='saveBenefit'){
  if(!tpj21UUID(b.id)||!['fixed','percentage'].includes(b.amountType)||typeof b.enabled!=='boolean')throw tpjError('Check benefit details.',422);
  const name=tpj21Text(b.name,100),amount=tpj21Int(b.amount,1,b.amountType==='percentage'?99:5000000),minimum=tpj21Int(b.minimum,0,5000000),maximum=b.maximumSpend==null?null:tpj21Int(b.maximumSpend,minimum,5000000),points=tpj21Int(b.pointsRequired,0,100000000),rate=tpj21Int(b.pointsPerDollar,1,100000000),order=b.requestId||null;
  if(!await db.prepare('SELECT 1 FROM tpj_loyalty_members WHERE environment=? AND email=? AND deleted=0').bind(environment,email).first())throw tpjError('Select a current loyalty member.',422);
  if(order&&(typeof order!=='string'||!await db.prepare('SELECT 1 FROM tpj_requests WHERE id=? AND lower(customer_email)=?').bind(order,email).first()))throw tpjError('Select an order belonging to this member.',422);
  const code='LOY-'+b.id.replace(/-/g,'').slice(0,20).toUpperCase();
  r=version===0?await db.prepare(`INSERT INTO tpj_loyalty_benefits VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,1,?) ON CONFLICT(id) DO NOTHING`).bind(b.id,environment,email,code,name,b.amountType,amount,minimum,maximum,points,rate,order,Number(b.enabled),now).run():await db.prepare(`UPDATE tpj_loyalty_benefits SET name=?,amount_type=?,amount=?,minimum=?,maximum_spend=?,points_required=?,points_per_dollar=?,request_id=?,enabled=?,version=version+1,updated_at=? WHERE id=? AND environment=? AND email=? AND version=?`).bind(name,b.amountType,amount,minimum,maximum,points,rate,order,Number(b.enabled),now,b.id,environment,email,version).run();
 }else throw tpjError('Invalid loyalty action.');if(!r.meta.changes)throw tpjError('Record changed or already exists. Refresh before saving.',409);return tpjJSON({ok:true});
}

async function tpjOwnerGiftDesigns(request,env){
 await tpjAdmin(request,env);const db=env.DB,environment=tpjOwnerEnv(env);
 if(request.method==='GET'){const r=await db.prepare('SELECT id,version,design_json,updated_at,published FROM tpj_gift_designs WHERE environment=? ORDER BY updated_at DESC,id LIMIT 101').bind(environment).all();return tpjJSON({ok:true,designs:r.results.slice(0,100).map(({design_json,...x})=>({...x,...JSON.parse(design_json)})),more:r.results.length>100,commerceConnected:tpjGiftEnabled(env),summary:await tpjGiftSummary(env)});}
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);const b=await tpjReadJSON(request,16000),version=tpj21Int(b.version,0,1000000000);if(!tpj21UUID(b.id))throw tpjError('Invalid design reference.',422);
 if(b.action==='publish'){if(!tpjGiftEnabled(env)||typeof b.published!=='boolean')throw tpjError('Publishing is available only in the enabled Sandbox.',422);const result=await db.prepare('UPDATE tpj_gift_designs SET published=?,version=version+1,updated_at=? WHERE id=? AND environment=? AND version=?').bind(Number(b.published),new Date().toISOString(),b.id,environment,version).run();if(!result.meta.changes)throw tpjError('Design changed. Reopen before publishing.',409);return tpjJSON({ok:true});}
 const d={name:tpj21Text(b.name,100),policy:tpj21Text(b.policy,5000,false),background:b.background,accent:b.accent,amounts:b.amounts,maxCards:tpj21Int(b.maxCards,1,100)};
 if(![d.background,d.accent].every(x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x))||!Array.isArray(d.amounts)||!d.amounts.length||d.amounts.length>20)throw tpjError('Choose colors and gift-card amounts.',422);
 d.amounts=[...new Set(d.amounts.map(v=>tpj21Int(v,100,5000000)))].sort((a,b)=>a-b);for(const k of ['single','multiple','group','bulk','sms']){if(typeof b[k]!=='boolean')throw tpjError('Choose delivery and purchase preferences.',422);d[k]=b[k];}
 const now=new Date().toISOString(),raw=JSON.stringify(d);const r=version===0?await db.prepare('INSERT INTO tpj_gift_designs(id,environment,version,design_json,updated_at) VALUES(?,?,1,?,?) ON CONFLICT(id) DO NOTHING').bind(b.id,environment,raw,now).run():await db.prepare('UPDATE tpj_gift_designs SET version=version+1,design_json=?,updated_at=?,published=0 WHERE id=? AND environment=? AND version=?').bind(raw,now,b.id,environment,version).run();if(!r.meta.changes)throw tpjError('Design changed. Reopen before saving.',409);return tpjJSON({ok:true});
}

function tpjGiftEnabled(env){return tpjOwnerEnv(env)==='sandbox'&&env.TPJ_GIFT_SANDBOX==='true'&&String(env.PAYMENTS_ENABLED)==='true';}

function tpjGiftRequire(env){if(!tpjGiftEnabled(env))throw tpjError('E-gift card purchasing and redemption are not available in this environment.',503);tpjRequireSquareSandbox(env);}

const tpjGiftToken=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);

async function tpjGiftSummary(env){
 const environment=tpjOwnerEnv(env),db=env.DB;
 const [cards,redemptions,purchases,restored,loadRefunds,frozen,charges]=await Promise.all([
 db.prepare('SELECT COUNT(*) activations,COALESCE(SUM(face_cents),0) loaded,COALESCE(SUM(balance_cents),0) balance FROM tpj_gift_cards WHERE environment=?').bind(environment).first(),
 db.prepare('SELECT COUNT(*) count,COALESCE(SUM(amount_cents),0) cents FROM (SELECT r.amount_cents FROM tpj_gift_redemptions r JOIN tpj_gift_cards c ON c.id=r.card_id WHERE c.environment=? UNION ALL SELECT amount_cents FROM tpj_invoice_gift_payments WHERE environment=?)').bind(environment,environment).first(),
 db.prepare("SELECT COUNT(*) count FROM tpj_gift_purchases p WHERE p.environment=? AND (p.status='processing' OR (p.status='review' AND (NOT EXISTS(SELECT 1 FROM tpj_gift_load_refunds f WHERE f.purchase_id=p.id AND f.status='completed') OR EXISTS(SELECT 1 FROM tpj_gift_card_cashouts f WHERE f.purchase_id=p.id AND f.status IN('pending','review')))) OR EXISTS(SELECT 1 FROM tpj_provider_review_holds h WHERE h.environment=p.environment AND h.source='gift_card_load' AND h.reference=p.id))").bind(environment).first(),
 db.prepare("SELECT COALESCE(SUM(amount_cents),0) cents FROM (SELECT f.amount_cents FROM tpj_tender_refunds f JOIN tpj_offers o ON o.id=f.offer_id WHERE f.method='gift_card' AND o.environment=? UNION ALL SELECT amount_cents FROM tpj_invoice_gift_refunds WHERE environment=?)").bind(environment,environment).first(),
 db.prepare("SELECT COALESCE(SUM(amount_cents),0) cents FROM tpj_transactions WHERE environment=? AND source='gift_card_load' AND kind='refund' AND status='complete'").bind(environment).first(),
 db.prepare("SELECT COALESCE(SUM(c.balance_cents),0) cents FROM tpj_gift_cards c JOIN tpj_gift_purchases p ON p.id=c.purchase_id WHERE p.environment=? AND (p.status='review' OR EXISTS(SELECT 1 FROM tpj_provider_review_holds h WHERE h.environment=p.environment AND h.source='gift_card_load' AND h.reference=p.id))").bind(environment).first(),
 db.prepare("SELECT COALESCE(SUM(COALESCE(p.charged_cents,p.face_cents*p.quantity)),0) collected,COALESCE(SUM(p.face_cents*p.quantity-COALESCE(p.charged_cents,p.face_cents*p.quantity)),0) discounts FROM tpj_gift_purchases p WHERE p.environment=? AND EXISTS(SELECT 1 FROM tpj_gift_cards c WHERE c.purchase_id=p.id)").bind(environment).first()]);
 const disputeLoss=await db.prepare("SELECT COALESCE(SUM(amount_cents),0) cents,COALESCE(SUM(allocated_cents),0) allocated FROM tpj_gift_provider_allocations WHERE environment=? AND kind='chargeback'").bind(environment).first();
 return {...cards,chargebackLoss:disputeLoss.cents,chargebackAllocated:disputeLoss.allocated,charged:charges.collected,purchaseDiscounts:charges.discounts,redemptions:redemptions.count,redeemed: redemptions.cents,restored:restored.cents,netRedeemed:redemptions.cents-restored.cents,loadRefunded:loadRefunds.cents,frozenBalance:frozen.cents,unresolved:purchases.count};
}

function tpjGiftTestRecipient(env,email){return [String(env.PAYMENT_TEST_EMAIL||''),...String(env.TPJ_GIFT_TEST_RECIPIENTS||'').split(',')].map(x=>x.trim().toLowerCase()).filter(Boolean).includes(email);}

function tpjGiftPurchaseCode(v){
 if(v==null||v==='')return '';
 if(typeof v!=='string'||!(/^[A-Z0-9-]{3,24}$/).test(v.trim().toUpperCase()))throw tpjError('Enter a valid gift-card discount code.',422);
 return v.trim().toUpperCase();
}

async function tpjGiftDiscountApprovals(request,env){
 await tpjAdmin(request,env);tpjGiftRequire(env);const db=env.DB,environment=tpjOwnerEnv(env),stamp=new Date().toISOString();
 if(request.method==='GET'){const rows=await db.prepare('SELECT a.id,a.email,a.design_id,a.design_version,a.face_cents,a.quantity,a.mode,a.rule_code,a.variable_value,a.reason,a.created_at,a.expires_at,a.revoked_at,p.id AS purchase_id FROM tpj_gift_discount_approvals a LEFT JOIN tpj_gift_purchases p ON p.discount_approval_id=a.id WHERE a.environment=? ORDER BY a.created_at DESC LIMIT 100').bind(environment).all();return tpjJSON({ok:true,approvals:rows.results});}
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);const b=await tpjReadJSON(request,8000);
 if(b.action==='revoke'){if(!tpj21UUID(b.id))throw tpjError('Invalid approval.',422);const changed=await db.prepare('UPDATE tpj_gift_discount_approvals SET revoked_at=? WHERE id=? AND environment=? AND revoked_at IS NULL AND NOT EXISTS(SELECT 1 FROM tpj_gift_purchases WHERE discount_approval_id=?)').bind(stamp,b.id,environment,b.id).run();if(!changed.meta.changes)throw tpjError('Approval is already used, revoked or unavailable.',409);return tpjJSON({ok:true});}
 if(b.action!=='issue')throw tpjError('Invalid approval action.',422);
 const email=tpjCustomerEmail(b.email),face=tpj21Int(b.amountCents,100,5000000),quantity=tpj21Int(b.quantity,1,100),version=tpj21Int(b.version,1,1000000000),mode=b.mode??(quantity===1?'single':'multiple');
 if(typeof b.reason!=='string'||!b.reason.trim()||b.reason.length>500)throw tpjError('Enter an approval reason.',422);
 if(environment==='sandbox'&&!tpjGiftTestRecipient(env,email))throw tpjError('Use a configured sandbox test email address.',422);
 const config=await TPJBusiness.load(env),rule=(config.config.discountCodes||[]).find(o=>o.scope==='gift_card'&&o.applicationMode==='manual'&&o.code===b.ruleCode);
 if(!rule||rule.customerEmail&&rule.customerEmail!==email||rule.itemIds?.length&&!rule.itemIds.includes('gift:'+b.designId))throw tpjError('Select an eligible gift-card manual rule.',422);
 const value=rule.amountType?.startsWith('variable_')?b.value:null;
 if(value===null&&b.value!=null)throw tpjError('A fixed rule cannot be overridden.',422);
 const grant={rule,value};
 const q=await tpjGiftQuote(env,{...b,email,discountCode:'',discountProof:''},new Date(stamp),grant);
 const id=crypto.randomUUID(),token=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join(''),expiresAt=new Date(Math.min(Date.now()+86400000,Date.parse(rule.ends))).toISOString();
 await db.prepare('INSERT INTO tpj_gift_discount_approvals(id,environment,token_hash,email,design_id,design_version,face_cents,quantity,mode,rule_code,rule_hash,variable_value,reason,created_at,expires_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(id,environment,await tpjHash(token),email,b.designId,version,face,quantity,mode,rule.code,await tpjHash(tpjStable(rule)),value,b.reason.trim(),stamp,expiresAt).run();
 return tpjJSON({ok:true,id,approvalToken:token,expiresAt,...tpjGiftPublicQuote(q)});
}

async function tpjGiftQuote(env,b,now=new Date(),ownerGrant=null){
 const db=env.DB,environment=tpjOwnerEnv(env),face=tpj21Int(b.amountCents,100,5000000),quantity=tpj21Int(b.quantity,1,100),version=tpj21Int(b.version,1,1000000000),code=tpjGiftPurchaseCode(b.discountCode);
 if(tpjRewardCode(code))throw tpjError('Converted loyalty rewards cannot purchase stored value.',422);
 if(!tpj21UUID(b.designId)||face*quantity>5000000)throw tpjError('Check gift-card selection.',422);
 const mode=b.mode??(quantity===1?'single':'multiple');
 if(!['single','multiple','group','bulk'].includes(mode)||(mode==='single'?quantity!==1:quantity<2))throw tpjError('Choose a valid gift-card purchase type and quantity.',422);
 const row=await db.prepare('SELECT * FROM tpj_gift_designs WHERE id=? AND environment=? AND published=1 AND version=?').bind(b.designId,environment,version).first();
 if(!row)throw tpjError('Gift-card design changed. Review the current design before paying.',409);
 const d=JSON.parse(row.design_json);if(!d.amounts.includes(face)||quantity>d.maxCards||d[mode]!==true)throw tpjError('This gift-card selection is not available.',422);
 const state=await TPJBusiness.load(env),verifiedEmail=ownerGrant?tpjCustomerEmail(b.email):await tpjDiscountVerifiedEmail(env,'gift_card',b.email,b.discountProof),offers=(state.config.discountCodes||[]).filter(o=>o.scope==='gift_card'&&(!o.customerEmail||o.customerEmail===verifiedEmail)&&!o.afterTax&&(!o.itemIds?.length||o.itemIds.includes('gift:'+b.designId)));
 let grant=ownerGrant,approvalId=null;
 if(!grant&&b.approvalToken){
  if(code||!verifiedEmail||typeof b.approvalToken!=='string'||!tpjGiftToken(b.approvalToken))throw tpjError('Verify your email and use only one approved discount.',422);
  const a=await db.prepare('SELECT a.* FROM tpj_gift_discount_approvals a WHERE token_hash=? AND environment=? AND email=? AND design_id=? AND design_version=? AND face_cents=? AND quantity=? AND mode=? AND expires_at>? AND revoked_at IS NULL AND NOT EXISTS(SELECT 1 FROM tpj_gift_purchases p WHERE p.discount_approval_id=a.id)').bind(await tpjHash(b.approvalToken),environment,verifiedEmail,b.designId,version,face,quantity,mode,now.toISOString()).first();
  const rule=offers.find(o=>o.applicationMode==='manual'&&o.code===a?.rule_code);
  if(!a||!rule||await tpjHash(tpjStable(rule))!==a.rule_hash)throw tpjError('Manual discount approval is unavailable or changed.',422);
  grant={rule,value:a.variable_value};approvalId=a.id;
 }
 // Reuse the catalog calculator's time, quantity, spend, cap and one-cent-per-card rules, without pretending gift designs are Menu products.
 const calculate=o=>{if(!o||!['percentage','fixed'].includes(o.amountType||'percentage'))throw tpjError('This gift-card discount is unavailable.',422);const r=tpjCalculateMenuDiscount({...o,itemIds:[]},o.code,[{unitCents:face,quantity}],now);return {code:o.code,name:o.name,cents:r.cents,applicationMode:o.applicationMode||'code',rule:{...o}};};
 let discount=null;
 if(grant){
  const rule=grant.rule,type=rule.amountType||'percentage',variable=type.startsWith('variable_'),fixed=type==='fixed'||type==='variable_fixed',value=variable?grant.value:fixed?rule.fixedCents:rule.percent;
  if(!offers.some(o=>tpjStable(o)===tpjStable(rule))||rule.applicationMode!=='manual'||!Number.isSafeInteger(value)||value<1||value>(fixed?5000000:99))throw tpjError('Manual discount value is unavailable or invalid.',422);
  const concrete={...rule,amountType:fixed?'fixed':'percentage',...(fixed?{fixedCents:value}:{percent:value})};
  discount={...calculate(concrete),rule:{...rule},applicationMode:'manual',value,approvalId};
 }else if(code)discount=calculate(offers.find(o=>o.code===code&&(o.applicationMode||'code')==='code'));
 else for(const o of offers.filter(o=>o.applicationMode==='automatic'))try{const r=calculate(o);if(!discount||r.cents>discount.cents||(r.cents===discount.cents&&r.code<discount.code))discount=r;}catch(e){if(e.status!==422)throw e;}
 return {loadCents:face*quantity,discountCents:discount?.cents||0,chargedCents:face*quantity-(discount?.cents||0),discount,requestedCode:code,configVersion:state.version,approvalId};
}

const tpjGiftPublicQuote=q=>({loadCents:q.loadCents,discountCents:q.discountCents,chargedCents:q.chargedCents,discountName:q.discount?.name||null});



function tpjOwnerEnv(env){return String(env.SQUARE_ENVIRONMENT||'').trim().toLowerCase()==='sandbox'?'sandbox':'production';}

function tpjCustomerEmail(value){const email=typeof value==='string'?value.trim().toLowerCase():'';if(email.length>254||!/^([^\s@]+)@([^\s@]+)\.[^\s@]+$/.test(email))throw tpjError('Enter a valid email address.');return email;}

async function tpjCustomerNotes(request,env){
 await tpjAdmin(request,env);if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const b=await tpjReadJSON(request,8192),email=tpjCustomerEmail(b.email),environment=tpjOwnerEnv(env),db=env.DB;
 if(!await db.prepare(`SELECT 1 FROM tpj_customer_directory_activity WHERE email=? AND (environment='' OR environment=?) LIMIT 1`).bind(email,environment).first())throw tpjError('Customer not found.',404);
 if(b.action==='add'){
  const note=typeof b.note==='string'?b.note.trim():'';if(!note||note.length>2000)throw tpjError('Enter a note of 1–2000 characters.');
  if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(b.id||''))throw tpjError('Invalid note reference.');
  const r=await db.prepare('INSERT INTO tpj_customer_notes VALUES(?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(b.id,environment,email,note,new Date().toISOString()).run();
  if(!r.meta.changes){const prior=await db.prepare('SELECT note FROM tpj_customer_notes WHERE id=? AND environment=? AND email=?').bind(b.id,environment,email).first();if(prior?.note!==note)throw tpjError('Note reference is already in use.',409);}
 }else if(b.action==='delete'){
  if(typeof b.id!=='string')throw tpjError('Invalid note.');
  await db.prepare('DELETE FROM tpj_customer_notes WHERE environment=? AND email=? AND id=?').bind(environment,email,b.id).run();
 }else throw tpjError('Invalid note action.');return tpjJSON({ok:true});
}

async function tpjCustomerExtras(env,email,environment,offsets={}){
 const db=env.DB,off=k=>offsets[k]||0;
 const link="EXISTS(SELECT 1 FROM tpj_customer_transaction_identity l WHERE l.transaction_id=t.id AND l.environment=t.environment AND l.email=?)";
 const queries=[
 db.prepare('SELECT id,note,created_at FROM tpj_customer_notes WHERE environment=? AND email=? ORDER BY created_at DESC,id LIMIT 101 OFFSET ?').bind(environment,email,off('notes')),
 db.prepare(`SELECT t.id,t.reference,t.method,t.kind,t.status,t.amount_cents,t.occurred_at,t.card_brand,t.card_last4,t.source FROM tpj_transactions t WHERE t.environment=? AND ${link} ORDER BY t.occurred_at DESC,t.id LIMIT 101 OFFSET ?`).bind(environment,email,off('transactions')),
 db.prepare(`SELECT id,request_id,reference,title,total_cents,paid_cents,refunded_cents,status,accepted_at,created_at,canceled,needs_review,'order' AS record_kind FROM tpj_invoice_register WHERE environment=? AND lower(trim(customer_email))=? UNION ALL SELECT id,NULL,COALESCE(json_extract(content_json,'$.invoiceReference'),'INV-'||id),json_extract(content_json,'$.title'),total_cents,paid_cents,refunded_cents,CASE WHEN canceled_at IS NOT NULL THEN 'Canceled' WHEN balance=0 THEN 'Paid' ELSE 'Issued' END,NULL,issued_at,canceled_at IS NOT NULL,0,'independent' FROM tpj_independent_invoice_balances WHERE environment=? AND lower(trim(json_extract(content_json,'$.email')))=? ORDER BY 10 DESC,1 LIMIT 101 OFFSET ?`).bind(environment,email,environment,email,off('invoices')),
 db.prepare(`SELECT o.id,o.request_id,o.created_at,o.accepted_at,o.status,COALESCE(json_extract(o.terms_json,'$.title'),'Order agreement') AS title,a.archived_at,'order' AS record_kind FROM tpj_offers o JOIN tpj_requests r ON r.id=o.request_id LEFT JOIN tpj_contract_archive a ON a.offer_id=o.id WHERE o.environment=? AND lower(trim(r.customer_email))=? AND o.contract_required=1 UNION ALL SELECT c.id,NULL,c.created_at,s.signed_at,CASE WHEN c.canceled_at IS NOT NULL THEN 'Canceled' WHEN s.signed_at IS NOT NULL THEN 'Signed' ELSE 'Issued' END,c.title,c.archived_at,'independent' FROM tpj_independent_contracts c LEFT JOIN tpj_contract_recipient_signatures s ON s.contract_id=c.id WHERE c.environment=? AND lower(trim(c.recipient_email))=? AND c.issued_at IS NOT NULL ORDER BY 3 DESC,1 LIMIT 101 OFFSET ?`).bind(environment,email,environment,email,off('contracts')),
 db.prepare(`SELECT n.id,n.event_key,n.state,n.created_at,n.sent_at,ref.reference,r.id AS request_id FROM tpj_notifications n JOIN tpj_requests r ON r.id=n.request_id LEFT JOIN tpj_display_references ref ON ref.request_id=r.id WHERE lower(trim(r.customer_email))=? AND n.recipient_type='customer' UNION ALL SELECT j.id,j.kind,j.state,j.created_at,j.sent_at,'INV-'||j.invoice_id,NULL FROM tpj_invoice_mail_jobs j JOIN tpj_independent_invoices i ON i.id=j.invoice_id WHERE j.environment=? AND i.environment=j.environment AND lower(trim(json_extract(i.content_json,'$.email')))=? UNION ALL SELECT j.id,'Gift recipient email',j.state,j.created_at,j.sent_at,p.id,NULL FROM tpj_gift_email_jobs j JOIN tpj_gift_purchases p ON p.id=j.purchase_id AND p.environment=j.environment WHERE j.environment=? AND lower(trim(p.buyer_email))=? UNION ALL SELECT h.id,'Gift recipient email (previous attempt)','confirmed non-send',h.created_at,NULL,p.id,NULL FROM tpj_gift_email_history h JOIN tpj_gift_purchases p ON p.id=h.purchase_id WHERE p.environment=? AND lower(trim(p.buyer_email))=? UNION ALL SELECT j.id,'Contract '||j.kind,j.state,j.created_at,j.sent_at,c.id,NULL FROM tpj_contract_sign_mail j JOIN tpj_independent_contracts c ON c.id=j.contract_id AND c.environment=j.environment WHERE j.environment=? AND lower(trim(c.recipient_email))=? ORDER BY 4 DESC,1 LIMIT 101 OFFSET ?`).bind(email,environment,email,environment,email,environment,email,environment,email,off('messages')),
 db.prepare(`SELECT COUNT(*) AS count FROM tpj_requests WHERE lower(trim(customer_email))=?`).bind(email),
 db.prepare(`SELECT COUNT(*) AS count FROM tpj_ticket_purchases WHERE environment=? AND lower(trim(buyer_email))=? AND status='paid'`).bind(environment,email),
 db.prepare(`SELECT COALESCE(SUM(CASE WHEN t.kind='payment' AND t.status<>'waiting' THEN t.amount_cents ELSE 0 END),0) AS paid,COALESCE(SUM(CASE WHEN t.kind='refund' AND t.status<>'waiting' THEN t.amount_cents ELSE 0 END),0) AS refunded,COALESCE(SUM(CASE WHEN t.kind='payment' AND t.status<>'waiting' AND t.method<>'gift_card' THEN t.amount_cents ELSE 0 END),0) AS externalPaid,COALESCE(SUM(CASE WHEN t.kind='refund' AND t.status<>'waiting' AND t.method<>'gift_card' THEN t.amount_cents ELSE 0 END),0) AS externalRefunded FROM tpj_transactions t WHERE t.environment=? AND ${link}`).bind(environment,email),
 db.prepare(`SELECT (SELECT COALESCE(SUM(MAX(0,total_cents-paid_cents)),0) FROM tpj_invoice_register WHERE environment=? AND lower(trim(customer_email))=? AND status='SIGNED' AND canceled=0 AND needs_review=0)+(SELECT COALESCE(SUM(MAX(0,balance)),0) FROM tpj_independent_invoice_balances WHERE environment=? AND lower(trim(json_extract(content_json,'$.email')))=? AND canceled_at IS NULL) AS outstanding`).bind(environment,email,environment,email),
 db.prepare(`SELECT id,reason,added_at FROM tpj_risk_blocks WHERE environment=? AND email=? AND removed_at IS NULL`).bind(environment,email),
 db.prepare(`SELECT p.id,p.created_at,p.status,p.quantity,p.face_cents,COALESCE(p.charged_cents,p.face_cents*p.quantity) AS charged_cents,(SELECT COALESCE(SUM(t.amount_cents),0) FROM tpj_transactions t WHERE t.environment=p.environment AND t.source='gift_card_load' AND t.reference=p.id AND t.kind='refund' AND t.status='complete') AS refunded_cents,(SELECT COALESCE(SUM(c.balance_cents),0) FROM tpj_gift_cards c WHERE c.purchase_id=p.id) AS balance_cents,f.status AS refund_status FROM tpj_gift_purchases p LEFT JOIN tpj_gift_load_refunds f ON f.purchase_id=p.id WHERE p.environment=? AND lower(trim(p.buyer_email))=? ORDER BY p.created_at DESC,p.id LIMIT 101 OFFSET ?`).bind(environment,email,off('gifts')),
 db.prepare(`SELECT l.id,l.description,l.created_at,l.amount_cents,l.revoked_at,l.expires_at,(SELECT COALESCE(SUM(a.amount_cents-a.refunded_cents),0) FROM tpj_card_collection_attempts a WHERE a.link_id=l.id AND a.state='paid') AS net_cents FROM tpj_card_collection_links l WHERE l.environment=? AND lower(trim(l.email))=? AND l.invoice_id IS NULL ORDER BY l.created_at DESC,l.id LIMIT 101 OFFSET ?`).bind(environment,email,off('collections'))
 ];const rows=await db.batch(queries);const page=(r,k)=>({rows:r.results.slice(0,100),more:r.results.length>100,offset:off(k)});const [notes,transactions,invoices,contracts,messages]=rows.slice(0,5).map((r,i)=>page(r,['notes','transactions','invoices','contracts','messages'][i]));
 return {notes,transactions,invoices,contracts,messages,gifts:page(rows[10],'gifts'),collections:page(rows[11],'collections'),orderCount:rows[5].results[0].count,ticketCount:rows[6].results[0].count,totals:{...rows[7].results[0],...rows[8].results[0]},block:rows[9].results[0]||null,loyalty:await db.prepare('SELECT name,points,applied FROM tpj_loyalty_members WHERE environment=? AND email=? AND deleted=0').bind(environment,email).first()};
}

function tpjCardRiskEnabled(env){return tpjOwnerEnv(env)==='sandbox'&&String(env.TPJ_CARD_RISK_SANDBOX)==='true'&&String(env.TPJ_CARD_RISK_SECRET||'').length>=32;}

async function tpjOwnerRisk(request,env){
 await tpjAdmin(request,env);const db=env.DB,environment=tpjOwnerEnv(env),p=new URL(request.url).searchParams;
 if(request.method==='GET'){
  const {offset,q,from,to}=tpjOwnerRecordFilters(p),view=p.get('view')||'blocks',source=p.get('source')||'',blockStatus=p.get('blockStatus')||'active';let result;
  if(source&&!['order','event','gift_card','independent_card','independent_invoice','independent_invoice_gift'].includes(source)||!['active','removed','all'].includes(blockStatus))throw tpjError('Invalid risk filter.');
  if(view==='cards')result=await db.prepare(`SELECT b.id,b.provider_id,b.reason,b.added_at,b.removed_at,i.brand,i.last4,'Owner (shared key)' AS added_by FROM tpj_risk_card_blocks b JOIN tpj_risk_card_identities i ON i.environment=b.environment AND i.provider_id=b.provider_id WHERE b.environment=? AND (?='all' OR (?='active' AND b.removed_at IS NULL) OR (?='removed' AND b.removed_at IS NOT NULL)) AND (?='' OR instr(lower(b.provider_id||' '||b.reason||' '||COALESCE(i.brand,'')||' '||COALESCE(i.last4,'')),?)>0) AND (?='' OR substr(b.added_at,1,10)>=?) AND (?='' OR substr(b.added_at,1,10)<=?) ORDER BY b.added_at DESC,b.id LIMIT 51 OFFSET ?`).bind(environment,blockStatus,blockStatus,blockStatus,q,q,from,from,to,to,offset).all();
  else if(view==='cardAttempts')result=await db.prepare(`SELECT provider_id,reference,amount_cents,decision,created_at,brand,last4,outcome,observed_at,reason,source FROM tpj_risk_card_attempt_register WHERE environment=? AND (?='' OR source=?) AND (?='' OR instr(lower(COALESCE(provider_id,'')||' '||reference||' '||decision||' '||COALESCE(brand,'')||' '||COALESCE(last4,'')||' '||COALESCE(outcome,'')||' '||COALESCE(reason,'')),?)>0) AND (?='' OR substr(created_at,1,10)>=?) AND (?='' OR substr(created_at,1,10)<=?) ORDER BY created_at DESC,reference LIMIT 51 OFFSET ?`).bind(environment,source,source,q,q,from,from,to,to,offset).all();
  else   if(view==='blocks')result=await db.prepare(`SELECT id,email,reason,added_at,removed_at,'Owner (shared key)' AS added_by FROM tpj_risk_block_history WHERE environment=? AND (?='all' OR (?='active' AND removed_at IS NULL) OR (?='removed' AND removed_at IS NOT NULL)) AND (?='' OR instr(lower(email||' '||reason),?)>0) AND (?='' OR substr(added_at,1,10)>=?) AND (?='' OR substr(added_at,1,10)<=?) ORDER BY added_at DESC,id LIMIT 51 OFFSET ?`).bind(environment,blockStatus,blockStatus,blockStatus,q,q,from,from,to,to,offset).all();
  else if(view==='payments')result=await db.prepare(`SELECT email,source,amount_cents,reason,occurred_at FROM tpj_risk_blocked_payments WHERE environment=? AND (?='' OR source=?) AND (?='' OR instr(lower(email||' '||reason||' '||source),?)>0) AND (?='' OR substr(occurred_at,1,10)>=?) AND (?='' OR substr(occurred_at,1,10)<=?) ORDER BY occurred_at DESC,attempt_key LIMIT 51 OFFSET ?`).bind(environment,source,source,q,q,from,from,to,to,offset).all();
  else if(view==='rules')result=await db.prepare(`SELECT id,version,name,source,enabled,updated_at,minimum_cents,billing_country FROM tpj_risk_rules WHERE environment=? AND (?='' OR source=?) AND (?='' OR instr(lower(name||' '||source),?)>0) ORDER BY updated_at DESC,id LIMIT 51 OFFSET ?`).bind(environment,source,source,q,q,offset).all();
  else if(view==='alerts')result=await db.prepare(`SELECT source,rule_name,amount_cents,occurred_at,billing_country FROM tpj_risk_alerts WHERE environment=? AND (?='' OR source=?) AND (?='' OR instr(lower(rule_name||' '||source),?)>0) AND (?='' OR substr(occurred_at,1,10)>=?) AND (?='' OR substr(occurred_at,1,10)<=?) ORDER BY occurred_at DESC,attempt_key LIMIT 51 OFFSET ?`).bind(environment,source,source,q,q,from,from,to,to,offset).all();
  else throw tpjError('Invalid risk view.');return tpjJSON({ok:true,cardRiskEnabled:tpjCardRiskEnabled(env),rows:result.results.slice(0,50),more:result.results.length>50});
 }
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);const b=await tpjReadJSON(request,8192),now=new Date().toISOString();
 if(b.action==='addCard'){if(!tpjCardRiskEnabled(env))throw tpjError('Card identity protection is not enabled.',503);const reason=typeof b.reason==='string'?b.reason.trim():'';if(!tpjCardProviderId(b.providerId)||reason.length<3||reason.length>500||/(?:\d[ -]?){12,}/.test(reason)||b.acknowledged!==true)throw tpjError('Confirm the verified provider payment ID and reason, without card numbers.',422);const existing=await db.prepare('SELECT * FROM tpj_risk_card_identities WHERE environment=? AND provider_id=?').bind(environment,b.providerId).first();if(!existing)throw tpjError('No verified card identity for this payment. Refresh its provider details first.',409);try{await db.prepare('INSERT INTO tpj_risk_card_blocks VALUES(?,?,?,?,?,?,NULL)').bind(crypto.randomUUID(),environment,b.providerId,existing.identity_hash,reason,now).run();}catch(e){if(/UNIQUE/.test(e.message))throw tpjError('This provider identity is already blocked.',409);throw e;}return tpjJSON({ok:true});}
 if(b.action==='removeCard'){const r=await db.prepare('UPDATE tpj_risk_card_blocks SET removed_at=? WHERE environment=? AND id=? AND removed_at IS NULL').bind(now,environment,b.id||'').run();if(!r.meta.changes)throw tpjError('Card block changed. Refresh.',409);return tpjJSON({ok:true});}
 if(b.action==='saveRule'){
  const name=typeof b.name==='string'?b.name.trim():'';if(!name||name.length>100||/(?:\d[ -]?){12,}/.test(name)||!['order','event','gift_card','independent_card','independent_invoice','independent_invoice_gift'].includes(b.source)||typeof b.enabled!=='boolean'||!Number.isSafeInteger(b.version)||b.version<0||!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(b.id||''))throw tpjError('Check the alert name and payment source.');
  const minimum=tpj21Int(b.minimumCents??0,0,5000000),country=String(b.billingCountry||'').trim().toUpperCase();if(country&&(!/^[A-Z]{2}$/.test(country)||b.source==='independent_invoice_gift'))throw tpjError('Enter a two-letter billing country for a card source.',422);const result=b.version===0?await db.prepare('INSERT INTO tpj_risk_rules(id,environment,version,name,source,enabled,updated_at,minimum_cents,billing_country) VALUES(?,?,1,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(b.id,environment,name,b.source,Number(b.enabled),now,minimum,country).run():await db.prepare('UPDATE tpj_risk_rules SET name=?,source=?,enabled=?,updated_at=?,minimum_cents=?,billing_country=?,version=version+1 WHERE id=? AND environment=? AND version=?').bind(name,b.source,Number(b.enabled),now,minimum,country,b.id,environment,b.version).run();
  if(!result.meta.changes)throw tpjError('Alert rule changed. Reopen before saving.',409);return tpjJSON({ok:true});
 }
 const email=tpjCustomerEmail(b.email);
 if(b.action==='add'){
  const reason=typeof b.reason==='string'?b.reason.trim():'';if(!reason||reason.length>500||/(?:\d[ -]?){12,}/.test(reason))throw tpjError('Enter a reason of 1–500 characters, without payment card numbers.');
  const r=await db.prepare(`INSERT INTO tpj_risk_blocks VALUES(?,?,?,?,?,NULL) ON CONFLICT(environment,email) DO UPDATE SET id=excluded.id,reason=excluded.reason,added_at=excluded.added_at,removed_at=NULL WHERE tpj_risk_blocks.removed_at IS NOT NULL`).bind(crypto.randomUUID(),environment,email,reason,now).run();if(!r.meta.changes)throw tpjError('This email is already blocked.',409);
 }else if(b.action==='remove'){
  const r=await db.prepare('UPDATE tpj_risk_blocks SET removed_at=? WHERE environment=? AND email=? AND id=? AND removed_at IS NULL').bind(now,environment,email,b.id||'').run();if(!r.meta.changes)throw tpjError('Block changed. Refresh the list.',409);
 }else throw tpjError('Invalid risk action.');return tpjJSON({ok:true});
}

const TPJ_TRAFFIC_STATIC=new Set(['/','/pages/shop.html','/pages/cake-builder.html','/pages/gallery.html','/pages/about.html','/pages/contact.html','/pages/faq.html','/pages/policies.html','/pages/privacy.html','/pages/terms.html','/pages/gift-cards.html','/events','/sale']);
async function tpjTrafficSetting(env){return await env.DB.prepare('SELECT enabled,version,updated_at FROM tpj_traffic_settings WHERE environment=?').bind(tpjOwnerEnv(env)).first()||{enabled:0,version:0,updated_at:null};}
async function tpjTrafficSettings(request,env){await tpjAdmin(request,env);if(request.method==='GET')return tpjJSON({ok:true,...await tpjTrafficSetting(env)});if(request.method!=='POST')throw tpjError('Method not allowed.',405);const b=await tpjReadJSON(request,2048),old=await tpjTrafficSetting(env),environment=tpjOwnerEnv(env);if(typeof b.enabled!=='boolean'||!Number.isSafeInteger(b.version)||b.version<0||b.acknowledged!==true)throw tpjError('Confirm the traffic tracking preference.',422);if(b.version!==old.version)throw tpjError('Traffic preference changed. Refresh before saving.',409);if(Number(b.enabled)===old.enabled&&old.version)return tpjJSON({ok:true,...old});const now=new Date().toISOString();const r=old.version?await env.DB.prepare('UPDATE tpj_traffic_settings SET enabled=?,version=version+1,updated_at=? WHERE environment=? AND version=?').bind(Number(b.enabled),now,environment,old.version).run():await env.DB.prepare('INSERT INTO tpj_traffic_settings VALUES(?,?,1,?) ON CONFLICT(environment) DO NOTHING').bind(environment,Number(b.enabled),now).run();if(!r.meta.changes)throw tpjError('Traffic preference changed. Refresh before saving.',409);return tpjJSON({ok:true,...await tpjTrafficSetting(env)});}
async function tpjTraffic(request,env){
 const setting=await tpjTrafficSetting(env);if(request.method==='GET')return tpjJSON({ok:true,enabled:!!setting.enabled});if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 if(!setting.enabled||request.headers.get('Sec-GPC')==='1'||request.headers.get('DNT')==='1')return tpjJSON({ok:true,recorded:false});
 if(!request.headers.get('Origin'))throw tpjError('A website origin is required.',403);
 const b=await tpjReadJSON(request,2048),db=env.DB,environment=tpjOwnerEnv(env),now=new Date().toISOString();
 if(!tpj21UUID(b.id)||!['page','cart','submitted','emptied'].includes(b.kind)||Object.keys(b).some(k=>!['id','kind','page'].includes(k)))throw tpjError('Invalid traffic event.',422);
 // A separate short-lived abuse bucket avoids counting analytics against order requests.
 const bucket=Math.floor(Date.now()/600000),key=await tpjHash('traffic|'+(request.headers.get('CF-Connecting-IP')||'unknown')+'|'+bucket,env.GOOGLE_BRIDGE_SECRET);
 const limit=await db.prepare('INSERT INTO tpj_rate_limits(bucket_key,hits,expires_at) VALUES(?,1,?) ON CONFLICT(bucket_key) DO UPDATE SET hits=hits+1 RETURNING hits').bind(key,(bucket+1)*600000).first();if(limit.hits>240)throw tpjError('Too many traffic events.',429);if(limit.hits===1)await db.prepare('DELETE FROM tpj_rate_limits WHERE expires_at<?').bind(Date.now()-3600000).run();
 let result;const enabled="EXISTS(SELECT 1 FROM tpj_traffic_settings WHERE environment=? AND enabled=1 AND version=?)";
 if(b.kind==='page'){
  let page=b.page;if(page==='/index.html')page='/';if(page==='/events/'||page==='/sale/')page=page.slice(0,-1);if(typeof page!=='string'||page.length>120)throw tpjError('Invalid public page.',422);
  if(!TPJ_TRAFFIC_STATIC.has(page)){const match=/^\/pages\/offers\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(page);if(!match||!await db.prepare('SELECT 1 FROM tpj_site_live_pages p JOIN tpj_site_page_routes r ON r.page_id=p.id WHERE r.canonical=1 AND r.slug=?').bind(match[1]).first())throw tpjError('Invalid public page.',422);}
  result=await db.prepare(`INSERT INTO tpj_traffic_events(environment,id,page,occurred_at) SELECT ?,?,?,? WHERE ${enabled} ON CONFLICT(environment,id) DO NOTHING`).bind(environment,b.id,page,now,environment,setting.version).run();
 }else{
  if(b.page!==undefined)throw tpjError('Cart events do not accept page details.',422);
  if(b.kind==='cart')result=await db.prepare(`INSERT INTO tpj_traffic_carts(environment,id,started_at,last_active_at,state,closed_at) SELECT ?,?,?,?,'open',NULL WHERE ${enabled} ON CONFLICT(environment,id) DO UPDATE SET last_active_at=excluded.last_active_at WHERE state='open' AND julianday(excluded.last_active_at)<julianday(last_active_at)+1`).bind(environment,b.id,now,now,environment,setting.version).run();
  else result=await db.prepare(`UPDATE tpj_traffic_carts SET state=?,closed_at=? WHERE environment=? AND id=? AND state='open' AND julianday(?)<julianday(last_active_at)+1 AND ${enabled}`).bind(b.kind,now,environment,b.id,now,environment,setting.version).run();
 }
 return tpjJSON({ok:true,recorded:!!result?.meta?.changes});
}
async function tpjTrafficReport(env,bounds){const db=env.DB,environment=tpjOwnerEnv(env),setting=await tpjTrafficSetting(env),[start,end]=bounds,now=new Date().toISOString();const history=(await db.prepare('SELECT enabled,changed_at FROM tpj_traffic_setting_history WHERE environment=? ORDER BY version').bind(environment).all()).results;const first=history.find(x=>x.enabled===1)?.changed_at||null;
 const rows=await db.batch([db.prepare('SELECT page,COUNT(*) views FROM tpj_traffic_events WHERE environment=? AND occurred_at>=? AND occurred_at<? GROUP BY page ORDER BY views DESC,page').bind(environment,start,end),db.prepare(`SELECT COUNT(*) started,SUM(state='submitted') submitted,SUM(state='emptied') emptied,SUM(state='open' AND julianday(last_active_at)+1<=julianday(?)) expired_unsubmitted,SUM(state='open' AND julianday(last_active_at)+1>julianday(?)) active FROM tpj_traffic_carts WHERE environment=? AND started_at>=? AND started_at<?`).bind(now,now,environment,start,end)]);
 // Cohort reports follow carts started in the selected range; status is measured now, not guessed at checkout.
 return {enabled:!!setting.enabled,version:setting.version,firstEnabledAt:first,history,views:rows[0].results,carts:rows[1].results[0],asOf:now};
}

function tpjRecoveryPeriods(from,to,group='day',weekStart=1){const out=[],shift=TPJWorkflow.plan.shiftDay,utc=d=>new Date(TPJWorkflow.plan.localMS(d,'00:00')).toISOString(),end=shift(to,1);for(let d=from;d<end;){let next=end,label=from+' to '+to;if(group==='day'){next=shift(d,1);label=d;}else if(group==='week'){next=shift(d,((weekStart-new Date(d+'T00:00:00Z').getUTCDay()+7)%7)||7);label=d;}else if(group==='month'){const a=new Date(d+'T00:00:00Z');a.setUTCDate(1);a.setUTCMonth(a.getUTCMonth()+1);next=a.toISOString().slice(0,10);label=d.slice(0,7);}else if(group==='year'){next=(Number(d.slice(0,4))+1)+'-01-01';label=d.slice(0,4);}if(next>end)next=end;out.push({label,start:utc(d),end:utc(next),dayStart:d,dayEnd:next});d=next;}return out;}

async function tpjRecoverySales(env,periods,source='',offset=0,rank='top'){
 const paging=typeof offset==='number'?Object.fromEntries(['counter','refund','rank','tender','comp'].map(k=>[k,offset])):offset;
 const db=env.DB,environment=tpjOwnerEnv(env),bounds=[periods[0].start,periods.at(-1).end],json=JSON.stringify(periods),ct=`WITH periods AS (SELECT json_extract(value,'$.label') period,json_extract(value,'$.start') start,json_extract(value,'$.end') end FROM json_each(?)) `,b=[json,environment,source,source],bb=[environment,...bounds,source,source];
 // A single period-end eligibility predicate keeps deferred and unmatched receipts disjoint.
 const deferredCT=`WITH deferred_eligible AS (SELECT d.* FROM tpj_verified_unearned_documents d WHERE d.environment=? AND (d.has_handoff=0 OR julianday(d.handoff_at)>=julianday(?)) AND NOT EXISTS(SELECT 1 FROM tpj_sales_report_recognition s WHERE s.environment=d.environment AND s.source=d.source AND s.sale_id=d.sale_id AND s.recognition_jd<julianday(?)) AND COALESCE((SELECT SUM(t.delta) FROM tpj_sales_report_running t WHERE t.environment=d.environment AND t.source=d.source AND t.sale_id=d.sale_id AND t.jd<julianday(?)),0) BETWEEN 0 AND d.due_cents AND NOT EXISTS(SELECT 1 FROM tpj_sales_report_tenders t WHERE t.environment=d.environment AND t.source=d.source AND t.sale_id=d.sale_id AND (t.principal_cents<0 OR julianday(t.occurred_at) IS NULL))) `,deferredArgs=[environment,bounds[1],bounds[1],bounds[1]];
 const data=await db.batch([
 db.prepare(ct+`SELECT p.period,s.source,COUNT(*) sales,SUM(s.items_cents) items_cents,SUM(s.service_cents) service_cents,SUM(s.net_before_returns_cents) net_before_returns_cents,SUM(s.tax_cents) tax_cents,SUM(s.discount_cents+s.post_discount_cents) discount_cents,SUM(s.discount_cents IS NULL) missing_discount,SUM(s.source='event') admissions_without_separate_tax,SUM(CASE WHEN s.discount_cents IS NOT NULL THEN s.items_cents+s.service_cents+s.discount_cents END) gross_cents FROM tpj_sales_report_recognition s JOIN periods p ON s.recognition_jd>=julianday(p.start) AND s.recognition_jd<julianday(p.end) WHERE s.environment=? AND (?='' OR s.source=?) GROUP BY p.period,s.source`).bind(...b),
 db.prepare(ct+`SELECT p.period,r.source,SUM(r.return_cents) returns_cents,SUM(r.tax_cents) refunded_tax_cents,SUM(r.return_cents IS NULL) unresolved_refunds FROM tpj_sales_report_refunds r JOIN periods p ON julianday(r.occurred_at)>=julianday(p.start) AND julianday(r.occurred_at)<julianday(p.end) WHERE r.environment=? AND (?='' OR r.source=?) GROUP BY p.period,r.source`).bind(...b),
 db.prepare(deferredCT+`SELECT COUNT(*) entries,COALESCE(SUM(CASE WHEN t.kind='payment' THEN t.principal_cents ELSE -t.principal_cents END),0) cents FROM tpj_sales_report_tenders t WHERE t.environment=? AND julianday(t.occurred_at)>=julianday(?) AND julianday(t.occurred_at)<julianday(?) AND (?='' OR t.source=?) AND t.source<>'gift_card_load' AND NOT EXISTS(SELECT 1 FROM tpj_sales_report_recognition s WHERE s.environment=t.environment AND s.source=t.source AND s.sale_id=t.sale_id AND s.recognition_jd<julianday(?)) AND NOT EXISTS(SELECT 1 FROM deferred_eligible d WHERE d.environment=t.environment AND d.source=t.source AND d.sale_id=t.sale_id) AND NOT EXISTS(SELECT 1 FROM tpj_report_counter_sales c WHERE c.environment=t.environment AND 'counter:'||c.transaction_id=t.sale_id AND c.classification='non_sale')`).bind(...deferredArgs,...bb,bounds[1]),
 db.prepare(`SELECT t.id,t.reference,t.source,t.method,t.kind,t.occurred_at,t.principal_cents,c.classification,c.item_cents,c.service_cents,c.tax_cents,c.discount_cents FROM tpj_sales_report_tenders t LEFT JOIN tpj_report_counter_sales c ON c.transaction_id=t.id AND c.environment=t.environment WHERE t.environment=? AND julianday(t.occurred_at)>=julianday(?) AND julianday(t.occurred_at)<julianday(?) AND (?='' OR t.source=?) AND t.source IN('independent_cash','independent_card') AND t.kind='payment' ORDER BY t.occurred_at DESC,t.id LIMIT 101 OFFSET ?`).bind(...bb,paging.counter),
 db.prepare(`SELECT r.*,t.reference FROM tpj_sales_report_refunds r JOIN tpj_transactions t ON t.id=r.id WHERE r.environment=? AND julianday(r.occurred_at)>=julianday(?) AND julianday(r.occurred_at)<julianday(?) AND (?='' OR r.source=?) ORDER BY r.occurred_at DESC,r.id LIMIT 101 OFFSET ?`).bind(...bb,paging.refund),
 db.prepare(`SELECT source,category,title,SUM(quantity) quantity,SUM(cents) cents,COUNT(DISTINCT sale_id) sales FROM tpj_sales_report_lines WHERE environment=? AND julianday(recognized_at)>=julianday(?) AND julianday(recognized_at)<julianday(?) AND (?='' OR source=?) GROUP BY source,category,title ORDER BY quantity ${rank==='least'?'ASC':'DESC'},source,category,title LIMIT 101 OFFSET ?`).bind(...bb,paging.rank),
 db.prepare(ct+`SELECT p.period,x.source,x.method,SUM(x.tax_cents) recognized_tax_cents,SUM(x.refunded_tax) refunded_tax_cents,SUM(x.unknown) unknown_refunds FROM (SELECT environment,source,method,occurred_at,tax_cents,0 refunded_tax,0 unknown FROM tpj_recognized_tax_methods UNION ALL SELECT environment,source,method,occurred_at,0,tax_cents,tax_cents IS NULL FROM tpj_sales_report_refunds) x JOIN periods p ON julianday(x.occurred_at)>=julianday(p.start) AND julianday(x.occurred_at)<julianday(p.end) WHERE x.environment=? AND (?='' OR x.source=?) GROUP BY p.period,x.source,x.method`).bind(...b),
 db.prepare(`SELECT COUNT(CASE WHEN t.method='cash' THEN 1 END) cash_entries,COUNT(c.cash_rounding_cents) rounding_known,SUM(CASE WHEN t.kind='refund' THEN -c.cash_rounding_cents ELSE c.cash_rounding_cents END) rounding_cents,COUNT(CASE WHEN t.method='card' THEN 1 END) card_entries,COUNT(c.third_party_fee_cents) third_party_known,SUM(c.third_party_fee_cents) third_party_cents FROM tpj_transactions t LEFT JOIN tpj_report_tender_reconciliation c ON c.transaction_id=t.id AND c.environment=t.environment WHERE t.environment=? AND julianday(t.occurred_at)>=julianday(?) AND julianday(t.occurred_at)<julianday(?) AND (?='' OR t.source=?) AND t.status<>'waiting'`).bind(...bb),
 db.prepare(`SELECT t.id,t.reference,t.source,t.method,t.kind,t.amount_cents,t.occurred_at,c.cash_rounding_cents,c.third_party_fee_cents,c.evidence_reference FROM tpj_transactions t LEFT JOIN tpj_report_tender_reconciliation c ON c.transaction_id=t.id AND c.environment=t.environment WHERE t.environment=? AND julianday(t.occurred_at)>=julianday(?) AND julianday(t.occurred_at)<julianday(?) AND (?='' OR t.source=?) AND t.method IN('cash','card') AND t.status<>'waiting' ORDER BY t.occurred_at DESC,t.id LIMIT 101 OFFSET ?`).bind(...bb,paging.tender),
 db.prepare('SELECT kind,statement_at,cents,evidence_reference FROM tpj_report_balance_statements WHERE environment=? ORDER BY statement_at DESC,kind LIMIT 20').bind(environment),
 db.prepare(`SELECT COUNT(*) holds FROM tpj_sales_report_recognition s WHERE s.environment=? AND s.recognition_jd>=julianday(?) AND s.recognition_jd<julianday(?) AND (?='' OR s.source=?) AND EXISTS(SELECT 1 FROM tpj_sales_report_tenders t JOIN tpj_dispute_register_all d ON d.environment=t.environment AND d.square_payment_id=t.provider_id WHERE t.sale_id=s.sale_id AND t.environment=s.environment AND d.provider_state NOT IN('WON','INQUIRY_CLOSED'))`).bind(...bb),
 db.prepare(`SELECT source,category,SUM(quantity) quantity,SUM(cents) cents FROM tpj_sales_report_lines WHERE environment=? AND julianday(recognized_at)>=julianday(?) AND julianday(recognized_at)<julianday(?) AND (?='' OR source=?) GROUP BY source,category ORDER BY source,category`).bind(...bb),
 db.prepare(`SELECT s.sale_id,s.source,s.recognized_at,s.discount_cents+s.post_discount_cents discount_cents,c.comp_cents FROM tpj_sales_report_recognition s LEFT JOIN tpj_report_comp_classifications c ON c.environment=s.environment AND c.sale_id=s.sale_id WHERE s.environment=? AND s.recognition_jd>=julianday(?) AND s.recognition_jd<julianday(?) AND (?='' OR s.source=?) AND s.discount_cents+s.post_discount_cents>0 ORDER BY s.recognized_at DESC,s.sale_id LIMIT 101 OFFSET ?`).bind(...bb,paging.comp),
 db.prepare(`SELECT SUM(c.comp_cents) comps,SUM(CASE WHEN s.discount_cents+s.post_discount_cents>0 AND c.comp_cents IS NULL THEN 1 ELSE 0 END) unknown_comps FROM tpj_sales_report_recognition s LEFT JOIN tpj_report_comp_classifications c ON c.environment=s.environment AND c.sale_id=s.sale_id WHERE s.environment=? AND s.recognition_jd>=julianday(?) AND s.recognition_jd<julianday(?) AND (?='' OR s.source=?)`).bind(...bb),
 db.prepare(deferredCT+`SELECT COALESCE(SUM(CASE WHEN t.kind='payment' THEN t.principal_cents ELSE -t.principal_cents END),0) deferred_cents FROM tpj_sales_report_tenders t JOIN deferred_eligible d ON d.environment=t.environment AND d.sale_id=t.sale_id AND d.source=t.source WHERE t.environment=? AND julianday(t.occurred_at)>=julianday(?) AND julianday(t.occurred_at)<julianday(?) AND (?='' OR t.source=?)`).bind(...deferredArgs,...bb),
 db.prepare(`SELECT COALESCE(SUM(CASE WHEN t.kind='payment' THEN t.principal_cents ELSE -t.principal_cents END),0) deposits_cents FROM tpj_sales_report_tenders t JOIN tpj_sales_report_recognition s ON s.environment=t.environment AND s.sale_id=t.sale_id AND s.source=t.source WHERE s.environment=? AND s.recognition_jd>=julianday(?) AND s.recognition_jd<julianday(?) AND (?='' OR s.source=?) AND julianday(t.occurred_at)<s.recognition_jd`).bind(...bb)
 ]);const [sales,refunds,unallocated,counters,review,items,tax,coverage,tenders,balances,holds,categories,compReview,comps,deferred,deposits]=data.map(x=>x.results);const total={sales:0,items_cents:0,service_cents:0,net_sales_cents:0,tax_cents:0,net_tax_cents:0,discount_cents:0,gross_cents:0,missing_discount:0,admissions_without_separate_tax:0,returns_cents:0,unresolved_refunds:0,unallocated_entries:unallocated[0].entries,unallocated_cents:unallocated[0].cents,dispute_holds:holds[0].holds};
 const rows=periods.map(p=>{const r={period:p.label,sales:0,net_sales_cents:0,returns_cents:0,unresolved_refunds:0};for(const x of sales.filter(x=>x.period===p.label)){for(const k of ['sales','items_cents','service_cents','tax_cents','discount_cents','gross_cents','missing_discount','admissions_without_separate_tax'])total[k]+=x[k]||0;r.sales+=x.sales;r.net_sales_cents+=x.net_before_returns_cents;total.net_tax_cents+=x.tax_cents;}for(const x of refunds.filter(x=>x.period===p.label)){r.net_sales_cents-=x.returns_cents||0;r.returns_cents+=x.returns_cents||0;r.unresolved_refunds+=x.unresolved_refunds;total.net_tax_cents-=x.refunded_tax_cents||0;}for(const k of ['net_sales_cents','returns_cents','unresolved_refunds'])total[k]+=r[k];return r;});total.incomplete=Boolean(total.unallocated_entries||total.unresolved_refunds||total.dispute_holds);if(total.missing_discount){total.gross_cents=null;total.discount_cents=null;}
 total.comps_cents=comps[0].comps;total.unknown_comps=comps[0].unknown_comps||0;total.deferred_cents=deferred[0].deferred_cents;total.redeemed_deposits_cents=deposits[0].deposits_cents;return {totals:total,rows,compReview:compReview.slice(0,100),items:items.slice(0,100),categories,refundReview:review.slice(0,100),counterReview:counters.slice(0,100),tax,coverage:coverage[0],tenders:tenders.slice(0,100),balances,more:[items,review,counters,tenders,compReview].some(x=>x.length>100),pages:{rank:items.length>100,counter:counters.length>100,refund:review.length>100,tender:tenders.length>100,comp:compReview.length>100},basis:'Fulfilled orders with exactly matched recorded principal, fully paid invoice snapshots, recorded paid admissions at saved purchase prices and owner-classified counter receipts. Admission tax is not separately recorded; no tax exemption or remittance is inferred. Unmatched tenders, unknown returns and disputes remain outside the certified total. No payout or tax remittance inferred.'};
}

async function tpjRecoveryClassify(request,env){await tpjAdmin(request,env);if(request.method!=='POST')throw tpjError('Method not allowed.',405);const b=await tpjReadJSON(request,5000),db=env.DB,environment=tpjOwnerEnv(env),now=new Date().toISOString(),integer=n=>Number.isSafeInteger(n)&&n>=0&&n<=100000000,reason=typeof b.reason==='string'?b.reason.trim():'';if(b.action==='comp'){if(b.acknowledged!==true||reason.length<3||reason.length>300||typeof b.saleId!=='string'||!b.saleId||b.saleId.length>500||!integer(b.compCents))throw tpjError('Confirm a documented discount allocation.',422);const prior=await db.prepare('SELECT comp_cents,reason FROM tpj_report_comp_classifications WHERE environment=? AND sale_id=?').bind(environment,b.saleId).first();if(prior){if(prior.comp_cents===b.compCents&&prior.reason===reason)return tpjJSON({ok:true,repeated:true});throw tpjError('Different allocation already recorded.',409);}try{await db.prepare('INSERT INTO tpj_report_comp_classifications VALUES(?,?,?,?,?)').bind(environment,b.saleId,b.compCents,reason,now).run();}catch(e){if(/REPORT_|constraint/i.test(e.message))throw tpjError('Comp amount exceeds the recorded discount.',409);throw e;}return tpjJSON({ok:true});}if(b.acknowledged!==true||reason.length<3||reason.length>300||typeof b.transactionId!=='string'||!b.transactionId||b.transactionId.length>400)throw tpjError('Confirm the original evidence and enter a reason.',422);let table,record;
 if(b.action==='refund'&&[b.returnCents,b.taxCents,b.otherCents].every(integer)){table='tpj_report_refund_classifications';record={return_cents:b.returnCents,tax_cents:b.taxCents,other_cents:b.otherCents,reason};}
 else if(b.action==='counter'&&['sale','non_sale'].includes(b.classification)&&[b.itemsCents,b.serviceCents,b.taxCents,b.discountCents].every(integer)){table='tpj_report_counter_sales';record={classification:b.classification,item_cents:b.itemsCents,service_cents:b.serviceCents,tax_cents:b.taxCents,discount_cents:b.discountCents,reason};}
 else throw tpjError('Invalid receipt classification.',422);
 const prior=await db.prepare('SELECT * FROM '+table+' WHERE transaction_id=? AND environment=?').bind(b.transactionId,environment).first();if(prior){if(Object.entries(record).every(([k,v])=>prior[k]===v))return tpjJSON({ok:true,repeated:true});throw tpjError('Different evidence already exists for this receipt.',409);}try{await db.prepare('INSERT INTO '+table+'(transaction_id,environment,'+Object.keys(record).join(',')+',created_at) VALUES('+Array(Object.keys(record).length+3).fill('?').join(',')+')').bind(b.transactionId,environment,...Object.values(record),now).run();}catch(e){if(/REPORT_|constraint/i.test(e.message))throw tpjError('The allocation does not match the recorded receipt or exceeds the original amount.',409);throw e;}return tpjJSON({ok:true});}
async function tpjRecoveryReconcile(request,env){await tpjAdmin(request,env);if(request.method!=='POST')throw tpjError('Method not allowed.',405);const b=await tpjReadJSON(request,5000),db=env.DB,environment=tpjOwnerEnv(env),now=new Date().toISOString(),ref=typeof b.evidenceReference==='string'?b.evidenceReference.trim():'';if(b.acknowledged!==true||ref.length<3||ref.length>180||!Number.isSafeInteger(b.cents)||Math.abs(b.cents)>1000000000)throw tpjError('Confirm and enter the original statement evidence.',422);if(b.action==='balance'){const at=typeof b.statementAt==='string'&&Number.isFinite(Date.parse(b.statementAt))?new Date(b.statementAt).toISOString():null;if(!at||at>now||!['available','settled'].includes(b.kind))throw tpjError('Enter a past statement date and type.',422);await db.prepare('INSERT OR IGNORE INTO tpj_report_balance_statements VALUES(?,?,?,?,?,?)').bind(environment,at,b.kind,b.cents,ref,now).run();const row=await db.prepare('SELECT cents,evidence_reference FROM tpj_report_balance_statements WHERE environment=? AND statement_at=? AND kind=?').bind(environment,at,b.kind).first();if(!row||row.cents!==b.cents||row.evidence_reference!==ref)throw tpjError('Different statement evidence already recorded.',409);return tpjJSON({ok:true});}
 if(!['rounding','thirdPartyFee'].includes(b.action)||typeof b.transactionId!=='string'||!b.transactionId||b.transactionId.length>400||(b.action==='rounding'?Math.abs(b.cents)>4:b.cents<0))throw tpjError('Enter valid receipt evidence.',422);const rounding=b.action==='rounding'?b.cents:null,fee=b.action==='thirdPartyFee'?b.cents:null;const prior=await db.prepare('SELECT * FROM tpj_report_tender_reconciliation WHERE transaction_id=? AND environment=?').bind(b.transactionId,environment).first();if(prior){if(prior.cash_rounding_cents===rounding&&prior.third_party_fee_cents===fee&&prior.evidence_reference===ref)return tpjJSON({ok:true,repeated:true});throw tpjError('Different receipt evidence already recorded.',409);}try{await db.prepare('INSERT INTO tpj_report_tender_reconciliation VALUES(?,?,?,?,?,?)').bind(b.transactionId,environment,rounding,fee,ref,now).run();}catch(e){if(/REPORT_|constraint/i.test(e.message))throw tpjError('Evidence does not match the recorded tender.',409);throw e;}return tpjJSON({ok:true});}

async function tpjOwnerOverview(request, env) {
  await tpjAdmin(request, env);
  if (request.method !== "GET") throw tpjError("Method not allowed.", 405);
  const db = env.DB;
  const url = new URL(request.url);
  const section = url.searchParams.get("section") || "home";
  const q = (url.searchParams.get("q") || "").trim().toLowerCase().slice(0, 200);
  const now = new Date();
  const local = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(now);
  const month = local.slice(0, 7);
  const environment = String(env.SQUARE_ENVIRONMENT || "").trim().toLowerCase() === "sandbox" ? "sandbox" : "production";
  if(section==='verified-sales'){
    const from=url.searchParams.get('from')||month+'-01',to=url.searchParams.get('to')||local;
    const day=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
    if(!day(from)||!day(to)||from>to||Date.parse(to)-Date.parse(from)>365*86400000)throw tpjError('Choose up to 366 days.',422);
    const group=url.searchParams.get('group')||'day',source=url.searchParams.get('source')||'';
    const rank=url.searchParams.get('rank')||'top',offset=Number(url.searchParams.get('offset')||0),weekStart=Number(url.searchParams.get('weekStart')??1),compare=url.searchParams.get('compare')||'';
    const paging=Object.fromEntries(['counter','refund','rank','tender','comp'].map(k=>[k,Number(url.searchParams.get(k+'Offset')??offset)]));
    if(!['day','week','month','year'].includes(group)||!['','shop','cake_builder','independent_cash','independent_card','independent_invoice','event','gift_card_load'].includes(source)||
       !['top','least'].includes(rank)||!Number.isSafeInteger(offset)||offset<0||offset%100||!Number.isInteger(weekStart)||weekStart<0||weekStart>6||!['','previous','year'].includes(compare)||Object.values(paging).some(n=>!Number.isSafeInteger(n)||n<0||n%100||n>1000000))throw tpjError('Choose a valid report filter.',422);
    const periods=tpjRecoveryPeriods(from,to,group,weekStart),evidence=await tpjRecoverySales(env,periods,source,paging,rank);
    let comparison=null;
    if(compare){const span=Math.round((Date.parse(to)-Date.parse(from))/86400000)+1,shift=TPJWorkflow.plan.shiftDay,prior=d=>{if(compare==='previous')return shift(d,-span);const dt=new Date(d+'T00:00:00Z'),m=dt.getUTCMonth(),day=dt.getUTCDate();dt.setUTCDate(1);dt.setUTCFullYear(dt.getUTCFullYear()-1);dt.setUTCDate(Math.min(day,new Date(Date.UTC(dt.getUTCFullYear(),m+1,0)).getUTCDate()));return dt.toISOString().slice(0,10);};const pf=prior(from),pt=prior(to),previous=await tpjRecoverySales(env,tpjRecoveryPeriods(pf,pt,group,weekStart),source);comparison={from:pf,to:pt,totals:previous.totals};}
    const json=JSON.stringify(periods),ct=`WITH periods AS (SELECT json_extract(value,'$.label') period,json_extract(value,'$.start') start,json_extract(value,'$.end') end FROM json_each(?)) `;
    const [collections,fees,activity]=await db.batch([
      db.prepare(ct+`SELECT p.period,t.source,t.method,t.status,COUNT(*) entries,SUM(CASE WHEN t.kind='payment' AND t.status<>'waiting' THEN t.amount_cents ELSE 0 END) payments,SUM(CASE WHEN t.kind='refund' AND t.status<>'waiting' THEN t.amount_cents ELSE 0 END) refunds,SUM(CASE WHEN t.kind='payment' AND t.status='waiting' THEN t.amount_cents ELSE 0 END) pending,SUM(CASE WHEN t.status<>'waiting' THEN CASE WHEN t.kind='payment' THEN 1 ELSE -1 END*COALESCE(tip.tip_cents,0) ELSE 0 END) tips FROM tpj_transactions t LEFT JOIN tpj_transaction_tip_amounts tip ON tip.transaction_id=t.id JOIN periods p ON julianday(t.occurred_at)>=julianday(p.start) AND julianday(t.occurred_at)<julianday(p.end) WHERE t.environment=? AND (?='' OR t.source=?) GROUP BY p.period,t.source,t.method,t.status ORDER BY p.period,t.source,t.method`).bind(json,environment,source,source),
      db.prepare(ct+`SELECT p.period,t.source,json_extract(j.value,'$.type') type,SUM(json_extract(j.value,'$.cents')) cents,COUNT(*) entries FROM tpj_provider_payment_latest m JOIN tpj_transactions t ON t.id=m.transaction_id JOIN json_each(COALESCE(m.fees_json,'[]')) j JOIN periods p ON julianday(json_extract(j.value,'$.effectiveAt'))>=julianday(p.start) AND julianday(json_extract(j.value,'$.effectiveAt'))<julianday(p.end) WHERE m.environment=? AND (?='' OR t.source=?) GROUP BY p.period,t.source,type ORDER BY p.period,t.source,type`).bind(json,environment,source,source),
      db.prepare(`SELECT id,stamp,area,action,reference FROM tpj_operational_activity WHERE (environment='' OR environment=?) AND julianday(stamp)>=julianday(?) AND julianday(stamp)<julianday(?) ORDER BY julianday(stamp) DESC,id LIMIT 100`).bind(environment,periods[0].start,periods.at(-1).end)
    ]);
    return tpjJSON({ok:true,environment,from,to,group,source,rank,offset,paging,weekStart,compare,comparison,revenueBalance:evidence.balances.find(b=>b.kind==='available')||null,collections:collections.results,fees:fees.results,activity:activity.results,salesEvidence:{...evidence,moreItems:evidence.pages.rank}});
  }
  // Read-only homepage traffic summary: use the existing privacy-aware aggregate report.
  if (section === "home-traffic") {
    const periods = tpjRecoveryPeriods(month + '-01', local, 'summary');
    const traffic = await tpjTrafficReport(env, [periods[0].start, periods[0].end]);
    return tpjJSON({ok:true, from:month+'-01', through:local, enabled:traffic.enabled,
      firstEnabledAt:traffic.firstEnabledAt, carts:traffic.carts, version:traffic.version, views:traffic.views, asOf:traffic.asOf});
  }
  if (section === "home-operations") {
    // Reuse existing operational evidence, with environment separation and no PII.
    const end=TPJWorkflow.plan.shiftDay(local,7);
    const [activity,campaigns,tickets,production]=await db.batch([
      db.prepare(`SELECT stamp,area,action,reference FROM tpj_operational_activity WHERE (environment='' OR environment=?) ORDER BY julianday(stamp) DESC,id LIMIT 6`).bind(environment),
      db.prepare(`SELECT id,name,kind,starts_at,ends_at,state FROM tpj_menu_campaigns WHERE archived_at IS NULL AND state IN ('draft','published') AND julianday(ends_at)>julianday(?) ORDER BY julianday(starts_at),id LIMIT 6`).bind(now.toISOString()),
      db.prepare(`SELECT COUNT(*) issued,COALESCE(SUM(ticket.checked_in_at IS NOT NULL),0) checked_in FROM tpj_issued_tickets ticket JOIN tpj_ticket_purchases p ON p.id=ticket.purchase_id AND p.status='paid' JOIN tpj_ticket_holds hold ON hold.id=p.id JOIN tpj_ticket_events ev ON ev.page_id=hold.event_id WHERE p.environment=? AND julianday(ev.event_ends)>julianday(?) AND NOT EXISTS(SELECT 1 FROM tpj_ticket_refunded_seats s WHERE s.purchase_id=ticket.purchase_id AND s.seat_number=ticket.seat_number) AND NOT EXISTS(SELECT 1 FROM tpj_provider_review_holds h WHERE h.environment=p.environment AND h.source='event' AND h.reference=p.id) AND NOT EXISTS(SELECT 1 FROM tpj_ticket_refunds WHERE purchase_id=p.id AND status IN ('pending','completed','review'))`).bind(environment,now.toISOString()),
      db.prepare(`SELECT COUNT(*) count FROM tpj_production_tasks WHERE environment=? AND archived_at IS NULL AND date>=? AND date<?`).bind(environment,local,end)
    ]);
    const volumeThrough=now.toISOString().slice(0,10);
    const volume=await db.prepare(`SELECT substr(r.created_at,1,10) day,COUNT(*) count FROM tpj_requests r
      WHERE r.created_at>=? AND r.created_at<? AND NOT EXISTS(SELECT 1 FROM tpj_owner_test_history h WHERE h.request_id=r.id)
      AND NOT EXISTS(SELECT 1 FROM tpj_order_management m WHERE m.request_id=r.id AND m.is_test=1)
      GROUP BY day ORDER BY day`).bind(TPJWorkflow.plan.shiftDay(volumeThrough,-6),TPJWorkflow.plan.shiftDay(volumeThrough,1)).all();
    return tpjJSON({ok:true,volumeThrough,volume:volume.results,activity:activity.results,campaigns:campaigns.results,tickets:tickets.results[0],productionCount:production.results[0].count});
  }
  if (section === "home-sales-comparison") {
    // Identical accounting helper and equal-length preceding period used by Reports.
    const from=month+'-01',length=Math.round((Date.parse(TPJWorkflow.plan.shiftDay(local,1))-Date.parse(from))/86400000);
    const pf=TPJWorkflow.plan.shiftDay(from,-length),pt=TPJWorkflow.plan.shiftDay(local,-length);
    const evidence=await tpjRecoverySales(env,tpjRecoveryPeriods(pf,pt));
    return tpjJSON({ok:true,from:pf,to:pt,totals:evidence.totals,rows:evidence.rows});
  }
  if (section === "attention") {
    // One work item per owning order and distinct unresolved reason. No synthetic acknowledgement state.
    const kind=url.searchParams.get('kind')||'', source=url.searchParams.get('source')||'', offset=Number(url.searchParams.get('offset')||0);
    if(!['','payment','cancellation','notification','inquiry'].includes(kind)||!['',...TPJ_ORDER_CHANNELS,'invoice','contract','gift_card_load','event'].includes(source)||!Number.isSafeInteger(offset)||offset<0||offset>1000000)throw tpjError('Choose valid attention filters.',422);
    const channel=tpjOrderChannelCondition('r',source),orderChannel=['',...TPJ_ORDER_CHANNELS].includes(source);
    const cte=`WITH base AS (
      SELECT r.id,r.customer_name customer,r.customer_email email,ref.reference,r.source,r.status,r.created_at,r.updated_at,r.fulfillment_date,m.manual_stage,m.archived_at,${tpjOrderTagsSQL('r')} AS channels,${tpjOrderCampaignSQL('r')} AS campaigns,
      (SELECT MIN(o.updated_at) FROM tpj_offers o WHERE o.request_id=r.id AND o.environment=? AND o.payment_review=1) review_at,
      (SELECT MIN(c.received_at) FROM tpj_cancellation_requests c JOIN tpj_offers o ON o.id=c.offer_id WHERE o.request_id=r.id AND o.environment=? AND o.status!='CLOSED') cancellation_at,
      (SELECT COUNT(*) FROM tpj_cancellation_requests c JOIN tpj_offers o ON o.id=c.offer_id WHERE o.request_id=r.id) cancellation_count,
      (SELECT COUNT(*) FROM tpj_notifications n WHERE n.request_id=r.id AND n.state='failed') failures,
      (SELECT MIN(n.created_at) FROM tpj_notifications n WHERE n.request_id=r.id AND n.state='failed') notification_at,
      (SELECT COUNT(*) FROM tpj_notifications n WHERE n.request_id=r.id AND n.state='failed' AND n.recipient_type='customer' AND LOWER(COALESCE(n.last_error,'')) NOT LIKE '%delivery may have occurred%' AND LOWER(COALESCE(n.last_error,'')) NOT LIKE '%review the inbox%') retryable,
      EXISTS(SELECT 1 FROM tpj_offers o WHERE o.request_id=r.id AND o.status!='CLOSED') active_offer
      FROM tpj_requests r LEFT JOIN tpj_order_management m ON m.request_id=r.id LEFT JOIN tpj_display_references ref ON ref.request_id=r.id
      WHERE COALESCE(m.purging,0)=0 AND ${orderChannel?channel.sql:'0=1'}
        AND (?='' OR instr(lower(r.customer_name||' '||r.customer_email||' '||COALESCE(ref.reference,'')||' '||r.id||' '||r.payload_json||' '||${tpjOrderCampaignSQL('r')}),?)>0)
    ), order_work AS (
      SELECT id,customer,reference,source,fulfillment_date,'payment' kind,'Payment needs review' reason,1 priority,COALESCE(review_at,updated_at) stamp,'Updated' stamp_label,0 failures,0 retryable FROM base WHERE review_at IS NOT NULL OR status='payment_review'
      UNION ALL SELECT id,customer,reference,source,fulfillment_date,'cancellation','Cancellation requested',2,COALESCE(cancellation_at,updated_at),'Requested',0,0 FROM base WHERE cancellation_at IS NOT NULL OR (status='cancellation_requested' AND cancellation_count=0)
      UNION ALL SELECT id,customer,reference,source,fulfillment_date,'notification','Notification failed',3,notification_at,'Queued',failures,retryable FROM base WHERE failures>0
      UNION ALL SELECT id,customer,reference,source,fulfillment_date,'inquiry','New inquiry',4,created_at,'Received',0,0 FROM base WHERE archived_at IS NULL AND status NOT IN ('cancelled','declined','completed','payment_review','cancellation_requested') AND active_offer=0 AND (status='submitted' AND manual_stage IS NULL OR manual_stage='new')
    ), external_raw AS (
      SELECT * FROM (SELECT i.id,COALESCE(json_extract(i.content_json,'$.customer'),i.id)||' · '||COALESCE(json_extract(i.content_json,'$.email'),'') customer,COALESCE(json_extract(i.content_json,'$.invoiceReference'),'INV-'||i.id) reference,'invoice' source,'' fulfillment_date,'notification' kind,'Invoice delivery needs review' reason,3 priority,MIN(j.created_at) stamp,'Queued' stamp_label,COUNT(*) failures,0 retryable,'' event_id FROM tpj_invoice_mail_jobs j JOIN tpj_independent_invoice_balances i ON i.id=j.invoice_id WHERE j.environment=? AND i.environment=j.environment AND j.state='failed' AND (j.last_error LIKE 'Uncertain:%' OR (i.canceled_at IS NULL AND (j.kind='invoice' OR i.balance>0) AND NOT EXISTS(SELECT 1 FROM tpj_invoice_mail_jobs newer WHERE newer.invoice_id=j.invoice_id AND newer.kind=j.kind AND (newer.created_at>j.created_at OR (newer.created_at=j.created_at AND newer.id>j.id)) AND newer.state IN ('pending','processing','sent','failed')))) GROUP BY i.id
      UNION ALL SELECT c.id,c.recipient_name||' · '||c.recipient_email,c.title,'contract','','notification','Contract delivery needs review',3,MIN(j.created_at),'Queued',COUNT(*),0,'' FROM tpj_contract_sign_mail j JOIN tpj_independent_contracts c ON c.id=j.contract_id WHERE j.environment=? AND c.environment=j.environment AND j.state IN ('failed','uncertain') AND (j.state='uncertain' OR (c.canceled_at IS NULL AND (j.kind='signed' OR (NOT EXISTS(SELECT 1 FROM tpj_contract_recipient_signatures x WHERE x.contract_id=c.id) AND EXISTS(SELECT 1 FROM tpj_contract_sign_links l WHERE l.id=j.link_id AND l.revoked_at IS NULL AND julianday(l.expires_at)>julianday('now')) AND (j.kind<>'code' OR (julianday(j.expires_at)>julianday('now') AND NOT EXISTS(SELECT 1 FROM tpj_contract_sign_mail newer WHERE newer.contract_id=c.id AND newer.kind='code' AND (newer.created_at>j.created_at OR (newer.created_at=j.created_at AND newer.id>j.id))))))))) GROUP BY c.id
      UNION ALL SELECT p.id,p.buyer_email,p.id,'gift_card_load','','notification','Gift card delivery needs review',3,MIN(j.created_at),'Queued',COUNT(*),0,'' FROM tpj_gift_email_jobs j JOIN tpj_gift_purchases p ON p.id=j.purchase_id WHERE j.environment=? AND p.environment=j.environment AND j.state='failed' GROUP BY p.id
      UNION ALL SELECT p.id,p.buyer_email,p.id,'event','','notification','Ticket delivery needs review',3,COALESCE(m.delivery_updated_at,m.created_at,p.created_at),'Recorded',1,0,h.event_id FROM tpj_ticket_purchases p JOIN tpj_ticket_holds h ON h.id=p.id LEFT JOIN tpj_ticket_mail_jobs j ON j.purchase_id=p.id LEFT JOIN tpj_ticket_confirmation_preview m ON m.purchase_id=p.id WHERE p.environment=? AND (j.state='failed' OR (j.purchase_id IS NULL AND m.delivery_state='unconfirmed')))
      UNION ALL SELECT * FROM (SELECT i.id,COALESCE(json_extract(i.content_json,'$.customer'),i.id)||' · '||COALESCE(json_extract(i.content_json,'$.email'),''),COALESCE(json_extract(i.content_json,'$.invoiceReference'),'INV-'||i.id),'invoice','','payment','Invoice payment needs review',1,MIN(a.updated_at),'Updated',0,0,'' FROM tpj_card_collection_attempts a JOIN tpj_independent_invoices i ON i.id=a.invoice_id WHERE a.environment=? AND i.environment=a.environment AND (a.state='review' OR EXISTS(SELECT 1 FROM tpj_collection_refund_requests f WHERE f.attempt_id=a.id AND f.state='review') OR EXISTS(SELECT 1 FROM tpj_provider_review_holds f WHERE f.environment=i.environment AND f.source='independent_invoice' AND f.reference='INV-'||i.id)) GROUP BY i.id
      UNION ALL SELECT p.id,p.buyer_email,p.id,'gift_card_load','','payment','Gift card payment or refund needs review',1,p.updated_at,'Updated',0,0,'' FROM tpj_gift_purchases p WHERE p.environment=? AND ((p.status='review' AND NOT EXISTS(SELECT 1 FROM tpj_gift_load_refunds f WHERE f.purchase_id=p.id AND f.status='completed' AND f.mode='full_unused')) OR EXISTS(SELECT 1 FROM tpj_gift_load_refunds f WHERE f.purchase_id=p.id AND f.status='review') OR EXISTS(SELECT 1 FROM tpj_gift_card_cashouts f WHERE f.purchase_id=p.id AND f.status='review') OR EXISTS(SELECT 1 FROM tpj_provider_review_holds f WHERE f.environment=p.environment AND f.source='gift_card_load' AND f.reference=p.id))
      UNION ALL SELECT p.id,p.buyer_email,p.id,'event','','payment','Ticket payment or refund needs review',1,p.updated_at,'Updated',0,0,h.event_id FROM tpj_ticket_purchases p JOIN tpj_ticket_holds h ON h.id=p.id WHERE p.environment=? AND (p.status='review' OR EXISTS(SELECT 1 FROM tpj_ticket_refunds f WHERE f.purchase_id=p.id AND f.status='review') OR EXISTS(SELECT 1 FROM tpj_provider_review_holds f WHERE f.environment=p.environment AND f.source='event' AND f.reference=p.id)))
    ), work AS (
      SELECT w.*, '' event_id,b.channels,b.campaigns,b.archived_at FROM order_work w JOIN base b ON b.id=w.id
      UNION ALL SELECT x.*,'[]','[]',NULL FROM external_raw x WHERE (?='' OR x.source=?) AND (?='' OR instr(lower(x.customer||' '||x.reference||' '||x.id),?)>0)
    )`;
    const args=[environment,environment,...(orderChannel?channel.args:[]),q,q,...Array(7).fill(environment),source,source,q,q];
    const [page,summary]=await db.batch([
      db.prepare(cte+` SELECT *,CASE WHEN source IN ('shop','cake_builder') THEN id ELSE source||':'||id END||':'||kind AS workId FROM work WHERE (?='' OR kind=?) ORDER BY priority,stamp,id,kind LIMIT 51 OFFSET ?`).bind(...args,kind,kind,offset),
      db.prepare(cte+` SELECT kind,COUNT(*) AS count FROM work GROUP BY kind`).bind(...args)
    ]);
    const results=page.results.slice(0,50).map(row=>({...row,channels:JSON.parse(row.channels||"[]"),campaigns:JSON.parse(row.campaigns||"[]")}));
    const providerItems=results.filter(r=>r.kind==='payment'&&['invoice','gift_card_load','event'].includes(r.source));
    if(providerItems.length){const holds=(await db.prepare(`SELECT h.source,h.reference,h.provider_case_id,h.kind,h.provider_state,d.respond_by FROM tpj_provider_review_holds h LEFT JOIN tpj_cross_channel_disputes d ON h.kind='dispute' AND d.id=h.provider_case_id WHERE h.environment=? AND h.reference IN (SELECT value FROM json_each(?))`).bind(environment,JSON.stringify(providerItems.map(r=>r.source==='invoice'?'INV-'+r.id:r.id))).all()).results;for(const r of providerItems)r.providerCases=holds.filter(h=>h.source===(r.source==='invoice'?'independent_invoice':r.source)&&h.reference===(r.source==='invoice'?'INV-'+r.id:r.id));}
    const counts={payment:0,cancellation:0,notification:0,inquiry:0};for(const row of summary.results)counts[row.kind]=row.count;
    let schedule;
    if(url.searchParams.get('schedule')==='1'){
      try{const through=TPJWorkflow.plan.shiftDay(local,29),daily=await tpjCalendarRangeDetails(env,local,through,[]);schedule={from:local,to:through,items:Object.values(daily).flatMap(d=>d.conflicts.map(c=>({...c,date:d.date}))),available:true};}
      catch{schedule={available:false};}
    }
    return tpjJSON({ ok: true, items: results,counts,nextOffset:page.results.length>50?offset+50:null,offset,asOf:now.toISOString(),...(schedule?{schedule}:{}) });
  }
  if (section === "search") {
    if (q.length < 2) return tpjJSON({ ok: true, orders: [], pages: [], products: [], gifts: [], tickets: [] });
    const [orders, pages, catalog, gifts, tickets] = await Promise.all([
      db.prepare(`
        SELECT r.id, r.customer_name AS customer, r.customer_email AS email, ref.reference
        FROM tpj_requests r LEFT JOIN tpj_display_references ref ON ref.request_id = r.id
        WHERE instr(lower(r.customer_name), ?) > 0 OR instr(lower(r.customer_email), ?) > 0
          OR instr(lower(COALESCE(ref.reference,'')), ?) > 0 OR instr(lower(r.id),?)>0
          OR instr(lower(COALESCE(json_extract(r.payload_json,'$.order.items'),'')||' '||${tpjOrderCampaignSQL('r')}),?)>0 ORDER BY r.created_at DESC LIMIT 10
      `).bind(q, q, q,q,q).all(),
      db.prepare(`
        SELECT page.id, page.template, route.slug, json_extract(draft.content, '$.title') AS title
        FROM tpj_site_pages page JOIN tpj_site_page_routes route ON route.page_id = page.id AND route.canonical = 1
        JOIN tpj_site_page_revisions draft ON draft.page_id = page.id AND draft.revision = page.draft_revision
        WHERE page.archived_at IS NULL AND page.template <> 'gallery' AND page.id <> 'site-copy'
          AND (instr(lower(json_extract(draft.content, '$.title')), ?) > 0 OR instr(route.slug, ?) > 0)
        ORDER BY route.slug LIMIT 10
      `).bind(q, q).all(),
      TPJBusiness.load(env),
      db.prepare(`SELECT id,buyer_email AS email FROM tpj_gift_purchases WHERE environment=? AND (instr(lower(id),?)>0 OR instr(lower(buyer_email),?)>0) ORDER BY created_at DESC LIMIT 10`).bind(environment,q,q).all(),
      db.prepare(`SELECT p.id,p.buyer_email AS email,h.event_id FROM tpj_ticket_purchases p JOIN tpj_ticket_holds h ON h.id=p.id WHERE p.environment=? AND (instr(lower(p.id),?)>0 OR instr(lower(p.buyer_email),?)>0 OR EXISTS(SELECT 1 FROM tpj_issued_tickets t WHERE t.purchase_id=p.id AND lower(t.code)=?)) ORDER BY p.created_at DESC LIMIT 10`).bind(environment,q,q,q).all()
    ]);
    const {results:commerce}=await db.prepare(`
      WITH primary_results AS (
        SELECT 'inventory' route,name label FROM tpj_inventory_stock
        UNION ALL SELECT 'recipes',json_extract(j.value,'$.name') FROM tpj_settings s,json_each(s.value_json,'$.recipes') j WHERE s.key='owner-recipe-library-v1' AND NOT json_extract(j.value,'$.archived')
        UNION ALL SELECT 'modifiers',json_extract(j.value,'$.name') FROM tpj_modifier_config c,json_each(c.groups_json) j
        UNION ALL SELECT 'cake',json_extract(j.value,'$.name') FROM tpj_builder_config c JOIN tpj_builder_versions v ON v.id=c.draft_id,json_each(v.products) j
        ), secondary_results AS (
        SELECT 'seasonal' route,name label FROM tpj_menu_campaigns WHERE archived_at IS NULL
        UNION ALL SELECT 'menu',offer_name FROM tpj_menu_sales WHERE archived_at IS NULL
        UNION ALL SELECT 'images',COALESCE(json_extract(s.value_json,'$.name'),m.name) FROM tpj_site_media m LEFT JOIN tpj_settings s ON s.key='owner-media:'||m.id WHERE m.archived_at IS NULL
      ) SELECT route,label FROM (SELECT route,label FROM primary_results UNION ALL SELECT route,label FROM secondary_results) WHERE instr(lower(label),?)>0 ORDER BY label LIMIT 40`).bind(q).all();
    return tpjJSON({ ok: true, commerce,orders: orders.results, pages: pages.results,gifts:gifts.results,tickets:tickets.results,
      products: TPJ_M.withCatalog(TPJBusiness.catalog(catalog)).availabilityTargets().filter(([id, label]) => !catalog.config.removed?.includes(id) && label.toLowerCase().includes(q)).slice(0, 10) });
  }
  if (section === "calendar") {
    const from = url.searchParams.get("from") || "";
    const to = url.searchParams.get("to") || "";
    const span = (Date.parse(to) - Date.parse(from)) / 86400000;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) ||
        !Number.isInteger(span) || span < 0 || span > 42) throw tpjError("Choose a calendar window of up to 43 days.");
    TPJWorkflow.plan.dateMS(from);TPJWorkflow.plan.dateMS(to);
    const [bookings,events]=await Promise.all([db.prepare(`SELECT date,COUNT(*) count FROM tpj_bakery_reserved_offers WHERE environment=? AND date BETWEEN ? AND ? AND request_id NOT IN (SELECT request_id FROM tpj_owner_test_history) AND request_id NOT IN (SELECT request_id FROM tpj_order_management WHERE is_test=1) GROUP BY date`).bind(environment,from,to).all(),tpjCalendarEvents(env,from,to)]);
    return tpjJSON({ok:true,bookings:bookings.results,events,...(url.searchParams.get("detail")==="1"?{daily:await tpjCalendarRangeDetails(env,from,to,events)}:{})});
  }
  if (section === "customer") {
    const email = (url.searchParams.get("email") || "").trim().toLowerCase();
    if (!email || email.length > 254) throw tpjError("Choose a customer.");
    const offsets={};for(const k of ['orders','tickets','notes','transactions','invoices','contracts','messages','gifts','collections']){const n=Number(url.searchParams.get(k+'Offset')||0);if(!Number.isSafeInteger(n)||n<0||n>1000000)throw tpjError('Invalid history page.',422);offsets[k]=n;}
    const identity=await db.prepare("SELECT name,phone FROM tpj_customer_directory_activity WHERE email=? AND (environment='' OR environment=?) ORDER BY (name IS NOT NULL AND name<>'') DESC,(channel='order') DESC,stamp DESC,id LIMIT 1").bind(email,environment).first();if(!identity)throw tpjError('Customer not found.',404);
    const [orders, tickets] = await db.batch([
      db.prepare(`SELECT r.id, r.customer_name AS name, r.customer_phone AS phone,
        r.status, r.source, r.created_at AS received, r.fulfillment_date AS fulfillment,
        ref.reference, COALESCE(r.approved_total_cents, r.estimated_total_cents) AS cents
        FROM tpj_requests r LEFT JOIN tpj_display_references ref ON ref.request_id = r.id
        WHERE lower(trim(r.customer_email)) = ? ORDER BY r.created_at DESC, r.id DESC LIMIT 101 OFFSET ?`).bind(email,offsets.orders),
      db.prepare(`SELECT p.id, p.status, p.created_at AS received, h.seats,
        (SELECT net_cents FROM tpj_ticket_price_snapshot WHERE id=h.id) AS cents, route.slug,
        json_extract(revision.content, '$.title') AS title, refund.status AS refundStatus
        FROM tpj_ticket_purchases p JOIN tpj_ticket_holds h ON h.id = p.id
        JOIN tpj_site_pages page ON page.id = h.event_id
        LEFT JOIN tpj_site_page_revisions revision ON revision.page_id = page.id AND revision.revision = page.published_revision
        LEFT JOIN tpj_site_page_routes route ON route.page_id = page.id AND route.canonical = 1
        LEFT JOIN tpj_ticket_refunds refund ON refund.purchase_id = p.id
        WHERE lower(trim(p.buyer_email)) = ? AND p.environment = ?
        ORDER BY p.created_at DESC,p.id LIMIT 101 OFFSET ?`).bind(email, environment,offsets.tickets)
    ]);
    return tpjJSON({ ok: true, customer: { email, name: identity.name || email, phone: identity.phone || "" },
      orders: orders.results.slice(0,100), tickets: tickets.results.slice(0,100),ordersMore:orders.results.length>100,ticketsMore:tickets.results.length>100, ...(await tpjCustomerExtras(env,email,environment,offsets)) });
  }
  if (section === "customers") {
    const offset=Number(url.searchParams.get('offset')||0);if(!Number.isSafeInteger(offset)||offset<0||offset>1000000)throw tpjError('Invalid customer page.',422);
    const {results}=await db.prepare(`WITH activity AS (SELECT * FROM tpj_customer_directory_activity WHERE email<>'' AND email IS NOT NULL AND (environment='' OR environment=?)),ranked AS (SELECT *,ROW_NUMBER() OVER(PARTITION BY email ORDER BY (name IS NOT NULL AND name<>'') DESC,(channel='order') DESC,stamp DESC,id) preference FROM activity) SELECT email,COALESCE(MAX(CASE WHEN preference=1 THEN NULLIF(name,'') END),email) name,SUM(channel='order') requests,SUM(channel='ticket') purchases,MAX(CASE WHEN preference=1 THEN phone END) phone,MAX(stamp) lastOrder,MAX(CASE WHEN channel IN('order','ticket') THEN stamp END) lastPurchase FROM ranked GROUP BY email HAVING ?='' OR instr(email,?)>0 OR MAX(instr(lower(COALESCE(name,'')),?))>0 OR MAX(instr(COALESCE(phone,''),?))>0 ORDER BY lastOrder DESC,email LIMIT 101 OFFSET ?`).bind(environment,q,q,q,q,offset).all();
    return tpjJSON({ok:true,customers:results.slice(0,100),more:results.length>100,offset});
  }
  const moneyRows = await db.prepare(`
    SELECT CASE WHEN source='event' THEN 'ticket' WHEN source='gift_card_load' THEN 'gift card load' WHEN source='independent_cash' THEN 'independent cash' WHEN source='independent_invoice' THEN 'independent invoice' WHEN source='independent_card' THEN 'independent card' ELSE 'order' END AS kind, customer, reference,
      CASE WHEN kind='payment' THEN amount_cents ELSE 0 END AS cents,
      occurred_at AS paidAt, CASE WHEN kind='refund' THEN amount_cents ELSE 0 END AS refunded,
      method,kind AS transactionKind
    FROM tpj_transactions WHERE environment=? AND method<>'gift_card' ORDER BY julianday(occurred_at) DESC,id DESC
  `).bind(environment).all();
  const monthFormatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago", year: "numeric", month: "2-digit"
  });
  const monthly = new Map();
  for (const payment of moneyRows.results) {
    const parts = monthFormatter.formatToParts(new Date(payment.paidAt));
    const period = parts.find(part => part.type === "year").value + "-" + parts.find(part => part.type === "month").value;
    const totals = monthly.get(period) || { month: period, collected: 0, refunded: 0, payments: 0 };
    totals.collected += payment.cents;
    totals.refunded += payment.refunded;
    if(payment.transactionKind==='payment')totals.payments++;
    monthly.set(period, totals);
  }
  if (section === "payments" || section === "reports") {
    const promotions = section !== "reports" ? [] : (await db.prepare(`
      SELECT sale.category, sale.pack_size AS packSize, campaign.name, sale.starts_at AS starts,
        COALESCE(SUM(claim.packs), 0) AS requestedPacks, COUNT(DISTINCT claim.request_id) AS requests,
        COUNT(DISTINCT CASE WHEN EXISTS (
          SELECT 1 FROM tpj_offers o JOIN tpj_payment_intents i ON i.offer_id = o.id
          WHERE o.request_id = claim.request_id AND o.environment = ? AND i.paid_at IS NOT NULL AND i.paid_cents > 0
        ) THEN claim.request_id END) AS paidRequests
      FROM tpj_menu_sales sale LEFT JOIN tpj_menu_campaigns campaign ON campaign.id = sale.campaign_id
      LEFT JOIN tpj_menu_sale_claims claim ON claim.sale_id = sale.id
      GROUP BY sale.id ORDER BY sale.starts_at DESC LIMIT 100
    `).bind(environment).all()).results;
    return tpjJSON({ ok: true, environment, month, months: [...monthly.values()], promotions, giftCards:await tpjGiftSummary(env),
      giftLoads:section==='reports'?(await db.prepare(`SELECT p.id,p.buyer_email,CASE WHEN f.status='completed' AND f.mode='full_unused' THEN 'refunded' WHEN f.status='completed' AND f.mode='unused_cards' THEN 'partially refunded' ELSE p.status END AS status,p.purchase_mode,p.face_cents,p.quantity,COALESCE(p.charged_cents,p.face_cents*p.quantity) AS charged_cents,p.created_at,p.updated_at,CASE WHEN p.status='paid' OR f.status='completed' THEN COALESCE((SELECT SUM(c.balance_cents) FROM tpj_gift_cards c WHERE c.purchase_id=p.id),0) ELSE NULL END AS balance_cents,(SELECT COALESCE(SUM(t.amount_cents),0) FROM tpj_transactions t WHERE t.environment=p.environment AND t.source='gift_card_load' AND t.reference=p.id AND t.kind='refund' AND t.status='complete') AS refunded_cents FROM tpj_gift_purchases p LEFT JOIN tpj_gift_load_refunds f ON f.purchase_id=p.id WHERE p.environment=? ORDER BY p.created_at DESC,p.id LIMIT 101`).bind(environment).all()).results:[],
      payments: moneyRows.results.filter(row => !q || [row.customer, row.reference, row.kind].some(v => String(v || "").toLowerCase().includes(q))).slice(0, 100) });
  }
  const [orders, pending, events, sales, failures, volume, transactionCount, tips] = await db.batch([
    db.prepare(`SELECT r.id, r.customer_name AS customer, r.fulfillment_date AS date,
      r.status, r.source, ref.reference, COALESCE(r.approved_total_cents, r.estimated_total_cents) AS cents
      FROM tpj_requests r LEFT JOIN tpj_display_references ref ON ref.request_id = r.id
      LEFT JOIN tpj_order_management m ON m.request_id = r.id
      WHERE m.archived_at IS NULL ORDER BY r.created_at DESC LIMIT 6`),
    db.prepare(`SELECT COUNT(*) AS count FROM tpj_requests r
      LEFT JOIN tpj_order_management m ON m.request_id = r.id
      WHERE (r.status = 'submitted' AND m.manual_stage IS NULL OR m.manual_stage = 'new') AND m.archived_at IS NULL`),
    db.prepare(`SELECT json_extract(p.content, '$.title') AS title, e.event_starts AS starts, e.venue, route.slug
      FROM tpj_ticket_events e JOIN tpj_site_live_pages p ON p.id = e.page_id
      JOIN tpj_site_page_routes route ON route.page_id = p.id AND route.canonical = 1
      WHERE e.event_ends > ? ORDER BY e.event_starts`).bind(now.toISOString()),
    db.prepare(`SELECT category, price_cents AS cents, ends_at AS ends FROM tpj_menu_sales
      WHERE closed_at IS NULL AND starts_at <= ? AND ends_at > ? ORDER BY ends_at`).bind(now.toISOString(), now.toISOString()),
    db.prepare("SELECT COUNT(*) AS count FROM tpj_notifications WHERE state = 'failed'"),
    db.prepare("SELECT substr(created_at,1,10) AS day, COUNT(*) AS count FROM tpj_requests WHERE created_at >= ? GROUP BY day ORDER BY day")
      .bind(new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()-6)).toISOString()),
    db.prepare("SELECT COUNT(*) count FROM tpj_transactions WHERE environment=? AND status<>'waiting' AND julianday(occurred_at)>=julianday(?) AND julianday(occurred_at)<julianday(?)").bind(environment,new Date(TPJWorkflow.plan.localMS(month+'-01','00:00')).toISOString(),new Date(TPJWorkflow.plan.localMS(TPJWorkflow.plan.shiftDay(local,1),'00:00')).toISOString())
,
    db.prepare("SELECT SUM(CASE WHEN t.kind='payment' THEN v.tip_cents ELSE -v.tip_cents END) cents FROM tpj_transaction_tip_amounts v JOIN tpj_transactions t ON t.id=v.transaction_id WHERE t.environment=? AND julianday(t.occurred_at)>=julianday(?) AND julianday(t.occurred_at)<julianday(?)").bind(environment,new Date(TPJWorkflow.plan.localMS(month+'-01','00:00')).toISOString(),new Date(TPJWorkflow.plan.localMS(TPJWorkflow.plan.shiftDay(local,1),'00:00')).toISOString())
  ]);
  const salesEvidence=await tpjRecoverySales(env,tpjRecoveryPeriods(month+'-01',local));const homeLabor=await db.prepare('SELECT COUNT(*) shifts,SUM(CAST(round((end_min-start_min-break_min)*hourly_cents/60.0) AS INTEGER)) cents FROM tpj_labor_shifts WHERE work_date>=? AND work_date<=?').bind(month+'-01',local).first();
  return tpjJSON({ ok: true, environment, month,salesEvidence,homeLabor,revenueBalance:await db.prepare("SELECT kind,statement_at,cents,evidence_reference FROM tpj_report_balance_statements WHERE environment=? AND kind='available' ORDER BY statement_at DESC LIMIT 1").bind(environment).first()||null, totals: monthly.get(month) ?? { collected: 0, refunded: 0 },
    transactionCount:transactionCount.results[0].count,tipCents:tips.results[0].cents,volume: volume.results, volumeThrough: now.toISOString().slice(0,10), months: [...monthly.values()],
    orders: orders.results, newOrders: pending.results[0].count, events: events.results,
    sales: sales.results, failedNotifications: failures.results[0].count });
}

const TPJ_EXISTING_PAGE_DESIGNS={"home":{"path":"/index.html","label":"Home","sections":{"hero":[".editorial-hero","Hero",null,".editorial-hero-image",false,"main"],"society":[".society-section","Sweet Tooth Society",null,null,false,"main"],"cakes":[".cake-feature-section","Custom cake showcase","h2",null,true,"main"],"treats":[".loaded-treats-section","Loaded desserts","h2",".loaded-main-image",true,"main"],"newsletter":[".newsletter-section","Newsletter","h2",null,false,"main"]}},"menu":{"path":"/pages/shop.html","label":"Menu","sections":{"hero":[".tpj-mascot-hero","Menu hero","#tpj-banner-title",".tpj-banner-image",false,""],"cupcakes":["#loadedCupcakes","Loaded Cupcakes",null,null,false,""],"jars":["#cheesecakeJars","Cheesecake Jars",null,null,false,""],"apples":["#cheesecakeApples","Cheesecake Apples",null,null,false,""],"cakes":["#signatureCakes","Signature Cakes",null,null,false,""],"chocolate":["#chocolateTreats","Chocolate treats",null,null,false,""]}},"gallery":{"path":"/pages/gallery.html","label":"Gallery","sections":{"hero":[".gallery-hero","Gallery hero","#gallery-title",".gallery-feature img",false,"main"],"cakes":["#gallery-cakes","Custom cakes","#gallery-cakes-title",null,true,"main"],"desserts":[".gallery-desserts","Loaded desserts","#gallery-desserts-title",null,true,"main"],"next":[".gallery-next","Next steps","#gallery-next-title",null,true,"main"]}},"about":{"path":"/pages/about.html","label":"About Me","sections":{"meet":["section[aria-labelledby=\"tpj-meet\"]","Meet the Pastry Junkie","#tpj-meet","img",false,""],"childhood":["section[aria-labelledby=\"tpj-childhood\"]","Childhood","#tpj-childhood","img",true,""],"school":["section[aria-labelledby=\"tpj-school\"]","School","#tpj-school","img",true,""],"work":["section[aria-labelledby=\"tpj-work\"]","First baking job","#tpj-work","img",true,""],"original":["section[aria-labelledby=\"tpj-original\"]","The Original Pastry Junkie","#tpj-original","img",true,""],"building":["section[aria-labelledby=\"tpj-building\"]","What I’m Building","#tpj-building","img",true,""],"art":["section[aria-labelledby=\"tpj-edible-art\"]","Edible art","#tpj-edible-art",null,true,""]}},"contact":{"path":"/pages/contact.html","label":"Contact","sections":{"intro":[".contact-intro","Introduction",null,null,false,""],"help":[".contact-card-help","Customer questions","#contact-help",null,false,"cards"],"order":["section[aria-labelledby=\"contact-order\"]","Place an order","#contact-order",null,false,"cards"],"business":["section[aria-labelledby=\"contact-business\"]","Business inquiries","#contact-business",null,false,"cards"]}},"faq":{"path":"/pages/faq.html","label":"FAQ","sections":{"intro":[".tpj-faq-intro","FAQ introduction","h1",null,false,""]}},"cakes":{"path":"/pages/cake-builder.html","label":"Custom Cakes","sections":{"intro":[".step-one-heading","Basics heading",".step-one-script-title",null,false,""],"step2":["#builderStep2","Cake shape & size",".step-heading h2",null,false,""],"step3":["#builderStep3","Flavor",".step-heading h2",null,false,""],"step4":["#builderStep4","Design",".step-heading h2",null,false,""],"step5":["#builderStep5","Extras",".step-heading h2",null,false,""],"step6":["#builderStep6","Inspiration",".step-heading h2",null,false,""],"step7":["#builderStep7","Details",".step-heading h2",null,false,""],"step8":["#builderStep8","Review",".step-heading h2",null,false,""]}},"gift":{"path":"/pages/gift-cards.html","label":"E-Gift Cards","sections":{"intro":[".ticket-intro","Purchase introduction","h1",null,false,""],"purchase":["#gift-purchase","Gift-card purchase",null,null,false,""]}},"policies":{"path":"/pages/policies.html","label":"Order Policies","sections":{"document":["#policyContent","Policy document",null,null,false,""]}},"privacy":{"path":"/pages/privacy.html","label":"Privacy","sections":{"document":["#policyContent","Privacy document",null,null,false,""]}},"terms":{"path":"/pages/terms.html","label":"Terms","sections":{"document":["#policyContent","Terms document",null,null,false,""]}},"events":{"path":"/events","label":"Events listing","sections":{"intro":[".feature","Events introduction","h1",null,false,""]}},"sale":{"path":"/sale","label":"Sale listing","sections":{"intro":[".feature","Sale introduction","h1",null,false,""]}}};

async function tpjExistingPageDesign(request,env,key,publicRead=false){
 const definition=Object.hasOwn(TPJ_EXISTING_PAGE_DESIGNS,key)?TPJ_EXISTING_PAGE_DESIGNS[key]:null;if(!definition)throw tpjError('Existing page not found.',404);
 const db=env.DB,now=new Date().toISOString(),method=request.method,empty={sections:{},order:[]};
 if(!publicRead)await tpjAdmin(request,env);else if(method!=='GET')throw tpjError('Method not allowed.',405);
 const current=()=>db.prepare('SELECT * FROM tpj_existing_page_designs WHERE page_key=?').bind(key).first();
 const revision=async id=>id?JSON.parse((await db.prepare('SELECT design_json FROM tpj_existing_page_design_revisions WHERE page_key=? AND revision=?').bind(key,id).first()).design_json):empty;
 const effective=row=>row?.scheduled_at&&row.scheduled_at<=now?row.scheduled_revision:row?.published_revision;
 const media=async (design,preview=false,rev=0)=>{const sections={};for(const [id,value] of Object.entries(design.sections)){const out={...value};if(value.assetId){const asset=await db.prepare('SELECT existing_src,thumbnail FROM tpj_site_media WHERE id=? AND archived_at IS NULL').bind(value.assetId).first();if(asset)out.imageSrc=asset.existing_src?'/'+asset.existing_src.replace(/^(?:\.\.\/|\.\/|\/)+/,''):preview?'data:image/jpeg;base64,'+asset.thumbnail:'/media/'+value.assetId;delete out.assetId;}sections[id]=out;}const result={...design,sections};if(design.blocks?.length){const presentation=await tpjPageCover(db,{blocks:design.blocks},preview);result.blocksHTML=tpjRenderAuthoredSections(presentation,{formPath:id=>'/api/site/existing-page-response/'+key+'/'+id,formRevision:rev,formEnabled:!preview,path:tpjPageHTML});result.blocksCSS=tpjPageDesignCSS(presentation).css;result.blocks=design.blocks.map(({assetId,...b})=>{
   if(b.elements)b.elements=b.elements.map(({assetId,...layer})=>layer);
   return b;
 });}return result;};
 const row=await current();
 if(publicRead)return tpjJSON({ok:true,revision:effective(row)||null,design:await media(await revision(effective(row)),false,effective(row)||0)});
 if(method==='GET'){const h=(await db.prepare('SELECT revision,action,occurred_at FROM tpj_existing_page_design_history WHERE page_key=? ORDER BY version DESC LIMIT 100').bind(key).all()).results;return tpjJSON({ok:true,version:row?.version||0,draftRevision:row?.draft_revision||null,liveRevision:effective(row)||null,scheduledAt:row?.scheduled_at||null,history:h,design:await revision(row?.draft_revision)});}
 if(method!=='POST')throw tpjError('Method not allowed.',405);const input=await tpjReadJSON(request,240000),action=input.action;
 async function validate(raw){if(!raw||typeof raw!=='object'||Array.isArray(raw)||!raw.sections||typeof raw.sections!=='object'||Array.isArray(raw.sections)||!Array.isArray(raw.order))throw tpjError('Check the section settings.');const order=raw.order;if(new Set(order).size!==order.length||order.some(id=>!Object.hasOwn(definition.sections,id)||!definition.sections[id][5]))throw tpjError('Choose valid section order.');const sections={};for(const [id,v] of Object.entries(raw.sections)){const d=definition.sections[id];if(!Object.hasOwn(definition.sections,id)||!v||typeof v!=='object'||Array.isArray(v))throw tpjError('Unknown page section.');const out={};for(const [k,val] of Object.entries(v)){if(k==='hidden'){if(typeof val!=='boolean'||val&&!d[4])throw tpjError('This functional section cannot be hidden.');}else if(k==='heading'){if(!d[2]||typeof val!=='string'||val.length>160)throw tpjError('Check section headline.');}else if(k==='assetId'){if(!d[3]||typeof val!=='string'||!await db.prepare('SELECT 1 FROM tpj_site_media WHERE id=? AND archived_at IS NULL').bind(val).first())throw tpjError('Choose an available image.');}else if(k==='alt'){if(!d[3]||typeof val!=='string'||val.length>200)throw tpjError('Check image description.');}else if(['background','gradient','text'].includes(k)){if(typeof val!=='string'||!/^#[a-f0-9]{6}$/i.test(val))throw tpjError('Choose valid section colors.');}else if(k==='align'){if(!['left','center','right'].includes(val))throw tpjError('Choose text alignment.');}else if(['padding','mobilePadding','imageX','imageY','imageZoom'].includes(k)){if(!Number.isInteger(val)||val<(k==='imageZoom'?100:0)||val>(k==='imageZoom'?250:k.startsWith('image')?100:k==='padding'?64:40)||k.startsWith('image')&&!d[3])throw tpjError('Check spacing or crop.');}else if(k==='imageFit'){if(!d[3]||!['cover','contain'].includes(val))throw tpjError('Choose image fit.');}else throw tpjError('Unknown design setting.');out[k]=val;}if(out.gradient&&!out.background||out.imageX!==undefined&&(!Number.isInteger(out.imageY)||!out.imageFit))throw tpjError('Complete gradient and crop settings.');sections[id]=out;}
 const result={sections,order,...raw.typography!=null?{typography:tpjPageTypography(raw.typography)}:{},...raw.style!=null?{style:tpjPageStyle(raw.style)}:{}};
 if(raw.blocks!==undefined){if(['policies','privacy','terms','cakes'].includes(key)&&raw.blocks?.length)throw tpjError('This legal or functional document does not allow new sections.');const blocks=tpjPagePresentation({blocks:raw.blocks}).blocks;await tpjValidateAuthoredMedia(db,blocks);if(blocks.length)result.blocks=blocks;}return result;}
 if(action==='preview'){const valid=await validate(input.design);if(['events','sale'].includes(key))return tpjJSON({ok:true,design:await media(valid,true),html:await tpjListingHTML(env,{template:key,title:key==='events'?'Events':'Sale',empty:key==='events'?'There are no upcoming events listed.':'There are no sales listed.'},valid)});return tpjJSON({ok:true,design:await media(valid,true)});}
 if(!Number.isSafeInteger(input.version)||input.version!==(row?.version||0))throw tpjError('Page changed. Refresh before saving.',409);
 if(action==='save'){const design=await validate(input.design),next=(row?.draft_revision||0)+1;try{const r=await db.batch([db.prepare('INSERT INTO tpj_existing_page_designs(page_key) VALUES(?) ON CONFLICT DO NOTHING').bind(key),db.prepare('INSERT INTO tpj_existing_page_design_revisions SELECT page_key,?,?,? FROM tpj_existing_page_designs WHERE page_key=? AND version=?').bind(next,JSON.stringify(design),now,key,input.version),db.prepare('UPDATE tpj_existing_page_designs SET draft_revision=?,version=version+1 WHERE page_key=? AND version=?').bind(next,key,input.version)]);if(!r[2].meta.changes)throw tpjError('Page changed. Refresh before saving.',409);}catch(e){if(/UNIQUE/.test(e.message))throw tpjError('Page changed. Refresh before saving.',409);throw e;}return tpjJSON({ok:true});}
 if(!row?.draft_revision||!['publish','restore'].includes(action))throw tpjError('Save an existing page draft first.');const rev=action==='restore'?input.revision:row.draft_revision;if(action==='restore'&&!await db.prepare('SELECT 1 FROM tpj_existing_page_design_history WHERE page_key=? AND revision=?').bind(key,rev).first())throw tpjError('Choose a published revision.');const at=action==='publish'&&input.starts?tpjPageTimestamp(input.starts):now,scheduled=at>now,live=effective(row)||null;
 try{const r=await db.batch([db.prepare('INSERT INTO tpj_existing_page_design_history SELECT page_key,version+1,?,?,? FROM tpj_existing_page_designs WHERE page_key=? AND version=?').bind(rev,scheduled?'schedule':action,now,key,input.version),db.prepare('UPDATE tpj_existing_page_designs SET published_revision=?,scheduled_revision=?,scheduled_at=?,version=version+1 WHERE page_key=? AND version=?').bind(scheduled?live:rev,scheduled?rev:null,scheduled?at:null,key,input.version)]);if(!r[1].meta.changes)throw tpjError('Page changed. Refresh before publishing.',409);}catch(e){if(/PAGE_MEDIA_UNAVAILABLE/.test(e.message))throw tpjError('Restore unavailable artwork before publishing.',409);throw e;}return tpjJSON({ok:true});
}

async function tpjAdminPages(request, env) {
  await tpjAdmin(request, env);
  const db = env.DB;
  if (!db) throw tpjError("The website database is not connected.", 503);

  if (request.method === "GET") {
    const { results: pages } = await db.prepare(`
      SELECT p.*, route.slug, draft.content, live.revision AS live_revision
      FROM tpj_site_pages p
      JOIN tpj_site_page_routes route ON route.page_id = p.id AND route.canonical = 1
      JOIN tpj_site_page_revisions draft ON draft.page_id = p.id AND draft.revision = p.draft_revision
      LEFT JOIN tpj_site_live_pages live ON live.id = p.id
      ORDER BY route.slug
    `).all();
    const { results: history } = await db.prepare(`
      SELECT page_id, revision, action, changed_at FROM tpj_site_page_publication_history
      ORDER BY id DESC
    `).all();
    const { results: eventMetrics } = await db.prepare(`
      SELECT e.page_id AS id, e.venue, e.event_starts AS starts, e.event_ends AS ends, e.capacity,
        COALESCE(SUM(CASE WHEN hold.state = 'paid' AND p.status = 'paid' THEN hold.admission_seats ELSE 0 END), 0) AS registrations,
        COALESCE(SUM(CASE WHEN hold.state = 'paid' AND p.status = 'paid' THEN (SELECT net_cents FROM tpj_ticket_price_snapshot WHERE id=hold.id) ELSE 0 END), 0) AS collectedCents
      FROM tpj_ticket_events e LEFT JOIN tpj_ticket_effective_holds hold ON hold.event_id = e.page_id
      LEFT JOIN tpj_ticket_purchases p ON p.id = hold.id AND p.environment = ?
      GROUP BY e.page_id
    `).bind(tpjTicketEnvironment(env) || (String(env.SQUARE_ENVIRONMENT).trim().toLowerCase() === "sandbox" ? "sandbox" : "production")).all();
    return tpjJSON({ ok: true, pages, history, eventMetrics });
  }
  if (request.method !== "POST") throw tpjError("Method not allowed.", 405);
  const input = await tpjReadJSON(request, 240000);
  if (!input || typeof input !== "object") throw tpjError("Invalid page request.");
  const { action, id, version } = input;
  const now = new Date().toISOString();
  const actor = "owner";
  if (["create", "save", "preview"].includes(action)) {
    const title = typeof input.title === "string" ? input.title.trim() : "";
    const body = typeof input.body === "string" ? input.body.trim() : "";
    if (!title || title.length > 120 || body.length > 8000) {
      throw tpjError("Enter a page title and keep the text under 8,000 characters.");
    }
    const presentation = tpjPagePresentation(input.presentation);
    if (presentation.assetId && !await db.prepare("SELECT 1 FROM tpj_site_media WHERE id = ? AND archived_at IS NULL").bind(presentation.assetId).first()) {
      throw tpjError("Choose an available image from the media library.");
    }
    await tpjValidateAuthoredMedia(db,presentation.blocks);
    if (action === "preview") {
      const event = input.template === "events" && typeof id === "string"
        ? await db.prepare(`SELECT event.*,event.capacity-COALESCE((SELECT SUM(capacity_seats) FROM tpj_ticket_effective_holds WHERE event_id=event.page_id AND (state IN ('processing','paid') OR (state='held' AND expires_at>?))),0) remaining FROM tpj_ticket_events event WHERE page_id=?`).bind(now,id).first() : null;
      if(event)event.state=event.sales_closed||event.sales_end<=now?'closed':event.sales_start>now?'scheduled':event.remaining<=0?'sold-out':'open';const eventRoute=event?await db.prepare('SELECT slug FROM tpj_site_page_routes WHERE page_id=? AND canonical=1').bind(id).first():null;
      const cover = await tpjPageCover(db, presentation, true);
      const html = input.template === "announcement" && (cover.audience!=="public" || ["banner", "modal"].includes(cover.placement))
        ? `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
          <title>Announcement preview</title><link rel="stylesheet" href="/site-announcements.css">
          <style>body{margin:0;background:#faeee9}.tpj-announcement-modal{box-shadow:0 0 0 100vmax #301c2260}</style></head>
          <body>${tpjRenderAnnouncement({ title, body, presentation: cover, slug: "draft", preview: true,privateNotice:cover.audience!=="public" })}</body></html>`
        : tpjRenderPublicPage({ title, body, presentation: cover, template: input.template, event,checkoutSlug:event?.state==='open'?eventRoute?.slug||'':'' });
      return tpjJSON({ ok: true, html });
    }
    const navLabel = typeof input.navLabel === "string" ? input.navLabel.trim() : "";
    const navOrder = input.navOrder ?? 100;
    if (navLabel.length > 50 || !Number.isInteger(navOrder) || navOrder < 1 || navOrder > 1000) {
      throw tpjError("Use a short menu label and a menu order from 1 to 1,000.");
    }
    let content = JSON.stringify({
      title, body, presentation, listed: input.listed === true, navLabel, navOrder,
      navVisible: input.navVisible === true, indexable: input.indexable === true
    });
    if (action === "save" && id === "site-copy") {
      const saved = await db.prepare(`
        SELECT revision.content FROM tpj_site_pages page JOIN tpj_site_page_revisions revision
          ON revision.page_id = page.id AND revision.revision = page.draft_revision
        WHERE page.id = 'site-copy'
      `).first();
      const copy = JSON.parse(saved.content);
      const values = {};
      for (const field of copy.fields) {
        if (!Object.hasOwn(input.values ?? {}, field.id)) continue;
        const value = input.values[field.id];
        if (typeof value !== "string" || value.length > 4500 ||
            field.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
            field.kind === "phone" && !/^(?:\+1)?[\d(). -]{10,20}$/.test(value) ||
            field.kind === "image" && !/^\/images\/[A-Za-z0-9%./ _-]+$/.test(value) && !/^\/media\/[a-f0-9-]{36}$/.test(value)) {
          throw tpjError("Check the value for " + field.label + ".");
        }
        if(field.kind==='image'&&value.startsWith('/media/')&&!await db.prepare('SELECT 1 FROM tpj_site_media WHERE id=? AND archived_at IS NULL AND existing_src IS NULL').bind(value.slice(7)).first())throw tpjError('Choose an available image from the Image Library.',409);
        values[field.id] = value.trim();
      }
      if (!Array.isArray(input.faqs) || input.faqs.length > 30) throw tpjError("Add up to 30 FAQ entries.");
      const used = new Set();
      const faqs = input.faqs.map(entry => {
        if (!entry || typeof entry.id !== "string" || !/^[a-z0-9-]{1,70}$/.test(entry.id) || used.has(entry.id) ||
            typeof entry.question !== "string" || !entry.question.trim() || entry.question.length > 200 ||
            typeof entry.answer !== "string" || !entry.answer.trim() || entry.answer.length > 3000) {
          throw tpjError("Enter a question and answer for every FAQ entry.");
        }
        used.add(entry.id);
        return { id: entry.id, question: entry.question.trim(), answer: entry.answer.trim(), hidden: entry.hidden === true };
      });
      content = JSON.stringify({ ...copy, values, faqs });
    }
    if (action === "save" && id === "gallery") {
      if (!Array.isArray(input.photos) || input.photos.length > 60) throw tpjError("Add up to 60 gallery photos.");
      const { results: assets } = await db.prepare("SELECT id FROM tpj_site_media WHERE archived_at IS NULL").all();
      const assetIds = new Set(assets.map(asset => asset.id));
      const photos = input.photos.map(photo => {
        if (!photo || !assetIds.has(photo.assetId) || !["featured", "cakes", "desserts"].includes(photo.group) ||
            typeof photo.alt !== "string" || !photo.alt.trim() || photo.alt.length > 200 ||
            typeof photo.caption !== "string" || photo.caption.length > 200) {
          throw tpjError("Choose an available image and enter alt text for every gallery photo.");
        }
        return { assetId: photo.assetId, group: photo.group, alt: photo.alt.trim(), caption: photo.caption.trim(), hidden: photo.hidden === true };
      });
      if (photos.filter(photo => photo.group === "featured" && !photo.hidden).length > 1) {
        throw tpjError("Choose at most one featured photo.");
      }
      content = JSON.stringify({ title: "Gallery", photos });
    }
    if (action === "save" && id === "homepage") {
      const headlineEnd = typeof input.headlineEnd === "string" ? input.headlineEnd.trim() : "";
      const validCropValue = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
      if (!headlineEnd || headlineEnd.length > 120 || !Array.isArray(input.photos) || input.photos.length !== 3 ||
          input.photos.some(photo => !photo || !validCropValue(photo.x, 0, 100) ||
            !validCropValue(photo.y, 0, 100) || !validCropValue(photo.zoom, 100, 250))) {
        throw tpjError("Enter both headline lines and valid crop settings for the three photos.");
      }
      content = JSON.stringify({ title, headlineEnd, photos: input.photos.map(({ x, y, zoom }) => ({ x, y, zoom })) });
    }
    if (action === "create") {
      const { slug, template } = input;
      if (typeof slug !== "string" || slug.length > 100 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        throw tpjError("Use lowercase letters, numbers and hyphens for the page address.");
      }
      if (!["events", "sale", "seasonal-preorder", "limited-drop", "announcement","about","contact"].includes(template)) {
        throw tpjError("Choose an available page template.");
      }
      const pageId = crypto.randomUUID();
      try {
        await db.batch([
          db.prepare("INSERT INTO tpj_site_pages (id, template) VALUES (?, ?)").bind(pageId, template),
          db.prepare("INSERT INTO tpj_site_page_revisions VALUES (?, 1, ?, ?, ?)").bind(pageId, content, now, actor),
          db.prepare("INSERT INTO tpj_site_page_routes VALUES (?, ?, 1)").bind(slug, pageId),
          db.prepare("UPDATE tpj_site_pages SET draft_revision = 1 WHERE id = ?").bind(pageId)
        ]);
      } catch (error) {
        if (await db.prepare("SELECT 1 FROM tpj_site_page_routes WHERE slug = ?").bind(slug).first()) {
          throw tpjError("That page address is already reserved.", 409);
        }
        throw error;
      }
      return tpjJSON({ ok: true, id: pageId }, 201);
    }
    const results = await db.batch([
      db.prepare(`
        INSERT INTO tpj_site_page_revisions
        SELECT id, draft_revision + 1, ?, ?, ?
        FROM tpj_site_pages WHERE id = ? AND version = ?
      `).bind(content, now, actor, id ?? null, version ?? null),
      db.prepare(`
        UPDATE tpj_site_pages SET draft_revision = draft_revision + 1, version = version + 1
        WHERE id = ? AND version = ?
      `).bind(id ?? null, version ?? null)
    ]).catch(error=>{if(/COPY_MEDIA_UNAVAILABLE/.test(error.message))throw tpjError("Choose an available image from the Image Library.",409);throw error;});
    if (!results[1].meta.changes) throw tpjError("The page changed. Reload before editing.", 409);
    return tpjJSON({ ok: true, id });
  }

  if (!["publish", "hide", "archive", "restore"].includes(action) || typeof id !== "string" || !Number.isInteger(version)) {
    throw tpjError("Invalid page request.");
  }
  const current = await db.prepare(`
    SELECT p.*, live.revision AS live_revision
    FROM tpj_site_pages p LEFT JOIN tpj_site_live_pages live ON live.id = p.id
    WHERE p.id = ?
  `).bind(id).first();
  if (!current) throw tpjError("Page not found.", 404);
  if ((["homepage", "gallery"].includes(current.template) || id === "site-copy") && (["hide", "archive"].includes(action) || input.ends)) {
    throw tpjError("This website page must stay available.");
  }
  const hide = action === "hide" || action === "archive";
  const revision = action === "restore" ? input.revision : hide ? current.live_revision : current.draft_revision;
  if (action === "restore" && (!Number.isInteger(revision) || !await db.prepare(`
    SELECT 1 FROM tpj_site_page_publication_history
    WHERE page_id = ? AND revision = ? AND action IN ('publish', 'restore')
  `).bind(id, revision).first())) {
    throw tpjError("Choose a version from the publication history.");
  }
  if(!hide&&await db.prepare(`SELECT 1 FROM tpj_site_page_revisions r JOIN json_tree(r.content) f LEFT JOIN tpj_site_media m ON m.id=f.value WHERE r.page_id=? AND r.revision=? AND f.key='assetId' AND f.value<>'' AND (m.id IS NULL OR m.archived_at IS NOT NULL) LIMIT 1`).bind(id,revision).first())throw tpjError('Restore unavailable artwork before publishing.',409);
  if (current.template === "gallery" && !hide && await db.prepare(`
    SELECT 1 FROM tpj_site_page_revisions revision
    JOIN json_each(revision.content, '$.photos') photo
    JOIN tpj_site_media asset ON asset.id = json_extract(photo.value, '$.assetId')
    WHERE revision.page_id = ? AND revision.revision = ? AND asset.archived_at IS NOT NULL
  `).bind(id, revision).first()) {
    throw tpjError("Restore the archived media used in this gallery revision before publishing.", 409);
  }

  const starts = action === "publish" && input.starts ? tpjPageTimestamp(input.starts) : now;
  const ends = action === "publish" && input.ends ? tpjPageTimestamp(input.ends) : null;
  if (ends && (ends <= starts || ends <= now)) throw tpjError("The hide time must be after the publish time and in the future.");
  const scheduled = starts > now;
  const scheduleAlreadyLive = current.scheduled_from && current.scheduled_from <= now;
  const liveRevision = scheduleAlreadyLive ? current.scheduled_revision : current.published_revision;
  const liveFrom = scheduleAlreadyLive ? current.scheduled_from : current.published_from;
  const liveUntil = scheduleAlreadyLive ? current.scheduled_until : current.published_until;
  const results = await db.batch([
    db.prepare(`
      INSERT INTO tpj_site_page_publication_history (page_id, revision, action, changed_at, changed_by)
      SELECT id, ?, ?, ?, ? FROM tpj_site_pages WHERE id = ? AND version = ?
    `).bind(revision, action, now, actor, id, version),
    db.prepare(`
      UPDATE tpj_site_pages
      SET published_revision = ?, published_from = ?, published_until = ?,
          scheduled_revision = ?, scheduled_from = ?, scheduled_until = ?,
          archived_at = ?, version = version + 1
      WHERE id = ? AND version = ?
    `).bind(
      scheduled ? liveRevision : hide ? null : revision,
      scheduled ? liveFrom : hide ? null : starts,
      scheduled ? liveUntil : ends,
      scheduled ? revision : null, scheduled ? starts : null, scheduled ? ends : null,
      action === "archive" ? now : action === "hide" ? current.archived_at : null,
      id, version
    )
  ]).catch(error => {
    if (/GALLERY_MEDIA_ARCHIVED/.test(error.message)) throw tpjError("Restore the archived media before publishing.", 409);
    throw error;
  });
  if (!results[1].meta.changes) throw tpjError("The page changed. Reload before publishing.", 409);
  return tpjJSON({ ok: true, id });
}

function tpjPageTimestamp(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) {
    throw tpjError("Choose a valid date and time.");
  }
  const time = new Date(value);
  if (!Number.isFinite(time.getTime()) || time.toISOString() !== value) throw tpjError("Choose a valid date and time.");
  return value;
}



function tpjTicketEnvironment(env) {
  const configured = String(env.SQUARE_ENVIRONMENT || "").trim().toLowerCase();
  if (configured === "production" && env.TPJ_TICKET_LIVE_ENABLED === "true") return "production";
  if (configured === "sandbox" && env.TPJ_TICKET_SANDBOX === "true") return "sandbox";
  return null;
}

async function tpjBuilderPrices(env) {
  const row = await env.DB.prepare(`
    SELECT active.id, active.products, active.options
    FROM tpj_builder_config config
    JOIN tpj_builder_versions active ON active.id = config.published_id
    WHERE config.id = 1
  `).first();
  if (!row) throw tpjError("Cake Builder pricing is unavailable.", 503);
  const today=TPJ_M.dateKey();
  const products=JSON.parse(row.products).map(p=>{
    const configuredEnabled=p.enabled===true && (p.catalogState??'active')==='active';
    const reason=p.catalogState==='archived'?'Archived':p.catalogState==='deleted'?'Deleted':!configuredEnabled?'Sold Out':p.preorder&&today<p.preorder.start?'Scheduled':p.preorder&&today>p.preorder.end?'Ended':'Available';
    const {nutrition,...rest}=p;return {...rest,...(nutrition?.show?{nutrition}:{}),configuredEnabled,enabled:reason==='Available',availabilityLabel:reason};
  });
  const modifierRow=await env.DB.prepare('SELECT version,groups_json FROM tpj_modifier_config WHERE id=1').first();
  const groups=modifierRow?JSON.parse(modifierRow.groups_json):[];
  return { version: row.id, products, options: JSON.parse(row.options), modifierRevision:modifierRow?.version||0, modifiers:tpjBuilderModifierProjection(products,groups), addonModifiers:tpjBuilderAddonProjection(products,JSON.parse(row.options),groups) };
}

function tpjBuilderModifierProjection(products,groups){
  const result=Object.create(null);
  for(const p of products){if(!p.enabled)continue;const assigned=groups.filter(g=>g.items.includes('builder:'+p.id)).map(g=>({id:g.id,name:g.name,details:g.details||"",required:g.required===true,options:g.options,...(g.prices?{prices:g.prices}:{})}));if(assigned.length)result[p.id]=assigned;}
  return result;
}

function tpjBuilderAddonProjection(products,options,groups){
 const result=Object.create(null);
 for(const o of options){if(!o.enabled||!/^data-(extra|product)-name:/.test(o.id)||!products.some(p=>p.enabled&&!(p.shape==='cupcakes'&&/^data-extra-name:\d+ Gourmet Cupcakes$/.test(o.id))))continue;
 const key='builder-addon:'+o.id,assigned=groups.filter(g=>g.items.includes(key)).map(g=>({id:g.id,name:g.name,details:g.details||"",required:g.required===true,options:g.options,...(g.prices?{prices:g.prices}:{})}));if(assigned.length)result[key]=assigned;}
 return result;
}

function tpjBuilderSelectedAddonCounts(config,state){
 const result=new Map(),product=config.products.find(p=>p.id===state?.cakeProductId&&p.enabled);if(!product)return result;
 const enabled=new Set(config.options.filter(o=>o.enabled).map(o=>o.id));
 for(const [prefix,list] of [['data-extra-name',state.extras],['data-product-name',state.quantityExtras]])for(const item of Array.isArray(list)?list:[]){const id=prefix+':'+item?.name,count=prefix==='data-extra-name'?1:item?.quantity;if(!enabled.has(id)||!Number.isSafeInteger(count)||count<1||count>1000||product.shape==='cupcakes'&&/^data-extra-name:\d+ Gourmet Cupcakes$/.test(id))continue;result.set('builder-addon:'+id,count);}
 return result;
}

function tpjVerifyBuilderModifiers(config,state){
  const selected=state?.builderModifierSelections??[];
  if(!Array.isArray(selected)||selected.length>50)throw tpjError('Check your cake modifier selections.',409);
  if((selected.length||state?.builderModifierRevision!==undefined)&&state.builderModifierRevision!==config.modifierRevision)throw tpjError('Cake modifier options changed. Review your selections before sending.',409);
  const base='builder:'+state?.cakeProductId,addons=tpjBuilderSelectedAddonCounts(config,state),seen=new Set();
  const verified=selected.map(entry=>{const target=entry?.target??base,groups=target===base?(config.modifiers?.[state?.cakeProductId]||[]):addons.has(target)?(config.addonModifiers?.[target]||[]):[],g=groups.find(g=>g.id===entry?.id),key=target+'|'+entry?.id;if(!g||seen.has(key)||!g.options.includes(entry.option))throw tpjError('Choose a valid option for each cake modifier.',409);seen.add(key);return {id:g.id,name:g.name,option:entry.option,...(target!==base?{target}:{}) };});
  for(const target of [base,...addons.keys()]){
    const groups=target===base?config.modifiers?.[state.cakeProductId]:config.addonModifiers?.[target];
    for(const group of groups||[])if(group.required&&!seen.has(target+'|'+group.id))
      throw tpjError('Choose a required option for '+group.name+'.',422);
  }
  return verified;
}

function tpjComputeBuilderEstimate(config, state, date,verifySelections=true) {
  const product = config.products.find(entry => entry.id === state?.cakeProductId);
  if (state?.publishedPricingVersion !== config.version || !product?.enabled) {
    throw tpjError("Cake Builder pricing or options changed. Review the current estimate before sending.", 409);
  }
  const selectedModifiers=(verifySelections||state.builderModifierSelections?.length)?tpjVerifyBuilderModifiers(config,state):[];
  const tall = state.isTall === true;
  const base = tall ? product.tallCents : product.standardCents;
  if (tall && !product.tallAvailable) {
    throw tpjError("The current cake starting price could not be verified. Review your estimate.", 409);
  }
  const options = new Map(config.options.map(option => [option.id, option]));
  const choice = (group, value, mustExist = false) => {
    const option = options.get(group + ":" + value);
    if (option?.enabled === false || (!option && mustExist)) {
      throw tpjError("An option in your design is unavailable. Review the builder before sending.", 409);
    }
    return option?.priceCents ?? 0;
  };
  const rule = key => choice("rule", key, true);
  const entries = list => {
    if (list === undefined) return [];
    if (!Array.isArray(list) || list.length > 100) throw tpjError("Check the Cake Builder options.", 409);
    return list;
  };
  const quantity = number => {
    if (!Number.isInteger(number) || number < 0 || number > 1000) {
      throw tpjError("Check the quantity of your Cake Builder selections.", 409);
    }
    return number;
  };
  for (const name of ["cakeFlavor", "cakeFilling", "buttercreamStyle", "cakeFinish", "cakeBorderStyle"]) {
    if (state[name] !== undefined) choice(name, state[name]);
  }
  const cupcake = product.shape === "cupcakes";
  const bento = (product.templateId||product.id) === "heart-5-bento";
  const limitedCoverage = ["round", "heart", "star", "square", "tier"].includes(product.shape);
  const coverageDiscount = !limitedCoverage ? 0 : state.cakeCoverage === "naked" ? rule("nakedDiscount")
    : state.cakeCoverage === "semi-naked" ? rule("semiNakedDiscount") : 0;
  let cake = Math.max(0, base + (bento && state.bentoCupcakeCount === 8 ? rule("bentoUpgrade") : 0) - coverageDiscount);
  for (const item of entries(state.premiumFillings)) {
    const price = choice("data-premium-filling", item?.name, true);
    if (!cupcake) cake += price;
  }
  for (const item of entries(state.decorations)) {
    let price = choice("data-decoration-id", item?.id, true);
    if (item.id === "flowersDecoration") {
      if (state.flowerSource !== "Supplied by The Pastry Junkie") price = 0;
      else if (state.flowerMaterial === "Fresh Flowers") price = rule("freshFlowers");
      else if (state.flowerMaterial !== "Artificial Flowers") price = 0;
    }
    if (cupcake && item.id === "pearlsDecoration") price = { 4:400, 8:800, 12:1000 }[product.cupcakeCount ?? 4] ?? 1000;
    if (cupcake && item.id === "goldAccentDecoration") price = { 4:400, 8:700, 12:1000 }[product.cupcakeCount ?? 4] ?? 1000;
    cake += price * quantity(state.decorationQuantities?.[item.id] || 1);
  }
  if (state.cakeTopperEnabled && state.topperType) cake += choice("topperType", state.topperType, true);
  const size = Number.parseInt(product.size, 10);
  let surface = "small";
  if (product.shape === "sheet") surface = (product.templateId||product.id) === "sheet-full" ? "fullSheet" : "halfSheet";
  else if (product.shape === "tier") surface = (product.templateId||product.id) === "tier-4-6-tall" ? "tallTier" : "standardTier";
  else if (product.shape === "numberLetter") surface = product.characterCount === 2 ? "doubleCharacter" : "singleCharacter";
  else if ([6, 8, 9, 10].includes(size)) surface = (tall ? "tall" : "standard") + size;
  if (!cupcake && state.buttercreamStyle === "Ganache") cake += rule("ganache:" + surface);
  if (!cupcake && state.fondantEnabled && state.cakeCoverage === "full") cake += rule("fondant:" + surface);
  if (state.edibleImageEnabled) {
    const count = quantity(Number(state.edibleImageQuantity) || 0);
    const included = bento ? (state.bentoCupcakeCount === 8 ? 5 : 3) : 0;
    cake += Math.max(0, count - included) * rule(cupcake || bento ? "edibleCupcake" : "edibleCake");
  }
  if (!cupcake && !bento && state.matchBoardToCakePalette) cake += rule("paletteBoard");

  let extras = 0;
  const seenExtras = new Set();
  const uniqueExtra = (prefix, item) => {
    const key = prefix + ":" + item?.name;
    if (seenExtras.has(key)) throw tpjError("Duplicate Cake Builder add-on. Combine quantities into one selection.", 409);
    seenExtras.add(key);
  };
  const discountComponents=[{key:'builder:'+product.id,count:1,weight:cake}];
  for (const item of entries(state.extras)) {
    uniqueExtra("data-extra-name", item);
    const price = choice("data-extra-name", item?.name, true);
    if (!cupcake || !/^\d+ Gourmet Cupcakes$/.test(item.name)) {extras += price;discountComponents.push({key:'builder-addon:data-extra-name:'+item.name,count:1,weight:price});}
  }
  for (const item of entries(state.quantityExtras)) {
    uniqueExtra("data-product-name", item);
    const price = choice("data-product-name", item?.name, true);
    const flavor = state.extraCustomization?.[item.name]?.flavor;
    const premium = tpjBuilderJarPremium(item.name,flavor);
    const count=quantity(item.quantity),weight=(price+(premium?200:0))*count;
    extras += weight;if(count)discountComponents.push({key:'builder-addon:data-product-name:'+item.name,count,weight});
  }
  for(const entry of selectedModifiers){const target=entry.target||'builder:'+product.id,component=discountComponents.find(c=>c.key===target);const groups=target==='builder:'+product.id?config.modifiers?.[product.id]:config.addonModifiers?.[target];const group=(groups||[]).find(g=>g.id===entry.id);const fee=(group?.prices?.[entry.option]||0)*(component?.count||1);if(!Number.isSafeInteger(fee)||fee<0||!component)throw tpjError('Check the selected modifier pricing.',409);component.weight+=fee;if(target==='builder:'+product.id)cake+=fee;else extras+=fee;}
  const days = (TPJWorkflow.plan.dateMS(date) - TPJWorkflow.plan.dateMS(TPJWorkflow.plan.day())) / 86400000;
  const rush = days >= 0 && days <= 7 ? rule("rushDefault") : 0;
  const miles = Number(state.deliveryMiles) || 0;
  const delivery = state.fulfillmentMethod === "Delivery" && miles > 0 ? globalThis.TPJDelivery.calculate(miles) * 100 : 0;
  const expected = { cakeSubtotal: cake, extrasSubtotal: extras, rushFee: rush, deliveryFee: delivery,
    estimatedTotal: cake + extras + rush + delivery };
  return {base,expected,discountComponents};
}

async function tpjBuilderPreviewEstimate(request,env){
 await tpjAdmin(request,env);
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const input=await tpjReadJSON(request,32000),state=input?.state;
 if(!state||typeof state!=='object'||Array.isArray(state))throw tpjError('Choose a sample configuration.',422);
 // The preview deliberately uses pickup and a non-rush sample date. It cannot
 // consume a reward, reserve inventory, send an inquiry or calculate delivery.
 const date=TPJWorkflow.plan.shiftDay(TPJWorkflow.plan.day(),30);
 const {base,expected}=tpjComputeBuilderEstimate(await tpjBuilderPrices(env),{...state,fulfillmentMethod:'Pickup',deliveryMiles:0},date,false);
 return tpjJSON({ok:true,date,configuredBaseCents:base,...expected});
}

function tpjBuilderDimensions(product,edit){
  const result={};
  for(const height of ['standard','tall']){
    const layers=edit[height+'Layers'],servings=edit[height+'Servings'];
    if(layers===undefined&&servings===undefined)continue;
    const match=typeof servings==='string'&&/^([1-9]\d{0,3})(?:\s*[-–]\s*([1-9]\d{0,3}))?$/.exec(servings);
    if((product.templateId||product.id)==='heart-5-bento'||product.shape==='cupcakes'||(height==='tall'&&!product.tallAvailable)||!Number.isInteger(layers)||layers<1||layers>12||!match||Number(match[2])<Number(match[1]))throw tpjError('Check '+product.name+'. Use 1–12 layers and a serving count or range such as 8–12.');
    result[height+'Layers']=layers;
    result[height+'Servings']=servings;
  }
  if(product.tallAvailable&&(result.tallLayers??product.tallLayers)<=(result.standardLayers??product.standardLayers))throw tpjError('Tall cakes require more layers than standard cakes for '+product.name+'.');
  return result;
}

async function tpjBuilderPriceRoute(request, env, owner) {
  if (owner) await tpjAdmin(request, env);
  if (!env.DB) throw tpjError("Cake Builder pricing is unavailable.", 503);
  if (!owner) {
    if (request.method !== "GET") throw tpjError("Method not allowed.", 405);
    return tpjJSON({ ok: true, ...await tpjBuilderPrices(env) });
  }

  const db = env.DB;
  const config = await db.prepare(`
    SELECT config.*, draft.products, draft.options
    FROM tpj_builder_config config JOIN tpj_builder_versions draft ON draft.id = config.draft_id
    WHERE config.id = 1
  `).first();
  if (!config) throw tpjError("Cake Builder pricing is unavailable.", 503);
  const products = JSON.parse(config.products);
  const options = JSON.parse(config.options);
  const defaultClassifications=[['builder-round','Round cakes'],['builder-square','Square cakes'],['builder-heart','Heart cakes'],['builder-star','Star cakes'],['builder-tier','Tiered cakes'],['builder-sheet','Sheet cakes'],['builder-numberLetter','Number and letter cakes'],['builder-cupcakes','Gourmet cupcakes'],['builder-bento','Bento boxes']];
  const categories=await tpjSetting(env,'builder-classifications',defaultClassifications);
  if (request.method === "GET") {
    const { results: history } = await db.prepare(`
      SELECT id, created_at FROM tpj_builder_versions ORDER BY id DESC
    `).all();
    return tpjJSON({ ok: true, products:products.map(p=>({...p,classification:categories.some(([k])=>k===p.category)?p.category:(p.templateId||p.id)==='heart-5-bento'?'builder-bento':'builder-'+p.shape})), options, categories, history, builderContract:2, version: config.version, draftId: config.draft_id, publishedId: config.published_id });
  }
  if (request.method !== "POST") throw tpjError("Method not allowed.", 405);
  const input = await tpjReadJSON(request, 160000);
  if (!input || input.version !== config.version) throw tpjError("The builder settings changed. Reload before saving.", 409);
  if(input.action==='classifications'){
    const list=input.categories;
    if(!Array.isArray(list)||!list.length||list.length>100||list.some(v=>!Array.isArray(v)||v.length!==2||typeof v[0]!=='string'||!/^builder-[A-Za-z0-9-]{1,70}$/.test(v[0])||typeof v[1]!=='string'||!v[1].trim()||v[1].length>100)||new Set(list.map(v=>v[0])).size!==list.length||new Set(list.map(v=>v[1].trim().toLowerCase())).size!==list.length)throw tpjError('Use distinct Builder classifications.',422);
    if(defaultClassifications.some(([k])=>!list.some(([id])=>id===k))||products.some(p=>categories.some(([id])=>id===p.category)&&!list.some(([id])=>id===p.category)))throw tpjError('Keep default and assigned Builder classifications.',422);
    const stamp=new Date().toISOString(),results=await db.batch([db.prepare('UPDATE tpj_builder_config SET version=version+1 WHERE id=1 AND version=?').bind(config.version),db.prepare("INSERT INTO tpj_settings(key,value_json,updated_at) SELECT 'builder-classifications',?,? WHERE changes()=1 ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json,updated_at=excluded.updated_at").bind(JSON.stringify(list.map(([k,n])=>[k,n.trim()])),stamp)]);
    if(!results[0].meta.changes)throw tpjError('Builder classifications changed. Reload.',409);
    return tpjJSON({ok:true});
  }
  if(input.action==='duplicate-product'){
    if(config.draft_id!==config.published_id)throw tpjError('Publish or restore the pending Cake Builder revision before duplicating a configuration.',409);
    if(products.length>=100)throw tpjError('The Cake Builder supports up to 100 saved configurations.');
    const source=products.find(p=>p.id===input.sourceId);
    if(!source||(source.catalogState??'active')==='deleted')throw tpjError('Choose an existing Cake Builder configuration to duplicate.',404);
    if(typeof input.name!=='string'||!input.name.trim()||input.name.trim().length>100)throw tpjError('Enter a copy name of 100 characters or fewer.');
    const nextId='copy-'+crypto.randomUUID(),target='builder:'+nextId,sourceTarget='builder:'+source.id;
    const duplicate={...source,id:nextId,templateId:source.templateId||source.id,name:input.name.trim(),catalogState:'active',enabled:false};
    const next=[...products,duplicate],modifierRow=await db.prepare('SELECT version,groups_json FROM tpj_modifier_config WHERE id=1').first(),modifierVersion=modifierRow?.version||0;
    const groups=modifierRow?JSON.parse(modifierRow.groups_json):null;
    const nextGroups=groups?.map(group=>{
      if(!group.items?.includes(sourceTarget))return group;
      const inventory={...(group.inventory||{})};
      if(Object.hasOwn(inventory,sourceTarget))inventory[target]=structuredClone(inventory[sourceTarget]);
      const disclosures={...(group.disclosures||{})};
      if(Object.hasOwn(disclosures,sourceTarget))disclosures[target]=structuredClone(disclosures[sourceTarget]);
      return {...group,items:[...new Set([...group.items,target])],inventory,...(group.disclosures?{disclosures}:{})};
    });
    const baseIds=[sourceTarget+':standard',sourceTarget+':tall'];
    const recipePrefix='component:'+sourceTarget+':';
    const recipeRows=(await db.prepare('SELECT item_id,lines_json FROM tpj_inventory_recipes WHERE item_id IN (?,?) OR instr(item_id,?)=1').bind(...baseIds,recipePrefix).all()).results;
    const statements=[
      db.prepare(`INSERT INTO tpj_builder_versions(products,options,created_at) SELECT ?,published.options,? FROM tpj_builder_config config JOIN tpj_builder_versions published ON published.id=config.published_id WHERE config.id=1 AND config.version=? AND config.draft_id=config.published_id AND COALESCE((SELECT version FROM tpj_modifier_config WHERE id=1),0)=?`).bind(JSON.stringify(next),new Date().toISOString(),config.version,modifierVersion),
      db.prepare('UPDATE tpj_builder_config SET draft_id=last_insert_rowid(),published_id=last_insert_rowid(),version=version+1 WHERE id=1 AND version=? AND draft_id=published_id AND changes()=1').bind(config.version),
      ...recipeRows.map(row=>db.prepare('INSERT INTO tpj_inventory_recipes(item_id,lines_json,version,updated_at) SELECT ?,?,1,? FROM tpj_builder_config WHERE id=1 AND version=?').bind(row.item_id.replace(sourceTarget,target),row.lines_json,new Date().toISOString(),config.version+1))
    ];
    if(modifierRow)statements.push(db.prepare('UPDATE tpj_modifier_config SET groups_json=?,version=version+1,updated_at=? WHERE id=1 AND version=? AND EXISTS(SELECT 1 FROM tpj_builder_config WHERE id=1 AND version=?)').bind(JSON.stringify(nextGroups),new Date().toISOString(),modifierVersion,config.version+1));
    const results=await db.batch(statements);
    if(!results[1].meta.changes)throw tpjError('The Cake Builder or modifier settings changed. Reload and try again.',409);
    if(modifierRow&&!results.at(-1).meta.changes)throw tpjError('The Cake Builder modifier assignments changed. Reload and reconcile the duplicate.',409);
    return tpjJSON({ok:true,id:nextId,version:config.version+1});
  }
  if (input.action === "publish-product") {
    // A single-product edit must not publish another editor's pending changes.
    if (config.draft_id !== config.published_id) throw tpjError("Publish or restore the pending Cake Builder revision in its editor first.",409);
    const edit=input.product, product=products.find(p=>p.id===edit?.id);
    const valid=n=>Number.isInteger(n)&&n>=1&&n<=10000000;
    if (!product || typeof edit.enabled!=="boolean" || !valid(edit.standardCents) || (product.tallAvailable&&!valid(edit.tallCents))) throw tpjError("Check product availability and prices.");
    const catalogState=edit.catalogState??product.catalogState??'active';
    if(!['active','archived','deleted'].includes(catalogState)|| (product.catalogState==='deleted'&&catalogState!=='deleted') || (catalogState!=='active'&&edit.enabled))throw tpjError('Choose a valid catalog state. Archived or deleted sizes cannot be available.');
    const name=edit.name===undefined?product.name:edit.name;
    const description=edit.description===undefined?(product.description||''):edit.description;
    const image=edit.image===undefined?(product.image||''):edit.image;
    if(typeof name!=='string'||!name.trim()||name.length>100||typeof description!=='string'||description.length>1500||typeof image!=='string'||image.length>500|| (image&&!/^\/media\/[a-f0-9-]{36}$/.test(image)&&!/^(?:\/?images\/|\.\.\/images\/|https:\/\/www\.thepastryjunkie\.com\/images\/)[A-Za-z0-9_./% -]+$/.test(image)))throw tpjError('Enter a valid item name, description and library image.');
    const category=edit.category===undefined?(product.category||''):edit.category;
    if(typeof category!=='string'||category&&!categories.some(([id])=>id===category)&&category!==product.category)throw tpjError('Choose an independent Cake Builder classification.');
    const preorder=edit.preorder===undefined?(product.preorder||null):TPJMenuTools.validatePreorder(edit.preorder);
    const nutrition=edit.nutrition===undefined?product.nutrition:TPJMenuTools.validateNutrition(edit.nutrition);
    const next=products.map(p=>p.id===product.id?{...p,name:name.trim(),description:description.trim(),image,category,preorder,nutrition,catalogState,enabled:edit.enabled,standardCents:edit.standardCents,tallCents:p.tallAvailable?edit.tallCents:edit.standardCents}:p);
    const imageIds=JSON.stringify([...new Set(next.map(p=>p.image||'').filter(v=>v.startsWith('/media/')).map(v=>v.slice(7)))]);
    const mediaAvailable=`NOT EXISTS(SELECT 1 FROM json_each(?) wanted WHERE NOT EXISTS(SELECT 1 FROM tpj_site_media m WHERE m.id=wanted.value AND m.archived_at IS NULL AND m.existing_src IS NULL))`;
    if(!next.some(p=>p.enabled))throw tpjError("Leave at least one builder product available.");
    const results=await db.batch([
      db.prepare(`INSERT INTO tpj_builder_versions (products,options,created_at) SELECT ?,?,? FROM tpj_builder_config WHERE id=1 AND version=? AND draft_id=published_id AND ${mediaAvailable}`).bind(JSON.stringify(next),JSON.stringify(options),new Date().toISOString(),config.version,imageIds),
      db.prepare(`UPDATE tpj_builder_config SET draft_id=last_insert_rowid(),published_id=last_insert_rowid(),version=version+1 WHERE id=1 AND version=? AND changes()=1`).bind(config.version)
    ]);
    if(!results[1].meta.changes)throw tpjError("The builder settings changed. Reload before saving.",409);
    return tpjJSON({ok:true});
  }
  if (input.action === "save") {
    if (!Array.isArray(input.products) || input.products.length !== products.length) {
      throw tpjError("Send the complete Cake Builder price table.");
    }
    const edits = new Map(input.products.map(product => [product?.id, product]));
    const validPrice = price => Number.isInteger(price) && price >= 1 && price <= 10000000;
    const next = products.map(product => {
      const edit = edits.get(product.id);
      if (typeof edit?.enabled !== "boolean" || !validPrice(edit.standardCents) ||
          (product.tallAvailable && !validPrice(edit.tallCents))) {
        throw tpjError("Check the price and availability for " + product.name + ".");
      }
      return {
        ...product,
        ...tpjBuilderDimensions(product,edit),
        enabled: (product.catalogState??'active')==='active' && edit.enabled,
        standardCents: edit.standardCents,
        tallCents: product.tallAvailable ? edit.tallCents : edit.standardCents
      };
    });
    if (!next.some(product => product.enabled)) throw tpjError("Leave at least one builder product available.");
    let nextOptions = options;
    if (input.options !== undefined) {
      if (!Array.isArray(input.options)||input.options.length>400)throw tpjError("Send up to 400 Cake Builder options.");
      const supported=new Map([['cakeFlavor','Cake flavors'],['cakeFilling','Fillings'],['data-premium-filling','Premium fillings'],['buttercreamStyle','Coatings'],['cakeFinish','Finishes'],['cakeBorderStyle','Borders'],['topperType','Toppers'],['data-decoration-id','Decorations'],['data-extra-name','Add-ons'],['palette','Buttercream colors']]);
      for(const entry of input.options.filter(x=>x?.create===true)){
        const value=typeof entry.label==='string'?entry.label.trim():'',prefix=entry.prefix;
        if(!supported.has(prefix)||!value||value.length>80||/[<>:\x00-\x1f]/.test(value)||options.some(o=>o.id.startsWith(prefix+':')&&[o.value,o.label].some(v=>v.toLowerCase()===value.toLowerCase())))throw tpjError('Choose a supported group and a distinct option name.');
        if(prefix==='data-extra-name'&&/^\d+ Gourmet Cupcakes$/i.test(value))throw tpjError('Edit existing cupcake bundles separately.');
        if(prefix==='palette'&&(typeof entry.color!=='string'||!/^#[0-9a-f]{6}$/i.test(entry.color)||options.some(x=>x.attribute==='palette'&&x.value.toLowerCase()===entry.color.toLowerCase())))throw tpjError('Choose a distinct six-digit buttercream color.');
        const code=prefix==='palette'?entry.color:prefix==='data-decoration-id'?'decor-'+crypto.randomUUID():value;
        entry.id=prefix+':'+code;
        options.push({id:entry.id,ownerCreated:true,attribute:prefix==='palette'||prefix.startsWith('data-')?prefix:'name',value:code,label:value,group:supported.get(prefix),priceCents:prefix.startsWith('data-')||prefix==='topperType'?0:null});
      }
      if(input.options.length!==options.length||new Set(input.options.map(o=>o?.id)).size!==options.length)throw tpjError('This draft does not match the saved option list. Reload the Builder and check that your offline server is current.',409);
      for(const entry of input.options)if(entry?.image){
        if(typeof entry.image!=='string'||!/^\/media\/[a-f0-9-]{36}$/.test(entry.image)||!await db.prepare("SELECT id FROM tpj_site_media WHERE id=? AND archived_at IS NULL AND existing_src IS NULL").bind(entry.image.slice(7)).first())throw tpjError('Choose an active uploaded image from the library.');
      }
      const changes = new Map(input.options.map(option => [option?.id, option]));
      nextOptions = options.map(option => {
        const edit = changes.get(option.id);
        if (!edit || typeof edit.enabled !== "boolean" || typeof edit.label !== "string" ||
            !edit.label.trim() || edit.label.length > 100 ||
            (option.priceCents !== null && (!Number.isInteger(edit.priceCents) || edit.priceCents < 0 || edit.priceCents > 1000000))) {
          throw tpjError("Check the price, label, and availability for " + option.label + ".");
        }
        return {
          ...option, originalLabel: option.originalLabel ?? option.label,
          enabled: option.attribute === "rule" ? true : edit.enabled&&!edit.archived,
          ...(option.attribute!=='rule'?{archived:edit.archived===true,image:edit.image??option.image??''}:{}),
          label: edit.label.trim(), priceCents: option.priceCents === null ? null : edit.priceCents
        };
      });
      // Preserve group slots, including mixed historical configurations.
      for(const name of new Set(nextOptions.map(o=>o.group))){
        const members=nextOptions.filter(o=>o.group===name);
        const rank=o=>changes.get(o.id).position??members.length;
        if(!members.every(o=>Number.isSafeInteger(rank(o))&&rank(o)>=0&&rank(o)<=members.length))throw tpjError('Invalid builder option position.');
        const original=members.slice();
        members.sort((a,b)=>rank(a)-rank(b));
        if(members.some((o,i)=>o!==original[i]))for(const o of members)o.ordered=true;
        let i=0;
        nextOptions=nextOptions.map(o=>o.group===name?members[i++]:o);
      }
      for (const group of ["Cake flavors", "Fillings", "Coatings", "Finishes", "Borders"]) {
        if (!nextOptions.some(option => option.group === group && option.enabled)) {
          throw tpjError("Leave at least one available option in " + group + ".");
        }
      }
    }
    const results = await db.batch([
      db.prepare(`
        INSERT INTO tpj_builder_versions (products, options, created_at)
        SELECT ?, ?, ? FROM tpj_builder_config WHERE id = 1 AND version = ?
      `).bind(JSON.stringify(next), JSON.stringify(nextOptions), new Date().toISOString(), config.version),
      db.prepare(`
        UPDATE tpj_builder_config SET draft_id = last_insert_rowid(), version = version + 1
        WHERE id = 1 AND version = ? AND changes() = 1
      `).bind(config.version)
    ]);
    if (!results[1].meta.changes) throw tpjError("The builder settings changed. Reload before saving.", 409);
    return tpjJSON({ ok: true });
  }
  let revision = config.draft_id;
  if (input.action === "restore") {
    revision = input.revision;
    if (!Number.isInteger(revision) || !await db.prepare("SELECT id FROM tpj_builder_versions WHERE id = ?").bind(revision).first()) {
      throw tpjError("Choose a saved revision.");
    }
  } else if (input.action !== "publish") {
    throw tpjError("Unknown builder action.");
  }
  const result = await db.prepare(`
    UPDATE tpj_builder_config SET published_id = ?, version = version + 1
    WHERE id = 1 AND version = ? AND NOT EXISTS (
      SELECT 1 FROM tpj_builder_versions v,json_each(json_array(json(v.products),json(v.options))) list,json_each(list.value) p WHERE v.id=? AND json_extract(p.value,'$.image') LIKE '/media/%'
      AND NOT EXISTS(SELECT 1 FROM tpj_site_media m WHERE m.id=substr(json_extract(p.value,'$.image'),8) AND m.archived_at IS NULL AND m.existing_src IS NULL)
    )
  `).bind(revision, config.version, revision).run();
  if (!result.meta.changes) throw tpjError("The builder settings changed. Reload before publishing.", 409);
  return tpjJSON({ ok: true });
}

async function tpjOwnerRecipeLibrary(request,env){
  await tpjAdmin(request,env);
  const db=env.DB,key='owner-recipe-library-v1';
  const row=await db.prepare('SELECT value_json FROM tpj_settings WHERE key=?').bind(key).first();
  const prior=row?JSON.parse(row.value_json):{version:0,recipes:[]};
  prior.policy??=tpjPlanningDefaults();
  if(request.method==='GET' && new URL(request.url).searchParams.has('recipe')){
    const id=new URL(request.url).searchParams.get('recipe');
    if(!/^[a-f0-9-]{36}$/.test(id)||!prior.recipes.some(r=>r.id===id))throw tpjError('Unknown recipe.',404);
    const {results}=await db.prepare("SELECT value_json FROM tpj_settings WHERE key GLOB ? ORDER BY key DESC LIMIT 50").bind('recipe-revision:'+id+':*').all();
    return tpjJSON({ok:true,history:results.map(r=>JSON.parse(r.value_json))});
  }
  if(request.method==='GET')return tpjJSON({ok:true,...prior});
  if(request.method!=='PUT')throw tpjError('Method not allowed.',405);
  const body=await tpjReadJSON(request,250000);
  if(body.version!==prior.version)throw tpjError('Recipe library changed. Reload before saving.',409);
  if(!Array.isArray(body.recipes)||body.recipes.length>250)throw tpjError('Use up to 250 named recipes.');
  const stock=new Map((await db.prepare("SELECT id,name,unit,purchase_cents,purchase_milli,version FROM tpj_inventory_stock WHERE kind='ingredient'").all()).results.map(r=>[r.id,r]));
  const ids=new Set();
  const text=(v,max,required=false)=>{if(typeof v!=='string'||v.trim().length>max||required&&!v.trim())throw tpjError('Check recipe name, category and instructions.');return v.trim();};
  const int=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
  const p=body.policy??prior.policy;
  if(!int(p.rateCents,0,1000000)||!int(p.marginBps,0,9999)||!int(p.cakeMinutes,1,100000))throw tpjError('Check hourly rate, target margin and estimated cake minutes.');
  const policy={rateCents:p.rateCents,marginBps:p.marginBps,cakeMinutes:p.cakeMinutes};
  const recipes=body.recipes.map(r=>{
    if(!r||typeof r.id!=='string'||!/^[a-f0-9-]{36}$/.test(r.id)||ids.has(r.id)||!int(r.yieldCount,1,10000)||!int(r.servings,1,10000)||!Array.isArray(r.lines)||!r.lines.length||r.lines.length>50)throw tpjError('Check recipe identity, yield and ingredient list.');
    ids.add(r.id);const used=new Set();
    const lines=r.lines.map(l=>{const item=stock.get(l?.ingredientId);if(!item||used.has(item.id)||!int(l.quantityMilli,1,1000000000)||item.unit==='Count'&&l.quantityMilli%1000)throw tpjError('Select distinct existing ingredients and valid quantities in their recorded units.');used.add(item.id);return {ingredientId:item.id,quantityMilli:l.quantityMilli};});
    const previous=prior.recipes.find(x=>x.id===r.id);
    const plan={};
    for(const field of ['activeMinutes','passiveMinutes','packagingCents','suppliesCents','overheadCents','feesCents','sellingCents']){
      const n=(r.plan??previous?.plan)?.[field]??null;
      if(n!==null&&!int(n,0,field.endsWith('Minutes')?100000:100000000))throw tpjError('Use nonnegative cost estimates and whole production minutes.');
      plan[field]=n;
    }
    return {id:r.id,plan,name:text(r.name,150,true),category:text(r.category??'',100),description:text(r.description??'',1500),instructions:text(r.instructions??'',10000),yieldCount:r.yieldCount,servings:r.servings,lines,archived:r.archived===true};
  });
  if(prior.recipes.some(r=>!ids.has(r.id)))throw tpjError('Archive existing recipes instead of removing them.');
  const next={version:prior.version+1,recipes,policy},json=JSON.stringify(next),now=new Date().toISOString();
  const statements=[row?db.prepare('UPDATE tpj_settings SET value_json=?,updated_at=? WHERE key=? AND value_json=?').bind(json,now,key,row.value_json):db.prepare('INSERT INTO tpj_settings(key,value_json,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO NOTHING').bind(key,json,now)];
  for(const recipe of recipes){
    const before=prior.recipes.find(r=>r.id===recipe.id);
    if(before&&JSON.stringify(before)===JSON.stringify(recipe)&&body.snapshotId!==recipe.id)continue;
    const snapshot={recipe,policy,version:next.version,savedAt:now,stock:recipe.lines.map(l=>stock.get(l.ingredientId))};
    const prefix='recipe-revision:'+recipe.id+':';
    if(before)statements.push(db.prepare(`INSERT INTO tpj_settings(key,value_json,updated_at)
      SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM tpj_settings WHERE key=? AND value_json=? AND updated_at=?) AND NOT EXISTS(SELECT 1 FROM tpj_settings WHERE key GLOB ?)`).bind(prefix+'0000000000',JSON.stringify({recipe:before,version:prior.version,stock:[],policy:null,savedAt:null}),now,key,json,now,prefix+'*'));
    statements.push(db.prepare(`INSERT INTO tpj_settings(key,value_json,updated_at)
      SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM tpj_settings WHERE key=? AND value_json=? AND updated_at=?) ON CONFLICT(key) DO NOTHING`)
      .bind(prefix+String(next.version).padStart(10,'0'),JSON.stringify(snapshot),now,key,json,now));
  }
  const [result]=await db.batch(statements);
  if(!result.meta.changes)throw tpjError('Recipe library changed. Reload before saving.',409);
  return tpjJSON({ok:true,...next});
}

async function tpjOwnerCommerceMeta(request,env){
  await tpjAdmin(request,env);
  const db=env.DB,key='owner-commerce-meta-v1';
  const row=await db.prepare('SELECT value_json FROM tpj_settings WHERE key=?').bind(key).first();
  const prior=row?JSON.parse(row.value_json):{version:0,folders:[],stock:{}};
  if(request.method==='GET')return tpjJSON({ok:true,...prior});
  if(request.method!=='PUT')throw tpjError('Method not allowed.',405);
  const body=await tpjReadJSON(request,150000);
  if(body.version!==prior.version)throw tpjError('Commerce metadata changed. Reload before saving.',409);
  if(!Array.isArray(body.folders)||body.folders.length>300||new Set(body.folders).size!==body.folders.length||body.folders.some(f=>typeof f!=='string'||!f.trim()||f.length>140||f.split('/').some(x=>!x.trim()||x==='.'||x==='..')))throw tpjError('Choose unique valid folder paths.');
  const stock=body.stock??{},valid=new Map((await db.prepare('SELECT id,kind,unit FROM tpj_inventory_stock').all()).results.map(r=>[r.id,r]));
  if(!stock||typeof stock!=='object'||Array.isArray(stock)||Object.keys(stock).length>1000)throw tpjError('Invalid stock preferences.');
  const nextStock={};
  for(const [id,v] of Object.entries(stock)){
    if(!valid.has(id)||!v||typeof v.supplier!=='string'||v.supplier.length>200||!['ingredient','packaging','item','supply'].includes(v.kind)||![v.targetMilli,v.reorderMilli].every(n=>n===null||Number.isSafeInteger(n)&&n>=0&&n<=1000000000)||v.targetMilli!==null&&v.reorderMilli!==null&&v.reorderMilli>v.targetMilli)throw tpjError('Choose valid stock, supplier, target and reorder quantities.');
    if(v.category!==undefined&&(typeof v.category!=='string'||v.category.trim().length>100))throw tpjError('Choose an inventory category up to 100 characters.');
    const record=valid.get(id);
    if(record.kind==='item'&&v.kind!=='item'||record.unit==='Count'&&[v.targetMilli,v.reorderMilli].some(n=>n!=null&&n%1000!==0))throw tpjError('Keep tracked products in finished stock and use whole counts.');
    nextStock[id]={supplier:v.supplier.trim(),kind:v.kind,category:(v.category??'').trim(),targetMilli:v.targetMilli,reorderMilli:v.reorderMilli};
  }
  const next={version:prior.version+1,folders:body.folders,stock:nextStock},json=JSON.stringify(next),now=new Date().toISOString();
  const result=row?await db.prepare('UPDATE tpj_settings SET value_json=?,updated_at=? WHERE key=? AND value_json=?').bind(json,now,key,row.value_json).run():await db.prepare('INSERT INTO tpj_settings(key,value_json,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO NOTHING').bind(key,json,now).run();
  if(!result.meta.changes)throw tpjError('Commerce metadata changed. Reload before saving.',409);
  return tpjJSON({ok:true,...next});
}

function tpjUnionRows(selections) {
  let query = selections[0];
  for (let start = 1; start < selections.length; start += 3) {
    const group = selections.slice(start, start + 3).join(" UNION ALL ");
    query = `SELECT * FROM (${query}) UNION ALL SELECT * FROM (${group})`;
  }
  return query;
}

const tpjTransactionRows=tpjUnionRows([
  `SELECT * FROM tpj_transactions`,
  `SELECT 'waiting:'||a.id,o.environment,r.id,COALESCE(d.reference,r.id),r.customer_name,r.source,'card','payment','waiting',COALESCE(a.charged_cents,i.amount_cents),a.created_at,a.square_payment_id,a.card_brand,a.card_last4,'Payment processing; not collected' FROM tpj_payment_attempts a JOIN tpj_payment_intents i ON i.id=a.intent_id JOIN tpj_offers o ON o.id=i.offer_id JOIN tpj_requests r ON r.id=o.request_id LEFT JOIN tpj_display_references d ON d.request_id=r.id WHERE a.status='PENDING' AND a.verified_cents=0`,
  `SELECT 'waiting-ticket:'||p.id,p.environment,NULL,p.id,p.buyer_email,'event','card','payment','waiting',(SELECT net_cents FROM tpj_ticket_price_snapshot WHERE id=h.id),p.created_at,p.provider_payment_id,NULL,NULL,'Ticket payment processing; not collected' FROM tpj_ticket_purchases p JOIN tpj_ticket_holds h ON h.id=p.id WHERE p.status='processing'`,
  `SELECT 'waiting-ticket-refund:'||f.purchase_id,p.environment,NULL,p.id,p.buyer_email,'event','card','refund','waiting',f.amount_cents,f.created_at,f.provider_refund_id,NULL,NULL,'Ticket refund unresolved; not returned' FROM tpj_ticket_refunds f JOIN tpj_ticket_purchases p ON p.id=f.purchase_id WHERE f.status IN('pending','review')`,
  `SELECT 'waiting-gift:'||p.id,p.environment,NULL,p.id,p.buyer_email,'gift_card_load','card','payment','waiting',COALESCE(p.charged_cents,p.face_cents*p.quantity),p.created_at,p.provider_id,NULL,NULL,'Gift-card payment unresolved; not collected' FROM tpj_gift_purchases p WHERE p.status IN ('processing','review') AND NOT EXISTS(SELECT 1 FROM tpj_gift_load_refunds f WHERE f.purchase_id=p.id) AND NOT EXISTS(SELECT 1 FROM tpj_gift_card_cashouts x WHERE x.purchase_id=p.id)`,
  `SELECT 'waiting-gift-cashout:'||f.id,p.environment,NULL,p.id,p.buyer_email,'gift_card_load','card','refund','waiting',f.amount_cents,f.created_at,f.provider_refund_id,NULL,NULL,'Individual gift-card refund unresolved; cards frozen' FROM tpj_gift_card_cashouts f JOIN tpj_gift_purchases p ON p.id=f.purchase_id WHERE f.status IN('pending','review')`,
  `SELECT 'waiting-gift-refund:'||p.id,p.environment,NULL,p.id,p.buyer_email,'gift_card_load','card','refund','waiting',f.amount_cents,f.created_at,f.provider_refund_id,NULL,NULL,'Gift-card purchase refund unresolved; cards frozen' FROM tpj_gift_purchases p JOIN tpj_gift_load_refunds f ON f.purchase_id=p.id WHERE f.status IN('pending','review')`,
  `SELECT 'waiting-collection:'||p.id,p.environment,NULL,CASE WHEN l.invoice_id IS NULL THEN 'CARD-'||l.id ELSE 'INV-'||l.invoice_id END,l.customer,CASE WHEN l.invoice_id IS NULL THEN 'independent_card' ELSE 'independent_invoice' END,'card','payment','waiting',p.amount_cents+p.tip_cents,p.created_at,p.provider_id,p.card_brand,p.card_last4,'Card collection unresolved; not collected' FROM tpj_card_collection_attempts p JOIN tpj_card_collection_links l ON l.id=p.link_id WHERE p.state IN('processing','review')`,
  `SELECT 'waiting-collection-refund:'||r.id,a.environment,NULL,CASE WHEN l.invoice_id IS NULL THEN 'CARD-'||l.id ELSE 'INV-'||l.invoice_id END,l.customer,CASE WHEN l.invoice_id IS NULL THEN 'independent_card' ELSE 'independent_invoice' END,'card','refund','waiting',r.amount_cents,r.created_at,r.provider_refund_id,a.card_brand,a.card_last4,'Card refund unresolved; collection locked' FROM tpj_collection_refund_requests r JOIN tpj_card_collection_attempts a ON a.id=r.attempt_id JOIN tpj_card_collection_links l ON l.id=a.link_id WHERE r.state IN('pending','review')`,
  `SELECT 'waiting-order-card-refund:'||f.id,o.environment,r.id,COALESCE(d.reference,r.id),r.customer_name,r.source,'card','refund','waiting',f.amount_cents,f.created_at,f.provider_refund_id,a.card_brand,a.card_last4,'Order card refund unresolved; review locked' FROM tpj_order_card_refund_requests f JOIN tpj_payment_attempts a ON a.id=f.attempt_id JOIN tpj_offers o ON o.id=f.offer_id JOIN tpj_requests r ON r.id=o.request_id LEFT JOIN tpj_display_references d ON d.request_id=r.id WHERE f.state IN('pending','review') AND a.refunded_cents<f.previous_refunded_cents+f.amount_cents`
]);

async function tpjIndependentCash(request,env){
 await tpjAdmin(request,env);const environment=String(env.SQUARE_ENVIRONMENT||'').trim();if(!['sandbox','production'].includes(environment))throw tpjError('Payment environment not configured.',503);
 const db=env.DB,q=new URL(request.url).searchParams;
 const find=id=>db.prepare('SELECT * FROM tpj_independent_cash WHERE environment=? AND id=?').bind(environment,id).first();
 const view=async id=>{if(!tpj21UUID(id))throw tpjError('Invalid cash receipt reference.',422);const receipt=await find(id);if(!receipt)throw tpjError('Cash receipt not found.',404);const refunds=(await db.prepare('SELECT * FROM tpj_independent_cash_refunds WHERE environment=? AND receipt_id=? ORDER BY returned_at,id').bind(environment,id).all()).results;const refundedCents=refunds.reduce((n,f)=>n+f.amount_cents,0);return tpjJSON({ok:true,receipt:{...receipt,reference:'CASH-'+id,refundedCents,netCents:receipt.amount_cents-refundedCents},refunds});};
 if(request.method==='GET')return view(q.get('id'));
 if(request.method!=='POST')throw tpjError('Method not allowed.',405);
 const b=await tpjReadJSON(request,4000),id=b.operationKey;
 if(!tpj21UUID(id)||b.acknowledged!==true)throw tpjError('Confirm the actual cash movement.',422);
 const amount=tpj21Int(b.amountCents,1,5000000),now=new Date().toISOString();
 const safeText=(value,max,required=true)=>{const v=tpj21Text(value,max,required);if(/[\x00-\x1f\x7f]/.test(v)||/(?:\d[ -]?){12,}/.test(v))throw tpjError('Do not enter payment card numbers or control characters.',422);return v;};
 if(b.action==='receive'){
  const customer=safeText(b.customer??'',150,false)||'Walk-in customer',description=safeText(b.description,200);let email='';if(b.email){try{email=tpjCustomerEmail(b.email);}catch{throw tpjError('Enter a valid email address.',422);}}
  await db.prepare('INSERT INTO tpj_independent_cash(environment,id,customer,description,amount_cents,received_at,email) VALUES(?,?,?,?,?,?,?) ON CONFLICT(environment,id) DO NOTHING').bind(environment,id,customer,description,amount,now,email).run();
  const row=await find(id);if(!row||row.amount_cents!==amount||row.customer!==customer||row.description!==description||row.email!==email)throw tpjError('This payment reference is already used for different details.',409);return view(id);
 }
 if(b.action!=='refund'||!tpj21UUID(b.receiptId))throw tpjError('Select a valid cash receipt action.',422);
 const prior=tpj21Int(b.priorRefundedCents,0,5000000),reason=safeText(b.reason,180);if(reason.length<3)throw tpjError('Enter the refund reason.',422);
 const existing=()=>db.prepare('SELECT * FROM tpj_independent_cash_refunds WHERE environment=? AND id=?').bind(environment,id).first();
 let f=await existing();if(!f){if(!await find(b.receiptId))throw tpjError('Cash receipt not found.',404);try{await db.prepare('INSERT INTO tpj_independent_cash_refunds(environment,id,receipt_id,amount_cents,prior_refunded_cents,reason,returned_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(environment,id) DO NOTHING').bind(environment,id,b.receiptId,amount,prior,reason,now).run();}catch(e){if(/Independent cash refund conflict/.test(String(e)))throw tpjError('Refund exceeds remaining cash or the receipt changed. Reopen before recording.',409);throw e;}f=await existing();}
 if(!f||f.receipt_id!==b.receiptId||f.amount_cents!==amount||f.prior_refunded_cents!==prior||f.reason!==reason)throw tpjError('This refund reference is already used for different details.',409);return view(b.receiptId);
}

async function tpjTransactionRegister(request,env){
 await tpjAdmin(request,env);if(request.method!=='GET')throw tpjError('Method not allowed.',405);
 const q=new URL(request.url).searchParams,environment=String(env.SQUARE_ENVIRONMENT||'').trim();
 if(!['sandbox','production'].includes(environment))throw tpjError('Payment environment not configured.',503);
 const method=q.get('method')||'',kind=q.get('kind')||'',status=q.get('status')||'',search=(q.get('q')||'').trim().slice(0,120),from=q.get('from')||'',to=q.get('to')||'';
 if(!['','card','cash','gift_card'].includes(method)||!['','payment','refund'].includes(kind)||!['','complete','partly_paid','waiting'].includes(status)||[from,to].some(d=>d&&!/^\d{4}-\d{2}-\d{2}$/.test(d))||(from&&to&&from>to))throw tpjError('Check the transaction filters.',422);
 if(/^[0-9\s-]+$/.test(search)&&search.replace(/\D/g,'').length>=12)throw tpjError('Search by card brand or last four digits only.',422);
 const offset=Number(q.get('offset')||0);if(!Number.isSafeInteger(offset)||offset<0||offset>1000000)throw tpjError('Invalid page.',422);
 // Central dates include both DST offsets by using the actual UTC bounds.
 const dateBound=d=>{const ms=Date.parse(d+'T00:00:00Z');if(!Number.isFinite(ms)||new Date(ms).toISOString().slice(0,10)!==d)throw tpjError('Invalid date.',422);return TPJWorkflow.plan.localMS(d,'00:00');};
 const horizon=(Number(TPJWorkflow.plan.day().slice(0,4))+10)+'-12-31';if([from,to].some(d=>d&&d>horizon))throw tpjError('Choose dates through the end of the next ten calendar years.',422);
 const where=['environment=?'],args=[environment];
 if(method){where.push('method=?');args.push(method);}if(kind){where.push('kind=?');args.push(kind);}if(status){where.push('status=?');args.push(status);}
 if(from){where.push('julianday(occurred_at)>=julianday(?)');args.push(new Date(dateBound(from)).toISOString());}if(to){dateBound(to);where.push('julianday(occurred_at)<julianday(?)');args.push(new Date(dateBound(TPJWorkflow.plan.shiftDay(to,1))).toISOString());}
 if(search){where.push("(instr(lower(reference),lower(?))>0 OR instr(lower(customer),lower(?))>0 OR instr(lower(COALESCE(card_brand,'')),lower(?))>0 OR instr(COALESCE(card_last4,''),?)>0 OR instr(lower(COALESCE(display_reference,'')),lower(?))>0)");args.push(search,search,search,search,search);}
 const records=`SELECT t.*,CASE WHEN t.source='independent_invoice' THEN (SELECT json_extract(i.content_json,'$.invoiceReference') FROM tpj_independent_invoices i WHERE i.environment=t.environment AND 'INV-'||i.id=t.reference) END display_reference FROM (${tpjTransactionRows}) t`;
 const rows=(await env.DB.prepare('SELECT t.*,p.card_type,p.billing_country,p.observed_at AS provider_observed_at,tip.tip_cents AS recorded_tip_cents FROM (SELECT * FROM ('+records+') WHERE '+where.join(' AND ')+' ORDER BY julianday(occurred_at) DESC,id DESC LIMIT 51 OFFSET ?) t LEFT JOIN tpj_provider_payment_latest p ON p.environment=t.environment AND p.provider_id=t.provider_id LEFT JOIN tpj_transaction_tip_amounts tip ON tip.transaction_id=t.id ORDER BY julianday(t.occurred_at) DESC,t.id DESC').bind(...args,offset).all()).results;
 return tpjJSON({ok:true,environment,horizon,transactions:rows.slice(0,50),nextOffset:rows.length>50?offset+50:null});
}

async function tpjPaymentBreakdown(request,env){
 await tpjAdmin(request,env);if(request.method!=='GET')throw tpjError('Method not allowed.',405);
 const q=new URL(request.url).searchParams,environment=tpjOwnerEnv(env),today=TPJWorkflow.plan.day(),from=q.get('from')||today.slice(0,7)+'-01',to=q.get('to')||today,group=q.get('group')||'summary',method=q.get('method')||'',status=q.get('status')||'',kind=q.get('kind')||'',cardType=q.get('cardType')||'';
 const valid=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+'T00:00:00Z'))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
 if(!valid(from)||!valid(to)||from>to||Date.parse(to)-Date.parse(from)>365*86400000||!['summary','day','week','month'].includes(group)||!['','card','cash','gift_card'].includes(method)||!['','complete','partly_paid','waiting'].includes(status)||!['','payment','refund'].includes(kind)||!['','CREDIT','DEBIT','PREPAID','unknown','not_card'].includes(cardType))throw tpjError('Choose a valid date range (up to 366 days), grouping and filters.',422);
 const periods=[],shift=TPJWorkflow.plan.shiftDay,utc=d=>new Date(TPJWorkflow.plan.localMS(d,'00:00')).toISOString(),end=shift(to,1);
 for(let d=from;d<end;){let next=end,label=from+' to '+to;if(group==='day'){next=shift(d,1);label=d;}else if(group==='week'){const n=new Date(d+'T00:00:00Z').getUTCDay();next=shift(d,n===0?1:8-n);label=d;}else if(group==='month'){const a=new Date(d+'T00:00:00Z');a.setUTCDate(1);a.setUTCMonth(a.getUTCMonth()+1);next=a.toISOString().slice(0,10);label=d.slice(0,7);}if(next>end)next=end;periods.push({label,start:utc(d),end:utc(next)});d=next;}
 const rows=await env.DB.prepare(`WITH periods AS (SELECT json_extract(value,'$.label') AS period,json_extract(value,'$.start') AS start,json_extract(value,'$.end') AS end FROM json_each(?)), tx AS (${tpjTransactionRows}), enriched AS (
 SELECT t.*,CASE WHEN t.method<>'card' THEN 'not_card' WHEN m.card_type IN('CREDIT','DEBIT','PREPAID') THEN m.card_type ELSE 'unknown' END card_type,
 tip.tip_cents,CASE WHEN t.kind='payment' AND t.status<>'waiting' AND m.fees_json IS NOT NULL THEN COALESCE((SELECT SUM(json_extract(value,'$.cents')) FROM json_each(m.fees_json)),0) END verified_fees,
 d.discount_cents,recon.third_party_fee_cents,recon.cash_rounding_cents,CASE WHEN t.kind='payment' AND t.status<>'waiting' THEN m.app_fee_cents END app_fee_cents
 FROM tx t LEFT JOIN tpj_transaction_tip_amounts tip ON tip.transaction_id=t.id LEFT JOIN tpj_provider_payment_latest m ON m.environment=t.environment AND m.provider_id=t.provider_id LEFT JOIN tpj_report_payment_discount_all d ON d.transaction_id=t.id AND d.environment=t.environment LEFT JOIN tpj_report_tender_reconciliation recon ON recon.transaction_id=t.id AND recon.environment=t.environment
 WHERE t.environment=? AND (?='' OR t.method=?) AND (?='' OR t.status=?) AND (?='' OR t.kind=?)
 ) SELECT p.period,t.method,t.status,t.card_type,COUNT(*) entries,
 SUM(CASE WHEN t.kind='payment' THEN COALESCE(t.tip_cents,0) WHEN t.kind='refund' THEN -COALESCE(t.tip_cents,0) ELSE 0 END) tips,
 SUM(t.app_fee_cents) app_fees,SUM(t.third_party_fee_cents) third_party_fees,SUM(CASE WHEN t.method='card' AND t.status<>'waiting' AND t.third_party_fee_cents IS NULL THEN 1 ELSE 0 END) missing_third_party_fees,SUM(CASE WHEN t.kind='refund' THEN -t.cash_rounding_cents ELSE t.cash_rounding_cents END) cash_rounding,SUM(CASE WHEN t.method='cash' AND t.status<>'waiting' AND t.cash_rounding_cents IS NULL THEN 1 ELSE 0 END) missing_cash_rounding,SUM(t.verified_fees) fees,SUM(CASE WHEN t.kind='payment' AND t.method='card' AND t.status<>'waiting' AND t.verified_fees IS NULL THEN 1 ELSE 0 END) missing_fees,
 SUM(t.discount_cents) discounts,SUM(CASE WHEN t.kind='payment' AND t.status<>'waiting' AND t.discount_cents IS NULL THEN 1 ELSE 0 END) missing_discounts,
 SUM(CASE WHEN t.kind='payment' AND t.status<>'waiting' THEN t.amount_cents ELSE 0 END) payments,
 SUM(CASE WHEN t.kind='refund' AND t.status<>'waiting' THEN t.amount_cents ELSE 0 END) refunds,
 SUM(CASE WHEN t.kind='payment' AND t.status<>'waiting' AND t.method='cash' THEN t.amount_cents ELSE 0 END) cash_collected,
 SUM(CASE WHEN t.status='waiting' THEN t.amount_cents ELSE 0 END) pending,
 SUM(CASE WHEN t.status='waiting' AND t.kind='payment' THEN t.amount_cents ELSE 0 END) pending_payments,
 SUM(CASE WHEN t.status='waiting' AND t.kind='refund' THEN t.amount_cents ELSE 0 END) pending_refunds,
 SUM(CASE WHEN t.source='gift_card_load' AND t.kind='payment' AND t.status<>'waiting' THEN t.amount_cents ELSE 0 END) gift_loads
 FROM enriched t JOIN periods p ON julianday(t.occurred_at)>=julianday(p.start) AND julianday(t.occurred_at)<julianday(p.end) WHERE (?='' OR t.card_type=?) GROUP BY p.period,t.method,t.status,t.card_type ORDER BY p.period,t.method,t.status,t.card_type`).bind(JSON.stringify(periods),environment,method,method,status,status,kind,kind,cardType,cardType).all();
 const known=rows.results.filter(x=>x.fees!=null);return tpjJSON({ok:true,environment,from,to,group,rows:rows.results,fees:known.length?known.reduce((n,x)=>n+x.fees,0):null,tips:rows.results.length?rows.results.reduce((n,x)=>n+x.tips,0):null,missingFees:rows.results.reduce((n,x)=>n+x.missing_fees,0),discountBasis:'Original documented invoice, recognized order and counter-receipt reductions and verified gift-load price reductions, allocated by cumulative collected principal to the cent. Invoice allocations are not reversed by refunds or duplicated by recollection. Other unrecorded discounts remain unavailable. Not net discount expense or complete historical discount totals.'});
}

const ownerMenuTools=(()=>{
 const groups=['cupcakes','jars','apples','cakes','chocolate'];
 const validDay=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+'T12:00:00Z'))&&new Date(d+'T12:00:00Z').toISOString().slice(0,10)===d;
 const bad=m=>{throw tpjError(m);};
 const str=(v,max=300)=>typeof v==='string'&&v.trim().length<=max?v.trim():bad('A menu text field is invalid.');
 const image=v=>{const s=str(v||'',500);if(/^\/media\/[a-f0-9-]{36}$/.test(s))return s;if(s&&!/^(?:\/?images\/|\.\.\/images\/|https:\/\/www\.thepastryjunkie\.com\/images\/)[A-Za-z0-9_./% -]+$/.test(s))bad('Choose a valid image from the Image Library.');return s;};
 const id=v=>/^[a-z][a-z0-9_-]{1,60}$/.test(v)&&!['__proto__','constructor','prototype'].includes(v);
 function validateNutrition(value) {
  if(value==null)return undefined;
  const keys=["calories","fat","saturatedFat","transFat","cholesterol","sodium","carbohydrates","fiber","sugars","addedSugars","protein","vitaminD","calcium","iron","potassium"];
  const diets=["Vegan","Vegetarian","Gluten-free","Dairy-free","Nut-free","Kosher","Halal"];
  const acceptable=(n,min,max)=>Number.isFinite(n)&&n>=min&&n<=max;
  if (typeof value!=="object" || !Array.isArray(value.tags) || !value.tags.every(tag=>diets.includes(tag)) ||
      typeof value.values!=="object" || !value.values || Array.isArray(value.values) ||
      typeof value.show!=="boolean" || (value.servings!=null && !acceptable(value.servings,.01,100000))) bad("Check the dietary tags and serving information.");
  const values={};
  for(const [key,n] of Object.entries(value.values)){
    if(!keys.includes(key)||!acceptable(n,0,1000000))bad("Check the nutrition amounts.");
    values[key]=n;
  }
  const serving=str(value.serving||"",80);
  if(value.show&&!Object.keys(values).length&&!serving&&value.servings==null)bad("Enter nutritional information before showing it on the website.");
  return {values,tags:[...new Set(value.tags)],serving,servings:value.servings??null,show:value.show};
 }
 function validateQuantityLimit(v){if(v==null)return null;if(!Number.isSafeInteger(v)||v<1||v>99)bad('Quantity limit must be a whole number from 1 to 99, or blank.');return v;}
 function validateQuantityRule(v){
  if(v==null)return undefined;
  const whole=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
  if(!v||typeof v!=='object'||Array.isArray(v)||!whole(v.minimum,1,99)||!whole(v.maximum,v.minimum,99)||!whole(v.increment,1,99)||(v.maximum-v.minimum)%v.increment||!Array.isArray(v.matrix)||v.matrix.length>99)bad('Set valid minimum, maximum and quantity increments.');
  const matrix=v.matrix.map(row=>({quantity:row?.quantity,unitCents:row?.unitCents}));
  if(matrix.some(row=>!whole(row.quantity,v.minimum,v.maximum)||(row.quantity-v.minimum)%v.increment||!whole(row.unitCents,1,5000000))||new Set(matrix.map(row=>row.quantity)).size!==matrix.length)bad('Check each quantity-matrix row and unit price.');
  if(matrix.length&&matrix.length!==(v.maximum-v.minimum)/v.increment+1)bad('Add a price for every allowed quantity in the matrix.');
  return {minimum:v.minimum,maximum:v.maximum,increment:v.increment,matrix:matrix.sort((a,b)=>a.quantity-b.quantity)};
 }
 function validatePreorder(v){if(v==null)return null;if(typeof v!=='object'||!validDay(v.start)||!validDay(v.end)||v.start>v.end)bad('Choose valid pre-order start and end dates.');return {start:v.start,end:v.end};}
 function validateVariantFamily(v){
  if(v==null)return null;
  if(!v||typeof v!=="object"||typeof v.id!=="string"||!/^vf-[a-f0-9]{32}$/.test(v.id)||!Array.isArray(v.options)||v.options.length<1||v.options.length>4)bad('Choose a valid variant family and one to four option groups.');
  const name=str(v.name,100)||bad('Name the variant family.');
  const options=v.options.map(o=>({name:str(o?.name,60)||bad('Name each option group.'),value:str(o?.value,80)||bad('Enter each variant option.')}));
  if(new Set(options.map(o=>o.name.toLowerCase())).size!==options.length)bad('Option groups must have distinct names.');
  return {id:v.id,name,options};
 }
 // Creative configuration is deliberately data-only. No arbitrary CSS, scripts, HTML or URLs.
 function validateProductStudio(input,targets,categoryIds){
  const isObject=v=>v&&typeof v==='object'&&!Array.isArray(v);
  const allowedScope=scope=>scope==='menu'||['collection:menu','collection:seasonal','collection:sale'].includes(scope)||/^campaign:[a-f0-9-]{36}$/.test(scope)||(scope.startsWith('category:')&&categoryIds.includes(scope.slice(9)))||(scope.startsWith('item:')&&/^(custom|product|treat):/.test(scope.slice(5))&&targets.has(scope.slice(5)));
  const allowedElements={card:['title','description','price','bag','image','surface'],popup:['title','description','price','action','image','surface']};
  const textFields=['font','size','weight','italic','spacing','lineHeight','casing','decoration','effect','align','color'];
  const fieldAllowed=(element,field)=>element==='image'?['imageScale','fit','radius'].includes(field):element==='surface'?['background','radius','layout','gap','padding','layerOrder'].includes(field):element==='bag'?['color','background','radius'].includes(field):textFields.includes(field)||element==='action'&&['background','radius'].includes(field);
  const valueOK=(key,v)=>key==='font'?(['poppins','lilita','caveat','chewy','serif','sans'].includes(v)||TPJ_PAGE_FONTS.includes(v)):key==='size'?Number.isInteger(v)&&v>=10&&v<=48:key==='weight'?[400,500,600,700,800,900].includes(v):key==='italic'?typeof v==='boolean':key==='spacing'?Number.isInteger(v)&&v>=-2&&v<=6:key==='lineHeight'?typeof v==='number'&&Number.isFinite(v)&&v>=.8&&v<=2.5:key==='casing'?['none','uppercase','lowercase','capitalize'].includes(v):key==='decoration'?['none','underline','line-through'].includes(v):key==='effect'?['none','soft','lift','outline'].includes(v):key==='align'?['left','center','right'].includes(v):key==='color'||key==='background'?typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v):key==='radius'?Number.isInteger(v)&&v>=0&&v<=40:key==='imageScale'?Number.isInteger(v)&&v>=50&&v<=125:key==='fit'?['contain','cover'].includes(v):key==='layout'?['standard','compact','title-first','photo-top'].includes(v):key==='gap'||key==='padding'?Number.isInteger(v)&&v>=0&&v<=40:key==='layerOrder'?Array.isArray(v)&&v.length===4&&new Set(v).size===4&&v.every(x=>['image','title','description','actions'].includes(x)):false;
  if(!isObject(input)||Object.keys(input).some(k=>!['drafts','published'].includes(k)))bad('Invalid product appearance configuration.');
  const result={published:{},drafts:{}};
  for(const kind of ['published','drafts']){
   const scopes=input[kind]??{};if(!isObject(scopes)||Object.keys(scopes).length>604)bad('Invalid product appearance scopes.');
   for(const [scope,design] of Object.entries(scopes)){
    if(!allowedScope(scope)||!isObject(design))bad('Choose an existing Menu appearance scope.');
    const clean={};for(const [view,elements]of Object.entries(design)){
     if(!Object.hasOwn(allowedElements,view)||!isObject(elements))bad('Choose a supported appearance view.');
     clean[view]={};for(const [element,fields]of Object.entries(elements)){
      if(!allowedElements[view].includes(element)||!isObject(fields))bad('Choose a supported product element.');
      const values={};for(const [field,value]of Object.entries(fields)){if(!fieldAllowed(element,field)||!valueOK(field,value)||(field==='layerOrder'&&view!=='card'))bad('Invalid product appearance value.');values[field]=value;}if(Object.keys(values).length)clean[view][element]=values;
     }if(!Object.keys(clean[view]).length)delete clean[view];
    }result[kind][scope]=clean; // Empty draft intentionally resets a previously published scope.
   }
  }
  return result;
 }
 // Optional custom-product purchasing rules are kept separate from design and price fields.
 function validateProductOrdering(input,products,targets){
  const isObject=v=>v&&typeof v==='object'&&!Array.isArray(v),bool=(v)=>typeof v==='boolean',whole=(v,a,b)=>Number.isSafeInteger(v)&&v>=a&&v<=b;
  if(!isObject(input)||Object.keys(input).some(k=>!['published','drafts'].includes(k)))bad('Invalid product ordering configuration.');
  const result={published:{},drafts:{}};
  for(const kind of ['published','drafts']){
   const entries=input[kind]??{};if(!isObject(entries)||Object.keys(entries).length>200)bad('Invalid product ordering configuration.');
   for(const [key,r]of Object.entries(entries)){
    if(!Object.hasOwn(products,key)||!isObject(r)||!['single','fixed','sizes','assortment'].includes(r.mode)||!['box','mix','quantity','modifiers','repeat','full'].every(k=>bool(r[k]))||!whole(r.slots,1,24)||!whole(r.minimum,1,r.slots)||!Array.isArray(r.choices)||r.choices.length>100||!Array.isArray(r.positions)||r.positions.length!==r.slots)bad('Check ordering mode, capacity and selection rules.');
    if(r.mode==='sizes'&&!products[key].variantFamily)bad('Create the package-size variants before enabling selectable packages.');
    const selects=r.box||r.mix||r.mode==='assortment',ids=new Set(),choices=[];
    for(const c of r.choices){if(!isObject(c)||c.product===key||!(Object.hasOwn(products,c.product)||typeof c.product==='string'&&/^product:(cupcakes|jars|apples):[a-z][a-z0-9_-]{1,60}$/.test(c.product)&&targets.has(c.product))||ids.has(c.product)||!whole(c.limit,1,r.slots)||!whole(c.extraCents,0,1000000)||!whole(c.quantity,0,c.limit))bad('Choose distinct eligible products, quantities and valid premium prices.');ids.add(c.product);choices.push({product:c.product,limit:c.limit,extraCents:c.extraCents,quantity:c.quantity});}
    if(selects&&!choices.length&&kind==='published')bad('Choose at least one eligible dessert before publishing a box or assortment.');
    const min=r.full?r.slots:r.minimum,cap=choices.reduce((sum,c)=>sum+Math.min(c.limit,r.repeat?r.slots:1),0);
    if(kind==='published'&&selects&&r.mode!=='assortment'&&(cap<min||!r.mix&&!choices.some(c=>Math.min(c.limit,r.repeat?r.slots:1)>=min)))bad('The selected desserts cannot fill the required number of spaces.');
    if(kind==='published'&&r.mode==='assortment'&&(choices.reduce((sum,c)=>sum+c.quantity,0)!==r.slots||!r.repeat&&choices.some(c=>c.quantity>1)))bad('A fixed assortment must fill every space with its saved quantities.');
    const positions=r.positions.map(p=>{if(!isObject(p)||!whole(p.x,0,100)||!whole(p.y,0,100))bad('Check the box position coordinates.');return {x:p.x,y:p.y};});
    if(new Set(positions.map(p=>p.x+','+p.y)).size!==positions.length)bad('Each box space must have a distinct position.');
    result[kind][key]={mode:r.mode,box:r.box,mix:r.mix,quantity:r.quantity,modifiers:r.modifiers,repeat:r.repeat,full:r.full,slots:r.slots,minimum:r.minimum,artwork:image(r.artwork),positions,choices};
   }
  }
  // Components are real product identities, never nested packages. Drafts do not affect checkout.
  for(const r of Object.values(result.published))if(r.box||r.mix||r.mode==='assortment')for(const c of r.choices){const nested=result.published[c.product];if(nested&&(nested.box||nested.mix||nested.mode==='assortment'))bad('A box cannot contain another configured box or assortment.');}
  return result;
 }
 function validate(input,base){
  const out={menuSections:{},customProducts:{},extraFlavors:{},extraTreats:{},extraHalves:{},removed:[],deletedItems:[],dateRules:[]};
  const sections = Object.entries(input.menuSections || {});
  if (sections.length > 100) bad('Use up to 100 menu sections.');
  for (const [key, name] of sections) {
    if (!/^section-[a-f0-9]{32}$/.test(key)) bad('Invalid menu section identifier.');
    out.menuSections[key] = str(name, 100) || bad('Enter a section name.');
  }
  for(const [key,p]of Object.entries(input.customProducts||{})){if(!id(key)||!p||!(p.category==null||p.category===''||groups.includes(p.category)||Object.hasOwn(out.menuSections,p.category))||!Number.isSafeInteger(p.price)||p.price<1||p.price>5000000)bad('Enter a valid product price and, if assigned, a valid category.');const channel=p.channel??'menu';if(!['menu','seasonal','sale'].includes(channel))bad('Choose a valid item source.');if(channel!=='menu'&&p.visible!==false&&p.category&&!p.preorder)bad('Set an ordering window before publishing a seasonal or sale item.');out.customProducts[key]={...(channel!=='menu'?{channel}:{}),visible:p.visible!==false,featured:p.featured===true,name:str(p.name,150)||bad('Name the product.'),description:str(p.description||'',1500),included:str(p.included||'',650),category:p.category||'',price:p.price,image:image(p.image),nutrition:validateNutrition(p.nutrition),quantityLimit:validateQuantityLimit(p.quantityLimit),quantityRule:validateQuantityRule(p.quantityRule),preorder:validatePreorder(p.preorder),...(p.variantFamily!=null?{variantFamily:validateVariantFamily(p.variantFamily)}:{}),...(p.sku?{sku:str(p.sku,80)}:{})};}
  if(Object.keys(out.customProducts).length>200)bad('Keep the custom menu under 200 products.');
  const families=new Map(),skus=new Set();
  for(const [key,p] of Object.entries(out.customProducts)){
    if(p.sku){const sku=p.sku.toLowerCase();if(skus.has(sku))bad('Each product SKU must be unique.');skus.add(sku);}
    if(!p.variantFamily||(input.deletedItems||[]).includes('custom:'+key))continue;
    const f=p.variantFamily,shape=JSON.stringify([f.name,f.options.map(o=>o.name)]),combination=JSON.stringify(f.options.map(o=>o.value.trim().toLowerCase()));
    if(!families.has(f.id))families.set(f.id,{shape,values:new Set()});
    const group=families.get(f.id);
    if(group.shape!==shape)bad('Variants in the same family must use the same family name and option groups.');
    if(group.values.has(combination))bad('This variant combination already exists. Edit that item instead.');group.values.add(combination);
  }
  for(const [key,p]of Object.entries(input.extraFlavors||{})){if(!id(key)||key==='half'||Object.hasOwn(TPJ_C.flavors,key)||!p||!Array.isArray(p.categories)||!p.categories.length||!p.categories.every(k=>groups.includes(k)&&k!=='chocolate'))bad('A new flavor needs a unique ID and supported category.');out.extraFlavors[key]={name:str(p.name,100)||bad('Name the flavor.'),categories:[...new Set(p.categories)],image:image(p.image)};}
  if(Object.keys(out.extraFlavors).length>100)bad('Keep the added flavor list under 100.');
  const extraTreats=input.extraTreats??{};
  if(typeof extraTreats!=='object'||Array.isArray(extraTreats)||Object.keys(extraTreats).length>100)bad('Invalid configurable treats.');
  for(const [key,treat] of Object.entries(extraTreats)){
    if(!id(key)||Object.hasOwn(TPJ_C.chocolate.treats,key)||!treat||!Object.hasOwn(TPJ_C.chocolate.treats,treat.baseTreat)||
       !Number.isSafeInteger(treat.price)||treat.price<1||treat.price>5000000)bad('Choose a valid treat and price.');
    out.extraTreats[key]={baseTreat:treat.baseTreat,name:str(treat.name,100)||bad('Name the treat.'),price:treat.price};
  }
  const extraHalves=input.extraHalves??{};
  if(typeof extraHalves!=='object'||Array.isArray(extraHalves)||Object.keys(extraHalves).length>100)bad('Invalid Half & Half configurations.');
  for(const [key,half] of Object.entries(extraHalves)){
    if(!id(key)||key==='half'||Object.hasOwn(TPJ_C.flavors,key)||Object.hasOwn(out.extraFlavors,key)||!half)bad('Choose a unique Half & Half identifier.');
    out.extraHalves[key]={name:str(half.name,100)||bad('Name the Half & Half configuration.')};
  }
  const categoryIds=[...groups,...Object.keys(out.menuSections)];
  if(!Array.isArray(input.categoryOrder||[])||!(input.categoryOrder||[]).every(k=>categoryIds.includes(k))||new Set(input.categoryOrder||[]).size!==(input.categoryOrder||[]).length)bad('Invalid category order.');
  out.categoryOrder=input.categoryOrder?.length?[...input.categoryOrder,...categoryIds.filter(k=>!input.categoryOrder.includes(k))]:[];
  const targets=new Set(TPJ_M.availabilityTargets().map(x=>x[0]));for(const k of Object.keys(out.menuSections))targets.add('category:'+k);for(const k of Object.keys(out.extraFlavors)){targets.add('flavor:'+k);for(const g of out.extraFlavors[k].categories)targets.add('product:'+g+':'+k);}for(const k of Object.keys(out.customProducts))targets.add('custom:'+k);
  for(const key of Object.keys(out.extraTreats))targets.add('treat:'+key);
  for(const key of Object.keys(out.extraHalves))targets.add('product:cakes:'+key);
  const itemOrder=input.itemOrder??[];
  if(!Array.isArray(itemOrder)||itemOrder.length>500||new Set(itemOrder).size!==itemOrder.length||itemOrder.some(k=>!targets.has(k)||! /^(custom|product|treat):/.test(k)))bad('Invalid product display order.');
  if(itemOrder.length)out.itemOrder=itemOrder;
  const productRecordKey=key=>targets.has(key)&&/^(product|treat|custom):/.test(key);
  const photoSets=input.productPhotos??{};
  if(!photoSets||typeof photoSets!=='object'||Array.isArray(photoSets)||Object.keys(photoSets).length>500)bad('Invalid product photograph associations.');
  out.productPhotos={};
  for(const [key,photos] of Object.entries(photoSets)){
    if(!productRecordKey(key)||!Array.isArray(photos)||photos.length>30)bad('Select an existing product and up to 30 photographs.');
    const checked=photos.map(src=>image(src));
    if(checked.some(src=>!src)||new Set(checked).size!==checked.length)bad('Choose distinct valid images.');
    out.productPhotos[key]=checked;
  }
  const fulfillment=input.productFulfillment??{};
  if(typeof fulfillment!=='object'||Array.isArray(fulfillment)||Object.keys(fulfillment).length>500)bad('Invalid fulfillment settings.');
  out.productFulfillment={};
  for(const [key,method] of Object.entries(fulfillment)){
    if(!productRecordKey(key)||!['pickup','delivery'].includes(method))bad('Choose a product and a supported fulfillment method.');
    out.productFulfillment[key]=method;
  }
  const states=input.productStates??{};
  if(!states||typeof states!=='object'||Array.isArray(states)||Object.keys(states).length>500)bad('Invalid product status records.');
  out.productStates={};
  for(const [key,state] of Object.entries(states)){
    if(!productRecordKey(key)||!['Available','Sold out','Unavailable','Hidden','Archived','Draft'].includes(state)||state==='Draft'&&!key.startsWith('custom:')&&!input.disabled?.includes(key))bad('Invalid product status.');
    out.productStates[key]=state;
  }
  const parents=input.categoryParents??{};
  if(!parents||typeof parents!=='object'||Array.isArray(parents)||Object.keys(parents).length>100)bad('Invalid category hierarchy.');
  out.categoryParents={};
  for(const [child,parent] of Object.entries(parents)){
    if(!categoryIds.includes(child)||!categoryIds.includes(parent)||child===parent)bad('Select a valid parent category.');
    out.categoryParents[child]=parent;
  }
  for(const child of Object.keys(out.categoryParents)){
    const seen=new Set([child]);let node=out.categoryParents[child];
    while(node){if(seen.has(node))bad('Category hierarchy cannot contain a cycle.');seen.add(node);node=out.categoryParents[node];}
  }
  out.productPresentation={};const presentation=input.productPresentation??{};if(typeof presentation!=='object'||Array.isArray(presentation)||Object.keys(presentation).length>500)bad('Invalid product details.');for(const [key,entry] of Object.entries(presentation)){if(!targets.has(key)||!(/^(product|treat):/.test(key))||!entry||typeof entry!=='object'||Array.isArray(entry))bad('Choose a valid configurable product.');const description=str(entry.description||'',1500),photo=image(entry.image),nutrition=validateNutrition(entry.nutrition);const name=entry.name==null?'':str(entry.name,100);const packPrices={};const [,group,variant]=key.split(':');const valid=(variant==='half'||group==='cakes'&&Object.hasOwn(out.extraHalves,variant))?TPJ_C.half.prices:TPJ_C.categories[group]?.prices||{};if(entry.packPrices!=null&&(typeof entry.packPrices!=='object'||Array.isArray(entry.packPrices)))bad('Invalid item pack prices.');for(const [size,price] of Object.entries(entry.packPrices||{})){if(!Object.hasOwn(valid,size)||!Number.isSafeInteger(price)||price<1||price>5000000)bad('Enter valid prices for the existing pack sizes.');packPrices[size]=price;}const category=entry.category??'';if(typeof category!=='string'||category&&!categoryIds.includes(category))bad('Choose a valid display category.');out.productPresentation[key]={...(category?{category}:{}),description,image:photo,nutrition,...(name?{name}:{}),...(Object.keys(packPrices).length?{packPrices}:{})};}
  out.productRules={};const rules=input.productRules??{};if(typeof rules!=='object'||Array.isArray(rules)||Object.keys(rules).length>500)bad('Invalid product ordering rules.');for(const [key,rule] of Object.entries(rules)){if(!targets.has(key)||!(/^(product|treat):/.test(key))||!rule||typeof rule!=='object'||Array.isArray(rule))bad('Choose a valid configurable product.');const quantityLimit=validateQuantityLimit(rule.quantityLimit),preorder=validatePreorder(rule.preorder);if(quantityLimit!=null||preorder)out.productRules[key]={quantityLimit,preorder};}
  if(input.productStudio!=null)out.productStudio=validateProductStudio(input.productStudio,targets,categoryIds);
  if(input.productOrdering!=null)out.productOrdering=validateProductOrdering(input.productOrdering,out.customProducts,targets);
  if(!Array.isArray(input.removed||[])||!(input.removed||[]).every(k=>targets.has(k)))bad('A removed menu item is invalid.');out.removed=[...new Set(input.removed||[])];
  if(!Array.isArray(input.deletedItems||[])||!(input.deletedItems||[]).every(k=>targets.has(k)&&/^(product|treat|custom):/.test(k)&&out.removed.includes(k)))bad('Invalid deleted catalog item.');out.deletedItems=[...new Set(input.deletedItems||[])];
  if(!Array.isArray(input.dateRules||[])||(input.dateRules||[]).length>730)bad('Use up to 730 calendar dates.');const dates=new Set();
  for(const v of input.dateRules||[]){if(!validDay(v.date)||dates.has(v.date)||!Array.isArray(v.windows)||v.windows.length>30)bad('A calendar date or time range is invalid.');dates.add(v.date);const windows=v.windows.map(w=>{if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(w.start)||!/^([01]\d|2[0-3]):[0-5]\d$|^24:00$/.test(w.end)||w.start>=w.end)bad('Enter a same-day start and end time; end must be later.');return {start:w.start,end:w.end};});out.dateRules.push({date:v.date,windows});}
  return out;
 }
 function apply(c,config){
  if(config.productStudio)c.productStudio={published:config.productStudio.published||{}};
  if(config.productOrdering)c.productOrdering=config.productOrdering.published||{};
  c.categoryParents=config.categoryParents||{};c.productFulfillment=config.productFulfillment||{};c.menuSections=config.menuSections||{};c.categoryOrder=config.categoryOrder||[];c.itemOrder=config.itemOrder||[];c.productRules=config.productRules||{};c.productPresentation=Object.fromEntries(Object.entries(config.productPresentation||{}).map(([key,p])=>[key,p.nutrition&&!p.nutrition.show?{...p,nutrition:{show:false,tags:p.nutrition.tags}}:p]));
  c.customProducts=Object.fromEntries(Object.entries(config.customProducts||{}).map(([key,p])=>
    [key,(()=>{const {sku,...publicItem}=p;return p.nutrition && !p.nutrition.show ? {...publicItem,nutrition:{show:false,tags:p.nutrition.tags}} : publicItem;})()]));c.ownerExtraFlavors=config.extraFlavors||{};
  for(const [id,p]of Object.entries(config.extraFlavors||{})){c.flavors[id]=p.name;if(p.image){c.newCakeAssets[id]=p.image;}for(const g of p.categories)if(!c.categories[g].flavors.includes(id))c.categories[g].flavors.push(id);}
  for(const [key,treat] of Object.entries(config.extraTreats||{}))c.chocolate.treats[key]={...c.chocolate.treats[treat.baseTreat],...treat};
  c.extraHalves=config.extraHalves||{};c.removed=config.removed||[];return c;
 }
 function blocked(availability,date,time){
  if((availability.blockedDates||[]).includes(date))return true;
  const r=(availability.dateRules||[]).find(r=>r.date===date);
  return !!r?.windows?.some(w=>time ? time>=w.start&&time<w.end : w.start==='00:00'&&w.end==='24:00');
 }

 return {validate,apply,blocked,groups,validatePreorder,validateNutrition};
})();

// Owner drafts never replace the public business configuration. Each save and
// restoration appends a revision, conditional on both observed version numbers.
function tpjOwnerProductProfiles(input,config){
 const valid=new Set(TPJ_M.withCatalog(TPJBusiness.catalog({config,version:0})).availabilityTargets().map(v=>v[0]));
 const allergens=['milk','eggs','wheat','soy','peanuts','tree nuts','sesame','fish','crustacean shellfish'];
 const out={};for(const [key,v] of Object.entries(input||{})){
  if(!valid.has(key)||! /^(product|treat|base|topping|custom):/.test(key)||!v||!Array.isArray(v.contains)||v.contains.some(a=>!allergens.includes(a))||typeof(v.additionalInfo??'')!=='string'||(v.additionalInfo||'').length>2000)throw tpjError('Check the product allergen and storage information.',422);
  out[key]={contains:[...new Set(v.contains)],additionalInfo:(v.additionalInfo||'').trim(),refrigerated:v.refrigerated===true,reviewed:v.reviewed===true};
 }return out;
}

async function ownerCatalog(request,env){
 const db=env.DB,base=await TPJBusiness.load(env);
 const latest=()=>db.prepare('SELECT * FROM tpj_owner_catalog ORDER BY revision DESC LIMIT 1').first();
 let row=await latest();
 if(request.method==='PUT'){
  const body=await tpjReadJSON(request,850000);
  if(body.version!==(row?.revision||0)||body.baseVersion!==base.version)throw tpjError('The catalog changed. Reload before saving.',409);
  if(body.publishPrices===true||body.publishCatalog===true){
   if(!row||row.base_version!==base.version)throw tpjError('The saved draft is based on an older public catalog. Review it before publishing.',409);
   const draft=JSON.parse(row.config_json),prices={...base.config.prices};
   for(const key of Object.keys(prices)){
    const value=draft.prices?.[key];
    if(!Number.isSafeInteger(value)||value<1||value>5000000)throw tpjError('Invalid standard price.');
    prices[key]=value;
   }
   if(Object.keys(draft.prices||{}).some(key=>!Object.hasOwn(prices,key)))throw tpjError('Unsupported price keys cannot be published.');
   if(body.publishCatalog===true&&body.publishStudio===true){
    for(const field of ['productStudio','productOrdering']){
     const store=draft[field];
     if(!store)continue;
     store.published={...store.published,...store.drafts};
     store.drafts={};
    }
   }
   const fields=body.publishCatalog===true?ownerMenuTools.validate(draft,base.config):{};
   for(const key of ['productStudio','productOrdering'])if(fields[key])fields[key]={published:fields[key].published};
   // Appearance and ordering drafts remain private; publish only their explicitly published subrecords.
   const config={...base.config,...fields,prices,...(body.publishCatalog===true?{names:draft.names,profiles:tpjOwnerProductProfiles(draft.profiles??base.config.profiles,{...base.config,...fields,prices}),disabled:[...new Set([...draft.disabled,...Object.entries(fields.productStates||{}).filter(([,v])=>v!=='Available').map(([k])=>k)])],dateRules:base.config.dateRules}: {})},stamp=new Date().toISOString(),json=JSON.stringify(config);
   // Both the public version and the saved draft must still match. Keep other draft fields private.
   const results=await db.batch([
    db.prepare(`INSERT INTO tpj_business_config(id,version,config_json,updated_at)
     SELECT 1,1,?,? WHERE ?=0 AND NOT EXISTS(SELECT 1 FROM tpj_business_config WHERE id=1)
     AND (SELECT MAX(revision) FROM tpj_owner_catalog)=? ON CONFLICT DO NOTHING`).bind(json,stamp,base.version,row.revision),
    db.prepare(`UPDATE tpj_business_config SET version=version+1,config_json=?,updated_at=?
     WHERE id=1 AND version=? AND ?>0 AND (SELECT MAX(revision) FROM tpj_owner_catalog)=?`).bind(json,stamp,base.version,base.version,row.revision),
    db.prepare(`INSERT INTO tpj_owner_catalog(revision,base_version,config_json,created_at)
     SELECT ?,?,?,? WHERE (SELECT MAX(revision) FROM tpj_owner_catalog)=?
     AND EXISTS(SELECT 1 FROM tpj_business_config WHERE id=1 AND version=? AND config_json=? AND updated_at=?)`).bind(row.revision+1,base.version+1,JSON.stringify(draft),stamp,row.revision,base.version+1,json,stamp)
   ]);
   if(!(results[0].meta.changes||results[1].meta.changes)||!results[2].meta.changes)throw tpjError('Catalog changed. Reload before publishing.',409);
   return tpjJSON({ok:true,version:row.revision+1,baseVersion:base.version+1});
  }
  let draft=body.config;
  if(Number.isSafeInteger(body.restore)){
   const past=await db.prepare('SELECT config_json FROM tpj_owner_catalog WHERE revision=?').bind(body.restore).first();
   if(!past)throw tpjError('Revision unavailable.',404);
   draft=JSON.parse(past.config_json);
  }
  if(!draft||typeof draft!=='object')throw tpjError('Missing catalog.');
  const fields=ownerMenuTools.validate(draft,base.config);
  const prices={...base.config.prices};
  for(const [key,value] of Object.entries(draft.prices||{})){
   if(!Number.isSafeInteger(value)||value<1||value>5000000||!Object.hasOwn(base.config.prices,key))throw tpjError('Invalid price.');
   prices[key]=value;
  }
  if(!Array.isArray(draft.disabled)||draft.disabled.some(v=>typeof v!=='string'||v.length>200))throw tpjError('Invalid availability.');
  if(!draft.names||Object.keys(draft.names).some(k=>!Object.hasOwn(base.config.names,k))||Object.values(draft.names).some(v=>typeof v!=='string'||!v.trim()||v.length>150))throw tpjError('Check the product names.');
  const previous={...base.config,...JSON.parse(row?.config_json||'{}')};
  if((previous.deletedItems||[]).some(k=>!fields.deletedItems.includes(k)))throw tpjError('Deleted product identities cannot be restored. Create a new item.',409);
  const merged={...base.config,...fields,prices};
  const profiles=tpjOwnerProductProfiles(draft.profiles??previous.profiles,merged);
  const json=JSON.stringify({...fields,prices,names:{...base.config.names,...draft.names},disabled:draft.disabled,profiles});
  const stamp=new Date().toISOString();
  const insert=(guard='',values=[])=>db.prepare("INSERT INTO tpj_owner_catalog SELECT ?,?,?,? WHERE COALESCE((SELECT MAX(revision) FROM tpj_owner_catalog),0)=? AND COALESCE((SELECT version FROM tpj_business_config WHERE id=1),0)=? "+guard+" ON CONFLICT DO NOTHING").bind(body.version+1,base.version,json,stamp,body.version,body.baseVersion,...values);
  let result;
  if(body.itemCopy||body.treatCopy){
   if(body.itemCopy&&body.treatCopy||body.restore!=null)throw tpjError('Choose one product to copy.',422);
   const source=body.itemCopy?.source??'treat:'+body.treatCopy.source,target=body.itemCopy?.target??'treat:'+body.treatCopy.target;
   if(typeof source!=='string'||typeof target!=='string'||source===target)throw tpjError('Choose a valid source and destination.',422);
   const keys=c=>new Set(TPJ_M.withCatalog(TPJBusiness.catalog({config:c,version:base.version})).availabilityTargets().map(v=>v[0]));
   const old=keys(previous),next=keys(merged);
   if(!old.has(source)||old.has(target)||!next.has(target)||previous.removed?.includes(source)||previous.deletedItems?.includes(source)||fields.removed.includes(target)||!draft.disabled.includes(target)||! /^(custom|product|treat):/.test(target))throw tpjError('Copy an active product into a new unavailable draft identity.',422);
   const [kind,group,variant]=source.split(':'),[newKind,newGroup,newVariant]=target.split(':');
   const compatible=kind===newKind&&(kind==='custom'||kind==='treat'&&fields.extraTreats[newGroup]?.baseTreat===(previous.extraTreats?.[group]?.baseTreat||group)||kind==='product'&&group===newGroup&&((group==='cakes'&&(variant==='half'||previous.extraHalves?.[variant]))?!!fields.extraHalves[newVariant]:fields.extraFlavors[newVariant]?.categories.includes(group)));
   if(!compatible)throw tpjError('Copy the same product configuration type.',422);
   const mod=await db.prepare('SELECT version,groups_json FROM tpj_modifier_config WHERE id=1').first();
   const groups=mod?JSON.parse(mod.groups_json):[];let modChange=false;
   for(const g of groups){if(g.items.includes(target))throw tpjError('The target has modifier history. Choose a new identity.',409);if(g.items.includes(source)){if(g.items.length>=500)throw tpjError('The modifier assignment limit was reached.',422);g.items.push(target);for(const k of ['inventory','disclosures'])if(Object.hasOwn(g[k]||{},source))g[k][target]=structuredClone(g[k][source]);modChange=true;}}
   const pairs=[[source,target],...(source.startsWith('product:cakes:')?[2,3].map(n=>['variant:'+source+':'+n,'variant:'+target+':'+n]):[])];
   const guard='AND COALESCE((SELECT version FROM tpj_modifier_config WHERE id=1),0)=? AND NOT EXISTS(SELECT 1 FROM tpj_inventory_stock WHERE id=?) AND NOT EXISTS(SELECT 1 FROM tpj_inventory_recipes WHERE item_id IN (SELECT value FROM json_each(?)))';
   const saved='EXISTS(SELECT 1 FROM tpj_owner_catalog WHERE revision=? AND config_json=? AND created_at=?)';
   const bindings=[body.version+1,json,stamp];
   const statements=[insert(guard,[mod?.version||0,target,JSON.stringify(pairs.map(x=>x[1]))]),...pairs.map(([from,to])=>db.prepare('INSERT INTO tpj_inventory_recipes(item_id,lines_json,version,updated_at) SELECT ?,lines_json,1,? FROM tpj_inventory_recipes WHERE item_id=? AND '+saved).bind(to,stamp,from,...bindings))];
   if(modChange)statements.push(db.prepare('UPDATE tpj_modifier_config SET groups_json=?,version=version+1,updated_at=? WHERE id=1 AND version=? AND '+saved).bind(JSON.stringify(groups),stamp,mod.version,...bindings));
   [result]=await db.batch(statements);
  }else result=await insert().run();
  if(!result.meta.changes)throw tpjError('Another editor saved first, or the copy target already exists. Reload the catalog.',409);
  row={revision:body.version+1,config_json:json};
 }else if(request.method!=='GET')throw tpjError('Method not allowed.',405);
 const config={...base.config,...JSON.parse(row?.config_json||'{}'),dateRules:base.config.dateRules};
 const targets=TPJ_M.withCatalog(TPJBusiness.catalog({config,version:base.version})).availabilityTargets();
 return tpjJSON({ok:true,config,targets,version:row?.revision||0,baseVersion:base.version});
}

async function tpjOwnerAdmission(request,env) {
  const environment = tpjOwnerEnv(env);
  if (request.method !== "POST") throw tpjError("Method not allowed.", 405);
  const input = await tpjReadJSON(request, 4000);
  if (!input || typeof input.code !== "string" || !/^[a-f0-9]{64}$/.test(input.code) ||
      !["review", "check_in", "undo"].includes(input.action) || typeof input.eventId !== "string") {
    throw tpjError("Enter a valid ticket code.");
  }
  const db = env.DB;
  const { code, action, eventId } = input;
  const now = new Date().toISOString();
  let actor = "owner";

  await tpjAdmin(request,env);
  const checkIn = action === "check_in";
  const scope = `EXISTS (
    SELECT 1 FROM tpj_ticket_holds h JOIN tpj_ticket_purchases p ON p.id = h.id
    WHERE h.id = tpj_issued_tickets.purchase_id AND h.event_id = ? AND p.environment = ? AND p.status = 'paid' AND h.state='paid'
      AND NOT EXISTS(SELECT 1 FROM tpj_ticket_refunded_seats s WHERE s.purchase_id=tpj_issued_tickets.purchase_id AND s.seat_number=tpj_issued_tickets.seat_number)
      AND NOT EXISTS(SELECT 1 FROM tpj_provider_review_holds h WHERE h.environment=p.environment AND h.source='event' AND h.reference=p.id)
      AND NOT EXISTS (
        SELECT 1 FROM tpj_ticket_refunds
        WHERE purchase_id = p.id AND status IN ('pending', 'completed', 'review')
      )
  )`;
  const readTicket = db.prepare(`SELECT seat_number, checked_in_at FROM tpj_issued_tickets WHERE code = ? AND ${scope}`)
    .bind(code, eventId, environment);
  if (action === "review") {
    const ticket = await readTicket.first();
    if (!ticket) throw tpjError("Ticket not found for this event.", 404);
    return tpjJSON({ok:true,changed:false,ticket});
  }
  const results = await db.batch([
    db.prepare(`
      UPDATE tpj_issued_tickets SET checked_in_at = ?
      WHERE code = ? AND checked_in_at IS ${checkIn ? "" : "NOT "}NULL AND ${scope}
    `).bind(checkIn ? now : null, code, eventId, environment),
    db.prepare(`
      INSERT INTO tpj_ticket_checkins (code, action, actor, created_at)
      SELECT ?, ?, ?, ? WHERE changes() = 1
    `).bind(code, action, actor, now),
    readTicket
  ]);
  const ticket = results[2].results[0];
  if (!ticket) throw tpjError("Ticket not found for this event.", 404);
  return tpjJSON({ ok: true, changed: Boolean(results[0].meta.changes), ticket });
}

async function tpjAdminEvent(request, env, pageId) {
  await tpjAdmin(request, env);
  const db = env.DB;
  if (!db) throw tpjError("The website database is not connected.", 503);
  if (!/^[0-9a-f-]{36}$/.test(pageId)) throw tpjError("Event page not found.", 404);
  if (!await db.prepare("SELECT id FROM tpj_site_pages WHERE id = ? AND template = 'events'").bind(pageId).first()) {
    throw tpjError("Event page not found.", 404);
  }
  if (request.method === "GET") {
    const event = await db.prepare("SELECT * FROM tpj_ticket_events WHERE page_id = ?").bind(pageId).first();
    const { results: tickets } = await db.prepare("SELECT * FROM tpj_ticket_types WHERE event_id = ? ORDER BY name, id").bind(pageId).all();
    const ticketEnvironment = tpjTicketEnvironment(env);
    const sandboxEnabled = ticketEnvironment === "sandbox";
    const attention = ticketEnvironment && event ? (await db.prepare(`
      SELECT p.id, p.status, p.updated_at, h.ticket_type_id, h.seats
      FROM tpj_ticket_purchases p JOIN tpj_ticket_holds h ON h.id = p.id
      WHERE h.event_id = ? AND p.environment = ? AND p.status IN ('processing', 'review')
      ORDER BY p.updated_at DESC LIMIT 50
    `).bind(pageId, ticketEnvironment).all()).results : [];
    const inventory = event ? await db.prepare(`
      SELECT COALESCE(SUM(CASE WHEN state = 'paid' THEN capacity_seats ELSE 0 END), 0) AS sold,
        COALESCE(SUM(CASE WHEN state = 'processing' OR (state = 'held' AND expires_at > ?) THEN seats ELSE 0 END), 0) AS reserved
      FROM tpj_ticket_effective_holds WHERE event_id = ?
    `).bind(new Date().toISOString(), pageId).first() : null;
    return tpjJSON({
      ok: true, event: event ?? null, tickets, sandboxEnabled, ticketEnvironment, attention, inventory
    });
  }
  if (request.method !== "POST") throw tpjError("Method not allowed.", 405);
  const input = await tpjReadJSON(request, 32000);
  if (!input || typeof input !== "object") throw tpjError("Invalid event settings.");

  const venue = typeof input.venue === "string" ? input.venue.trim() : "";
  const terms = typeof input.terms === "string" ? input.terms.trim() : "";
  if (!venue || venue.length > 500 || !terms || terms.length > 8000) {
    throw tpjError("Enter a venue or location-to-be-announced label, and the event terms.");
  }
  const eventStarts = tpjPageTimestamp(input.eventStarts);
  const eventEnds = tpjPageTimestamp(input.eventEnds);
  const salesStart = tpjPageTimestamp(input.salesStart);
  const salesEnd = tpjPageTimestamp(input.salesEnd);
  if (eventEnds <= eventStarts || salesEnd <= salesStart || salesEnd > eventStarts) {
    throw tpjError("Set an event end after it starts and a sales window ending by the event start.");
  }
  const validInteger = (value, minimum, maximum) => Number.isInteger(value) && value >= minimum && value <= maximum;
  if (!validInteger(input.capacity, 1, 10000) || !validInteger(input.version, 0, Number.MAX_SAFE_INTEGER)) {
    throw tpjError("Enter a valid total capacity and event version.");
  }
  if (!Array.isArray(input.tickets) || !input.tickets.length || input.tickets.length > 20) {
    throw tpjError("Enter between 1 and 20 ticket types.");
  }
  const existing = await db.prepare("SELECT id FROM tpj_ticket_types WHERE event_id = ?").bind(pageId).all();
  const existingIds = new Set(existing.results.map(ticket => ticket.id));
  const inputIds = new Set();
  const tickets = input.tickets.map(ticket => {
    const name = typeof ticket?.name === "string" ? ticket.name.trim() : "";
    if (!name || name.length > 100 ||
        !validInteger(ticket.priceCents, 1, 10000000) ||
        !validInteger(ticket.maxPerPurchase, 1, Math.min(100, input.capacity)) ||
        (ticket.capacity !== null && !validInteger(ticket.capacity, ticket.maxPerPurchase, input.capacity))) {
      throw tpjError("Check each ticket name, price, and seat limits.");
    }
    if (ticket.id && (!existingIds.has(ticket.id) || inputIds.has(ticket.id))) {
      throw tpjError("Reload the event before changing ticket types.", 409);
    }
    if (ticket.id) inputIds.add(ticket.id);
    return { ...ticket, name, id: ticket.id || crypto.randomUUID() };
  });

  const current = await db.prepare("SELECT version FROM tpj_ticket_events WHERE page_id = ?").bind(pageId).first();
  if ((current?.version ?? 0) !== input.version) throw tpjError("Event settings changed. Reload before saving.", 409);
  const version = input.version + 1;
  const eventValues = [venue, eventStarts, eventEnds, salesStart, salesEnd, terms, input.capacity];
  const writeId = crypto.randomUUID();
  // This configuration editor operates on events that have never started taking payments.
  // Once holds exist, purchase snapshots and inventory need a dedicated operational workflow.
  const mutations = current ? [
    db.prepare(`
      UPDATE tpj_ticket_events SET venue = ?, event_starts = ?, event_ends = ?, sales_start = ?,
        sales_end = ?, terms = ?, capacity = ?, version = ?, last_write = ?
      WHERE page_id = ? AND version = ? AND sales_closed = 1
        AND NOT EXISTS (SELECT 1 FROM tpj_ticket_holds WHERE event_id = ?)
    `).bind(...eventValues, version, writeId, pageId, input.version, pageId)
  ] : [
    db.prepare(`
      INSERT INTO tpj_ticket_events (page_id, venue, event_starts, event_ends, sales_start, sales_end, terms, capacity, last_write)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(page_id) DO NOTHING
    `).bind(pageId, ...eventValues, writeId)
  ];
  const guard = "EXISTS (SELECT 1 FROM tpj_ticket_events WHERE page_id = ? AND last_write = ?)";
  mutations.push(db.prepare(`
    DELETE FROM tpj_ticket_types WHERE event_id = ? AND ${guard}
  `).bind(pageId, pageId, writeId));
  for (const ticket of tickets) {
    mutations.push(db.prepare(`
      INSERT INTO tpj_ticket_types (id, event_id, name, price_cents, capacity, max_per_purchase)
      SELECT ?, ?, ?, ?, ?, ? WHERE ${guard}
    `).bind(ticket.id, pageId, ticket.name, ticket.priceCents, ticket.capacity, ticket.maxPerPurchase, pageId, writeId));
  }
  const results = await db.batch(mutations);
  if (!results[0].meta.changes) throw tpjError("Event settings changed or ticket activity has started. Reload the event.", 409);
  return tpjJSON({ ok: true, pageId });
}
