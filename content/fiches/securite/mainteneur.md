---
mot: MAINTENEUR
titre: Mainteneur de paquet
niveau: 3
voir_aussi: [BACKDOOR, MFA, POSTINSTALL]
docs:
  - titre: OpenSSF – Securing Software Repositories
    url: https://repos.openssf.org/principles-for-package-repository-security
defis:
  - affirmation: "Le compte d'un mainteneur n'intéresse pas les attaquants."
    reponse: faux
    explication: "Il permet d'infecter tous les utilisateurs."
    phrase: "Un compte de mainteneur volé infecte tous les utilisateurs du paquet."
  - affirmation: "Les grands registres imposent la double authentification aux mainteneurs."
    reponse: vrai
    explication: "Pour les paquets les plus utilisés."
    phrase: "Les grands registres imposent la double authentification aux mainteneurs."
---

## Définition

Un **mainteneur** publie et entretient un paquet, souvent **bénévolement**. Son compte est une cible de choix : voler ses identifiants permet de publier une version infectée, installée aussitôt par des milliers de projets. Les registres imposent désormais la double authentification et favorisent la publication depuis l'intégration continue.

## Analogie

Le chef d'une boulangerie qui fournit toute la ville : empoisonner sa farine touche tout le monde.

## En pratique

```bash
npm profile enable-2fa auth-and-writes   # double authentification pour publier
npm owner ls mon-paquet                  # qui peut publier ce paquet ?
```

## Pièges courants

- Publier depuis un compte sans double authentification.
- Garder d'anciens mainteneurs inactifs avec les droits de publication.

## À retenir

- Un compte de mainteneur volé infecte tous les utilisateurs du paquet.
- Les grands registres imposent la double authentification aux mainteneurs.
