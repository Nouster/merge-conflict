---
mot: MOTDEPASSE
titre: Mot de passe
niveau: 1
voir_aussi: [HACHAGE, SEL, MFA, AUTHENTIFIER]
docs:
  - titre: ANSSI – Recommandations relatives à l'authentification multifacteur et aux mots de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
  - titre: OWASP – Authentication Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
defis:
  - affirmation: "« P@ssw0rd! » est un mot de passe solide, car il mélange les types de caractères."
    reponse: faux
    explication: "Ces substitutions sont connues des outils d'attaque ; la longueur compte davantage."
    phrase: "Croire que « P@ssw0rd! » est solide : les outils d'attaque testent ces substitutions en premier."
  - affirmation: "Réutiliser un mot de passe sur plusieurs sites est risqué."
    reponse: vrai
    explication: "Une fuite sur un site ouvre tous les autres comptes."
    phrase: "Réutiliser le même mot de passe partout : une fuite sur un site ouvre tous les autres comptes."
---

## Définition

Un **mot de passe** est un secret que l'utilisateur connaît et tape pour prouver son identité. Sa force vient surtout de sa **longueur** et de son caractère **imprévisible**, et il doit être **unique** pour chaque site.

## Analogie

La clé de ta maison : si tu utilises la même pour la maison, la voiture et le bureau, un seul vol ouvre tout.

## En pratique

```javascript
// Côté serveur : vérifier la longueur plutôt qu'imposer des symboles
const assezLong = (motDePasse) => motDePasse.length >= 12;
console.log(assezLong("cheval-agrafe-batterie-correct")); // true
```

## Pièges courants

- Croire que « P@ssw0rd! » est solide : les outils d'attaque testent ces substitutions en premier.
- Réutiliser le même mot de passe partout : une fuite sur un site ouvre tous les autres comptes.

## À retenir

- Long, imprévisible, unique.
- Un gestionnaire de mots de passe les retient pour toi.
