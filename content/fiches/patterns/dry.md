---
mot: DRY
titre: DRY (Don't Repeat Yourself)
niveau: 2
voir_aussi: []
docs:
- titre: Documentation DRY (Don't Repeat Yourself)
  url: https://fr.wikipedia.org/wiki/Ne_vous_r%C3%A9p%C3%A9tez_pas
defis:
- affirmation: Centraliser une règle évite que ses copies divergent.
  reponse: vrai
  explication: Une connaissance, un seul endroit.
  phrase: Une connaissance, un seul endroit.
- affirmation: Deux codes qui se ressemblent doivent toujours être fusionnés.
  reponse: faux
  explication: Les séparer s'ils changent pour des raisons différentes.
  phrase: 'Factoriser deux codes qui se ressemblent par hasard : les séparer s''ils changent pour des raisons différentes.'
---

## Définition

DRY veut que **chaque connaissance ait une représentation unique dans le système**. Une règle modifiée à un seul endroit ne peut pas diverger.

## Analogie

Un seul agenda familial affiché au mur plutôt qu'une copie dans chaque chambre.

## En Java

```java
class Price {
    static final double VAT = 1.20; // une seule source pour la règle
    static double total(double net) { return net * VAT; }
    static double preview(double net) { return total(net); }
}
```

## Pièges courants

- Factoriser deux codes qui se ressemblent par hasard : les séparer s'ils changent pour des raisons différentes.
- Abstraire dès la première répétition : attendre de voir ce qui est vraiment commun.

## À retenir

- Une connaissance, un seul endroit.
- DRY vise le sens plus que le texte.
