---
mot: IAM
titre: IAM (Identity and Access Management)
niveau: 2
voir_aussi: [RBAC, POLICY, LEAST]
docs:
  - titre: OWASP – Authorization
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
defis:
  - affirmation: "L'IAM se limite à vérifier les mots de passe."
    reponse: faux
    explication: "Il gère aussi les droits et le cycle de vie des identités."
    phrase: "L'IAM gère qui est qui et qui peut quoi."
  - affirmation: "Appliquer le moindre privilège fait partie d'une bonne gestion IAM."
    reponse: vrai
    explication: "On n'accorde que les droits nécessaires."
    phrase: "Une bonne politique IAM limite les droits au besoin."
---

## Définition

L'**IAM** regroupe les règles et outils qui gèrent **les identités et leurs droits** : création des comptes, authentification, rôles, révocation au départ d'une personne.

## Analogie

Le service qui remet les badges à l'embauche, choisit les portes ouvertes et récupère le badge au départ.

## En pratique

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::factures/*"
  }]
}
```

## Pièges courants

- Donner `*` sur les actions « pour que ça marche ».
- Oublier de retirer les accès lors d'un départ.

## À retenir

- L'IAM gère qui est qui et qui peut quoi.
- Une bonne politique IAM limite les droits au besoin.
- IAM : identités et droits, de l'arrivée au départ.
- Moindre privilège par défaut.
