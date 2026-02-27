let curFor = 1;
let img = document.getElementById("forest");
let moveButton = document.getElementById("advance");
let hidMess = document.getElementById("end of path");
let shhh = hidMess.innerHTML;
hidMess.innerHTML = "";
moveButton.addEventListener("click", () =>{
    curFor++;
    let cap = document.getElementById("caption");
    if (curFor == 2){
        img.src = "./images/sebastian-unrau-sp-p7uuT0tw-unsplash.jpg"
        cap.innerHTML = "you soon lose the path and wonder aimlessly in the wonderous woods, you don't worry because civilization is just behind you"
    }else{
        img.src = "./images/evgeni-evgeniev-LPKk3wtkC-g-unsplash.jpg"
        cap.innerHTML = "eventually you become lost to the forest, you are not the first, and nor will you be the last to go missing here"
        hidMess.innerHTML = shhh
        moveButton.disabled =True
    }
})

//sceneMover(curFor,img);