let name = document.querySelector('#name');
let clientName = '';

function inputToCheck(input) {
    let newInput = input.value;
    return /^[\p{Script=Latin}'’ -]+$/u.test(newInput);
};

if (name.value.trim() === '') {
    nameWarning.classList.remove('visible');
    link.value = '';
} else if (inputToCheck(name)) {
    nameWarning.classList.remove('visible');
    clientName = name.value.trim();
} else {
    nameWarning.classList.add('visible');
}

