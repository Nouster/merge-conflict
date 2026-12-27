---
mot: DEEPCOPY
titre: "Copie profonde"
niveau: 3
voir_aussi: [SHALLOW, CLONE]
docs:
  - titre: "The Java Tutorials – What Is an Object?"
    url: https://docs.oracle.com/javase/tutorial/java/concepts/object.html
defis:
  - affirmation: "Après une copie profonde, modifier la copie ne change pas l'original."
    reponse: vrai
    explication: "C'est le but."
    phrase: "Aucun objet mutable partagé."
  - affirmation: "La copie profonde partage les listes."
    reponse: faux
    explication: "Elle les duplique."
    phrase: "Copier seulement le premier niveau en croyant tout copier."
---

## Définition

La copie profonde **duplique tout le graphe d'objets**, sans partage.

## Analogie

Construire une réplique complète d'une maison, meubles compris.

## En Java

```java
class Boite { java.util.List<String> t; Boite(Boite o) { t = new java.util.ArrayList<>(o.t); } }
```

## Pièges courants

- Copier seulement le premier niveau en croyant tout copier.
- Oublier les cycles de références.

## À retenir

- Aucun objet mutable partagé.
- Les immuables peuvent se partager.
