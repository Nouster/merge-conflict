---
mot: "TRUE"
titre: "TRUE"
niveau: 1
voir_aussi: ["NULL", NAN]
docs:
  - titre: "MDN – Glossaire : Boolean"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Boolean
defis:
  - affirmation: "Une chaîne non vide, même 'false', est considérée comme vraie."
    reponse: vrai
    explication: "Une chaîne non vide est truthy en JavaScript ; ce n'est pas un booléen."
    phrase: "Une chaîne non vide, même 'false', est considérée comme vraie."
  - affirmation: "True avec une majuscule est la forme correcte en JavaScript."
    reponse: faux
    explication: "JavaScript attend true en minuscules ; True provoque une erreur."
    phrase: "Écrire True avec une majuscule : JavaScript et JSON attendent true en minuscules."
---

## Définition

**true** est la valeur booléenne « vrai » ; avec false, c'est l'une des deux seules valeurs booléennes. Elle s'écrit en minuscules, sans guillemets.

## Analogie

Un interrupteur allumé : la condition passe, et le message s'affiche.

## En pratique

```javascript
const connecte = true;
if (connecte) {
  console.log('Bienvenue');
}
```

## Pièges courants

- Écrire True avec une majuscule : JavaScript et JSON attendent true en minuscules.
- Mettre true entre guillemets : on obtient une chaîne, qui est toujours considérée comme vraie.

## À retenir

- true est un booléen, écrit en minuscules, sans guillemets.
- Une chaîne non vide, même 'false', est considérée comme vraie.
