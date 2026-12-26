---
mot: "REUSE"
titre: "Réutiliser"
niveau: 1
voir_aussi: ["RULE", "OPEN", "YAGNI"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Réutiliser trop tôt peut lier des besoins différents."
    reponse: vrai
    explication: "L'abstraction devient fausse."
    phrase: "Réutiliser réduit la duplication."
  - affirmation: "Toute ressemblance doit être factorisée."
    reponse: faux
    explication: "Pas si les raisons de changer diffèrent."
    phrase: "Fusionner deux besoins qui se ressemblent par hasard."
---

## Définition

**Réutiliser** du code évite de **le réécrire** ; il faut que le besoin soit vraiment le même.

## Analogie

La même clé pour plusieurs vis identiques.

## En Java

```java
class Math2 {
    static int clamp(int v, int max) { return Math.min(v, max); }   // réutilisé partout
}
```

## Pièges courants

- Fusionner deux besoins qui se ressemblent par hasard.
- Copier-coller au lieu de partager.

## À retenir

- Réutiliser réduit la duplication.
- Mais crée des dépendances.
