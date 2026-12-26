---
mot: "BREW"
titre: "Homebrew"
niveau: 2
voir_aussi: [NPM, MAKE]
docs:
  - titre: "Documentation référence – Homebrew"
    url: https://docs.brew.sh/Manpage
defis:
  - affirmation: "Homebrew ne fonctionne que sous Windows."
    reponse: faux
    explication: "Il vise macOS et Linux."
    phrase: "Garder une vieille version de Git sans le savoir."
  - affirmation: "Git peut s'installer avec Homebrew."
    reponse: vrai
    explication: "`brew install gh` installe la CLI."
    phrase: "`brew install gh` installe la CLI."
---

## Définition

**`brew`** est la commande de **Homebrew**, un gestionnaire de paquets pour macOS et Linux.

## Analogie

Un magasin d'outils accessible depuis le terminal.

## En pratique

```bash
brew install git gh
brew upgrade git
```

## Pièges courants

- Garder une vieille version de Git sans le savoir.
- Installer avec `sudo`.

## À retenir

- `brew install gh` installe la CLI.
- `brew upgrade` met à jour.
