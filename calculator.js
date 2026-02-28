let num1input =document.getElementById("num1");
let num2input =document.getElementById("num2");
let resultSpan =document.getElementById("result");
let clearBtn =document.getElementById("clearBtn");

document.getElementById("addBtn").addEventListener("click",function(){
    let num1 = parseFloat(num1input.value);
    let num2 = parseFloat(num2input.value);
    let result = num1 + num2;
    resultSpan.textContent = result;
});

document.getElementById("subtractBtn").addEventListener("click",function(){
    let num1 = parseFloat(num1input.value);
    let num2 = parseFloat(num2input.value);
    let result = num1 - num2;
    resultSpan.textContent = result;
});
document.getElementById("multiplyBtn").addEventListener("click",function(){
    let num1 = parseFloat(num1input.value);
    let num2 = parseFloat(num2input.value);
    let result = num1 * num2;
    resultSpan.textContent = result;
});
document.getElementById("divideBtn").addEventListener("click",function(){
    let num1 = parseFloat(num1input.value);
    let num2 = parseFloat(num2input.value);
    if(num2 === 0){
        resultSpan.textContent = "";
    }else{
        let result = num1 / num2;
        resultSpan.textContent = result;
    }
});
document.getElementById("clearBtn").addEventListener("click",function(){
    num1input.value = "";
    num2input.value = "";
    resultSpan.textContent = "";
});