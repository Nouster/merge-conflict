---
mot: ACCOUNT
titre: "Compte"
niveau: 1
voir_aussi: [USER, PASSWORD, MFA]
docs:
  - titre: CNIL – Un bon mot de passe
    url: https://www.cnil.fr/fr/les-conseils-de-la-cnil-pour-un-bon-mot-de-passe
  - titre: ANSSI – Authentification multifacteur et mots de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
defis:
  - affirmation: "Un même mot de passe pour tous les comptes est pratique et sûr."
    reponse: faux
    explication: "Une seule fuite les ouvre tous."
    phrase: "Chaque compte a son propre mot de passe."
  - affirmation: "Celui qui contrôle la messagerie peut réinitialiser d'autres comptes."
    reponse: vrai
    explication: "Les liens de récupération y arrivent."
    phrase: "La messagerie est le compte à protéger en priorité."
---

## Définition

Un **account** (compte) est **l'espace personnel** d'un utilisateur sur un service, protégé par une authentification. Un compte pris permet d'agir en son nom.

## Analogie

Une boîte aux lettres à votre nom, avec sa serrure.

## En pratique

```yaml
compte:
  identifiant: alice
  mot_de_passe: unique      # différent sur chaque service
  second_facteur: actif
```

## Pièges courants

- Réutiliser le même mot de passe.
- Laisser ouverts des comptes oubliés.

## À retenir

- Chaque compte a son propre mot de passe.
- La messagerie est le compte à protéger en priorité.
