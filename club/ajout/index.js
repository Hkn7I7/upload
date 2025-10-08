"use strict";

// -----------------------------------------------------------------------------------
// Import des fonctions nécessaires
// -----------------------------------------------------------------------------------

import {appelAjax} from "/composant/fonction/ajax.js";
import {
    configurerFormulaire,
    filtrerLaSaisie,
    donneesValides,
    fichierValide,
    verifierDimensionsImage,
    effacerLesErreurs
} from "/composant/fonction/formulaire.js";
import {retournerVersApresConfirmation} from "/composant/fonction/afficher.js";

// -----------------------------------------------------------------------------------
// Déclaration des variables globales
// -----------------------------------------------------------------------------------

/* global lesParametres */

// récupération des éléments de l'interface
let id = document.getElementById('id');
let nom = document.getElementById('nom');

const fichier = document.getElementById('fichier');
const nomFichier = document.getElementById('nomFichier');
const cible = document.getElementById('cible');
const label = document.getElementById('label');

let btnAjouter = document.getElementById('btnAjouter');

// fichier téléversé
let leFichier = null;


// -----------------------------------------------------------------------------------
// Procédures évènementielles
// -----------------------------------------------------------------------------------

// Déclencher le clic sur le champ de type file lors d'un clic dans la zone cible

// // ajout du glisser déposer dans la zone cible

// Lancer la fonction controlerFichier si un fichier a été sélectionné dans l'explorateur
fichier.onchange = () => {
};

// demande d'ajout d'un club
btnAjouter.onclick = () => {

};

// -----------------------------------------------------------------------------------
// Fonctions de traitement
// -----------------------------------------------------------------------------------

/**
 * Contrôle le fichier sélectionné au niveau de son extension et de sa taille
 * Contrôle les dimensions de l'image si le redimensionnement n'est pas demandé
 * Affiche le nom du fichier ou un message d'erreur
 * @param file {object} fichier à ajouter
 */
function controlerFichier(file) {
    // Efface les erreurs précédentes

    // Vérification de taille et d'extension


    // si le redimensionnement n'est pas demandé, on vérifie les dimensions

}

/**
 *  Ajout  du nouveau club
 */
function ajouter() {

}

// -----------------------------------------------------------------------------------
// Programme principal
// -----------------------------------------------------------------------------------

configurerFormulaire();
filtrerLaSaisie('nom', /[0-9A-Za-zÀÁÂÃÄÅÇÈÉÊËÌÍÎÏÒÓÔÕÖÙÚÛÜÝàáâãäåçèéêëìíîïðòóôõöùúûüýÿ '-.]/);

fichier.accept = lesParametres.accept;
label.innerText = lesParametres.label;

// initialisation code
id.value = '080';
