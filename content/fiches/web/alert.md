---
mot: ALERT
titre: ALERT
niveau: 1
voir_aussi: [PROMPT, FORM]
docs:
  - titre: "MDN – Window.alert()"
    url: https://developer.mozilla.org/en-US/docs/Web/API/Window/alert
defis:
  - affirmation: "alert() affiche un message et bloque le script jusqu'à OK."
    reponse: vrai
    explication: "Le navigateur suspend l'exécution jusqu'au clic sur OK."
    phrase: "alert() affiche un message et bloque le script jusqu'à OK."
  - affirmation: "alert() renvoie le texte tapé par l'utilisateur."
    reponse: faux
    explication: "C'est prompt() qui renvoie une saisie ; alert() ne renvoie rien d'utile."
    phrase: "Utiliser alert() pour afficher une info courante : elle bloque la page, un élément HTML est préférable."
---

## Définition

**alert()** affiche une boîte de dialogue avec un message et un bouton OK. Elle bloque le script tant qu'elle est ouverte, et ne renvoie aucune saisie.

## Analogie

Un panneau « Attention » au milieu du couloir : on ne passe pas avant de l'avoir lu.

## En pratique

```javascript
window.alert('Fiche enregistrée !');
console.log('Ce message attend que tu cliques sur OK.');
```

## Pièges courants

- Utiliser alert() pour afficher une info courante : elle bloque la page, un élément HTML est préférable.
- Oublier que la boîte bloque tout : le reste du script attend le clic sur OK.

## À retenir

- alert() affiche un message et bloque le script jusqu'à OK.
- alert() ne renvoie aucune saisie, contrairement à prompt().
