// ()

console.log('alive');

const view = document.querySelector("#display");

const buttonValue = function (val) {
    if (val !== 'e' && val !== 'c') {
        view.append(val)
    }
}

const clearValue = function () {
    view.innerText = view.innerText.slice(0, view.innerText.length - 1);
}

const execute = function () {
    console.log(view.innerText)
    const result = eval(view.innerText);
    return view.innerText = result;
}