// var para = document.querySelector("p")
// var char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
// var text = para.innerText
// para.addEventListener("mouseenter",function(){
//     let i = 0
//     setInterval(function(){

//         var str = text.split("").map(function(chr,index){
//             if(index<i){
//                 return chr
//             }
//         return char.split("")[Math.floor(Math.random()*53)]
//     }).join("")  
//     i = i+ 0.2
//     para.innerHTML = str
//     },50)
// })
var para = document.querySelector("p");
var char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
var text = para.innerText;

para.addEventListener("mouseenter", function () {
    let i = 0;
    para.innerText = text;   // show original text immediately

    let interval = setInterval(function () {
        var str = text.split("").map(function (chr, index) {
            if (index < i) {
                return chr; // original character first
            }
            return char[Math.floor(Math.random() * char.length)];
        }).join("");

        para.innerText = str;

        i += 0.5;
        if (i >= text.length) {
            clearInterval(interval);
            para.innerText = text; // fully restore original
        }
    }, 50);
});
