---
mot: BUILDER
titre: Builder (idiome Java)
niveau: 2
voir_aussi: [MONTEUR, CHAINAGE, OPTIONNEL]
docs:
  - titre: Refactoring.Guru – Monteur
    url: https://refactoring.guru/fr/design-patterns/builder
defis:
  - affirmation: "Avec le Builder, l'objet construit doit rester modifiable."
    reponse: faux
    explication: "Au contraire : le Builder permet de le rendre immuable."
    phrase: "Le Builder permet d'obtenir un objet immuable."
  - affirmation: "Le Builder évite un constructeur à dix paramètres."
    reponse: vrai
    explication: "On ne donne que ceux qu'on veut, par leur nom."
    phrase: "Le Builder évite un constructeur à dix paramètres."
---

## Définition

Le **Builder** est la forme Java courante du **Monteur** : une **classe imbriquée** à qui l'on donne les paramètres un par un, par leur nom, puis `build()` crée l'objet. L'idiome a été popularisé par le livre *Effective Java*.

## Analogie

Commander un sandwich au comptoir : « pain complet, poulet, sans oignon », puis « c'est bon ».

## En Java

```java
class Pizza {
    private final int taille;
    private final boolean fromage;
    private Pizza(Builder b) { taille = b.taille; fromage = b.fromage; }

    static class Builder {
        private int taille = 30;          // valeur par défaut
        private boolean fromage;
        Builder taille(int t) { taille = t; return this; }
        Builder fromage() { fromage = true; return this; }
        Pizza build() { return new Pizza(this); }
    }
}
// new Pizza.Builder().taille(40).fromage().build()
```

## Pièges courants

- Écrire un Builder pour une classe à deux champs : un constructeur suffit.
- Oublier de vérifier dans `build()` que les champs obligatoires sont remplis.

## À retenir

- Le Builder évite un constructeur à dix paramètres.
- Le Builder permet d'obtenir un objet immuable.
