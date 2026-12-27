---
mot: STATIC
titre: Statique
niveau: 1
voir_aussi: [DYNAMIC, SITE, SERVER]
docs:
  - titre: "MDN – Glossaire : Serveur web"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Web_server
defis:
  - affirmation: "Un site statique peut utiliser du JavaScript exécuté par le navigateur."
    reponse: vrai
    explication: "Le statique concerne le contenu servi par le serveur, pas le code exécuté côté client."
    phrase: "Croire que statique veut dire sans JavaScript : un site statique peut utiliser du JavaScript côté navigateur."
  - affirmation: "Un fichier statique ne peut jamais être modifié."
    reponse: faux
    explication: "Un fichier statique peut être remplacé ; il est simplement servi tel quel."
    phrase: "Confondre statique et figé dans le temps : un fichier statique peut être modifié, il est simplement servi tel quel."
---

## Définition

Un contenu **statique** est un fichier servi tel quel, identique pour chaque visiteur (HTML, CSS, images). Un site statique n'exécute aucun code côté serveur pour produire la page.

## Analogie

Une affiche imprimée : tous les passants voient la même chose.

## En pratique

```text
GET /accueil.html → renvoie le fichier tel quel
GET /accueil.html → même fichier pour tout le monde
```

## Pièges courants

- Croire que statique veut dire sans JavaScript : un site statique peut utiliser du JavaScript côté navigateur.
- Confondre statique et figé dans le temps : un fichier statique peut être modifié, il est simplement servi tel quel.

## À retenir

- Statique = fichier servi tel quel.
- Le JavaScript exécuté par le navigateur reste possible.
