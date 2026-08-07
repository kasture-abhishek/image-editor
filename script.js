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
const downloadButton=document.getElementById("download-btn");
const presetsContainer=document.querySelector(".presets");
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
        downloadButton.addEventListener("click",()=>{
            const link=document.createElement("a");
            link.download="edited-image.png";
            link.href=imageCanvas.toDataURL();
            link.click();
        })

        const presets = {
  original: {
    brightness: 100,
    saturation: 100,
    grayscale: 0,
    contrast: 100,
    hueRotation: 0,
    blur: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  vivid: {
    brightness: 105,
    saturation: 140,
    grayscale: 0,
    contrast: 115,
    hueRotation: 0,
    blur: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  warm: {
    brightness: 105,
    saturation: 115,
    grayscale: 0,
    contrast: 105,
    hueRotation: 10,
    blur: 0,
    sepia: 20,
    opacity: 100,
    invert: 0,
  },

  cool: {
    brightness: 100,
    saturation: 110,
    grayscale: 0,
    contrast: 105,
    hueRotation: 190,
    blur: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  vintage: {
    brightness: 105,
    saturation: 85,
    grayscale: 10,
    contrast: 105,
    hueRotation: 0,
    blur: 0,
    sepia: 45,
    opacity: 100,
    invert: 0,
  },

  cinematic: {
    brightness: 90,
    saturation: 115,
    grayscale: 5,
    contrast: 135,
    hueRotation: 0,
    blur: 0,
    sepia: 8,
    opacity: 100,
    invert: 0,
  },

  dramatic: {
    brightness: 85,
    saturation: 110,
    grayscale: 0,
    contrast: 155,
    hueRotation: 0,
    blur: 0,
    sepia: 5,
    opacity: 100,
    invert: 0,
  },

  BlackAndWhite: {
    brightness: 105,
    saturation: 0,
    grayscale: 100,
    contrast: 115,
    hueRotation: 0,
    blur: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  faded: {
    brightness: 110,
    saturation: 70,
    grayscale: 15,
    contrast: 85,
    hueRotation: 0,
    blur: 0,
    sepia: 10,
    opacity: 90,
    invert: 0,
  },

  dreamy: {
    brightness: 110,
    saturation: 105,
    grayscale: 0,
    contrast: 90,
    hueRotation: 5,
    blur: 2,
    sepia: 5,
    opacity: 100,
    invert: 0,
  },

  soft: {
    brightness: 108,
    saturation: 95,
    grayscale: 5,
    contrast: 85,
    hueRotation: 0,
    blur: 1,
    sepia: 3,
    opacity: 100,
    invert: 0,
  },

  moody: {
    brightness: 75,
    saturation: 90,
    grayscale: 10,
    contrast: 140,
    hueRotation: 0,
    blur: 0,
    sepia: 12,
    opacity: 100,
    invert: 0,
  },

  noir: {
    brightness: 85,
    saturation: 0,
    grayscale: 100,
    contrast: 145,
    hueRotation: 0,
    blur: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  retro: {
    brightness: 105,
    saturation: 120,
    grayscale: 5,
    contrast: 110,
    hueRotation: 350,
    blur: 0,
    sepia: 30,
    opacity: 100,
    invert: 0,
  },

  fadedFilm: {
    brightness: 108,
    saturation: 80,
    grayscale: 8,
    contrast: 90,
    hueRotation: 0,
    blur: 0,
    sepia: 20,
    opacity: 95,
    invert: 0,
  },

  highContrast: {
    brightness: 100,
    saturation: 105,
    grayscale: 0,
    contrast: 175,
    hueRotation: 0,
    blur: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  coolFilm: {
    brightness: 95,
    saturation: 95,
    grayscale: 8,
    contrast: 120,
    hueRotation: 200,
    blur: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  sunset: {
    brightness: 105,
    saturation: 130,
    grayscale: 0,
    contrast: 110,
    hueRotation: 15,
    blur: 0,
    sepia: 18,
    opacity: 100,
    invert: 0,
  },

  fadedPastel: {
    brightness: 115,
    saturation: 75,
    grayscale: 5,
    contrast: 80,
    hueRotation: 5,
    blur: 1,
    sepia: 5,
    opacity: 95,
    invert: 0,
  },

  negative: {
    brightness: 100,
    saturation: 100,
    grayscale: 0,
    contrast: 100,
    hueRotation: 0,
    blur: 0,
    sepia: 0,
    opacity: 100,
    invert: 100,
  },
};
Object.keys(presets).forEach(presetName=>{
    const presetButton=document.createElement("button");
    presetButton.classList.add("preset-btn");
    presetButton.innerText=presetName;
    presetsContainer.appendChild(presetButton);
    presetButton.addEventListener("click",()=>{
        const presetFilters=presets[presetName];
        Object.keys(presetFilters).forEach(filterName=>{
            filters[filterName].value=presetFilters[filterName];
        });
        applyFilters();
        filtersContainer.innerHTML="";
        createFilters();
        
});
})