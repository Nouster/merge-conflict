---
mot: CLICKJACKING
titre: Clickjacking
niveau: 3
voir_aussi: [CSP, NOSNIFF, CSRF]
docs:
  - titre: OWASP – Clickjacking Defense Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html
defis:
  - affirmation: "Le jeton CSRF protège du clickjacking."
    reponse: faux
    explication: "Le clic vient de la victime, sur le vrai site."
    phrase: "`frame-ancestors 'none'` empêche d'afficher la page dans un cadre."
  - affirmation: "`frame-ancestors 'none'` empêche d'afficher la page dans un cadre."
    reponse: vrai
    explication: "Directive CSP."
    phrase: "Le jeton CSRF ne protège pas du clickjacking."
---

## Définition

Le **clickjacking** affiche ton site dans une **iframe invisible**, sous un faux bouton : la victime croit cliquer sur « Jouer » et clique en réalité sur « Supprimer mon compte », sur le vrai site, avec sa vraie session. La parade : interdire l'affichage en cadre avec `frame-ancestors` ou `X-Frame-Options`.

## Analogie

Une vitre peinte posée devant un distributeur : on croit appuyer sur un bouton, on appuie sur un autre.

## En pratique

```http
HTTP/1.1 200 OK
Content-Security-Policy: frame-ancestors 'none'
X-Frame-Options: DENY
```

## Pièges courants

- Croire que le jeton CSRF suffit : le clic part du vrai site.
- Oublier l'en-tête sur les pages sensibles servies par un autre serveur.

## À retenir

- `frame-ancestors 'none'` empêche d'afficher la page dans un cadre.
- Le jeton CSRF ne protège pas du clickjacking.
