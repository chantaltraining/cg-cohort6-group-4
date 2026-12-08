$(document).ready(function() {

    // Game variables
    let playerName = "";
    let level = 1;
    let score = 0;
    let moves = 0;
    let timeLeft = 60;
    let timer;

    let firstCard = "";
    let secondCard = "";

    let firstCardElement;
    let secondCardElement;

    let matchedPairs = 0;
    let lockBoard = false;

    // Animals
    let animals = [
        "🐧",
        "🦁",
        "🦓",
        "🐘",
        "🦒",
        "🦏"
    ];

    // Hide game sections at the beginning
    $("#info-section").hide();
    $("#game-board").hide();
    $("#result-section").hide();


    // Start game
    $("#start-button").on("click", function() {

        playerName = $("#player-name").val();

        // Error handling
        if (playerName === "") {

            $("#error-message").text("Please enter your name!");

        }

        else {

            $("#error-message").text("");

            $("#start-section").hide();
            $("#info-section").show();
            $("#game-board").show();

            level = 1;
            score = 0;
            moves = 0;

            startLevel();

        }

    });


    // Start level
    function startLevel() {

        matchedPairs = 0;

        firstCard = "";
        secondCard = "";

        lockBoard = false;

        $("#result-section").hide();

        $("#level").text(level);
        $("#score").text(score);
        $("#moves").text(moves);

        let numberOfPairs;

        // Level difficulty
        if (level === 1) {

            numberOfPairs = 3;
            timeLeft = 60;

        }

        else if (level === 2) {

            numberOfPairs = 4;
            timeLeft = 75;
             $("#game-board").addClass("four-columns");

        }

        else if (level === 3) {

            numberOfPairs = 6;
            timeLeft = 90;

        }

        $("#timer").text(timeLeft);

        createCards(numberOfPairs);

        startTimer();

    }


    // Create cards
    function createCards(numberOfPairs) {

        $("#game-board").empty();

        let cardAnimals = [];

        // Create pairs of animals
        for (let i = 0; i < numberOfPairs; i++) {

            cardAnimals.push(animals[i]);
            cardAnimals.push(animals[i]);

        }

        // Shuffle cards
        cardAnimals.sort(function() {

            return Math.random() - 0.5;

        });


        // Display cards
        for (let i = 0; i < cardAnimals.length; i++) {

            $("#game-board").append(

                '<div class="card" data-animal="' + cardAnimals[i] + '">' +

                    '<div class="card-front">?</div>' +

                    '<div class="card-back">' + cardAnimals[i] + '</div>' +

                '</div>'

            );

        }

    }


    // Card click event
    $("#game-board").on("click", ".card", function() {

        // Prevent clicking while checking cards
        if (lockBoard === true) {

            return;

        }

        // Prevent clicking matched cards
        if ($(this).hasClass("matched")) {

            return;

        }

        // Prevent clicking the same card twice
        if ($(this).hasClass("flipped")) {

            return;

        }

        // Flip the card
        $(this).addClass("flipped");

        let selectedAnimal = $(this).attr("data-animal");


        // First card
        if (firstCard === "") {

            firstCard = selectedAnimal;

            firstCardElement = $(this);

        }


        // Second card
        else {

            secondCard = selectedAnimal;

            secondCardElement = $(this);

            moves++;

            $("#moves").text(moves);

            checkMatch();

        }

    });


    // Check matching cards
    function checkMatch() {

        // Cards match
        if (firstCard === secondCard) {

            firstCardElement.addClass("matched");

            secondCardElement.addClass("matched");

            score = score + 100;

            matchedPairs++;

            $("#score").text(score);

            resetCards();


            // Check if level is completed
            if (matchedPairs === $("#game-board .card").length / 2) {

                clearInterval(timer);

                levelWon();

            }

        }


        // Cards do not match
        else {

            lockBoard = true;

            score = score - 10;

            $("#score").text(score);


            // Hide cards after 1 second
            setTimeout(function() {

                firstCardElement.removeClass("flipped");

                secondCardElement.removeClass("flipped");

                resetCards();

            }, 1000);

        }

    }


    // Reset selected cards
    function resetCards() {

        firstCard = "";

        secondCard = "";

        lockBoard = false;

    }


    // Timer
    function startTimer() {

        clearInterval(timer);

        timer = setInterval(function() {

            timeLeft--;

            $("#timer").text(timeLeft);


            // Player loses when time reaches zero
            if (timeLeft <= 0) {

                clearInterval(timer);

                levelLost();

            }

        }, 1000);

    }


    // Level won
    function levelWon() {

        lockBoard = true;

        $("#result-section").show();


        // Final level completed
        if (level === 3) {

            $("#result-message").text(

                "Congratulations " + playerName +
                "! You completed all 3 levels! Your final score is " +
                score + " points!"

            );

            $("#next-level-button").hide();

        }


        // Level 1 or 2 completed
        else {

            $("#result-message").text(

                "Well done " + playerName +
                "! You completed Level " + level + "!"

            );

            $("#next-level-button").show();

        }

    }


    // Level lost
    function levelLost() {

        lockBoard = true;

        $("#result-section").show();

        $("#result-message").text(

            "Time is up, " + playerName +
            "! You lost Level " + level +
            ". Your score is " + score + "."

        );

        $("#next-level-button").hide();

    }


    // Next level
    $("#next-level-button").on("click", function() {

        level++;

        startLevel();

    });


    // Try again
    $("#try-again-button").on("click", function() {

        clearInterval(timer);

        level = 1;

        score = 0;

        moves = 0;

        matchedPairs = 0;

        lockBoard = false;

        $("#result-section").hide();

        $("#start-section").show();

        $("#player-name").val("");

        $("#error-message").text("");

        $("#info-section").hide();

        $("#game-board").hide();

    });


});