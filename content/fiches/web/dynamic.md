---
mot: DYNAMIC
titre: Dynamique
niveau: 1
voir_aussi: [STATIC, CACHE, SITE]
docs:
  - titre: "MDN – Glossaire : Serveur"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Server
defis:
  - affirmation: "Le même URL peut renvoyer des pages différentes selon l'utilisateur."
    reponse: vrai
    explication: "Le serveur génère la page en fonction du contexte, comme le cookie de session."
    phrase: "Oublier que le cache peut garder une version périmée d'une page personnalisée."
  - affirmation: "Une page dynamique est forcément plus lente qu'un fichier statique."
    reponse: faux
    explication: "Une réponse mise en cache peut être servie aussi vite qu'un fichier statique."
    phrase: "Croire qu'une page dynamique est toujours lente : un cache bien réglé peut la servir aussi vite qu'un fichier statique."
---

## Définition

Un contenu **dynamique** est généré par le serveur à **chaque requête**, selon le contexte : utilisateur connecté, langue, panier. Deux visites à la même URL peuvent donner deux pages différentes.

## Analogie

Un plat cuisiné à la commande, par opposition à un plat déjà préparé dans la vitrine.

## En pratique

```http
GET /profil HTTP/1.1
Cookie: session=abc123
```

## Pièges courants

- Croire qu'une page dynamique est toujours lente : un cache bien réglé peut la servir aussi vite qu'un fichier statique.
- Oublier que le cache peut garder une version périmée d'une page personnalisée.

## À retenir

- Dynamique = générée à la demande.
- Le même URL peut donner des pages différentes.
