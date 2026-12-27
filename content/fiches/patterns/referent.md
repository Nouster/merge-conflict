---
mot: "REFERENT"
titre: "Référent"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Une référence faible n'empêche pas la collecte du référent."
    reponse: vrai
    explication: "`get` peut valoir `null`."
    phrase: "`get` peut renvoyer `null`."
  - affirmation: "Une référence faible garde son référent vivant."
    reponse: faux
    explication: "Elle ne le retient pas."
    phrase: "Supposer le référent toujours présent."
---

## Définition

Le **référent** est l'**objet visé** par une référence, surtout faible ou fantôme.

## Analogie

La personne au bout d'un numéro.

## En Java

```java
class Weak {
    java.lang.ref.WeakReference<StringBuilder> ref = new java.lang.ref.WeakReference<>(new StringBuilder());
    Object get() { return ref.get(); }   // le référent, ou null
}
```

## Pièges courants

- Supposer le référent toujours présent.
- Garder une référence forte sans le vouloir.

## À retenir

- `get` peut renvoyer `null`.
- Faible : collectable.
