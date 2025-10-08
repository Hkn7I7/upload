"use strict";

// -----------------------------------------------------------------------------------
// Import des fonctions nécessaires
// -----------------------------------------------------------------------------------

import {appelAjax} from "/composant/fonction/ajax.js";
import {afficherToast, confirmer} from '/composant/fonction/afficher.js';
import {fichierValide, effacerLesErreurs, creerBoutonRemplacer, creerBoutonSuppression } from "/composant/fonction/formulaire.js";
import {getTd, getTr} from "/composant/fonction/trtd.js";

// -----------------------------------------------------------------------------------
// Déclaration des variables globales
// -----------------------------------------------------------------------------------

/* global lesDocuments, lesParametres */

// conserver le nom du fichier à remplacer
let nomFichier;

const lesLignes = document.getElementById('lesLignes');
const fichier = document.getElementById('fichier');
fichier.accept = lesParametres.accept;

// -----------------------------------------------------------------------------------
// Procédures évènementielles
// -----------------------------------------------------------------------------------

// sur la sélection d'un fichier
fichier.onchange = () => {

};

// -----------------------------------------------------------------------------------
// Fonctions de traitement
// -----------------------------------------------------------------------------------

/**
 * Demande de suppression
 * @param {int} id id de l'enregistrement
 */
function supprimer(id) {

}

/**
 * Remplace le fichier sur le serveur
 * @param file
 */
function remplacer(file) {

}

/**
 * Demande de modification de la valeur de la colonne titre
 * @param {object} input balise input
 * @param {int} id identifiant du document à modifier
 */
function modifierTitre(input, id) {

}

/**
 * Crée la colonne des actions
 * @param {number} id
 * @param {string} fichierNom
 * @returns {HTMLTableCellElement}
 */
function creerColonneAction(id, fichierNom) {

}

/**
 * Crée la colonne du titre
 * @param {number} id
 * @param {string} titre
 * @returns {HTMLTableCellElement}
 */
function creerColonneTitre(id, titre) {

}

/**
 * Crée une ligne de tableau représentant un document
 * @param {Object} document
 * @returns {HTMLTableRowElement}
 */
function creerLigneDocument(document) {

}


// -----------------------------------------------------------------------------------
// Programme principal
// -----------------------------------------------------------------------------------

// afficher le tableau des documents



