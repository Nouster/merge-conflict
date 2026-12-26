---
mot: DEFECT
titre: "Defect"
niveau: 1
voir_aussi: [CRASH, FIX, REPORT]
docs:
  - titre: "Glossaire ISTQB"
    url: https://glossary.istqb.org/
defis:
  - affirmation: "Une anomalie peut exister sans avoir encore provoqué de panne."
    reponse: vrai
    explication: "Le code fautif n'a peut-être pas encore été exécuté."
    phrase: "Un defect peut exister sans avoir encore provoqué de panne."
  - affirmation: "Écrire « ça ne marche pas » suffit pour un bon ticket."
    reponse: faux
    explication: "Sans étapes, on ne peut pas reproduire."
    phrase: "Écrire « ça ne marche pas » sans les étapes pour reproduire."
---

## Définition

Un defect est **une anomalie dans un produit** qui peut l'empêcher de répondre à ce qu'on attend de lui. On le consigne dans un ticket pour le reproduire, le corriger et vérifier la correction.

## Analogie

Une couture mal faite sur un manteau : elle est là même si personne ne l'a encore remarquée.

## En pratique

```text
Titre     : le total du panier ignore la remise
Étapes    : 1. ajouter un article  2. saisir le code PROMO10
Attendu   : 90 €
Obtenu    : 100 €
Gravité   : majeure
```

## Pièges courants

- Écrire « ça ne marche pas » sans les étapes pour reproduire.
- Fermer le ticket sans ajouter de test qui empêche le retour du problème.

## À retenir

- Un bon ticket donne les étapes, l'attendu et l'obtenu.
- Un defect peut exister sans avoir encore provoqué de panne.
