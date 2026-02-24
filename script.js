function copyID(button) {
    const id = document.getElementById("gameId").innerText;

    navigator.clipboard.writeText(id).then(() => {
        button.classList.add("copied");
        button.querySelector(".badge-text").innerText = "Copied!";

        setTimeout(() => {
            button.classList.remove("copied");
            button.querySelector(".badge-text").innerText = "Game ID Code";
        }, 2000);
    });
}
// universal copy function for all copy buttons (ID codes)
function copyGeneric(button, textToCopy) {
    navigator.clipboard.writeText(textToCopy).then(() => {
        button.classList.add('copied');
        const originalHTML = button.innerHTML;
        if (button.classList.contains('copy-mini')) {
            button.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => {
                button.innerHTML = '<i class="far fa-copy"></i>';
                button.classList.remove('copied');
            }, 1500);
        } else {
            const span = button.querySelector('span');
            if (span) {
                const originalText = span.innerText;
                span.innerText = 'Copied!';
                setTimeout(() => {
                    span.innerText = originalText;
                    button.classList.remove('copied');
                }, 1500);
            } else {
                button.innerText = 'Copied!';
                setTimeout(() => {
                    button.innerHTML = originalHTML;
                    button.classList.remove('copied');
                }, 1500);
            }
        }
    }).catch(() => alert('copy failed'));
}
// simple gallery filter function
(function () {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                } else {
                    const category = item.getAttribute('data-category');
                    if (category === filterValue) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
        });
    });
})();

// typing animation for game ID code
document.addEventListener("DOMContentLoaded", function () {
    const text = "695892751";
    const typingSpeed = 120;
    const deletingSpeed = 70;
    const pauseAfterTyping = 1200;

    const gameIdElement = document.getElementById("gameId");

    let index = 0;
    let isDeleting = false;

    function typeLoop() {
        if (!isDeleting) {
            // Typing
            gameIdElement.textContent = text.substring(0, index + 1);
            index++;

            if (index === text.length) {
                setTimeout(() => isDeleting = true, pauseAfterTyping);
            }
        } else {
            // Deleting
            gameIdElement.textContent = text.substring(0, index - 1);
            index--;

            if (index === 0) {
                isDeleting = false;
            }
        }

        const speed = isDeleting ? deletingSpeed : typingSpeed;
        setTimeout(typeLoop, speed);
    }

    typeLoop();
});