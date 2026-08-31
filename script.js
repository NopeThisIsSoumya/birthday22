/* =====================================================
   BIRTHDAY VAI WEBSITE
===================================================== */


/* =====================================================
   PAGE CONTROL
===================================================== */

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {

        page.classList.remove("active");

    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {

        selectedPage.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
}


/* =====================================================
   PASSWORD
===================================================== */

let enteredPassword = "";

const correctPassword = "0206";


function pressKey(number) {

    if (enteredPassword.length >= 4) {
        return;
    }

    enteredPassword += number;

    updatePasswordDisplay();


    if (enteredPassword.length === 4) {

        setTimeout(function() {

            checkPassword();

        }, 300);

    }
}


function updatePasswordDisplay() {

    for (let i = 1; i <= 4; i++) {

        const dot = document.getElementById("dot" + i);

        if (i <= enteredPassword.length) {

            dot.classList.add("filled");

        } else {

            dot.classList.remove("filled");

        }
    }
}


function checkPassword() {

    const message =
        document.getElementById("passcodeMessage");


    if (enteredPassword === correctPassword) {

        message.style.color = "#5b9b62";

        message.innerText = "Correct! ❤️";

        setTimeout(function() {

            showPage("welcomePage");

        }, 700);

    } else {

        message.style.color = "#d34f63";

        message.innerText = "Wrong passcode! Try again 😭";

        enteredPassword = "";

        updatePasswordDisplay();

    }
}


function clearPassword() {

    enteredPassword = "";

    updatePasswordDisplay();

    document.getElementById("passcodeMessage").innerText = "";
}


function deleteKey() {

    enteredPassword =
        enteredPassword.slice(0, -1);

    updatePasswordDisplay();

    document.getElementById("passcodeMessage").innerText = "";
}


/* =====================================================
   WELCOME
===================================================== */

function showBirthday() {

    showPage("birthdayPage");

}


function showNoPage() {

    showPage("noPage");

}


function goBackWelcome() {

    showPage("welcomePage");

}


/* =====================================================
   HEART + ARROW ANIMATION
===================================================== */

function startHeartAnimation() {

    showPage("heartPage");


    setTimeout(function() {

        const arrow =
            document.getElementById("arrow");

        arrow.classList.add("hit");


    }, 500);


    setTimeout(function() {

        const heart =
            document.getElementById("heart");

        heart.classList.add("bloom");


        const sparkles =
            document.getElementById("sparkles");

        sparkles.classList.add("show");


    }, 2200);


    setTimeout(function() {

        const message =
            document.getElementById("heartMessage");

        message.classList.add("show");


    }, 3300);


    setTimeout(function() {

        const button =
            document.getElementById("treeButton");

        button.classList.remove("hidden");


    }, 4000);

}


/* =====================================================
   TREE
===================================================== */

function showTreePage() {

    showPage("treePage");

}


/* =====================================================
   ITEMS PAGE
===================================================== */

function showItemsPage() {

    showPage("itemsPage");

}


/* =====================================================
   MEMORIES
===================================================== */

function showMemories() {

    showPage("memoriesPage");

}


/* =====================================================
   LETTER
===================================================== */

function showLetter() {

    showPage("letterPage");

}


/* =====================================================
   MUSIC
===================================================== */

function showMusic() {

    showPage("musicPage");

}


/* =====================================================
   FINAL PAGE
===================================================== */

function showFinalPage() {

    showPage("finalPage");

}


/* =====================================================
   RESTART
===================================================== */

function restartWebsite() {

    enteredPassword = "";

    updatePasswordDisplay();

    document.getElementById("passcodeMessage").innerText = "";

    const arrow =
        document.getElementById("arrow");

    const heart =
        document.getElementById("heart");

    const sparkles =
        document.getElementById("sparkles");

    const message =
        document.getElementById("heartMessage");

    const button =
        document.getElementById("treeButton");


    arrow.classList.remove("hit");

    heart.classList.remove("bloom");

    sparkles.classList.remove("show");

    message.classList.remove("show");

    button.classList.add("hidden");


    showPage("passwordPage");

}


/* =====================================================
   KEYBOARD SUPPORT
===================================================== */

document.addEventListener("keydown", function(event) {

    const key = event.key;


    if (key >= "0" && key <= "9") {

        pressKey(key);

    }


    if (key === "Backspace") {

        deleteKey();

    }


    if (key === "Escape") {

        clearPassword();

    }

});