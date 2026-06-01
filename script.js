const display = document.getElementById('display')

function appearToDisplay(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function calculator() {
        display.value = eval(display.value);
   

}

function backspace() {
    display.value = display.value.slice(0, -1);
    if (display.value === '') {
        clearDisplay();
    }else{
        display.value = display.value;
    }
}


