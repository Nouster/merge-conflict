---
mot: LISIBLE
titre: Code lisible
niveau: 1
voir_aussi: [KISS, DUPLICATION, MAGIQUE]
docs:
  - titre: Wikipédia – Lisibilité du code
    url: https://en.wikipedia.org/wiki/Computer_programming#Readability_of_source_code
defis:
  - affirmation: "Un code court est toujours plus lisible."
    reponse: faux
    explication: "Un code trop compact devient obscur."
    phrase: "Croire que plus court veut dire plus lisible : un code trop compact devient obscur."
  - affirmation: "Un bon nom de variable évite souvent un commentaire."
    reponse: vrai
    explication: "Le nom explique déjà."
    phrase: "Un bon nom évite souvent un commentaire."
---

## Définition

Un code **lisible** se **comprend vite**, même par quelqu'un qui ne l'a pas écrit, ou par toi dans six mois. On le lit bien plus souvent qu'on ne l'écrit : la lisibilité fait gagner du temps à chaque relecture.

## Analogie

Une recette bien écrite : on la suit sans relire trois fois chaque étape.

## En Java

```java
class Panier {
    static final double TVA = 0.20;

    // Les noms disent ce qui se passe, sans commentaire
    static double prixTTC(double prixHT, int quantite) {
        double totalHT = prixHT * quantite;
        return totalHT * (1 + TVA);
    }
}
```

## Pièges courants

- Croire que plus court veut dire plus lisible : un code trop compact devient obscur.
- Garder des noms comme `x`, `tmp` ou `data2`.

## À retenir

- On lit un code bien plus souvent qu'on ne l'écrit.
- Un bon nom évite souvent un commentaire.
