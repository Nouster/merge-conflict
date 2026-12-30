---
mot: "COMMENTS"
titre: "Commentaires"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Un bon nom remplace souvent un commentaire."
    reponse: vrai
    explication: "Il explique le code."
    phrase: "Expliquer le pourquoi."
  - affirmation: "Plus il y a de commentaires, meilleur est le code."
    reponse: faux
    explication: "Ils peuvent mentir."
    phrase: "Commenter ce que le code dit déjà."
---

## Définition

Les **commentaires** expliquent le **pourquoi** ; utilisés pour excuser un code obscur, ils signalent un smell.

## Analogie

Un post-it sur une machine mal étiquetée.

## En Java

```java
class Retry {
    // Le fournisseur coupe après 2 s : on réessaie une fois (pourquoi)
    int attempts = 2;
}
```

## Pièges courants

- Commenter ce que le code dit déjà.
- Laisser un commentaire périmé.

## À retenir

- Expliquer le pourquoi.
- Renommer avant de commenter.
