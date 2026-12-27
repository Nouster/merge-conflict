---
mot: CRASH
titre: Crash (plantage)
niveau: 1
voir_aussi: [ERROR, DOWNTIME]
docs:
  - titre: MDN – throw
    url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw
defis:
  - affirmation: "Une erreur non attrapée interrompt le script en cours."
    reponse: vrai
    explication: "Les lignes qui suivent l'erreur ne sont alors plus exécutées."
    phrase: "Une erreur non attrapée interrompt le script en cours."
  - affirmation: "Un crash de script ferme forcément tout le navigateur."
    reponse: faux
    explication: "Les navigateurs isolent souvent les onglets, et seul le script s'arrête."
    phrase: "Ne pas traiter une erreur prévisible : le script s'arrête au premier imprévu."
---

## Définition

Un **crash** est l'arrêt brutal d'un programme, qui s'interrompt sans finir son travail. En JavaScript, une erreur non attrapée arrête le script en cours ; le navigateur, lui, reste souvent ouvert.

## Analogie

Un ascenseur qui s'arrête entre deux étages : les gens sont bloqués, sans préavis.

## En pratique

```javascript
function calculer() {
  throw new Error("Donnée manquante");
}
calculer(); // le reste du script ne s'exécute plus
```

## Pièges courants

- Croire qu'un script arrêté par une erreur a fini son travail : les lignes suivantes ne sont jamais lancées.
- Ne pas traiter une erreur prévisible : le script s'arrête au premier imprévu.

## À retenir

- Une erreur non attrapée interrompt le script en cours.
- Le navigateur reste souvent ouvert, seul le script est arrêté.
