---
mot: "VISIBILITE"
titre: "Visibilité du dépôt"
niveau: 1
voir_aussi: ["PUBLIC", "PRIVE"]
docs:
  - titre: "Documentation GitLab – Visibilité du dépôt"
    url: https://docs.gitlab.com/user/public_access/
defis:
  - affirmation: "Un dépôt public laisse tout le monde pousser."
    reponse: faux
    explication: "Seuls les droits le permettent."
    phrase: "Passer en public sans vérifier l'historique."
  - affirmation: "GitLab propose aussi un niveau interne."
    reponse: vrai
    explication: "La visibilité règle la lecture."
    phrase: "La visibilité règle la lecture."
---

## Définition

La **visibilité** dit **qui peut voir** un dépôt : tout le monde ou seulement les personnes autorisées.

## Analogie

Une vitrine ou une réserve fermée.

## En pratique

```bash
gh repo view --json visibility
gh repo edit --visibility private
```

## Pièges courants

- Passer en public sans vérifier l'historique.
- Croire que la visibilité règle aussi qui peut écrire.

## À retenir

- La visibilité règle la lecture.
- L'écriture dépend des rôles.
