---
mot: SPEC
titre: "Spécification (RFC)"
niveau: 2
voir_aussi: [PREFER, EXPECT]
docs:
  - titre: "MDN – Glossaire : Spécification"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Specification
defis:
  - affirmation: "« MUST » dans une RFC désigne une obligation, « SHOULD » une recommandation."
    reponse: vrai
    explication: "Ces mots suivent la RFC 2119."
    phrase: "« MUST » dans une RFC désigne une obligation, « SHOULD » une recommandation."
  - affirmation: "Une RFC est un tutoriel qui explique pas à pas comment coder."
    reponse: faux
    explication: "Une RFC fixe les règles, pas les étapes de code."
    phrase: "Une RFC n'est pas un tutoriel : elle décrit ce qui est exigé, pas comment coder."
---

## Définition

Une **spécification** est un document normatif qui fixe le comportement exact d'un standard. Sur le Web, ce sont les RFC de l'IETF et les recommandations du W3C ; une RFC porte un numéro, comme la RFC 9110 pour HTTP.

## Analogie

Le règlement d'un concours : il dit ce qui est obligatoire, sans apprendre à jouer.

## En pratique

```text
RFC 9110 : HTTP Semantics
RFC 9111 : HTTP Caching
```

## Pièges courants

- Une RFC est un document normatif : une implémentation peut la suivre en partie, sans être conforme.
- Une RFC n'est pas un tutoriel : elle décrit ce qui est exigé, pas comment coder.

## À retenir

- « MUST » dans une RFC désigne une obligation, « SHOULD » une recommandation.
- La RFC 9110 définit la sémantique commune de HTTP, quelle que soit la version.
