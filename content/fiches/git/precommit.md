---
mot: PRECOMMIT
titre: pre-commit
niveau: 3
voir_aussi: [HOOK, SECRET, MESSAGE, CHECKS]
docs:
  - titre: Documentation Git – Hooks
    url: https://git-scm.com/book/fr/v2/Personnalisation-de-Git-Crochets-Git
defis:
  - affirmation: "Le hook `pre-commit` s'impose à tous, impossible de le contourner."
    reponse: faux
    explication: "`git commit --no-verify` l'ignore : ce n'est qu'un filet."
    phrase: "Croire qu'il protège tout le monde : il n'est pas versionné et se contourne."
  - affirmation: "Un hook `pre-commit` peut bloquer un commit en cas d'erreur."
    reponse: vrai
    explication: "Si le script renvoie un code différent de zéro."
    phrase: "À doubler par un contrôle côté serveur."
---

## Définition

Le **hook `pre-commit`** est un script que Git lance **avant chaque commit** : lint, formatage, détection de secrets. S'il **échoue**, le commit est **refusé**. Il se range dans `.git/hooks/pre-commit`.

## Analogie

Le contrôle des bagages avant l'embarquement.

## En pratique

```bash
cat > .git/hooks/pre-commit <<'TXT'
#!/bin/sh
if git diff --cached | grep -q "BEGIN PRIVATE KEY"; then
  echo "Clé privée détectée : commit refusé"
  exit 1
fi
TXT
chmod +x .git/hooks/pre-commit
```

## Pièges courants

- Croire qu'il protège tout le monde : il n'est pas versionné et se contourne.
- Un hook trop lent : on finit par le contourner.

## À retenir

- Un code d'erreur bloque le commit.
- À doubler par un contrôle côté serveur.
