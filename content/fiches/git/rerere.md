---
mot: RERERE
titre: Rerere
niveau: 3
voir_aussi: [CONFLICT, REBASE, MERGE]
docs:
  - titre: Documentation Git – git rerere
    url: https://git-scm.com/docs/git-rerere
defis:
  - affirmation: "Une résolution rejouée par rerere n'a pas besoin d'être relue."
    reponse: faux
    explication: "Elle peut ne plus convenir si le code autour a changé."
    phrase: "Relire le résultat malgré tout."
  - affirmation: "rerere s'active avec l'option `rerere.enabled`."
    reponse: vrai
    explication: "Il est désactivé par défaut."
    phrase: "S'active avec `rerere.enabled`."
---

## Définition

**rerere** (*reuse recorded resolution*) **mémorise** la façon dont on a résolu un conflit et la **rejoue** quand le même conflit revient, par exemple à chaque rebase d'une longue branche.

## Analogie

Un GPS qui retient le détour qu'on a pris autour des travaux et le propose de lui-même le lendemain.

## En pratique

```bash
git config --global rerere.enabled true
git rebase main      # conflit dans Panier.java, résolu à la main
# ... le lendemain, même conflit :
git rebase main      # Resolved 'Panier.java' using previous resolution.
```

## Pièges courants

- Faire confiance sans relire : une résolution rejouée peut ne plus convenir si le code autour a changé.
- Une mauvaise résolution est rejouée aussi : `git rerere forget fichier` pour l'oublier.

## À retenir

- Retient et rejoue les résolutions de conflit.
- S'active avec `rerere.enabled`.
- Relire le résultat malgré tout.
