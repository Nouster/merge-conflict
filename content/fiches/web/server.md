---
mot: SERVER
titre: Serveur
niveau: 1
voir_aussi: [CLIENT, REQUEST, HOST]
docs:
  - titre: "MDN – Glossaire : Serveur"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Server
defis:
  - affirmation: "Un serveur peut tourner sur votre propre ordinateur."
    reponse: vrai
    explication: "Un logiciel serveur peut être lancé en local, par exemple pour tester un site."
    phrase: "Croire que le serveur est toujours distant : un serveur peut tourner sur votre propre ordinateur, en local."
  - affirmation: "Un serveur est toujours une machine située dans un centre de données."
    reponse: faux
    explication: "Le mot désigne aussi le logiciel, qui peut tourner sur n'importe quelle machine."
    phrase: "Confondre serveur et machine : le même mot désigne parfois le logiciel et parfois la machine qui l'exécute."
---

## Définition

Un **serveur** est le logiciel, ou la machine, qui attend les requêtes et renvoie des réponses. Un même serveur physique peut héberger de nombreux sites grâce à l'hébergement mutualisé.

## Analogie

Le guichet d'une mairie : il reçoit les demandes et délivre les documents.

## En pratique

```bash
# Lancer un petit serveur web sur le port 8000
python3 -m http.server 8000
```

## Pièges courants

- Confondre serveur et machine : le même mot désigne parfois le logiciel et parfois la machine qui l'exécute.
- Croire que le serveur est toujours distant : un serveur peut tourner sur votre propre ordinateur, en local.

## À retenir

- Un serveur répond aux requêtes.
- Il peut tourner en local, sur votre propre ordinateur.
