---
mot: CHERRYPICK
titre: Cherry-pick
niveau: 3
voir_aussi: [REVERT, REBASE, BRANCHE]
docs:
  - titre: Documentation Git – git cherry-pick
    url: https://git-scm.com/docs/git-cherry-pick
defis:
  - affirmation: "Un commit cueilli garde le même identifiant que l'original."
    reponse: faux
    explication: "Il est recréé avec un identifiant différent."
    phrase: "L'utiliser à la place des fusions : les mêmes changements existent en double avec des identifiants différents."
  - affirmation: "`cherry-pick -x` garde la trace du commit d'origine."
    reponse: vrai
    explication: "Le message mentionne l'identifiant source."
    phrase: "`-x` pour garder la trace."
pas_a_pas:
  commits:
    - { id: a1, msg: v1.2 }
    - { id: b2, msg: export }
    - { id: c3, msg: correctif }
    - { id: d4, msg: correctif, type: copie, voie: 1, parents: [a1] }
  modes:
    - etapes:
        - legende: "Le correctif c3 est sur main. release/1.2 est restée sur a1."
          caches: [d4]
          refs: [main@c3, release/1.2@a1]
        - legende: "git switch release/1.2 puis git cherry-pick c3 : d4 reprend les changements de c3."
          refs: [main@c3, release/1.2@d4]
        - legende: "b2 ne vient pas avec : seul le correctif passe sur la version 1.2."
          refs: [main@c3, release/1.2@d4]
---

## Définition

**`git cherry-pick`** applique **un seul commit** d'une autre branche sur la branche courante, en créant un nouveau commit avec les mêmes changements. Très utilisé pour reporter un correctif urgent sur une branche de version, sans fusionner tout le reste.

## Analogie

Cueillir une seule cerise sur l'arbre du voisin, au lieu de déplanter tout l'arbre.

## En pratique

```bash
git switch release/1.2
git cherry-pick a1b2c3d          # le correctif fait sur main
git cherry-pick -x a1b2c3d       # ajoute « cherry picked from commit … » au message
git cherry-pick --abort          # en cas de conflit
```

## Pièges courants

- L'utiliser à la place des fusions : les mêmes changements existent en double avec des identifiants différents.
- Oublier `-x` : on perd la trace de l'origine.
- Cueillir un commit qui dépend d'autres commits absents de la branche.

## À retenir

- Applique un seul commit ailleurs.
- Idéal pour reporter un correctif.
- `-x` pour garder la trace.
