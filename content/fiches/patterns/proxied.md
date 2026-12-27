---
mot: "PROXIED"
titre: "Objet mandaté"
niveau: 2
voir_aussi: ["POOL", "UNIFORM", "PUT"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Un appel fait depuis l'intérieur de l'objet ne traverse pas le proxy."
    reponse: vrai
    explication: "Il reste direct."
    phrase: "Le client parle au proxy."
  - affirmation: "Tout appel à l'objet mandaté, même interne, passe par le proxy."
    reponse: faux
    explication: "Seuls les appels externes passent."
    phrase: "Croire qu'un appel interne passe par le proxy."
---

## Définition

Un objet **mandaté** est l'objet réel placé **derrière un proxy**.

## Analogie

Une célébrité derrière son agent.

## En Java

```java
interface Greeter { void hi(); }
class Real implements Greeter { public void hi() { } }
class Guarded implements Greeter {
    private final Greeter proxied = new Real();   // objet mandaté
    public void hi() { proxied.hi(); }
}
```

## Pièges courants

- Croire qu'un appel interne passe par le proxy.
- Dépendre de sa classe concrète.

## À retenir

- Le client parle au proxy.
- L'objet mandaté ignore le mandataire.
