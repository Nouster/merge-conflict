---
mot: "SPLIT"
titre: "Découper"
niveau: 2
voir_aussi: ["PARAMETER", "REPLACE", "STRANGLER"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "`split` de `String` interprète son argument comme une regex."
    reponse: vrai
    explication: "Attention au point."
    phrase: "Une chose par partie."
  - affirmation: "`split(\".\")` découpe sur le point."
    reponse: faux
    explication: "Il faut l'échapper."
    phrase: "Découper sans responsabilité claire."
---

## Définition

**Découper** une grosse chose en parties plus **cohérentes**.

## Analogie

Ranger un sac en poches.

## En Java

```java
class Csv {
    String[] cells(String line) { return line.split(","); }   // découpe
}
```

## Pièges courants

- Découper sans responsabilité claire.
- Oublier les séparateurs spéciaux.

## À retenir

- Une chose par partie.
- `String.split` prend une regex.
