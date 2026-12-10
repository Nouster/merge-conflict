---
mot: FORALL
titre: "@ForAll (jqwik)"
niveau: 3
voir_aussi: [JQWIK, PROPERTY, ALEATOIRE]
docs:
  - titre: jqwik – User Guide
    url: https://jqwik.net/docs/current/user-guide.html
defis:
  - affirmation: "`@ForAll` teste toutes les valeurs possibles d'un `int`."
    reponse: faux
    explication: "Il en tire un échantillon (1 000 essais par défaut)."
    phrase: "`@ForAll` tire un échantillon de valeurs, pas toutes."
  - affirmation: "On peut restreindre les valeurs générées avec des annotations comme `@Positive`."
    reponse: vrai
    explication: "Pour rester dans le domaine utile."
    phrase: "On restreint les valeurs générées avec des annotations."
---

## Définition

`@ForAll` est l'annotation de **jqwik** qui demande de **générer** des valeurs pour un paramètre de propriété : jqwik lance la propriété avec des centaines de combinaisons tirées au hasard (1 000 par défaut), en privilégiant les cas limites.

## Analogie

Un sondage : on n'interroge pas tout le monde, mais un large échantillon, en pensant aux profils extrêmes.

## En pratique

```bash
# Propriété jqwik (Java) :
#   @Property
#   boolean additionCommutative(@ForAll int a, @ForAll int b) {
#       return a + b == b + a;
#   }
mvn test -Dtest=CalculProperties
```

## Pièges courants

- Croire que `@ForAll` teste toutes les valeurs : c'est un échantillon.
- Laisser générer des valeurs hors du domaine utile au lieu de les restreindre.

## À retenir

- `@ForAll` tire un échantillon de valeurs, pas toutes.
- On restreint les valeurs générées avec des annotations.
