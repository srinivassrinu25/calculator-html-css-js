
const result = document.getElementById("display");

function appendToDisplay(input){
    result.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){

        display.value = eval(display.value);

}
