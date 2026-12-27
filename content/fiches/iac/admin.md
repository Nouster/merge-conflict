---
mot: ADMIN
titre: Admin
niveau: 1
voir_aussi: [IAM, COMPTE, POLICY]
docs:
  - titre: Documentation d'AWS – Bonnes pratiques IAM
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
defis:
  - affirmation: "Donner les droits admin à toute l'équipe est une bonne pratique."
    reponse: faux
    explication: "On applique le moindre privilège : chacun a le strict nécessaire."
    phrase: "Distribuer les droits admin pour aller vite : chaque erreur peut tout casser."
  - affirmation: "Un compte admin dispose de droits très étendus."
    reponse: vrai
    explication: "Il faut le protéger, notamment par la double authentification."
    phrase: "Admin : beaucoup de pouvoir, donc peu de personnes."
---

## Définition

Un **admin** est un compte ou un rôle aux **droits très étendus**. On le limite au **strict nécessaire** (moindre privilège).

## Analogie

Le passe-partout du gardien : il ouvre toutes les portes.

## En pratique

```bash
aws iam list-attached-role-policies --role-name Admin
```

## Pièges courants

- Distribuer les droits admin pour aller vite : chaque erreur peut tout casser.
- Le donner à la CI alors que quelques droits suffisent.

## À retenir

- Admin : beaucoup de pouvoir, donc peu de personnes.
- Protéger ces comptes par MFA.
