---
mot: HACHAGE
titre: Hachage
niveau: 1
voir_aussi: [SEL, MOTDEPASSE, CHIFFRER]
docs:
  - titre: OWASP – Password Storage Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
defis:
  - affirmation: "Une empreinte de hachage se déchiffre avec la bonne clé."
    reponse: faux
    explication: "Le hachage est à sens unique : il n'y a rien à déchiffrer."
    phrase: "Croire qu'on peut « déchiffrer » une empreinte : le hachage est à sens unique."
  - affirmation: "On stocke l'empreinte d'un mot de passe, jamais le mot de passe lui-même."
    reponse: vrai
    explication: "À la connexion, on hache ce que tape l'utilisateur et on compare."
    phrase: "On stocke l'empreinte, jamais le mot de passe."
---

## Définition

Le **hachage** transforme un texte en **empreinte** de taille fixe, **sans retour possible**. Pour vérifier un mot de passe, on hache ce que tape l'utilisateur et on compare avec l'empreinte stockée.

## Analogie

Une empreinte digitale : elle identifie une personne, mais on ne peut pas reconstruire la personne à partir de l'empreinte.

## En pratique

```javascript
import { createHash } from "node:crypto";
// Même entrée, même empreinte ; une lettre de plus et tout change
console.log(createHash("sha256").update("bonjour").digest("hex"));
console.log(createHash("sha256").update("bonjours").digest("hex"));
```

## Pièges courants

- Croire qu'on peut « déchiffrer » une empreinte : le hachage est à sens unique.
- Hacher les mots de passe avec une fonction rapide comme SHA-256 : on les casse par milliards à la seconde ; il faut une fonction lente.

## À retenir

- À sens unique, taille fixe.
- On stocke l'empreinte, jamais le mot de passe.
