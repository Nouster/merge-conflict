---
mot: "EXPIRE"
titre: "Expiration du reflog"
niveau: 3
voir_aussi: [REFLOG, GC]
docs:
  - titre: "Documentation Git – Expiration du reflog"
    url: https://git-scm.com/docs/git-reflog
defis:
  - affirmation: "Expirer le reflog supprime les branches."
    reponse: faux
    explication: "Il ne touche que le journal."
    phrase: "Tout faire expirer avant d'avoir vérifié."
  - affirmation: "90 jours par défaut."
    reponse: vrai
    explication: "Les entrées ont une durée de vie."
    phrase: "Les entrées ont une durée de vie."
---

## Définition

**`expire`** **purge les anciennes entrées** du reflog.

## Analogie

Vider les vieilles pages du journal.

## En pratique

```bash
git reflog expire --dry-run --all
```

## Pièges courants

- Tout faire expirer avant d'avoir vérifié.
- Croire qu'un ménage immédiat est sans risque.

## À retenir

- Les entrées ont une durée de vie.
- Les objets non atteints peuvent alors disparaître.
