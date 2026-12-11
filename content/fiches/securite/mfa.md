---
mot: MFA
titre: Authentification multifacteur
niveau: 1
voir_aussi: [MOTDEPASSE, AUTHENTIFIER, SSO]
docs:
  - titre: ANSSI – Recommandations relatives à l'authentification multifacteur et aux mots de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
defis:
  - affirmation: "Deux mots de passe à la suite, c'est de l'authentification multifacteur."
    reponse: faux
    explication: "Ce sont deux preuves de la même famille (ce que tu sais) : il en faut de familles différentes."
    phrase: "Croire que deux mots de passe font une MFA : ce sont deux preuves de la même famille."
  - affirmation: "Un code reçu par SMS est moins sûr qu'une appli d'authentification."
    reponse: vrai
    explication: "Un SMS peut être détourné, par exemple en volant le numéro."
    phrase: "Préférer le SMS par habitude : il peut être détourné ; une appli d'authentification ou une clé physique est plus sûre."
---

## Définition

L'**authentification multifacteur** (MFA) demande au moins **deux preuves de familles différentes** : ce que tu sais (mot de passe), ce que tu as (téléphone, clé USB), ce que tu es (empreinte). Un mot de passe volé ne suffit plus.

## Analogie

Le distributeur de billets : il faut la carte (ce que tu as) et le code (ce que tu sais).

## En pratique

```json
{
  "utilisateur": "ada",
  "facteurs": ["mot de passe", "code TOTP à 6 chiffres"],
  "code": "492 017",
  "valable": "30 secondes"
}
```

## Pièges courants

- Croire que deux mots de passe font une MFA : ce sont deux preuves de la même famille.
- Préférer le SMS par habitude : il peut être détourné ; une appli d'authentification ou une clé physique est plus sûre.

## À retenir

- Deux familles de preuves au moins.
- Un mot de passe volé ne suffit plus.
