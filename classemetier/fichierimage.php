<?php

class FichierImage
{
    /**
     * Configuration des fichiers pdf
     */


    private const DIR = RACINE . self::CONFIG['repertoire'];

    // ------------------------------------------------------------------------------------------------
    // Méthodes concernant les opérations de consultation
    // ------------------------------------------------------------------------------------------------

    /**
     * Renvoie les paramètres de configuration des fichiers image
     * @return array<string, mixed>
     */
    public static function getConfig(): array
    {
        return self::CONFIG;
    }

    /**
     * Retourne tous les fichiers image contenus dans le répertoire de stockage
     * @return array
     */
    public static function getAll(): array
    {

    }

    /**
     * Ajoute un fichier PDF
     * @param InputFile $file
     * @return array
     */
    public static function ajouter(InputFileImg $file): array
    {

    }

    /**
     * Supprime un fichier PDF
     * @param string $nomFichier
     * @return array
     */
    public static function supprimer(string $nomFichier): array
    {


    }
}

