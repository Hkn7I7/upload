<?php

class FichierPDF
{
    /**
     * Configuration des fichiers pdf
     */
    private const CONFIG = [
        'repertoire' => '/data/pdf',
        'extensions' => ['pdf'],
        'types' => ["application/pdf"],
        'maxSize' => 512 * 1024, // 512 Ko
        'require' => true,
        'rename' => false,
        'sansAccent' => true,
        'accept' => '.pdf',
        'label' => 'Fichier PDF à téléverser (512 Ko max)',
    ];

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
     * Retourne tous les fichiers PDF contenus dans le répertoire de stockage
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
    public static function ajouter(InputFile $file): array
    {

    }



    /**
     * Supprime un fichier PDF
     * @param string $nomFichier
     * @return array
     */
    public static function supprimer(string $nomFichier): array
    {


        // vérification du nom de fichier (évite les attaques par traversée de répertoire)


        // vérification de l'extension


        // vérification de l'existence du fichier


        // vérification des droits en écriture

        // tentative de suppression

        // tout est OK
    }

}