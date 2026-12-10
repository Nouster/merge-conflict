---
mot: CIBLE
titre: Cible de couverture
niveau: 2
voir_aussi: [SEUIL, CENT, COUVERTURE]
docs:
  - titre: Google Testing Blog – Code Coverage Best Practices
    url: https://testing.googleblog.com/2020/08/code-coverage-best-practices.html
defis:
  - affirmation: "La même cible de couverture convient à tout le code d'un projet."
    reponse: faux
    explication: "Le code critique mérite plus que le code de configuration."
    phrase: "Le code critique mérite une cible plus haute."
  - affirmation: "Une cible est un objectif d'équipe, pas une preuve de qualité."
    reponse: vrai
    explication: "Elle oriente l'effort."
    phrase: "Une cible oriente l'effort, elle ne prouve pas la qualité."
---

## Définition

La **cible** de couverture est l'**objectif** qu'une équipe se fixe, souvent autour de 80 %. Elle oriente l'effort de test, sans garantir la qualité. On vise plus haut sur le code **critique** que sur le code simple.

## Analogie

Viser 15 sur 20 : un bon repère, mais la note ne dit pas tout de ce qu'on a compris.

## En pratique

```bash
# Rapport de couverture : on regarde d'abord les classes critiques
mvn test jacoco:report
# Paiement   : 94 %  (critique, cible haute)
# Config     : 40 %  (simple, cible plus basse)
```

## Pièges courants

- Appliquer la même cible partout, même sur le code sans risque.
- Confondre cible et preuve de qualité.

## À retenir

- Le code critique mérite une cible plus haute.
- Une cible oriente l'effort, elle ne prouve pas la qualité.
