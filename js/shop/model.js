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
    if (
        typeof module === "object" &&
        module.exports
    ) {
        module.exports = factory(
            require("./catalog.js"),
            require("../delivery.js")
        );
    } else {
        root.TPJShopModel = factory(
            root.TPJShopCatalog,
            root.TPJDelivery
        );
    }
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
