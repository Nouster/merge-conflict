---
mot: DATA
titre: "Données"
niveau: 1
voir_aussi: [PRIVACY, LEAK, CLOUD]
docs:
  - titre: CNIL – Les grands principes de la protection des données
    url: https://www.cnil.fr/fr/passer-laction/les-grands-principes-de-la-protection-des-donnees
defis:
  - affirmation: "Seuls le nom et le prénom sont des données personnelles."
    reponse: faux
    explication: "Un identifiant, une IP ou une position peuvent suffire."
    phrase: "Une donnée est personnelle si elle permet d'identifier quelqu'un."
  - affirmation: "Ce qu'on ne collecte pas ne peut pas fuiter."
    reponse: vrai
    explication: "C'est le principe de minimisation."
    phrase: "On ne collecte que les données nécessaires."
---

## Définition

Les **données** sont les informations qu'un système enregistre et traite. Elles sont **personnelles** dès qu'elles permettent d'identifier quelqu'un, directement ou non.

## Analogie

Le contenu des classeurs d'un cabinet médical : ce qu'il faut ranger sous clé.

## En pratique

```json
{ "nom": "Martin", "email": "marie@exemple.fr", "commande": 4821 }
```

## Pièges courants

- Penser qu'une adresse IP ou un identifiant client n'est pas une donnée personnelle.
- Tout collecter « au cas où ».

## À retenir

- Une donnée est personnelle si elle permet d'identifier quelqu'un.
- On ne collecte que les données nécessaires.
