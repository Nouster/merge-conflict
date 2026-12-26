---
mot: "EXPIRATION"
titre: "Expiration d'un jeton"
niveau: 1
voir_aussi: ["TOKEN", "ACCESS"]
docs:
  - titre: "Documentation GitHub – Expiration d'un jeton"
    url: https://docs.github.com/en/account-and-profile
defis:
  - affirmation: "Un jeton n'expire jamais."
    reponse: faux
    explication: "GitHub permet et conseille une date de fin."
    phrase: "Créer des jetons sans date de fin."
  - affirmation: "GitHub prévient par e-mail avant l'expiration."
    reponse: vrai
    explication: "Une durée courte limite les risques."
    phrase: "Une durée courte limite les risques."
---

## Définition

L'**expiration** est la date à laquelle un jeton **cesse de fonctionner**.

## Analogie

La date limite sur un badge visiteur.

## En pratique

```bash
gh auth status
gh auth refresh
```

## Pièges courants

- Créer des jetons sans date de fin.
- Découvrir l'expiration quand l'automatisation casse.

## À retenir

- Une durée courte limite les risques.
- On renouvelle avant la date.
