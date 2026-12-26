---
mot: "DEVICE"
titre: "Flux « device »"
niveau: 3
voir_aussi: [OAUTH, GLAB]
docs:
  - titre: "Documentation GitHub – Flux « device »"
    url: https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps
defis:
  - affirmation: "Le device flow exige un navigateur sur la machine connectée."
    reponse: faux
    explication: "Un autre appareil suffit."
    phrase: "Saisir un code reçu d'un inconnu."
  - affirmation: "Un code demandé par message est un piège."
    reponse: vrai
    explication: "Le code se saisit sur le site officiel."
    phrase: "Le code se saisit sur le site officiel."
---

## Définition

Le **device flow** connecte un outil en **saisissant un code** dans le navigateur d'un autre appareil.

## Analogie

Le code affiché sur la télé à taper sur son téléphone.

## En pratique

```bash
gh auth login
```

## Pièges courants

- Saisir un code reçu d'un inconnu.
- Laisser la session ouverte sur une machine prêtée.

## À retenir

- Le code se saisit sur le site officiel.
- Il expire vite.
