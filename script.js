let filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
        
    },
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%"

    },
    
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value:0,
        min:0,
        max:360,
        unit:"deg"
    },
    
    
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px"
    },
    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%"

    },
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    }

};

function createFilterElement(name, value, unit="%", min, max){
    const div=document.createElement("div");
    div.classList.add("filter");
    const input=document.createElement("input");
    input.type="range";
    input.min=min;
    input.max=max;
    input.value=value;
    input.id=name;

    const p=document.createElement("p");
    p.innerText=name;
    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input",(e)=>{
        filters[name].value=e.target.value;
        applyFilters();
    })


    return div;


}
const imageCanvas=document.getElementById("imageCanvas");
const imgInput=document.getElementById("img-input");
const ctx=imageCanvas.getContext("2d");
const imagePlaceholder=document.querySelector(".placeholder");
const resetButton=document.getElementById("reset-btn");
let file=null;
let image=null;

imageCanvas.classList.add("hidden");

const filtersContainer=document.querySelector(".filters");
filtersContainer.innerHTML="";
function createFilters() {
    Object.keys(filters).forEach(key=>{
        const filterElement=createFilterElement(
            key,
            filters[key].value,
            filters[key].unit,
            filters[key].min,
            filters[key].max
        );
        filtersContainer.appendChild(filterElement);
    });
}
createFilters();
imgInput.addEventListener("change",(e)=>{
    
    file=e.target.files[0];
    const imagePlaceholder=document.querySelector(".placeholder");
    imageCanvas.style.display="block";
    imagePlaceholder.style.display="none";
    if(!file) return;
    

    const img= new Image();
    img.src=URL.createObjectURL(file);
    img.onload=()=>{
        image=img;  
        imageCanvas.width=img.width;
        imageCanvas.height=img.height;
        imagePlaceholder.classList.add("hidden");
        imageCanvas.classList.remove("hidden");
        ctx.clearRect(0,0,imageCanvas.width,imageCanvas.height);
        ctx.drawImage(img,0,0);
    }
    
})
function applyFilters(){
    ctx.clearRect(0,0,imageCanvas.width,imageCanvas.height);
        ctx.filter=`brightness(${filters.brightness.value}${filters.brightness.unit})
        saturate(${filters.saturation.value}${filters.saturation.unit})
        
        contrast(${filters.contrast.value}${filters.contrast.unit})
        grayscale(${filters.grayscale.value}${filters.grayscale.unit})
        hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
        blur(${filters.blur.value}${filters.blur.unit})
        sepia(${filters.sepia.value}${filters.sepia.unit})
        opacity(${filters.opacity.value}${filters.opacity.unit})
        invert(${filters.invert.value}${filters.invert.unit})
        
        `.trim();
        ctx.drawImage(image,0,0);}

        resetButton.addEventListener("click",()=>{
            filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
        
    },
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%"

    },
    
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value:0,
        min:0,
        max:360,
        unit:"deg"
    },
    
    
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px"
    },
    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%"

    },
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    }

};
    applyFilters();
    filtersContainer.innerHTML="";
    createFilters();
        })
