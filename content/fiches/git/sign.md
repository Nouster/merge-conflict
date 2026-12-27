---
mot: "SIGN"
titre: "Signer"
niveau: 2
voir_aussi: [TAG, KEYS]
docs:
  - titre: "Documentation Git – Signer"
    url: https://git-scm.com/docs/git-commit
defis:
  - affirmation: "`-S` chiffre le contenu du commit."
    reponse: faux
    explication: "Il le signe sans le cacher."
    phrase: "Croire que l'e-mail de l'auteur suffit à prouver l'identité."
  - affirmation: "GitHub affiche un badge pour les commits vérifiés."
    reponse: vrai
    explication: "`-S` signe le commit."
    phrase: "`-S` signe le commit."
---

## Définition

**Signer** un commit prouve **qu'il vient de toi**, grâce à une clé.

## Analogie

Le cachet de cire sur une lettre.

## En pratique

```bash
git commit -S -m "feat: panier"
git log --show-signature -1
```

## Pièges courants

- Croire que l'e-mail de l'auteur suffit à prouver l'identité.
- Perdre la clé sans la révoquer.

## À retenir

- `-S` signe le commit.
- La signature se vérifie avec la clé publique.
