---
mot: HOOK
titre: Hook Git
niveau: 3
voir_aussi: [COMMIT, PUSH, BLAME]
docs:
  - titre: Pro Git – Crochets Git
    url: https://git-scm.com/book/fr/v2/Personnalisation-de-Git-Crochets-Git
  - titre: Documentation Git – githooks
    url: https://git-scm.com/docs/githooks
defis:
  - affirmation: "Les hooks Git rendent la CI inutile."
    reponse: faux
    explication: "Chacun peut les contourner ; la CI reste indispensable."
    phrase: "Croire que les hooks protègent le projet : chacun peut les contourner, la CI reste indispensable."
  - affirmation: "Si un hook échoue, Git annule l'opération."
    reponse: vrai
    explication: "Par exemple, un pre-commit en échec bloque le commit."
    phrase: "Un échec annule l'opération."
---

## Définition

Un **hook** (crochet) est un script que Git lance **automatiquement** à certains moments : `pre-commit` (avant un commit), `commit-msg` (pour vérifier le message), `pre-push` (avant d'envoyer). S'il échoue, l'opération est annulée. Les hooks sont dans `.git/hooks`, qui n'est pas versionné : des outils comme pre-commit ou Husky les partagent.

## Analogie

Le contrôle de sécurité à l'aéroport : automatique, à un moment précis, et il peut vous empêcher d'embarquer.

## En pratique

```bash
cat > .git/hooks/pre-commit <<'SCRIPT'
#!/bin/sh
# Refuser le commit si les tests échouent
mvn -q test || { echo "Tests en échec : commit refusé"; exit 1; }
SCRIPT
chmod +x .git/hooks/pre-commit
git commit --no-verify -m "urgence"    # contourne les hooks (à éviter)
```

## Pièges courants

- Croire que les hooks protègent le projet : chacun peut les contourner, la CI reste indispensable.
- Écrire un hook très lent : tout le monde finit par utiliser `--no-verify`.
- Oublier de rendre le script exécutable.

## À retenir

- Script automatique sur un événement Git.
- Un échec annule l'opération.
- Complète la CI, ne la remplace pas.
