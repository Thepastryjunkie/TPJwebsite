/* Shared shape and size card renderer. No checkout or network. */
window.TPJCakeBuilderPresentation={originalLabels:new WeakMap(),disabledControls:new WeakMap(),apply(document,cakeProducts,cakePricingUrl){const getElement=s=>document.querySelector(s),getElements=s=>[...document.querySelectorAll(s)],formatCurrency=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
    const availableShapes = new Set(Object.values(cakeProducts).filter(product => !product.disabledByOwner).map(product => product.shape));
    const stepHeading=getElement('#builderStep2 .step-heading');
    if(stepHeading){stepHeading.querySelector('[data-builder-unavailable]')?.remove();if(!availableShapes.size){const notice=document.createElement('p');notice.dataset.builderUnavailable='';notice.setAttribute('role','status');notice.textContent='No Cake Builder sizes are currently available. Please check back when ordering reopens.';stepHeading.append(notice);}}
    for (const input of getElements('input[name="cakeShape"]')) {
        input.disabled = !availableShapes.has(input.value);
        const card = input.closest("label");
        if (card) card.hidden = input.disabled;
    }
    for (const input of getElements('input[name="cakeSize"]')) {
        const product = cakeProducts[input.value];
        if (!product) continue;
        input.disabled = Boolean(product.disabledByOwner);
        const card = input.closest("label");
        if (card) {
            card.hidden = input.disabled;
            const price = card.querySelector("b");
            if (price) price.textContent = formatCurrency(product.standardPrice);
            const servings=card.querySelector('small:not([data-owner-item-description])');
            if(servings&&/^Serves\s/i.test(servings.textContent.trim())&&product.standardServings)servings.textContent='Serves '+product.standardServings;
            const title = card.querySelector('strong');
            if (title && product.name) title.textContent = product.name;
            card.classList.toggle('owner-item-name',product.name!==product.originalName);
            card.querySelector('[data-owner-item-description]')?.remove();
            card.querySelector('[data-owner-item-photo]')?.remove();
            card.querySelector('[data-owner-item-nutrition]')?.remove();
            if(product.ownerDescription){const desc=document.createElement('small');desc.dataset.ownerItemDescription='';desc.textContent=product.ownerDescription;card.append(desc);}
            if(product.ownerImage){const img=document.createElement('img');img.dataset.ownerItemPhoto='';img.alt='';img.loading='lazy';img.src=product.ownerImage.startsWith('/media/')?new URL(product.ownerImage,cakePricingUrl).href:product.ownerImage;img.onerror=()=>img.remove();card.append(img);}
            if(product.ownerNutrition?.show&&window.TPJItemNutrition){const info=window.TPJItemNutrition.display(product.ownerNutrition);if(info){const wrapper=document.createElement('div');wrapper.dataset.ownerItemNutrition='';const caption=document.createElement('span');caption.textContent='Base configuration only. Custom selections may change nutritional values.';for(const details of info.querySelectorAll('details')){const block=document.createElement('div');block.append(...details.childNodes);details.replaceWith(block);const title=block.querySelector('summary');if(title){const heading=document.createElement('strong');heading.textContent=title.textContent;title.replaceWith(heading);}}wrapper.append(caption,info);card.append(wrapper);}}
        }
    }

return availableShapes;},
applyOptions(document,currentBuilderOptions,{assetBase=document.baseURI,originalBuilderLabels=window.TPJCakeBuilderPresentation.originalLabels,ownerDisabledControls=window.TPJCakeBuilderPresentation.disabledControls,onReplacement=input=>{input.checked=true;}}={}){
const getElements=s=>[...document.querySelectorAll(s)],formatCurrency=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
    for(const card of getElements('[data-owner-choice]')){
      if(!currentBuilderOptions.some(o=>o.ownerCreated&&o.id===card.dataset.ownerChoice))card.remove();
    }
    for(const o of currentBuilderOptions.filter(o=>o.ownerCreated)){
      const name=o.id.split(':')[0];
      const multi=['data-premium-filling','data-decoration-id','data-extra-name'].includes(name);
      if(!multi&&!['cakeFlavor','cakeFilling','buttercreamStyle','cakeFinish','cakeBorderStyle','topperType'].includes(name))continue;
      const first=document.querySelector(multi?'['+name+']':'input[name="'+name+'"]');
      const grid=first?.closest('label')?.parentElement;
      if(!grid||[...grid.children].some(el=>el.dataset.ownerChoice===o.id))continue;
      const label=document.createElement('label'),input=document.createElement('input'),title=document.createElement('strong');
      label.className=first.closest('label').className;label.dataset.ownerChoice=o.id;
      input.type=multi?'checkbox':'radio';input.value=o.value;
      if(multi)input.setAttribute(name,o.value);else input.name=name;
      if(name==='data-decoration-id')input.dataset.decorationName=o.label;
      title.textContent=o.label;label.append(input,title);
      if(o.priceCents!==null){const price=document.createElement('span');price.textContent='+$0';label.append(price);}
      if(name==='data-decoration-id'){
        const count=document.createElement('input');
        count.type='number';count.min='1';count.max='1000';count.value='1';
        count.setAttribute('aria-label',o.label+' quantity');count.dataset.decorationQuantity=o.value;
        label.append(count);
      }
      grid.append(label);
    }
    const grids=new Map();
    for (const option of currentBuilderOptions) {
        const group = option.id.slice(0, option.id.indexOf(":"));
        if (option.attribute === "rule"||option.attribute==='palette') continue;
        if (option.attribute === "data-product-name") {
            const row = getElements(".quantity-product[data-product-name]").find(item => item.dataset.productName === option.value);
            if (!row) continue;
            row.hidden = !option.enabled;
            const input = row.querySelector('input[type="number"]');
            if (!option.enabled && input) input.value = 0;
            const amount = option.priceCents / 100;
            if (Number(row.dataset.unitPrice) !== amount) {
                row.dataset.unitPrice = amount;
                const price = row.querySelector(".quantity-product-info span");
                if (price) price.textContent = formatCurrency(amount) + " each";
            }
            const title = row.querySelector("strong");
            if (title && option.originalLabel) title.textContent = option.label;
            continue;
        }
        const inputs = option.attribute === "name"
            ? getElements(`input[name="${CSS.escape(group)}"]`).filter(input => input.value === option.value)
            : getElements(`input[${CSS.escape(option.attribute)}]`).filter(input => input.getAttribute(option.attribute) === option.value);
        for (const input of inputs) {
            if(option.ownerCreated&&option.attribute==='data-decoration-id')input.dataset.decorationName=option.label;
            const host=input.closest('label');
            if(host){
              const grid=host.parentElement;
              if(!grids.has(grid))grids.set(grid,[]);
              if(option.ordered)grids.get(grid).push(host);
              host.querySelector('[data-option-image]')?.remove();
              const original=host.querySelector('img');
              if(original?.hasAttribute('data-art-hidden')){original.hidden=false;original.removeAttribute('data-art-hidden');}
              if(option.enabled&&/^\/media\/[a-f0-9-]{36}$/.test(option.image)){
                const image=document.createElement('img');image.className='option-card-image';image.alt='';image.dataset.optionImage='';
                image.src=new URL(option.image,assetBase).href;
                if(original&&!original.hidden){original.hidden=true;original.dataset.artHidden='';}
                input.after(image);
              }
            }
            const card = input.closest("label");
            if (!option.enabled) {
                if (!ownerDisabledControls.has(input)) ownerDisabledControls.set(input, { disabled: input.disabled, hidden: card?.hidden });
                input.disabled = true;
                if (card) card.hidden = true;
                if (input.checked) {
                    input.checked = false;
                    if (input.type === "radio") {
                        const replacement = getElements(`input[name="${CSS.escape(input.name)}"]`).find(candidate =>
                            candidate !== input && !candidate.disabled &&
                            currentBuilderOptions.some(entry => entry.id === input.name + ":" + candidate.value && entry.enabled)
                        );
                        if (replacement) onReplacement(replacement);
                    }
                }
            } else if (ownerDisabledControls.has(input)) {
                const original = ownerDisabledControls.get(input);
                input.disabled = original.disabled;
                if (card) card.hidden = original.hidden;
                ownerDisabledControls.delete(input);
            }
            const title = card?.querySelector("strong");
            if (title) {
                if (!originalBuilderLabels.has(title)) originalBuilderLabels.set(title, title.textContent);
                title.textContent = option.originalLabel && option.label !== option.originalLabel
                    ? option.label : originalBuilderLabels.get(title);
            }
            if (option.priceCents !== null) {
                const amount = option.priceCents / 100;
                if (Number(input.dataset.price) !== amount) {
                    input.dataset.price = amount;
                    const badge = [...(card?.querySelectorAll("span,small,b") ?? [])].find(node => /^\s*\+?\$[\d.]+\s*$/.test(node.textContent));
                    if (badge) badge.textContent = (badge.textContent.trim().startsWith("+") ? "+" : "") + formatCurrency(amount);
                }
            }
        }
    }
    // Keep unrelated controls in place and retain the original nodes and listeners.
    for(const [grid,ordered] of grids){
      const existing=[...grid.children].filter(el=>ordered.includes(el));
      if(existing.length!==ordered.length||existing.every((el,i)=>ordered[i]===el))continue;
      const slots=existing.map(el=>{const slot=document.createComment('choice');el.replaceWith(slot);return slot;});
      slots.forEach((slot,i)=>slot.replaceWith(ordered[i]));
    }
},
showStep(document,step){
const safeStep=Math.min(8,Math.max(1,Number(step)||1));for(const [id,hidden] of [['builderBasicsHero',safeStep!==1],['cakePreviewCard',safeStep===1],['cakePreviewMeta',safeStep===1],['cakePreviewDisclaimer',safeStep===1]])document.getElementById(id)?.classList.toggle('is-hidden',hidden);
for(const section of document.querySelectorAll('.builder-step')){const selected=Number(section.dataset.step)===safeStep;section.hidden=!selected;section.classList.toggle('is-active',selected);}
for(const button of document.querySelectorAll('.progress-step')){const n=Number(button.dataset.stepTarget);button.classList.toggle('is-active',n===safeStep);button.classList.toggle('is-complete',n<safeStep);if(n===safeStep)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');}
return safeStep;}};
