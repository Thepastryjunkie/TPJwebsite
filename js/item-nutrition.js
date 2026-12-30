window.TPJItemNutrition = (() => {
  const measures = [
    ["calories","Calories","kcal"],["fat","Total fat","g"],["saturatedFat","Saturated fat","g"],
    ["transFat","Trans fat","g"],["cholesterol","Cholesterol","mg"],["sodium","Sodium","mg"],
    ["carbohydrates","Total carbohydrate","g"],["fiber","Dietary fiber","g"],["sugars","Total sugars","g"],
    ["addedSugars","Added sugars","g"],["protein","Protein","g"],["vitaminD","Vitamin D","mcg"],
    ["calcium","Calcium","mg"],["iron","Iron","mg"],["potassium","Potassium","mg"]
  ];
  const diets=["Vegan","Vegetarian","Gluten-free","Dairy-free","Nut-free","Kosher","Halal"];
  function mount(host) {
    host.innerHTML='<summary>Nutritional Information</summary><label>Serving size<input data-serving maxlength="80"></label><label>Servings per item<input data-servings type="number" min=".01" max="100000" step=".01"></label><div class="menu-grid"></div><fieldset><legend>Dietary tags</legend></fieldset><label><input data-show type="checkbox"> Show nutrition on website</label>';
    const inputs={};
    for (const [key,label,unit] of measures) {
      const wrapper=document.createElement("label"), input=document.createElement("input");
      input.type="number";input.min="0";input.max="1000000";input.step=".01";
      wrapper.append(label+" ("+unit+")", input);host.querySelector(".menu-grid").append(wrapper);inputs[key]=input;
    }
    const checks=diets.map(tag=>{
      const wrapper=document.createElement("label"), input=document.createElement("input");
      input.type="checkbox";input.value=tag;wrapper.append(input,tag);host.querySelector("fieldset").append(wrapper);return input;
    });
    const serving=host.querySelector("[data-serving]"), count=host.querySelector("[data-servings]"),show=host.querySelector("[data-show]");
    return {
      read() {
        return {serving:serving.value.trim(),servings:count.value===""?null:count.valueAsNumber,
          values:Object.fromEntries(Object.entries(inputs).filter(([,i])=>i.value!=="").map(([k,i])=>[k,i.valueAsNumber])),
          tags:checks.filter(i=>i.checked).map(i=>i.value),show:show.checked};
      },
      set(value={}) {
        serving.value=value.serving||"";count.value=value.servings??"";show.checked=value.show===true;
        for(const [key,input] of Object.entries(inputs))input.value=value.values?.[key]??"";
        for(const input of checks)input.checked=value.tags?.includes(input.value)??false;
      }
    };
  }
  function display(data) {
    if(!data)return null;
    const container=document.createElement("section");
    if(data.tags?.length){const tags=document.createElement("p");tags.textContent=data.tags.join(" · ");container.append(tags);}
    if(data.show){
      const details=document.createElement("details"),summary=document.createElement("summary");summary.textContent="Nutritional Information";details.append(summary);
      if(data.serving || data.servings!=null){
        const p=document.createElement("p");p.textContent=[data.serving && "Serving size "+data.serving,data.servings!=null && data.servings+" servings per item"].filter(Boolean).join(" · ");details.append(p);
      }
      const list=document.createElement("dl");
      for(const [key,label,unit] of measures) if(data.values?.[key]!=null){
        const dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=label;dd.textContent=data.values[key]+" "+unit;list.append(dt,dd);
      }
      details.append(list);container.append(details);
    }
    return container.childNodes.length?container:null;
  }
  return {mount,display};
})();
