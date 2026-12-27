---
mot: "BUFFER"
titre: "Tampon"
niveau: 2
voir_aussi: ["POOL", "PROXIED", "UNIFORM"]
docs:
  - titre: "Refactoring.Guru – Patrons structurels"
    url: https://refactoring.guru/fr/design-patterns/structural-patterns
defis:
  - affirmation: "Fermer un flux tamponné le vide."
    reponse: vrai
    explication: "Sinon des données manquent."
    phrase: "Moins d'accès lents."
  - affirmation: "Un tampon écrit chaque octet aussitôt."
    reponse: faux
    explication: "Il regroupe."
    phrase: "Oublier de vider le tampon."
---

## Définition

Un **tampon** **accumule des données** pour les traiter par blocs.

## Analogie

Une bassine sous un robinet.

## En Java

```java
class Out {
    void write() throws Exception {
        try (var w = new java.io.BufferedWriter(new java.io.StringWriter())) { w.write("x"); }   // tampon
    }
}
```

## Pièges courants

- Oublier de vider le tampon.
- Le dimensionner sans mesure.

## À retenir

- Moins d'accès lents.
- Vider à la fermeture.
