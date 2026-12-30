---
mot: "PROXY"
titre: "Proxy"
niveau: 3
voir_aussi: [NETRC, REDIRECT]
docs:
  - titre: "Documentation Git – Proxy"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "`http.proxy` s'applique aussi aux adresses SSH."
    reponse: faux
    explication: "SSH a sa propre configuration."
    phrase: "Écrire un mot de passe dans l'adresse du proxy."
  - affirmation: "Les variables d'environnement comptent aussi."
    reponse: vrai
    explication: "`http.proxy` vise HTTP et HTTPS."
    phrase: "`http.proxy` vise HTTP et HTTPS."
---

## Définition

Un **proxy** est le **relais** par lequel passent les requêtes réseau.

## Analogie

Le standard téléphonique de l'entreprise.

## En pratique

```bash
git config --global http.proxy http://proxy:8080
```

## Pièges courants

- Écrire un mot de passe dans l'adresse du proxy.
- Laisser le réglage hors du réseau concerné.

## À retenir

- `http.proxy` vise HTTP et HTTPS.
- SSH se configure à part.
