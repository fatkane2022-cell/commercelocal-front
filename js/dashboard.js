// script des tableaux de bord - Personne 2
// pas de base de données : les boutons changent seulement ce qui est affiché

// écrit un prix au format français : 2.5 devient "2,50 €"
function prixEnTexte(nombre) {
  return nombre.toFixed(2).replace(".", ",") + " €";
}

// lit un prix écrit "2,50 €" et renvoie le nombre 2.5
function texteEnPrix(texte) {
  return Number(texte.replace("€", "").replace(",", ".").trim());
}

// fait disparaître une ligne en glissant, puis l'enlève de la page
function enleverLigne(ligne, apres) {
  ligne.classList.add("part");
  setTimeout(function () {
    ligne.remove();
    if (apres) apres();
  }, 400);
}

// affiche un message quand une liste est vide
function verifierVide(liste, message) {
  if (liste.children.length === 0) {
    liste.innerHTML = '<p class="vide-texte">' + message + '</p>';
  }
}

// ----- menu de gauche : le lien cliqué devient actif -----
let liensMenu = document.querySelectorAll(".lien-menu");
for (let i = 0; i < liensMenu.length; i++) {
  liensMenu[i].addEventListener("click", function () {
    // seulement pour les liens qui restent sur la même page (#...)
    if (this.getAttribute("href").charAt(0) === "#") {
      for (let j = 0; j < liensMenu.length; j++) {
        liensMenu[j].classList.remove("actif");
      }
      this.classList.add("actif");
    }
  });
}

// ----- client : prénom et date du jour -----
let prenomClient = document.getElementById("prenom-client");
if (prenomClient !== null) {
  let utilisateur = localStorage.getItem("utilisateur");
  // si on s'est inscrit avec un prénom, on l'affiche
  if (utilisateur !== null && utilisateur !== "") {
    prenomClient.textContent = utilisateur;
  }
  let jours = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  let mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  let aujourdhui = new Date();
  document.getElementById("date-du-jour").textContent =
    "Nous sommes " + jours[aujourdhui.getDay()] + " " + aujourdhui.getDate() + " " + mois[aujourdhui.getMonth()] +
    ". Voici vos commandes et vos commerces préférés.";
}

// ----- commerçant : accepter ou refuser les commandes -----
let listeCommandes = document.getElementById("liste-commandes");
if (listeCommandes !== null) {
  listeCommandes.addEventListener("click", function (e) {
    let bouton = e.target.closest("button");
    if (bouton === null) return;
    let ligne = bouton.closest(".ligne-action");

    // une commande acceptée ajoute son montant au chiffre d'affaires
    if (bouton.classList.contains("accepter")) {
      let ca = document.getElementById("chiffre-affaires");
      ca.textContent = prixEnTexte(texteEnPrix(ca.textContent) + Number(ligne.dataset.montant));
    } else {
      let nb = document.getElementById("nb-commandes");
      nb.textContent = Number(nb.textContent) - 1;
    }
    let attente = document.getElementById("nb-attente");
    attente.textContent = Number(attente.textContent) - 1;

    enleverLigne(ligne, function () {
      verifierVide(listeCommandes, "Toutes les commandes sont traitées ✓");
    });
  });
}

// ----- commerçant : statut du stock -----
function mettreAJourStocks() {
  let lignes = document.querySelectorAll("#tableau-stocks tr");
  let ruptures = 0;
  for (let i = 1; i < lignes.length; i++) {
    let stock = Number(lignes[i].querySelector(".champ-stock").value);
    let caseStatut = lignes[i].lastElementChild;
    if (stock === 0) {
      caseStatut.innerHTML = '<span class="etiquette rouge">Rupture</span>';
      ruptures++;
    } else if (stock < 5) {
      caseStatut.innerHTML = '<span class="etiquette orange">Stock faible</span>';
    } else {
      caseStatut.innerHTML = '<span class="etiquette verte">En stock</span>';
    }
  }
  document.getElementById("nb-rupture").textContent = ruptures;
}

let tableauStocks = document.getElementById("tableau-stocks");
if (tableauStocks !== null) {
  mettreAJourStocks();
  // quand on change un stock, le statut change tout de suite
  tableauStocks.addEventListener("input", mettreAJourStocks);

  // bouton "+ Ajouter un produit" : affiche ou cache le formulaire
  document.getElementById("bouton-ajout-produit").addEventListener("click", function () {
    document.getElementById("form-produit").classList.toggle("cache");
  });

  // ajout d'un produit dans le tableau
  document.getElementById("form-produit").addEventListener("submit", function (e) {
    e.preventDefault();
    let nom = document.getElementById("nouveau-nom").value.trim();
    let prix = Number(document.getElementById("nouveau-prix").value.replace(",", "."));
    let stock = Number(document.getElementById("nouveau-stock").value);
    if (nom === "" || isNaN(prix) || prix <= 0 || isNaN(stock)) {
      alert("Remplissez le nom, un prix et un stock valides.");
      return;
    }
    let ligne = document.createElement("tr");
    ligne.innerHTML = '<td><img src="images/cat-boulangerie.jpg" alt="">' + nom + '</td>' +
      '<td>' + prixEnTexte(prix) + '</td>' +
      '<td><input class="champ-stock" type="number" value="' + stock + '" min="0"></td><td></td>';
    tableauStocks.tBodies[0].appendChild(ligne);
    mettreAJourStocks();
    this.reset();
    this.classList.add("cache");
  });
}

// ----- livreur : accepter une livraison, puis la marquer livrée -----
let listeLivraisons = document.getElementById("liste-livraisons");
if (listeLivraisons !== null) {
  let zoneEnCours = document.getElementById("livraison-en-cours");

  listeLivraisons.addEventListener("click", function (e) {
    let bouton = e.target.closest("button");
    if (bouton === null) return;
    let ligne = bouton.closest(".ligne-action");

    if (bouton.classList.contains("accepter")) {
      // une seule livraison à la fois
      if (document.getElementById("nb-en-cours").textContent === "1") {
        alert("Terminez d'abord la livraison en cours.");
        return;
      }
      let numero = ligne.querySelector(".icone-ronde").textContent;
      let adresse = ligne.querySelector("b").textContent;
      let infos = ligne.querySelector("small").textContent;
      zoneEnCours.innerHTML = '<div class="livraison-active"><b>' + numero + ' · ' + adresse + '</b>' +
        '<small>' + infos + '</small>' +
        '<button class="bouton-plein" id="bouton-livree">Marquer comme livrée ✓</button></div>';
      document.getElementById("nb-en-cours").textContent = "1";
    }
    enleverLigne(ligne, function () {
      verifierVide(listeLivraisons, "Plus de livraison disponible pour le moment.");
    });
  });

  // bouton "Marquer comme livrée"
  zoneEnCours.addEventListener("click", function (e) {
    if (e.target.id !== "bouton-livree") return;
    let adresse = zoneEnCours.querySelector("b").textContent.split(" · ")[1];
    let heure = zoneEnCours.querySelector("small").textContent.split(" · ")[1];

    // compteurs : +1 livraison et +4 € de gains
    let nb = document.getElementById("nb-livraisons");
    nb.textContent = Number(nb.textContent) + 1;
    let gains = document.getElementById("gains");
    gains.textContent = prixEnTexte(texteEnPrix(gains.textContent) + 4);
    document.getElementById("nb-en-cours").textContent = "0";

    // on ajoute la livraison en haut de l'historique
    let aujourdhui = new Date();
    let date = String(aujourdhui.getDate()).padStart(2, "0") + "/" + String(aujourdhui.getMonth() + 1).padStart(2, "0") + "/" + String(aujourdhui.getFullYear()).slice(2);
    let ligne = document.createElement("tr");
    ligne.innerHTML = '<td>' + date + '</td><td>' + adresse + '</td><td>' + heure + '</td><td><span class="etiquette verte">Livrée</span></td>';
    let premiereLigne = document.getElementById("historique-livraisons").rows[1];
    premiereLigne.parentNode.insertBefore(ligne, premiereLigne);

    zoneEnCours.innerHTML = '<p class="vide-texte">Livraison terminée ✓ Acceptez une nouvelle livraison.</p>';
  });
}

// ----- admin : valider ou rejeter un commerce -----
let listeCommercesAttente = document.getElementById("liste-commerces-attente");
if (listeCommercesAttente !== null) {
  listeCommercesAttente.addEventListener("click", function (e) {
    let bouton = e.target.closest("button");
    if (bouton === null) return;
    let ligne = bouton.closest(".ligne-action");
    let nom = ligne.querySelector("b").textContent;

    // un commerce validé est ajouté dans le tableau des comptes
    if (bouton.classList.contains("accepter")) {
      let nouvelleLigne = document.createElement("tr");
      nouvelleLigne.innerHTML = '<td>' + nom + '</td><td><span class="etiquette marron">Commerçant</span></td>' +
        '<td><span class="etiquette verte">Actif</span></td><td><button class="petit-bouton">Suspendre</button></td>';
      document.getElementById("tableau-comptes").tBodies[0].appendChild(nouvelleLigne);
    }
    let compteur = document.getElementById("nb-commerces-attente");
    compteur.textContent = Number(compteur.textContent) - 1;

    enleverLigne(ligne, function () {
      verifierVide(listeCommercesAttente, "Aucun commerce en attente ✓");
    });
  });

  // ----- admin : suspendre ou réactiver un compte -----
  document.getElementById("tableau-comptes").addEventListener("click", function (e) {
    if (!e.target.classList.contains("petit-bouton")) return;
    let caseStatut = e.target.closest("tr").children[2];
    if (e.target.textContent === "Suspendre") {
      caseStatut.innerHTML = '<span class="etiquette grise">Suspendu</span>';
      e.target.textContent = "Réactiver";
    } else {
      caseStatut.innerHTML = '<span class="etiquette verte">Actif</span>';
      e.target.textContent = "Suspendre";
    }
  });

  // ----- admin : avis signalés -----
  let listeAvis = document.getElementById("liste-avis");
  listeAvis.addEventListener("click", function (e) {
    let bouton = e.target.closest("button");
    if (bouton === null) return;
    let compteur = document.getElementById("nb-avis");
    compteur.textContent = Number(compteur.textContent) - 1;
    enleverLigne(bouton.closest(".avis-signale"), function () {
      verifierVide(listeAvis, "Aucun avis signalé ✓");
    });
  });
}
