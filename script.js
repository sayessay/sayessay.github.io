/* ===========================================
   ELEMENT
=========================================== */

const colorA = document.getElementById("colorA");
const colorB = document.getElementById("colorB");

const pickerA = document.getElementById("pickerA");
const pickerB = document.getElementById("pickerB");

const hexA = document.getElementById("hexA");
const hexB = document.getElementById("hexB");

const pairHex = document.getElementById("pairHex");
const pairFooter = document.getElementById("pairFooter");

const imageA = document.getElementById("imageA");
const imageB = document.getElementById("imageB");
const pairImage = document.getElementById("pairImage");

const previewA = document.getElementById("previewA");
const previewB = document.getElementById("previewB");
const previewPair = document.getElementById("pairPreview");

const nameA = document.getElementById("nameA");
const nameB = document.getElementById("nameB");
const pairName = document.getElementById("pairName");


/* ===========================================
   COLOR
=========================================== */

function hexToRgb(hex){

    return{

        r:parseInt(hex.substr(1,2),16),

        g:parseInt(hex.substr(3,2),16),

        b:parseInt(hex.substr(5,2),16)

    }

}

function rgbToHex(r,g,b){

    return "#" +

    r.toString(16).padStart(2,"0") +

    g.toString(16).padStart(2,"0") +

    b.toString(16).padStart(2,"0")

}

function mixColor(){

    const a=hexToRgb(colorA.value)

    const b=hexToRgb(colorB.value)

    const r=Math.round((a.r+b.r)/2)

    const g=Math.round((a.g+b.g)/2)

    const bb=Math.round((a.b+b.b)/2)

    const mix=rgbToHex(r,g,bb)

    hexA.textContent=colorA.value.toUpperCase()

    hexB.textContent=colorB.value.toUpperCase()

    pairHex.textContent=mix.toUpperCase()

    pairFooter.style.background=mix

    const bright=(r*299+g*587+bb*114)/1000

    pairFooter.style.color=

        bright>150 ? "#222" : "#fff"

}


/* ===========================================
   PICKER
=========================================== */

pickerA.onclick=()=>{

    colorA.click()

}

pickerB.onclick=()=>{

    colorB.click()

}

colorA.oninput=mixColor

colorB.oninput=mixColor


/* ===========================================
   IMAGE
=========================================== */

function loadImage(input,target){

    const file=input.files[0]

    if(!file)return

    const reader=new FileReader()

    reader.onload=e=>{

        target.src=e.target.result

        target.style.display="block"

        target.nextElementSibling.style.display="none"

    }

    reader.readAsDataURL(file)

}

imageA.onchange=()=>loadImage(imageA,previewA)

imageB.onchange=()=>loadImage(imageB,previewB)

pairImage.onchange=()=>loadImage(pairImage,previewPair)


/* ===========================================
   COPY HEX
=========================================== */

function copyText(text){

    navigator.clipboard.writeText(text)

}

hexA.onclick=()=>copyText(hexA.textContent)

hexB.onclick=()=>copyText(hexB.textContent)

pairHex.onclick=()=>copyText(pairHex.textContent)


/* ===========================================
   START
=========================================== */

mixColor()
/* ===========================================
   SAVE / LOAD (localStorage)
=========================================== */

function saveData() {

    localStorage.setItem("pair-name-a", nameA.value);
    localStorage.setItem("pair-name-b", nameB.value);
    localStorage.setItem("pair-name", pairName.value);

    localStorage.setItem("pair-color-a", colorA.value);
    localStorage.setItem("pair-color-b", colorB.value);

}

function loadData() {

    nameA.value = localStorage.getItem("pair-name-a") || "";
    nameB.value = localStorage.getItem("pair-name-b") || "";
    pairName.value = localStorage.getItem("pair-name") || "";

    colorA.value = localStorage.getItem("pair-color-a") || "#ffffff";
    colorB.value = localStorage.getItem("pair-color-b") || "#ffffff";

    mixColor();

}

nameA.addEventListener("input", saveData);
nameB.addEventListener("input", saveData);
pairName.addEventListener("input", saveData);

colorA.addEventListener("input", saveData);
colorB.addEventListener("input", saveData);



/* ===========================================
   IMAGE SAVE
=========================================== */

function saveImage(file, key) {

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(e){

        localStorage.setItem(key, e.target.result);

    }

    reader.readAsDataURL(file);

}

function loadImageStorage(key, target){

    const data = localStorage.getItem(key);

    if(!data) return;

    target.src = data;
    target.style.display = "block";
    target.nextElementSibling.style.display = "none";

}


imageA.addEventListener("change",()=>{

    saveImage(imageA.files[0],"pair-image-a");

});

imageB.addEventListener("change",()=>{

    saveImage(imageB.files[0],"pair-image-b");

});

pairImage.addEventListener("change",()=>{

    saveImage(pairImage.files[0],"pair-image");

});



/* ===========================================
   PAGE LOAD
=========================================== */

window.addEventListener("load",()=>{

    loadData();

    loadImageStorage("pair-image-a",previewA);

    loadImageStorage("pair-image-b",previewB);

    loadImageStorage("pair-image",previewPair);

});
/* ===========================================
   COPY FEEDBACK
=========================================== */

function copyHex(element){

    navigator.clipboard.writeText(element.textContent);

    const original = element.textContent;

    element.textContent = "Copied!";

    setTimeout(()=>{

        element.textContent = original;

    },900);

}

hexA.onclick=()=>copyHex(hexA);

hexB.onclick=()=>copyHex(hexB);

pairHex.onclick=()=>copyHex(pairHex);



/* ===========================================
   REMOVE IMAGE
=========================================== */

function removeImage(preview,placeholder,key){

    preview.removeAttribute("src");

    preview.style.display="none";

    placeholder.style.display="flex";

    localStorage.removeItem(key);

}

previewA.addEventListener("dblclick",()=>{

    removeImage(
        previewA,
        previewA.nextElementSibling,
        "pair-image-a"
    );

});

previewB.addEventListener("dblclick",()=>{

    removeImage(
        previewB,
        previewB.nextElementSibling,
        "pair-image-b"
    );

});

previewPair.addEventListener("dblclick",()=>{

    removeImage(
        previewPair,
        previewPair.nextElementSibling,
        "pair-image"
    );

});



/* ===========================================
   PNG SAVE
=========================================== */

const saveButton=document.getElementById("saveButton");

saveButton.addEventListener("click",()=>{

    saveButton.style.visibility="hidden";

    html2canvas(document.querySelector(".wrapper"),{

        backgroundColor:"#F7F5F1",

        scale:2,

        useCORS:true

    }).then(canvas=>{

        const link=document.createElement("a");

        link.download="pair-palette.png";

        link.href=canvas.toDataURL("image/png");

        link.click();

        saveButton.style.visibility="visible";

    });

});



/* ===========================================
   IMAGE FADE
=========================================== */

function fade(preview){

    preview.style.opacity=0;

    preview.style.transition=".25s";

    requestAnimationFrame(()=>{

        preview.style.opacity=1;

    });

}

imageA.addEventListener("change",()=>{

    setTimeout(()=>fade(previewA),10);

});

imageB.addEventListener("change",()=>{

    setTimeout(()=>fade(previewB),10);

});

pairImage.addEventListener("change",()=>{

    setTimeout(()=>fade(previewPair),10);

});



/* ===========================================
   CURSOR
=========================================== */

hexA.style.cursor="pointer";
hexB.style.cursor="pointer";
pairHex.style.cursor="pointer";

pickerA.title="Change Color";
pickerB.title="Change Color";

previewA.title="Double Click to Remove";
previewB.title="Double Click to Remove";
previewPair.title="Double Click to Remove";
