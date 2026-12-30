---
mot: PROPERTY
titre: PROPERTY
niveau: 1
voir_aussi: [OBJECT, NESTED]
docs:
  - titre: "MDN – Glossaire : Property"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Property
defis:
  - affirmation: "Une propriété peut contenir une fonction, appelée alors méthode."
    reponse: vrai
    explication: "Exemple : un objet avec une clé dire qui vaut une fonction."
    phrase: "Une propriété peut contenir une fonction : c'est alors une méthode."
  - affirmation: "Lire une propriété absente fait planter le script."
    reponse: faux
    explication: "On obtient undefined, sans erreur."
    phrase: "Lire une propriété inexistante : on obtient undefined, sans aucune erreur."
---

## Définition

Une **propriété** est un couple nom-valeur rattaché à un objet. On la lit avec un point (ada.nom) ou avec des crochets (ada['nom']).

## Analogie

Une fiche de renseignements : chaque rubrique a un intitulé et une réponse.

## En pratique

```javascript
const ada = { nom: 'Ada', age: 36 };
console.log(ada.nom);    // 'Ada'
console.log(ada['age']); // 36
```

## Pièges courants

- Lire une propriété inexistante : on obtient undefined, sans aucune erreur.
- Confondre clé JSON et propriété JavaScript : en JSON, la clé doit être entre guillemets doubles.

## À retenir

- Une propriété se lit avec un point ou des crochets.
- Une propriété peut contenir une fonction : c'est alors une méthode.
