---
mot: "KEEP"
titre: "Conserver"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "`Keep-Alive` réutilise une connexion HTTP."
    reponse: vrai
    explication: "Moins de poignées de main."
    phrase: "Keep it simple."
  - affirmation: "`Keep-Alive` ferme après chaque requête."
    reponse: faux
    explication: "Il la garde."
    phrase: "Garder des connexions sans limite."
---

## Définition

« Keep » signifie **conserver** : garder simple, garder une connexion ouverte.

## Analogie

Garder une porte ouverte.

## En Java

```java
class Keep {
    boolean alive = true;   // connexion conservée
}
```

## Pièges courants

- Garder des connexions sans limite.
- Confondre simple et court.

## À retenir

- Keep it simple.
- Keep-alive.
