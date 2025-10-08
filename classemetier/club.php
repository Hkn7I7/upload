<?php
declare(strict_types=1);

/**
 * Classe Club - Gestion des clubs de sport
 * Table : id, nom, logo
 */
class Club extends Table
{
    /**
     * Configuration intégrée pour l'upload des logos.
     */


    private const DIR = RACINE . self::CONFIG['repertoire'];

    public function __construct()
    {
        parent::__construct('club');

        // Colonne id : clé primaire non auto-incrémentée (6 chiffres)


        // Colonne nom


        // Colonne logo


        // Définition des colonnes modifiables en mode colonne

    }

    // ------------------------------------------------------------------------------------------------
    // Méthodes de consultation
    // ------------------------------------------------------------------------------------------------

    /**
     * Renvoie la configuration du logo des clubs
     * @return array<string, mixed>
     */
    public static function getConfig(): array
    {
        return self::CONFIG;
    }

    /**
     * Retourne l'ensemble des clubs
     * Champs retournés : id, nom, logo, present
     * @return array
     */
    public static function getAll(): array
    {
        $sql = "select id, nom, logo from club order by nom;";
        $select = new Select();
        $lesClubs = $select->getRows($sql);

        // Ajouter l'information si le logo existe pour chaque club
        foreach ($lesClubs as &$club) {
            $club['present'] = !empty($club['logo']) && is_file(self::DIR . '/' . $club['logo']);
        }
        unset($club);

        return $lesClubs;
    }

    /**
     * Retourne les informations sur un club
     * @param string $id
     * @return array|false
     */
    public static function getById(string $id): array|false
    {
        $sql = "select id, nom, logo from club where id = :id;";
        $select = new Select();
        $club = $select->getRow($sql, ['id' => $id]);

        if ($club) {
            $club['present'] = !empty($club['logo']) && is_file(self::DIR . '/' . $club['logo']);
        }

        return $club;
    }

    // ------------------------------------------------------------------------------------------------
    // Méthodes de mise à jour
    // ------------------------------------------------------------------------------------------------

    /**
     * Supprime le fichier logo associé au club
     * @param string $fichier
     * @return void
     */
    public static function supprimerFichier(string $fichier): void
    {
        $chemin = self::DIR . '/' . $fichier;
        if (is_file($chemin)) {
            unlink($chemin);
        }
    }

    /**
     * Supprime un enregistrement de la table club
     * @param string $id
     * @return void
     */
    public static function supprimer(string $id): void
    {
        $db = Database::getInstance();
        $sql = "delete from club where id = :id;";
        $cmd = $db->prepare($sql);
        $cmd->bindValue('id', $id);
        $cmd->execute();
        if ($cmd->rowCount() === 0) {
            Erreur::envoyerReponse("Le club $id n'existe pas", 'global');
        }
    }

    /**
     * Met à jour le logo d'un club
     * @param string $id
     * @param string $logo
     * @return void
     */
    public static function majLogo(string $id, string $logo): void
    {

    }
}
