---
mot: HOLLYWOOD
titre: Principe d'Hollywood
niveau: 3
voir_aussi: [IOC, TEMPLATE, CALLBACK, CROCHET]
docs:
  - titre: Wikipédia – Inversion de contrôle
    url: https://fr.wikipedia.org/wiki/Inversion_de_contr%C3%B4le
defis:
  - affirmation: "Avec le principe d'Hollywood, ton code appelle le framework quand il en a besoin."
    reponse: faux
    explication: "C'est le framework qui appelle ton code."
    phrase: "Le framework appelle ton code, pas l'inverse."
  - affirmation: "La Méthode modèle applique le principe d'Hollywood."
    reponse: vrai
    explication: "La classe mère appelle les étapes de la sous-classe."
    phrase: "La Méthode modèle applique le principe d'Hollywood."
---

## Définition

Le principe d'**Hollywood** : « ne nous appelez pas, **nous vous appellerons** ». Ton code ne pilote pas : il fournit des morceaux (méthodes, écouteurs, callbacks) que le **framework appelle** au bon moment. C'est une forme d'inversion de contrôle.

## Analogie

Après un casting : on ne rappelle pas le studio tous les jours, c'est lui qui appelle si on est pris.

## En Java

```java
abstract class Jeu {
    final void jouer() {               // le « framework » mène la partie
        initialiser();
        while (!fini()) tour();
    }
    abstract void initialiser();       // il nous appellera
    abstract boolean fini();
    abstract void tour();
}
```

## Pièges courants

- Appeler soi-même les méthodes que le framework doit appeler.
- Croire qu'on contrôle l'ordre des appels : c'est le framework qui le fixe.

## À retenir

- Le framework appelle ton code, pas l'inverse.
- La Méthode modèle applique le principe d'Hollywood.
