let display =document.getElementById('display');
let currentInput='';
let previousInput = '';
let operation=null;

function appendToDisplay(value){

    if(currentInput.length < 10){
         currentInput +=value;
         display.value=currentInput;

    }
}
function clearDisplay(){
    display.value='';
    currentInput='';
    previousInput='';
    operation=null;
}

function setOperation(op){
    if(previousInput==='') return;
    if(currentInput!=''){
        calculate;
    }

    operation=op;
    previousInput=currentInput;
    currentInput='';

}
function calculate(){
    let prev = parseFloat(previousInput);
    let current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    let result;
    switch(operation){
        case '+':
          result=  prev + current;
          break;
        case '-':
          result=  prev - current;
          break;
        case '*':
          result=  prev * current;
          break;
        case '/':
          result=  prev / current;
          break;
    }
       display.value = result;
    currentInput = result.toString();
    previousInput = '';
    operation = null;
}
