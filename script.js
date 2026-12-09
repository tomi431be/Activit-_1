
let listeQuestions = [];
let questionActuelle = 0;
let points = 0;
let repondu = false;

// Mélanger les 9 premières questions
function melanger(tableau) {
    let copie = [...tableau];

    for (let i = copie.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));

        [copie[i], copie[j]] = [copie[j], copie[i]];
    }

    return copie;
}

// Démarrer le quiz
function commencerQuiz() {

    points = 0;
    questionActuelle = 0;

    // Les 9 premières sont mélangées
    // La dernière reste toujours en position 10
    listeQuestions = [
        ...melanger(questions.slice(0, 9)),
        questions[9]
    ];

    document.getElementById("accueil").classList.add("hidden");
    document.getElementById("fin").classList.add("hidden");
    document.getElementById("jeu").classList.remove("hidden");

    afficherQuestion();
}

// Afficher une question
function afficherQuestion() {

    repondu = false;

    const q = listeQuestions[questionActuelle];

    document.getElementById("numero").textContent =
        `Question ${questionActuelle + 1} / 10`;

    document.getElementById("score").textContent =
        `Score : ${points}`;

    document.getElementById("progression").style.width =
        `${(questionActuelle + 1) * 10}%`;

    document.getElementById("expediteur").textContent = q.expediteur;
    document.getElementById("objet").textContent = q.objet;
    document.getElementById("message").textContent = q.message;

    document.getElementById("correction").classList.add("hidden");

    document.querySelectorAll(".choices button").forEach(btn => {
        btn.disabled = false;
        btn.style.opacity = "1";
    });
}

// Vérifier la réponse
function verifierReponse(estDouteux) {

    if (repondu) return;

    repondu = true;

    const q = listeQuestions[questionActuelle];

    const correct = estDouteux === q.douteux;

    if (correct) {
        points++;
    }

    const resultat = document.getElementById("resultat");

    if (correct) {
        resultat.textContent = "✅ Bonne réponse !";
        resultat.style.color = "#25834e";
    } else {
        resultat.textContent = "❌ Mauvaise réponse !";
        resultat.style.color = "#c44838";
    }

    document.getElementById("explication").textContent =
        q.explication;

    document.getElementById("score").textContent =
        `Score : ${points}`;

    document.getElementById("correction").classList.remove("hidden");

    document.querySelectorAll(".choices button").forEach(btn => {
        btn.disabled = true;
        btn.style.opacity = "0.55";
    });
}

// Passer à la question suivante
function questionSuivante() {

    questionActuelle++;

    if (questionActuelle < listeQuestions.length) {
        afficherQuestion();
    } else {
        afficherResultat();
    }
}

// Afficher le résultat final
function afficherResultat() {

    document.getElementById("jeu").classList.add("hidden");
    document.getElementById("fin").classList.remove("hidden");

    document.getElementById("resultatFinal").textContent =
        `${points} / 10`;

    let message = "";

    if (points === 10) {
        message = "🏆 Excellent ! Tu as repéré tous les messages douteux. Tu es très attentif aux détails !";
    } else if (points >= 8) {
        message = "👏 Très bon résultat ! Tu sais bien reconnaître les tentatives de fraude.";
    } else if (points >= 5) {
        message = "👍 Pas mal ! Mais reste vigilant, certains mails peuvent être trompeurs.";
    } else {
        message = "📚 Il faut encore t'entraîner ! Prends le temps de vérifier les expéditeurs et le contenu des messages.";
    }

    document.getElementById("messageFinal").textContent = message;
}

// Recommencer une partie
function recommencerQuiz() {

    document.getElementById("fin").classList.add("hidden");
    document.getElementById("accueil").classList.remove("hidden");

}
