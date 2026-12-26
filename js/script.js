
function corrigerQuizz() {
    var bonnesReponses = {
        q1: { valeur: "a", texte: "HyperText Markup Language" },
        q2: { valeur: "b", texte: "&lt;nav&gt;" },
        q3: { valeur: "c", texte: "color" },
        q4: { valeur: "a", texte: "Dans la balise &lt;head&gt;" },
        q5: { valeur: "c", texte: "&lt;th&gt;" },
        q6: { valeur: "a", texte: "document.getElementById()" },
        q7: { valeur: "b", texte: ".carte" },
        q8: { valeur: "c", texte: "&lt;footer&gt;" },
        q9: { valeur: "a", texte: "Git" },
        q10: { valeur: "b", texte: "alt" }
    };

    var score = 0;
    var total = 10;
    var listeHtml = "<ol>";

    for (var i = 1; i <= total; i++) {
        var nomQuestion = "q" + i;
        var choix = document.querySelector('input[name="' + nomQuestion + '"]:checked');
        var reponseAttendue = bonnesReponses[nomQuestion];

        if (choix && choix.value === reponseAttendue.valeur) {
            score++;
            listeHtml += '<li class="bonne-reponse">Bonne réponse : ' + reponseAttendue.texte + '</li>';
        } else {
            listeHtml += '<li class="mauvaise-reponse">Réponse correcte : ' + reponseAttendue.texte + '</li>';
        }
    }

    listeHtml += "</ol>";

    var zoneResultat = document.getElementById("resultat-quizz");
    zoneResultat.innerHTML =
        "<h3>Votre note : " + score + " / " + total + "</h3>" +
        "<p>Liste des réponses correctes :</p>" +
        listeHtml;
    zoneResultat.hidden = false;
}

function reinitialiserQuizz() {
    var zoneResultat = document.getElementById("resultat-quizz");
    if (zoneResultat) {
        zoneResultat.hidden = true;
        zoneResultat.innerHTML = "";
    }
}

function envoyerContact(event) {
    event.preventDefault();

    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var sujet = document.getElementById("sujet").value.trim();
    var message = document.getElementById("message").value.trim();

    if (nom === "" || email === "" || sujet === "" || message === "") {
        alert("Veuillez remplir tous les champs du formulaire.");
        return false;
    }

    var mailtoLink =
        "mailto:hachem.cheniour@gmail.com?subject=" +
        encodeURIComponent(sujet) +
        "&body=" +
        encodeURIComponent("De : " + nom + " (" + email + ")\n\n" + message);

    var confirmation = document.getElementById("confirmation-contact");
    confirmation.textContent = "Merci " + nom + " ! Votre client de messagerie va s'ouvrir pour envoyer le message.";
    confirmation.hidden = false;

    window.location.href = mailtoLink;
    return false;
}