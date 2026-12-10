---
mot: ACCEPTER
titre: Accepter (Visiteur)
niveau: 3
voir_aussi: [VISITEUR, DISPATCH, COMPOSITE]
docs:
  - titre: Refactoring.Guru – Visiteur
    url: https://refactoring.guru/fr/design-patterns/visitor
defis:
  - affirmation: "La méthode `accepter` contient le traitement de l'élément."
    reponse: faux
    explication: "Elle se contente de renvoyer vers le visiteur."
    phrase: "`accepter` se contente d'appeler `visiteur.visiter(this)`."
  - affirmation: "Ajouter une opération avec un Visiteur ne modifie pas les éléments."
    reponse: vrai
    explication: "On écrit un nouveau visiteur."
    phrase: "Ajouter une opération ne modifie pas les éléments."
---

## Définition

Dans le Visiteur, chaque élément expose une méthode **`accepter(visiteur)`** qui ne fait qu'**une chose** : appeler `visiteur.visiter(this)`. Les traitements vivent dans les visiteurs ; on ajoute une opération **sans toucher** aux éléments.

## Analogie

Ouvrir la porte à un inspecteur : tu le laisses entrer, c'est lui qui fait l'inspection.

## En Java

```java
interface Visiteur<R> { R visiterFichier(Fichier f); R visiterDossier(Dossier d); }

interface Element { <R> R accepter(Visiteur<R> v); }

record Fichier(long taille) implements Element {
    public <R> R accepter(Visiteur<R> v) { return v.visiterFichier(this); }   // renvoie au visiteur, rien de plus
}
record Dossier(java.util.List<Element> enfants) implements Element {
    public <R> R accepter(Visiteur<R> v) { return v.visiterDossier(this); }
}
```

## Pièges courants

- Mettre de la logique dans `accepter` : elle doit seulement renvoyer vers le visiteur.
- Utiliser un Visiteur quand on ajoute souvent de nouveaux types d'éléments : chaque ajout modifie tous les visiteurs.

## À retenir

- `accepter` se contente d'appeler `visiteur.visiter(this)`.
- Ajouter une opération ne modifie pas les éléments.
