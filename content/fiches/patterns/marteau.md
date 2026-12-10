---
mot: MARTEAU
titre: Marteau doré
niveau: 1
voir_aussi: [ANTIPATTERN, PATRON, CONTEXTE]
docs:
  - titre: Wikipédia – Loi de l'instrument
    url: https://fr.wikipedia.org/wiki/Loi_de_l%27instrument
defis:
  - affirmation: "Le patron qu'on maîtrise le mieux convient à tous les problèmes."
    reponse: faux
    explication: "C'est justement l'anti-patron du marteau doré."
    phrase: "Un outil connu n'est pas l'outil adapté à tout."
  - affirmation: "Avant de choisir un outil, on regarde d'abord le problème."
    reponse: vrai
    explication: "Pas l'inverse."
    phrase: "On regarde le problème avant de choisir l'outil."
---

## Définition

Le **marteau doré** est un anti-patron : utiliser **le même outil pour tout** (un patron, un framework, une base de données) parce qu'on le connaît bien, même là où il ne convient pas.

## Analogie

« Pour qui ne possède qu'un marteau, tout ressemble à un clou. »

## En Java

```java
// Marteau doré : un Singleton partout, même pour un simple calcul
class CalculTva {
    private static final CalculTva INSTANCE = new CalculTva();
    static CalculTva getInstance() { return INSTANCE; }
    double ttc(double ht) { return ht * 1.2; }
}
// Une simple méthode statique, ou un objet passé en paramètre, suffisait.
```

## Pièges courants

- Appliquer à tout le patron qu'on vient d'apprendre.
- Choisir l'outil avant d'avoir compris le problème.

## À retenir

- Un outil connu n'est pas l'outil adapté à tout.
- On regarde le problème avant de choisir l'outil.
