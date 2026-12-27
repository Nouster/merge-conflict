---
mot: "SEQUENTIAL"
titre: "Identifiant séquentiel"
niveau: 2
voir_aussi: [ULID, COUNT]
docs:
  - titre: MDN
    url: https://developer.mozilla.org/en-US/docs/Glossary/UUID
defis:
  - reponse: vrai
    affirmation: "Un identifiant séquentiel permet de deviner les ressources voisines."
    explication: "Un identifiant séquentiel suit un ordre, donc le voisin est facile à deviner."
    phrase: "Un identifiant séquentiel permet de deviner les ressources voisines."
  - reponse: faux
    affirmation: "Un identifiant séquentiel est aléatoire et impossible à prédire."
    explication: "Un identifiant séquentiel suit un ordre : il est prévisible."
    phrase: "Ne pas confondre séquentiel et aléatoire : un UUID v4 ne suit aucun ordre, un identifiant séquentiel si."
---

## Définition

Un identifiant **séquentiel** est attribué dans l'ordre, un après l'autre, comme 1041, 1042, 1043, souvent par un compteur de base de données. Il est simple à lire et à trier, mais il révèle l'ordre de création.

## Analogie

C'est un ticket de file d'attente : chaque numéro suit le précédent.

## En pratique

```text
/commandes/1041
/commandes/1042
/commandes/1043
```

## Pièges courants

- Ne pas confondre séquentiel et aléatoire : un UUID v4 ne suit aucun ordre, un identifiant séquentiel si.
- Un identifiant séquentiel ne doit pas servir de seul contrôle d'accès, car il est facile à deviner.

## À retenir

- Un identifiant séquentiel révèle l'ordre de création.
- Un identifiant séquentiel permet de deviner les ressources voisines.
