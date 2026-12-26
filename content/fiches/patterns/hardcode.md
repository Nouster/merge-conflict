---
mot: "HARDCODE"
titre: "Codage en dur"
niveau: 3
voir_aussi: ["DATACLASS", "KATA", "SEAM"]
docs:
  - titre: "Refactoring.Guru – Les patrons de conception"
    url: https://refactoring.guru/fr/design-patterns
defis:
  - affirmation: "Une valeur en dur oblige à recompiler pour changer."
    reponse: vrai
    explication: "Moins souple."
    phrase: "Configuration."
  - affirmation: "Tout ce qui est en dur est plus sûr."
    reponse: faux
    explication: "Non."
    phrase: "Écrire des secrets."
---

## Définition

**Coder en dur** fige une **valeur** dans le code.

## Analogie

Peindre le numéro sur le mur.

## En Java

```java
class Cfg2 { String url = System.getenv().getOrDefault("URL", "http://localhost"); }
```

## Pièges courants

- Écrire des secrets.
- Des chemins absolus.

## À retenir

- Configuration.
- Externaliser.
