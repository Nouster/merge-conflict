---
mot: CLOUD
titre: "Cloud"
niveau: 1
voir_aussi: [DATA, BACKUP, ACCOUNT]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "Avec le cloud, le prestataire règle tous vos droits d'accès."
    reponse: faux
    explication: "Le partage et les comptes restent à votre charge."
    phrase: "Dans le cloud, vos droits d'accès restent votre responsabilité."
  - affirmation: "Une synchronisation n'est pas une sauvegarde."
    reponse: vrai
    explication: "L'effacement ou le chiffrement malveillant se propage."
    phrase: "Un fichier supprimé peut aussi disparaître partout par synchronisation."
---

## Définition

Le **cloud** désigne des **serveurs d'un prestataire utilisés à distance** pour stocker des fichiers ou faire tourner des applications. La sécurité est partagée : le prestataire protège ses machines, vous protégez vos accès et vos réglages.

## Analogie

Un garde-meuble : le bâtiment est surveillé, mais c'est à vous de fermer votre box.

## En pratique

```http
GET /documents/rapport.pdf HTTP/1.1
Host: stockage.exemple.com
Authorization: Bearer jeton-personnel
```

## Pièges courants

- Créer un lien de partage public pour un document confidentiel.
- Croire qu'une synchronisation remplace une sauvegarde.

## À retenir

- Dans le cloud, vos droits d'accès restent votre responsabilité.
- Un fichier supprimé peut aussi disparaître partout par synchronisation.
