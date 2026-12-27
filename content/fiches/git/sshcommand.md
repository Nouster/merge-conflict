---
mot: "SSHCOMMAND"
titre: "core.sshCommand"
niveau: 3
voir_aussi: [HANDSHAKE, PROXY]
docs:
  - titre: "Documentation Git – core.sshCommand"
    url: https://git-scm.com/docs/git-config
defis:
  - affirmation: "`core.sshCommand` change la clé côté serveur."
    reponse: faux
    explication: "Il agit sur ta machine."
    phrase: "Désactiver la vérification de l'hôte pour faire taire une erreur."
  - affirmation: "`-v` aide à déboguer."
    reponse: vrai
    explication: "Il peut être propre à un dépôt."
    phrase: "Il peut être propre à un dépôt."
---

## Définition

**`core.sshCommand`** choisit la **commande SSH** que Git utilise.

## Analogie

Choisir quel messager porte le courrier.

## En pratique

```bash
git config core.sshCommand "ssh -i ~/.ssh/pro"
GIT_SSH_COMMAND="ssh -v" git fetch
```

## Pièges courants

- Désactiver la vérification de l'hôte pour faire taire une erreur.
- Pointer vers une clé partagée.

## À retenir

- Il peut être propre à un dépôt.
- La variable d'environnement prime.
