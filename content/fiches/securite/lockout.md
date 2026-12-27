---
mot: LOCKOUT
titre: Verrouillage de compte
niveau: 2
voir_aussi: [RATELIMIT, BRUTEFORCE, SPRAYING]
docs:
  - titre: OWASP – Authentication
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
defis:
  - affirmation: "Un verrouillage définitif après trois échecs est sans risque."
    reponse: faux
    explication: "Il permet de bloquer volontairement les comptes d'autrui."
    phrase: "Un verrouillage trop dur peut servir de déni de service."
  - affirmation: "Un délai croissant entre les essais freine la force brute."
    reponse: vrai
    explication: "Il réduit le nombre de tentatives possibles."
    phrase: "Ralentir progressivement est une alternative au blocage."
---

## Définition

Le **lockout** **bloque un compte après un nombre d'échecs** de connexion. Il freine la force brute, mais doit être dosé pour ne pas devenir un moyen de nuire aux utilisateurs.

## Analogie

La carte bancaire avalée après trois codes faux : efficace, mais gênante si quelqu'un tape exprès.

## En pratique

```yaml
securite:
  connexion:
    echecs_max: 5
    duree_blocage: 15m    # temporaire, pas définitif
    alerter_utilisateur: true
```

## Pièges courants

- Répondre « compte bloqué » seulement pour les comptes existants, ce qui les révèle.
- Ne rien prévoir contre le spraying.

## À retenir

- Un verrouillage trop dur peut servir de déni de service.
- Ralentir progressivement est une alternative au blocage.
- Blocage temporaire et proportionné.
- À compléter par le MFA et la surveillance.
