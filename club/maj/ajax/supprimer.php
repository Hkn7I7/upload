<?php
// Contrôle de l'existence du paramètre attendu : id


// récupération du paramètre attendu

// vérification de l'existence du club

// suppression de l'enregistrement en base de données

// suppression du fichier image associé


$reponse = ['success' => "Le Club a été supprimé"];
echo json_encode($reponse, JSON_UNESCAPED_UNICODE);
