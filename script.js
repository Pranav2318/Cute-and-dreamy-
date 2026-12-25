
/* ==========================================
   LAVENDER MIDNIGHT GARDEN ✨
   NEW YEAR 2027 SCRAPBOOK
   CLEAN COMPLETE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. WELCOME PAGE & MUSIC
    // =====================================

    const home = document.getElementById("home");
    const main = document.getElementById("main");
    const bgMusic = document.getElementById("bgMusic");

    window.openScrapbook = function () {

        if (home) home.hidden = true;
        if (main) main.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        if (bgMusic) {
            bgMusic.volume = 0.5;

            bgMusic.play().catch(function (error) {
                console.log("Music playback was blocked:", error);
            });
        }
    };


    // =====================================
    // 2. MEMORY CAPTIONS
    // =====================================

    const captions = [
        "A little moment, a forever memory. 💗",
        "Two smiles, one lovely moment. 🎀",
        "A friendship worth keeping forever. 🧸",
        "One selfie, endless happiness. 🥹",
        "A little moment with my favourite people. 💜",
        "Happiness looks better when shared. ✨",
        "A day painted with beautiful memories. 🌷",
        "Some moments deserve a forever place. 💌",
        "A picture full of sunshine. ☀️",
        "Just us, making another memory. 🫶",
        "Traditional looks and timeless memories. 🎀",
        "A little elegance, a lot of happiness. 💗",
        "A beautiful day to remember. 🌸",
        "One of my favourite smiles. 🥹",
        "Silly moments are the best moments. 😂",
        "Even blurry memories feel special. 💜",
        "Cheers to our little adventures. ✨",
        "A moment frozen in happiness. 💌",
        "Shopping, smiles and silly memories. 🛍️",
        "The coolest duo in our own little world. 😎",
        "Sunglasses on, worries gone. 😂",
        "Professional partners in being silly. 🐼",
        "A close-up of a precious memory. 💗",
        "Just another reason to smile. 🎀",
        "Some pictures never lose their charm. 🌷",
        "A quiet moment worth remembering. 💌",
        "Elegance captured in one frame. ✨",
        "Main character energy. 👑",
        "A little pose, a lovely memory. 💜",
        "A face full of expressions. 😂",
        "A tiny chapter from a beautiful life. 🧸",
        "A memory I'll always treasure. 💗",
        "Little video-call moments matter too. 📱",
        "Distance can't stop our conversations. 💌",
        "Another outing for the memory book. 🎀",
        "More smiles, more stories. 🥹",
        "A little coffee-time happiness. ☕",
        "Sweet moments and peaceful smiles. 🌸",
        "A day out worth keeping. ✨",
        "A friendship full of little surprises. 💜",
        "Two smiles, one frame. 🫶",
        "A little celebration of happiness. 🎂",
        "The cutest little throwback. 🧸",
        "A tiny memory from the past. 💗",
        "A beautiful soul in a beautiful moment. 🌷",
        "Every expression tells a story. 😂",
        "Sunglasses and signature attitude. 😎",
        "Another little adventure saved forever. 💌",
        "One rare piece, a priceless diamond. 💎💗✨",
        "And one more beautiful memory to treasure. 💜"
    ];


    // =====================================
    // 3. CREATE HEART-SHAPED GALLERY
    // =====================================

    const gallery = document.getElementById("gallery");
    const revealMemories = document.getElementById("revealMemories");

    const heartRows = [
        [1, 2, 3, 4, 7, 8, 9, 10],
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        [2, 3, 4, 5, 6, 7, 8, 9],
        [3, 4, 5, 6, 7, 8],
        [4, 5, 6, 7],
        [4, 5, 6],
        [5]
    ];

    if (gallery) {

        gallery.innerHTML = "";

        let photoNumber = 1;

        heartRows.forEach(function (columns, rowIndex) {

            columns.forEach(function (columnNumber) {

                const currentPhotoNumber = photoNumber;

                const photoCard = document.createElement("div");
                photoCard.className = "heart-photo";

                photoCard.style.gridRow = rowIndex + 1;
                photoCard.style.gridColumn = columnNumber;

                const image = document.createElement("img");

                image.src = `./image/memory${currentPhotoNumber}.jpeg`;
                image.alt = `Memory ${currentPhotoNumber}`;
                image.loading = "lazy";

                image.onerror = function () {
                    this.alt = `Memory ${currentPhotoNumber} could not be loaded`;
                    this.style.opacity = "0.35";

                    console.warn(
                        `Could not load memory${currentPhotoNumber}.jpeg`
                    );
                };

                const caption = document.createElement("p");

                caption.className = "memory-caption";
                caption.textContent = captions[currentPhotoNumber - 1] || "";

                photoCard.appendChild(image);
                photoCard.appendChild(caption);

                gallery.appendChild(photoCard);

                photoNumber++;

            });

        });

        console.log("Gallery created:", photoNumber - 1, "photos");

    }


    // =====================================
    // 4. REVEAL MEMORY HEART
    // =====================================

    if (revealMemories && gallery) {

        revealMemories.addEventListener("click", function () {

            gallery.hidden = false;

            gallery.classList.remove("heart-gallery-reveal");

            void gallery.offsetWidth;

            gallery.classList.add("heart-gallery-reveal");

            revealMemories.hidden = true;

            gallery.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    }


    // =====================================
    // 5. PHOTO PREVIEW POPUP
    // =====================================

    let photoModal = document.getElementById("photoModal");

    if (!photoModal) {

        photoModal = document.createElement("div");

        photoModal.id = "photoModal";
        photoModal.className = "photo-modal";
        photoModal.hidden = true;

        photoModal.innerHTML = `
            <div class="photo-modal-card">

                <button
                    type="button"
                    class="photo-modal-close"
                    aria-label="Close photo"
                >×</button>

                <img
                    class="photo-modal-image"
                    src=""
                    alt="Memory preview"
                >

                <p class="photo-modal-caption"></p>

            </div>
        `;

        document.body.appendChild(photoModal);

    }

    const modalImage = photoModal.querySelector(".photo-modal-image");
    const modalCaption = photoModal.querySelector(".photo-modal-caption");
    const modalClose = photoModal.querySelector(".photo-modal-close");

    function closePhotoModal() {

        photoModal.hidden = true;
        document.body.style.overflow = "";

    }

    if (gallery && modalImage && modalCaption) {

        gallery.addEventListener("click", function (event) {

            const clickedImage = event.target.closest(".heart-photo img");

            if (!clickedImage) return;

            const photoCard = clickedImage.closest(".heart-photo");

            if (!photoCard) return;

            const caption = photoCard.querySelector(".memory-caption");

            modalImage.src = clickedImage.src;
            modalImage.alt = clickedImage.alt;

            modalCaption.textContent = caption
                ? caption.textContent
                : "";

            photoModal.hidden = false;

            document.body.style.overflow = "hidden";

        });

    }

    if (modalClose) {
        modalClose.addEventListener("click", closePhotoModal);
    }

    photoModal.addEventListener("click", function (event) {

        if (event.target === photoModal) {
            closePhotoModal();
        }

    });


    // =====================================
    // 6. FRIENDSHIP QUIZ
    // =====================================

    const questionNumber = document.getElementById("questionNumber");
    const questionText = document.getElementById("questionText");
    const answerOptions = document.getElementById("answerOptions");
    const writtenAnswer = document.getElementById("writtenAnswer");
    const nextQuestion = document.getElementById("nextQuestion");
    const quizFinal = document.getElementById("quizFinal");

    const quizQuestions = [

        {
            question: "If u meet new people who become close to u, will u forget ur Panda? 💗",
            options: [
                "Neverrr! 💗",
                "Maybe a little 😂",
                "Who is Panda? 😭"
            ]
        },

        {
            question: "If I'm having a bad day, what would you do? ",
            options: [
                "Listen to me 💜",
                "Make me laugh 😂",
                "Both! 🫂"
            ]
        },

        {
            question: "If we get busy with our own lives and can't talk every day, will our friendship still remain the same?",
            options: [
                "Of courseee! Nothing changes 💜",
                "I'll miss you, Panda 🐼",
                "I'll make sure to annoy you whenever I can 😂"
            ]
        },

        {
            question: "What is our favourite thing to do together? 🎀",
            options: [
                "Going on little adventures 🌷",
                "Talking for hours 📱",
                "Taking pictures 📸",
                "All of these! 🥹"
            ]
        },

        {
            question: "If you could tell your Panda one thing without hesitation, what would it be? 🐼💌",
            written: true
        }

    ];

    let currentQuestion = 0;
    let selectedAnswer = "";
    let quizAnswers = [];

    function showQuestion() {

        if (
            !questionNumber ||
            !questionText ||
            !answerOptions ||
            !nextQuestion
        ) {
            return;
        }

        const question = quizQuestions[currentQuestion];

        selectedAnswer = "";

        questionNumber.textContent =
            `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

        questionText.textContent = question.question;

        answerOptions.innerHTML = "";

        if (writtenAnswer) {
            writtenAnswer.hidden = true;
            writtenAnswer.value = "";
        }

        if (question.written) {

            if (writtenAnswer) {
                writtenAnswer.hidden = false;
            }

            nextQuestion.disabled = true;

        } else {

            question.options.forEach(function (option) {

                const optionButton = document.createElement("button");

                optionButton.type = "button";
                optionButton.textContent = option;

                optionButton.addEventListener("click", function () {

                    answerOptions
                        .querySelectorAll("button")
                        .forEach(function (button) {
                            button.classList.remove("selected");
                        });

                    optionButton.classList.add("selected");

                    selectedAnswer = option;

                    nextQuestion.disabled = false;

                });

                answerOptions.appendChild(optionButton);

            });

            nextQuestion.disabled = true;

        }

    }

    if (writtenAnswer && nextQuestion) {

        writtenAnswer.addEventListener("input", function () {

            if (quizQuestions[currentQuestion]?.written) {

                nextQuestion.disabled =
                    writtenAnswer.value.trim().length === 0;

            }

        });

    }

    if (questionText && answerOptions && nextQuestion) {
        showQuestion();
    }


    // =====================================
    // 7. QUIZ COMPLETION
    // =====================================

    if (nextQuestion) {

        nextQuestion.addEventListener("click", function () {

            const question = quizQuestions[currentQuestion];

            if (!question) return;

            if (question.written) {

                selectedAnswer = writtenAnswer
                    ? writtenAnswer.value.trim()
                    : "";

            }

            if (!selectedAnswer) return;

            quizAnswers.push(selectedAnswer);

            currentQuestion++;

            if (currentQuestion < quizQuestions.length) {

                showQuestion();

                return;

            }

            if (questionNumber) questionNumber.hidden = true;
            if (questionText) questionText.hidden = true;
            if (answerOptions) answerOptions.hidden = true;
            if (writtenAnswer) writtenAnswer.hidden = true;

            nextQuestion.hidden = true;

            if (quizFinal) {

                quizFinal.hidden = false;

                quizFinal.innerHTML = `
                    <h2>Yayyyyy! You completed it! 🎉💗</h2>

                    <p>
                        Thank you for being a beautiful part of
                        my life, Madam Jiii! 🥹🎀
                    </p>

                    <p>
                        Here's to more laughter, adventures,
                        memories and achievements in 2027! 🦋✨
                    </p>

                    <p>
                        Your Panda will always cheer for you! 🐼💜
                    </p>

                    <p id="writtenResponse"></p>

                    <button type="button" id="shareQuiz">
                        Share your answer 💌
                    </button>
                `;

                const response =
                    document.getElementById("writtenResponse");

                if (response) {

                    response.textContent =
                        "Your message to Panda: " + selectedAnswer;

                }

                const shareButton =
                    document.getElementById("shareQuiz");

                if (shareButton) {

                    shareButton.addEventListener("click", function () {

                        const message =
                            "I completed our Friendship Quiz! 🎀💗\n\n" +
                            "My message to Panda: " + selectedAnswer +
                            "\n\nHappy New Year 2027! 🐼✨";

                        const whatsappURL =
                            "https://wa.me/918754159155?text=" +
                            encodeURIComponent(message);

                        window.open(whatsappURL, "_blank");

                    });

                }

                quizFinal.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }

        });

    }


    // =====================================
    // 8. SECRET MESSAGE POPUP
    // =====================================

    const secretPopup = document.getElementById("secretPopup");

    if (secretPopup) {

        secretPopup.hidden = true;

    }

    window.revealSecret = function () {

        if (!secretPopup) {
            console.error("Secret popup element not found.");
            return;
        }

        if (secretPopup.parentElement !== document.body) {
            document.body.appendChild(secretPopup);
        }

        secretPopup.hidden = false;

        document.body.style.overflow = "hidden";

    };

    window.closeSecret = function () {

        if (!secretPopup) return;

        secretPopup.hidden = true;

        document.body.style.overflow = "";

    };

    if (secretPopup) {

        secretPopup.addEventListener("click", function (event) {

            if (event.target === secretPopup) {
                window.closeSecret();
            }

        });

    }


    // =====================================
    // 9. ESCAPE KEY
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (event.key !== "Escape") return;

        if (secretPopup && !secretPopup.hidden) {
            window.closeSecret();
        }

        if (photoModal && !photoModal.hidden) {
            closePhotoModal();
        }

    });


    // =====================================
    // 10. CONSOLE MESSAGE
    // =====================================

    console.log(
        "%c Made with love by your Panda 🐼💗 ",
        "background:#211331;color:#d8b66a;padding:12px;border-radius:8px;font-size:15px;"
    );

});
