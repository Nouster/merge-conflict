---
mot: HOME
titre: "Dossier personnel (home)"
niveau: 1
voir_aussi: [ROOT, TILDE, DOSSIER]
docs:
  - titre: "Manuel Debian – hier(7)"
    url: https://manpages.debian.org/stable/manpages/hier.7.en.html
defis:
  - affirmation: "Le dossier personnel de root est `/home/root`."
    reponse: faux
    explication: "Il est habituellement dans `/root`."
    phrase: "Chercher le dossier de root dans `/home` : il est dans `/root`."
  - affirmation: "La variable `$HOME` contient le chemin du dossier personnel."
    reponse: vrai
    explication: "Le shell la remplit à la connexion."
    phrase: "`~` et `$HOME` mènent au dossier personnel."
---

## Définition

Le **home** est le **dossier personnel** d'un utilisateur, souvent `/home/nom`. On y trouve ses fichiers et ses réglages, comme `~/.ssh`.

## Analogie

Le casier attribué à chacun au travail.

## En pratique

```bash
echo "$HOME"   # /home/deploy
ls ~/.ssh      # ~ désigne le même dossier
```

## Pièges courants

- Chercher le dossier de root dans `/home` : il est dans `/root`.
- Oublier qu'avec `become`, le dossier personnel peut changer.

## À retenir

- `~` et `$HOME` mènent au dossier personnel.
- Les réglages personnels y sont rangés.
