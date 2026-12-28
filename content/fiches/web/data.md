---
mot: DATA
titre: "Données (data)"
niveau: 1
voir_aussi: [SSE, STREAMING, JSON]
docs:
  - titre: "MDN – JSON"
    url: https://developer.mozilla.org/en-US/docs/Glossary/JSON
defis:
  - affirmation: "Des données reçues d'un client sont fiables par défaut."
    reponse: faux
    explication: "Il faut les vérifier côté serveur."
    phrase: "Faire confiance aux données reçues sans les vérifier."
  - affirmation: "Un même contenu peut s'écrire en JSON ou en XML."
    reponse: vrai
    explication: "Le format change, pas les données."
    phrase: "Le format change, les données restent."
---

## Définition

Les **données** (data) sont des **informations brutes** qu'un programme lit, traite, stocke ou transmet : textes, nombres, images. Un format comme **JSON** sert souvent à les échanger.

## Analogie

Les ingrédients d'une recette : rien n'est encore cuisiné.

## En pratique

```javascript
const data = { equipe: "Lyon", points: 3 };
const texte = JSON.stringify(data);   // prêt à être envoyé
console.log(JSON.parse(texte).points); // 3
```

## Pièges courants

- Faire confiance aux données reçues sans les vérifier.
- Confondre les données et leur affichage.

## À retenir

- Le format change, les données restent.
- JSON est le format d'échange le plus courant du web.
