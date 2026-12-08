---
mot: CHIFFRER
titre: Chiffrer
niveau: 1
voir_aussi: [HACHAGE, TLS, HTTPS]
docs:
  - titre: ANSSI – Guide de sélection d'algorithmes cryptographiques
    url: https://cyber.gouv.fr/publications/mecanismes-cryptographiques
defis:
  - affirmation: "Pour stocker des mots de passe, il vaut mieux les chiffrer que les hacher."
    reponse: faux
    explication: "Avec la clé, on retrouverait tous les mots de passe ; on les hache."
    phrase: "Chiffrer les mots de passe au lieu de les hacher : qui vole la clé les retrouve tous."
  - affirmation: "On dit « chiffrer » plutôt que « crypter »."
    reponse: vrai
    explication: "Déchiffrer se fait avec la clé ; décrypter, sans."
    phrase: "On dit chiffrer, pas crypter."
---

## Définition

**Chiffrer**, c'est rendre un message **illisible sans la clé**, de façon **réversible** : avec la bonne clé, on retrouve le texte d'origine. C'est la différence avec le hachage, qui est à sens unique.

## Analogie

Un cadenas à code sur un journal intime : avec le code, tu relis tout ; sans lui, rien.

## En pratique

```javascript
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
const cle = randomBytes(32), iv = randomBytes(12);
const c = createCipheriv("aes-256-gcm", cle, iv);
const chiffre = Buffer.concat([c.update("rendez-vous à 18 h"), c.final()]);
const d = createDecipheriv("aes-256-gcm", cle, iv);
d.setAuthTag(c.getAuthTag());
console.log(Buffer.concat([d.update(chiffre), d.final()]).toString()); // avec la clé, on retrouve le texte
```

## Pièges courants

- Chiffrer les mots de passe au lieu de les hacher : qui vole la clé les retrouve tous.
- Écrire la clé dans le code source : elle finit dans le dépôt Git.

## À retenir

- Réversible avec la clé ; le hachage, non.
- On dit chiffrer, pas crypter.
