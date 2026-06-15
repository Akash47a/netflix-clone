var blocks=document.querySelectorAll(".block")

blocks.forEach(function(block){
    block.addEventListener("click",function(){
        var icons=block.querySelector(".icon")
        var openbox=block.nextElementSibling
        var isAlreadyOpen = openbox.style.display === "block";
        blocks.forEach(function(otherBlock) {
            otherBlock.nextElementSibling.style.display = "none";
            otherBlock.querySelector(".icon").textContent = "+";
        });
        if (!isAlreadyOpen) {
            openbox.style.display = "block";
            icons.textContent = "x";
        }
        
    })
})

