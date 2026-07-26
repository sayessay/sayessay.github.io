const colorA=document.getElementById("colorA");
const colorB=document.getElementById("colorB");

function mix(){

    const a=colorA.value;
    const b=colorB.value;

    document.getElementById("hexA").textContent=a;
    document.getElementById("hexB").textContent=b;

    const mixed=mixColor(a,b);

    document.getElementById("pairColor").style.backgroundColor=mixed;
    document.getElementById("pairHex").textContent=mixed;

}

function mixColor(c1,c2){

    let r=Math.floor((parseInt(c1.substr(1,2),16)+parseInt(c2.substr(1,2),16))/2);

    let g=Math.floor((parseInt(c1.substr(3,2),16)+parseInt(c2.substr(3,2),16))/2);

    let b=Math.floor((parseInt(c1.substr(5,2),16)+parseInt(c2.substr(5,2),16))/2);

    return "#" +
        r.toString(16).padStart(2,"0") +
        g.toString(16).padStart(2,"0") +
        b.toString(16).padStart(2,"0");

}

colorA.addEventListener("input",mix);
colorB.addEventListener("input",mix);

mix();
