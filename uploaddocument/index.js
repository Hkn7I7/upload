"use strict";

// -----------------------------------------------------------------------------------
// Import des fonctions nécessaires
// -----------------------------------------------------------------------------------

import {appelAjax} from "/composant/fonction/ajax.js";
import {configurerFormulaire, effacerLesErreurs, fichierValide, creerBoutonSuppression } from "/composant/fonction/formulaire.js";
import {afficherSousLeChamp, confirmer} from "/composant/fonction/afficher";

// -----------------------------------------------------------------------------------
// Déclaration des variables globales
// -----------------------------------------------------------------------------------

/* global lesParametres, lesFichiers */

let leFichier = null; // contient le fichier uploadé pour l'ajout

const fichier = document.getElementById('fichier');
const nomFichier = document.getElementById('nomFichier');
const btnFichier = document.getElementById('btnFichier');
const btnAjouter = document.getElementById('btnAjouter');
const lesLignes = document.getElementById('lesLignes');

// -----------------------------------------------------------------------------------
// Procédures évènementielles
// -----------------------------------------------------------------------------------

// Déclencher le clic sur le champ de type file lors d'un clic sur le bouton btnFichier


// ajout du glisser déposer sur le champ nomFichier


// Lancer la fonction controlerFichier si un fichier a été sélectionné dans l'explorateur


// Lancer la demande d'ajout


// -----------------------------------------------------------------------------------
// Fonctions de traitement
// -----------------------------------------------------------------------------------

/**
 * Contrôle le document sélectionné au niveau de son extension et de sa taille
 * Affiche le nom du fichier dans la balise 'nomFichier' ou un message d'erreur sous le champ fichier
 * Renseigne la variable globale leFichier
 * @param file Objet file téléversé
 */
function controlerFichier(file) {

}

/**
 * Affichage des fichiers du répertoire
 */
function afficher(data) {
    lesLignes.innerHTML = '';

}


/**
 * Demande l'ajout d'un fichier
 * En cas de succès la réponse contient la liste des fichiers du répertoire
 */
function ajouter() {
    effacerLesErreurs();
    // transfert du fichier vers le serveur dans le répertoire sélectionné


}

/**
 * Lance la suppression côté serveur
 * @param {string} nomFichier  nom du fichier à supprimer
 */
function supprimer(nomFichier) {
    effacerLesErreurs();

}

// -----------------------------------------------------------------------------------
// Programme principal
// -----------------------------------------------------------------------------------

// Contrôle des données
configurerFormulaire();

// initialisation des données sur l'interface
fichier.accept = lesParametres.accept;

let label = document.querySelector(`label[for="nomFichier"]`);
label.innerText = lesParametres.label;

afficher(lesFichiers);