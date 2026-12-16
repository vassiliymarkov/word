"use strict"

/** REGULAR EXPRESSIONS **/
const wordRegEx = /^[\p{Script=Latin}']+$/u;
const nameRegEx = /^[\p{Script=Latin}'’ -]+$/u;
const referenceRegEx = /^[\p{Script=Latin}]+-[0-9]{4}-[0-9]{2}-[0-9]{2}-[A-Z]{3}[0-9]{3}$/u;
const emailRegEx = /^[A-Za-z0-9]+([._+-][A-Za-z0-9]+)*@[A-Za-z0-9]+([.-][A-Za-z0-9]+)*\.[A-Za-z]{2,}$/;

/** WORD REPLACE MODAL **/

document.addEventListener('DOMContentLoaded', () => {
    let wordModal = document.querySelector('#word-modal');
    let body = document.querySelector('body');
    let modalForm = document.querySelector('#word-modal__form');
    let openModal = document.querySelector('#open-modal')

    /* Define HTML element wich warns the user */
    let warning = document.querySelector('.warning');

    /* Open modal */
    if (openModal) {
        openModal.addEventListener('click', () => {
            wordModal.showModal();

            /* Set current price */
            let price = document.querySelector('#current-price').textContent;
            document.querySelector('.word-modal__price').textContent = 'Replace it for € ' + price;
            body.classList.add('modal-open');
        });
    }

    /* Close modal */
    if (wordModal) {
        wordModal.addEventListener('close', () => {
            let warnings = document.querySelectorAll('.warning');
            warnings.forEach(warning => {
                warning.classList.remove('visible');
            });

            body.classList.remove('modal-open');
        });
    }

    let cancelBtn = document.querySelector('#cancel-btn');

    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            wordModal.close();

            /* body.classList.remove('modal-open'); */
        });
    }

    /* Show and clear user's input in New word section */
    let currentWord = document.querySelector('#current-word');
    let newWord = document.querySelector('#word');
    let wordWarning = document.querySelector('#word-warning');

    if (currentWord) {
        currentWord.textContent = 'Enter your word';
        newWord.addEventListener('input', () => {

            let word = newWord.value;
            let validWord = checkInput(newWord.value, wordRegEx);

            if (word === '') {
                currentWord.textContent = 'Enter your word';
                wordWarning.classList.remove('visible');
            } else if (validWord) {
                currentWord.textContent = word;
                wordWarning.classList.remove('visible');
            } else {
                currentWord.textContent = 'Enter your word';
                wordWarning.classList.add('visible');
            }
        });
    }

    /* Show and clear user's input in New name section and able and disable URL field */
    let currentName = document.querySelector('.word-modal__name');
    let newName = document.querySelector('#name');
    let link = document.querySelector('#link');
    let nameWarning = document.querySelector('#name-warning');

    if (link) {
        link.disabled = true;

        currentName.textContent = 'Enter your name or company';
        newName.addEventListener('input', () => {
            let name = newName.value;
            let validName = checkInput(name, nameRegEx);

            if (newName.value === '') {
                currentName.textContent = 'Enter your name or company';
                nameWarning.classList.remove('visible')
                link.disabled = true;
                link.value = '';
            } else if (validName) {
                currentName.textContent = newName;
                nameWarning.classList.remove('visible');
                link.disabled = false;
            } else {
                currentName.textContent = 'Enter your name or company';
                nameWarning.classList.add('visible');
                link.disabled = true;
            }
        });

        /* Add link to the name if user enters one */
        let anchor = document.createElement('a');
        let linkWarning = document.querySelector('#link-warning');
        link.addEventListener('change', () => {
            console.log('URL validation started');
            let userUrl = link.value.trim();
            let url;

            if (!/^https?:\/\//i.test(userUrl)) {
                url = 'https://' + userUrl;
            } else {
                url = userUrl;
            }

            let validUrl = validateURL(url);

            if (validUrl) {
                anchor.href = url;
                anchor.textContent = newName.value;
                anchor.target = '_blank';
                anchor.rel = 'noopener';
                anchor.classList.add('linked');
                currentName.textContent = '';
                currentName.appendChild(anchor);
                linkWarning.classList.remove('visible');
            } else {
                linkWarning.classList.add('visible');
            }
        });
    }

    /* Check user's email */
    let email = document.querySelector('#email');
    let emailWarning = document.querySelector('#email-warning');

    if (email) {
        console.log(email);
        email.addEventListener('change', () => {
            let newEmail = email.value.trim();
            let validEmail = checkInput(newEmail, emailRegEx);

            if (newEmail === '') {
                emailWarning.classList.remove('visible');
            } else if (validEmail) {
                emailWarning.classList.remove('visible');
            } else {
                emailWarning.classList.add('visible');
            }
        });
    }

    /* Clear link when modal closed without submit */
    if (wordModal) {

        wordModal.addEventListener('close', () => {
            let linked = document.querySelector('.linked');
            if (linked) {
                linked.remove();
            }
            currentWord.textContent = '';
            modalForm.reset();
            link.disabled = true;
        });
    }

    /* Clear link if the user erases it */
    if (link) {

        link.addEventListener('input', () => {
            let linked = document.querySelector('.linked');
            if (linked) {
                linked.remove();
            }
        });
    }

    /* Able and disable Pay now button */
    let termsCheckbox = document.querySelector('#terms');
    let refuseCheckbox = document.querySelector('#refuse');
    let payBtn = document.querySelector('#pay-btn');

    if (termsCheckbox && refuseCheckbox && payBtn) {
        termsCheckbox.addEventListener('change', checkConsent);
        refuseCheckbox.addEventListener('change', checkConsent);

        checkConsent();
    }

    /* Able and disable Withdrawal request button button */
    let firstName = document.querySelector('#first-name');
    let lastName = document.querySelector('#last-name');
    let purchaseReference = document.querySelector('#reference');
    let wordPurchased = document.querySelector('#word-purchased');
    let emailConfirmation = document.querySelector('#email-confirmation');
    let withdrawalSendBtn = document.querySelector('#withdrawal-send');

    let firstNameWarning = document.querySelector('#first-name-warning');
    let lastNameWarning = document.querySelector('#last-name-warning');
    let referenceWarning = document.querySelector('#reference-warning');
    let purchasedWordWarning = document.querySelector('#word-warning');
    /* let emailWarning = document.querySelector('#email-warning'); */

    if (firstName && lastName && purchaseReference && wordPurchased && withdrawalSendBtn) {
        /* Chek first name */
        firstName.addEventListener('input', () => {
            let newFirstName = firstName.value.trim();
            let validFirstName = checkInput(newFirstName, nameRegEx);

            if (newFirstName === '') {
                firstNameWarning.classList.remove('visible');
            } else if (validFirstName) {
                firstNameWarning.classList.remove('visible')
            } else {
                firstNameWarning.classList.add('visible');
            }
        });
        /* Check last name */
        lastName.addEventListener('input', () => {
            let newLastName = lastName.value.trim();
            let validLastName = checkInput(newLastName, nameRegEx);

            if (newLastName === '') {
                lastNameWarning.classList.remove('visible');
            } else if (validLastName) {
                lastNameWarning.classList.remove('visible');
            } else {
                lastNameWarning.classList.add('visible');
            }
        });

        /* Check purchase reference */
        purchaseReference.addEventListener('change', () => {
            let newPurchaseReference = purchaseReference.value.trim().toUpperCase();
            let validPurchaseReference = checkInput(newPurchaseReference, referenceRegEx);

            if (newPurchaseReference === '') {
                referenceWarning.classList.remove('visible');
            } else if (validPurchaseReference) {
                referenceWarning.classList.remove('visible');
            } else {
                referenceWarning.classList.add('visible');
            }
        });

        /* Check purchased word */
        wordPurchased.addEventListener('input', () => {
            let newWordPurchased = wordPurchased.value.trim();
            let validWordPuchased = checkInput(newWordPurchased, wordRegEx);

            if (newWordPurchased === '') {
                purchasedWordWarning.classList.remove('visible');
            } else if (validWordPuchased) {
                purchasedWordWarning.classList.remove('visible');
            } else {
                purchasedWordWarning.classList.add('visible');
            }
        });

        /* Check email */
        emailConfirmation.addEventListener('change', () => {
            let newEmail = emailConfirmation.value.trim();
            let validEmail = checkInput(newEmail, emailRegEx);

            if (newEmail === '') {
                emailWarning.classList.remove('visible');
            } else if (validEmail) {
                emailWarning.classList.remove('visible');
            } else {
                emailWarning.classList.add('visible');
            }
        });

        [firstName, lastName, purchaseReference, emailConfirmation].forEach(input => {
            input.addEventListener('input', checkWithdrawalForm);
        });

        checkWithdrawalForm();
    }


    /** FUNCTIONS **/

    /* Check inputs for valid symbols */
    function checkInput(value, regex) {
        return regex.test(value);
    }

    /* Check user's consent with terms & conditions */
    function checkConsent() {
        payBtn.disabled = !(termsCheckbox.checked && refuseCheckbox.checked);
    };

    /* Validate user's URL for name/company name */
    function validateURL(url) {

        try {
            let parsedUrl = new URL(url);
            let hostname = parsedUrl.hostname.toLowerCase();
            url = parsedUrl.href;

            if (hostname.includes('.')) {
                let parts = hostname.split('.');
                if (parts.every(part => (part.length >= 1 && part.length <= 63)) && parts[parts.length - 1].length >= 2) {
                    return true;
                }
            }
            return false;
        } catch {
            return false;
        }
    }

    /* Check if all the fiwlds in Withdrawal form are filled in */
    function checkWithdrawalForm() {
        withdrawalSendBtn.disabled = !(
            checkInput(firstName.value.trim(), nameRegEx) &&
            checkInput(lastName.value.trim(), nameRegEx) &&
            purchaseReference.value.trim().length >= 1 &&
            checkInput(wordPurchased.value.trim(), wordRegEx) &&
            emailConfirmation.value.trim().length >= 1 &&
            emailConfirmation.validity.valid
        );
    }

});