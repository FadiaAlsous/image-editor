let saturate=document.getElementById("saturate");
let contrast=document.getElementById("contrast");
let brightness=document.getElementById("brightness");
let sepia=document.getElementById("sepia");
let grayscale=document.getElementById("grayscale");
let blur=document.getElementById("blur");
let hueRotate=document.getElementById("hueRotate");

let download=document.getElementById("download");
let upload=document.getElementById("file-upload");
let reset=document.querySelector("span");
let imageBox=document.querySelector(".imageBox");
let image=document.getElementById("img");

const canvas=document.getElementById("canvas");
const ctx=canvas.getContext('2d');

function resetFilters(){
    saturate.value=100;
    contrast.value=100;
    brightness.value=100;
    sepia.value=0;
    grayscale.value=0;
    blur.value=0;
    hueRotate.value=0;
    ctx.filter='none';
    ctx.drawImage(image,0,0,canvas.width,canvas.height);
}

window.onload=function(){
    download.style.display="none";
    reset.style.display="none";
    imageBox.style.display="none";
}

upload.onchange=function(){
    resetFilters();
    download.style.display="block";
    reset.style.display="block";
    imageBox.style.display="block";
    let file=new FileReader();
    file.readAsDataURL(upload.files[0]);
    file.onload=function(){
        image.src=file.result;
    }

    image.onload=function(){
        canvas.width=image.width;
        canvas.height=image.height;
        ctx.drawImage(image,0,0,canvas.width,canvas.height);
        image.style.display="none";
    }
}

let filters=document.querySelectorAll("input");
filters.forEach(filter => {
    filter.addEventListener("input",function(){
        ctx.filter=`
            saturate(${saturate.value}%)
            contrast(${contrast.value}%)
            brightness(${brightness.value}%)
            sepia(${sepia.value}%)
            grayscale(${grayscale.value})
            blur(${blur.value}px)
            hue-rotate(${hueRotate.value}deg)
        `;
        ctx.drawImage(image,0,0,canvas.width,canvas.height);
    })
})

download.onclick=function(){
    download.href=canvas.toDataURL();
}