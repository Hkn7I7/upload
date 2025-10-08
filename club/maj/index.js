"use strict";

// -----------------------------------------------------------------------------------
// Import des fonctions nécessaires
// -----------------------------------------------------------------------------------

import {appelAjax} from "/composant/fonction/ajax.js";
import {confirmer} from '/composant/fonction/afficher.js';
import {creerBoutonSuppression, enleverAccent} from "/composant/fonction/formulaire.js";
import {getTd, getTr} from "/composant/fonction/trtd.js";

// -----------------------------------------------------------------------------------
// Déclaration des variables globales
// -----------------------------------------------------------------------------------

/* global lesClubs */

const lesLignes = document.getElementById('lesLignes');

// -----------------------------------------------------------------------------------
// Procédures évènementielles
// -----------------------------------------------------------------------------------


// -----------------------------------------------------------------------------------
// Fonctions de traitement
// -----------------------------------------------------------------------------------

/**
 * Demande de suppression
 * @param id
 */
function supprimer(id) {


}

/**
 * Demande de modification de la valeur de la colonne nom
 * @param {HTMLInputElement} input
 * @param {number} id
 */
function modifierNom(input, id) {

}


/**
 * Crée la colonne des actions : bouton supprimer
 * @param id
 * @returns {HTMLTableCellElement}
 */
function creerColonneAction(id) {

}


/**
 * Crée la colonne du nom
 * @param id
 * @param nom
 * @returns {HTMLTableCellElement}
 */
function creerColonneNom(id, nom) {

}


/**
 * Crée une ligne du tableau des clubs
 * @param club
 * @returns {HTMLTableRowElement}
 */
function creerLigneClub(club) {


    // Création de la ligne (nécessaire pour la référence circulaire)


    // Création des colonnes


    // Ajout des cellules à la ligne

}

// -----------------------------------------------------------------------------------
// Programme principal
// -----------------------------------------------------------------------------------



