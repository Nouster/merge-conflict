---
mot: SEL
titre: Sel
niveau: 1
voir_aussi: [HACHAGE, MOTDEPASSE]
docs:
  - titre: OWASP – Password Storage Cheat Sheet (salting)
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html#salting
defis:
  - affirmation: "Le sel doit rester secret, sinon il ne sert à rien."
    reponse: faux
    explication: "Il est stocké à côté de l'empreinte ; son rôle est d'être unique, pas secret."
    phrase: "Croire que le sel doit rester secret : il est stocké à côté de l'empreinte, son rôle est d'être unique."
  - affirmation: "Avec un sel, deux utilisateurs qui ont le même mot de passe ont des empreintes différentes."
    reponse: vrai
    explication: "Chaque compte a son propre sel."
    phrase: "Un sel aléatoire par compte : mêmes mots de passe, empreintes différentes."
---

## Définition

Le **sel** est une valeur **aléatoire et unique** ajoutée à chaque mot de passe avant de le hacher. Deux comptes avec le même mot de passe obtiennent ainsi des empreintes différentes, ce qui rend inutiles les tables d'empreintes calculées à l'avance.

## Analogie

Deux gâteaux faits avec la même recette, mais chacun avec une épice différente tirée au hasard : on ne peut plus les reconnaître au goût.

## En pratique

```javascript
import { randomBytes, scryptSync } from "node:crypto";
const sel = randomBytes(16).toString("hex"); // un sel neuf pour chaque compte
const empreinte = scryptSync("motdepasse", sel, 64).toString("hex");
console.log({ sel, empreinte }); // les deux sont stockés ensemble
```

## Pièges courants

- Croire que le sel doit rester secret : il est stocké à côté de l'empreinte, son rôle est d'être unique.
- Utiliser le même sel pour tous les comptes : deux mots de passe identiques redonnent la même empreinte.

## À retenir

- Un sel aléatoire par compte : mêmes mots de passe, empreintes différentes.
- Stocké avec l'empreinte, pas secret.
