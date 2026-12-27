---
mot: ASSOCIATION
titre: Association
niveau: 2
voir_aussi: [AGREGATION, COMPOSITION, COUPLAGE, ATTRIBUTE]
docs:
  - titre: Wikipédia – Association (UML)
    url: https://en.wikipedia.org/wiki/Association_(object-oriented_programming)
defis:
  - affirmation: "Une association implique que la classe cible soit détruite avec la classe source."
    reponse: faux
    explication: "C'est la composition : l'association simple n'implique aucun cycle de vie commun."
    phrase: "Ne pas distinguer le sens : la flèche indique qui connaît qui."
  - affirmation: "En Java, une association se traduit souvent par un attribut qui référence l'autre objet."
    reponse: vrai
    explication: "Elle peut aussi être passée en paramètre d'une méthode."
    phrase: "Lien simple entre deux classes."
---

## Définition

Une **association** est un **lien entre deux classes** : des objets de l'une connaissent ou utilisent des objets de l'autre. C'est le lien le plus **faible** : ni « tout », ni « partie ». L'**agrégation** et la **composition** en sont des cas plus précis.

## Analogie

Un client et son conseiller : ils se connaissent, mais aucun n'appartient à l'autre.

## En Java

```java
class Conseiller {
    String nom;
}

class Client {
    private Conseiller conseiller;      // le client connaît son conseiller

    void setConseiller(Conseiller c) { this.conseiller = c; }
}
```

## Pièges courants

- Ne pas distinguer le sens : la flèche indique qui connaît qui.
- Créer des liens dans les deux sens sans nécessité : le couplage augmente.

## À retenir

- Lien simple entre deux classes.
- Agrégation et composition précisent le lien.
