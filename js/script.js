// ==========================================
// 1. FONCTION POUR AFFICHER LES ERREURS
// ==========================================

function afficherErreur(idChamp, idErreur, message) {
    document.getElementById(idErreur).textContent = message;

    const champ = document.getElementById(idChamp);

    champ.classList.remove("valid-field", "invalid-field");

    if (message !== "") {
        champ.classList.add("invalid-field");
    } else {
        champ.classList.add("valid-field");
    }
}


// ==========================================
// 2. VERIFICATION DU NOM ET DU PRENOM
// ==========================================

function verifierNom() {
    let valide = true;

    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();

    const expression = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]+$/;

    if (nom === "") {
        afficherErreur("nom", "erreurNom", "Le nom est obligatoire.");
        valide = false;
    } else if (nom.length < 3 || !expression.test(nom)) {
        afficherErreur("nom", "erreurNom", "Le nom doit contenir au moins 3 lettres.");
        valide = false;
    } else {
        afficherErreur("nom", "erreurNom", "");
    }

    if (prenom === "") {
        afficherErreur("prenom", "erreurPrenom", "Le prénom est obligatoire.");
        valide = false;
    } else if (prenom.length < 3 || !expression.test(prenom)) {
        afficherErreur("prenom", "erreurPrenom", "Le prénom doit contenir au moins 3 lettres.");
        valide = false;
    } else {
        afficherErreur("prenom", "erreurPrenom", "");
    }

    return valide;
}


// ==========================================
// 3. VERIFICATION DE L'EMAIL
// ==========================================

function verifierEmail() {
    const email = document.getElementById("email").value.trim();
    const positionArobase = email.indexOf("@");
    const positionPoint = email.lastIndexOf(".");

    if (positionArobase === -1 || positionPoint <= positionArobase + 1 || positionPoint === email.length - 1) {
        afficherErreur("email", "erreurEmail", "Veuillez saisir une adresse email valide.");
        return false;
    }

    afficherErreur("email", "erreurEmail", "");
    return true;
}


// ==========================================
// 4. VERIFICATION DU TELEPHONE
// ==========================================

function verifierTelephone() {
    const telephone = document.getElementById("telephone").value.trim();

    if (!/^[0-9]{8}$/.test(telephone)) {
        afficherErreur("telephone", "erreurTelephone", "Le téléphone doit contenir exactement 8 chiffres.");
        return false;
    }

    afficherErreur("telephone", "erreurTelephone", "");
    return true;
}


// ==========================================
// 5. VERIFICATION DE LA DATE
// ==========================================

function verifierDate() {
    const date = document.getElementById("dateNaissance").value;

    const aujourdHui = new Date();
    const annee = aujourdHui.getFullYear();
    const mois = String(aujourdHui.getMonth() + 1).padStart(2, "0");
    const jour = String(aujourdHui.getDate()).padStart(2, "0");

    const dateActuelle = annee + "-" + mois + "-" + jour;

    if (date === "") {
        afficherErreur("dateNaissance", "erreurDate", "La date de naissance est obligatoire.");
        return false;
    }

    if (date > dateActuelle) {
        afficherErreur("dateNaissance", "erreurDate", "La date ne peut pas être dans le futur.");
        return false;
    }

    afficherErreur("dateNaissance", "erreurDate", "");
    return true;
}


// ==========================================
// 6. VERIFICATION DU GENRE
// ==========================================

function verifierGenre() {
    const genres = document.getElementsByName("genre");
    let selectionne = false;

    for (let i = 0; i < genres.length; i++) {
        if (genres[i].checked) {
            selectionne = true;
        }
    }

    if (!selectionne) {
        document.getElementById("erreurGenre").textContent = "Veuillez choisir un genre.";
        return false;
    }

    document.getElementById("erreurGenre").textContent = "";
    return true;
}


// ==========================================
// 7. VERIFICATION DES CENTRES D'INTERET
// ==========================================

function verifierInterets() {
    const interets = document.getElementsByName("interets");
    let selectionne = false;

    for (let i = 0; i < interets.length; i++) {
        if (interets[i].checked) {
            selectionne = true;
        }
    }

    if (!selectionne) {
        document.getElementById("erreurInterets").textContent = "Choisissez au moins un centre d'intérêt.";
        return false;
    }

    document.getElementById("erreurInterets").textContent = "";
    return true;
}


// ==========================================
// 8. VERIFICATION DU CLUB
// ==========================================

function verifierClub() {
    const club = document.getElementById("club").value;

    if (club === "") {
        afficherErreur("club", "erreurClub", "Veuillez choisir un club.");
        return false;
    }

    afficherErreur("club", "erreurClub", "");
    return true;
}


// ==========================================
// 9. VERIFICATION DU MESSAGE
// ==========================================

function verifierMessage() {
    const message = document.getElementById("message").value.trim();

    if (message.length < 10 || message.length > 300) {
        afficherErreur("message", "erreurMessage", "Le message doit contenir entre 10 et 300 caractères.");
        return false;
    }

    afficherErreur("message", "erreurMessage", "");
    return true;
}


// ==========================================
// 10. VALIDATION DU FORMULAIRE
// ==========================================

function validerFormulaire(event) {
    event.preventDefault();

    const nomValide = verifierNom();
    const emailValide = verifierEmail();
    const telephoneValide = verifierTelephone();
    const dateValide = verifierDate();
    const genreValide = verifierGenre();
    const interetsValides = verifierInterets();
    const clubValide = verifierClub();
    const messageValide = verifierMessage();

    if (
        nomValide &&
        emailValide &&
        telephoneValide &&
        dateValide &&
        genreValide &&
        interetsValides &&
        clubValide &&
        messageValide
    ) {
        afficherDansTableau();

        document.getElementById("formContact").reset();
        viderFormulaire();

        document.getElementById("messageSucces").textContent =
            "Votre inscription a été ajoutée avec succès !";
    } else {
        document.getElementById("messageSucces").textContent = "";
    }
}


// ==========================================
// 11. AJOUTER UNE INSCRIPTION AU TABLEAU
// ==========================================

function afficherDansTableau() {
    const tableau = document.getElementById("corpsTableau");

    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    const email = document.getElementById("email").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const club = document.getElementById("club").value;

    const genres = document.getElementsByName("genre");
    let genre = "";

    for (let i = 0; i < genres.length; i++) {
        if (genres[i].checked) {
            genre = genres[i].value;
        }
    }

    const ligne = tableau.insertRow();

    const celluleNom = ligne.insertCell();
    const cellulePrenom = ligne.insertCell();
    const celluleEmail = ligne.insertCell();
    const celluleTelephone = ligne.insertCell();
    const celluleGenre = ligne.insertCell();
    const celluleClub = ligne.insertCell();
    const celluleAction = ligne.insertCell();

    celluleNom.textContent = nom;
    cellulePrenom.textContent = prenom;
    celluleEmail.textContent = email;
    celluleTelephone.textContent = telephone;
    celluleGenre.textContent = genre;
    celluleClub.textContent = club;

    const boutonSupprimer = document.createElement("button");

    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.type = "button";
    boutonSupprimer.classList.add("btn", "btn-secondary");

    boutonSupprimer.addEventListener("click", supprimerLigne);

    celluleAction.appendChild(boutonSupprimer);
}


// ==========================================
// 12. SUPPRIMER UNE LIGNE
// ==========================================

function supprimerLigne(event) {
    const bouton = event.currentTarget;
    const cellule = bouton.parentNode;
    const ligne = cellule.parentNode;

    ligne.parentNode.removeChild(ligne);
}


// ==========================================
// 13. VIDER LE FORMULAIRE ET LES ERREURS
// ==========================================

function viderFormulaire() {
    const champs = [
        ["nom", "erreurNom"],
        ["prenom", "erreurPrenom"],
        ["email", "erreurEmail"],
        ["telephone", "erreurTelephone"],
        ["dateNaissance", "erreurDate"],
        ["club", "erreurClub"],
        ["message", "erreurMessage"]
    ];

    for (let i = 0; i < champs.length; i++) {
        const champ = document.getElementById(champs[i][0]);

        champ.classList.remove("valid-field", "invalid-field");
        document.getElementById(champs[i][1]).textContent = "";
    }

    document.getElementById("erreurGenre").textContent = "";
    document.getElementById("erreurInterets").textContent = "";
}


// ==========================================
// 14. RECHERCHE ET FILTRE DES CLUBS
// ==========================================

function filtrerClubs() {
    const recherche = document.getElementById("rechercheClub").value.toLowerCase();
    const categorie = document.getElementById("categorieClub").value;

    const liste = document.getElementById("listeClubs");
    const clubs = liste.children;

    let nombreVisible = 0;

    for (let i = 0; i < clubs.length; i++) {
        const nom = clubs[i].getAttribute("data-nom").toLowerCase();
        const type = clubs[i].getAttribute("data-categorie");

        const correspondRecherche = nom.includes(recherche);
        const correspondCategorie = categorie === "tous" || categorie === type;

        if (correspondRecherche && correspondCategorie) {
            clubs[i].style.display = "";
            nombreVisible++;
        } else {
            clubs[i].style.display = "none";
        }
    }

    document.getElementById("messageAucunClub").hidden = nombreVisible > 0;
}


// ==========================================
// 15. EVENEMENTS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const formulaire = document.getElementById("formContact");

    if (formulaire !== null) {
        formulaire.addEventListener("submit", validerFormulaire);

        formulaire.addEventListener("reset", function () {
            viderFormulaire();
            document.getElementById("messageSucces").textContent = "";
        });
    }

    const recherche = document.getElementById("rechercheClub");
    const categorie = document.getElementById("categorieClub");

    if (recherche !== null && categorie !== null) {
        recherche.addEventListener("input", filtrerClubs);
        categorie.addEventListener("change", filtrerClubs);
    }

});
Rédiger
Écrire à Projet WEB

