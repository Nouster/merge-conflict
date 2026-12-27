---
mot: AUTHENTICATE
titre: "Authentifier"
niveau: 1
voir_aussi: [LOGIN, MFA, PASSWORD]
docs:
  - titre: OWASP – Authentication Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
  - titre: ANSSI – Authentification multifacteur et mots de passe
    url: https://cyber.gouv.fr/publications/recommandations-relatives-lauthentification-multifacteur-et-aux-mots-de-passe
defis:
  - affirmation: "Un utilisateur authentifié a forcément tous les droits."
    reponse: faux
    explication: "Les droits se contrôlent ensuite."
    phrase: "Authentifier, c'est vérifier qui ; autoriser, c'est décider quoi."
  - affirmation: "La MFA associe par exemple un mot de passe et un téléphone."
    reponse: vrai
    explication: "Deux familles de preuves."
    phrase: "Combiner deux facteurs différents renforce la preuve."
---

## Définition

**Authenticate** (authentifier) consiste à **vérifier qu'une identité annoncée est la bonne**, grâce à une preuve. Cela précède la vérification des droits.

## Analogie

Montrer sa carte avec photo après avoir donné son nom.

## En pratique

```http
GET /compte HTTP/1.1
Host: exemple.com
Authorization: Bearer jeton-obtenu-a-la-connexion
```

## Pièges courants

- Confondre authentification et autorisation.
- Ne vérifier l'identité que dans le navigateur.

## À retenir

- Authentifier, c'est vérifier qui ; autoriser, c'est décider quoi.
- Combiner deux facteurs différents renforce la preuve.
