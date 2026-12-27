---
mot: "PERL"
titre: "Expressions Perl"
niveau: 3
voir_aussi: [REGEXP, PICKAXE]
docs:
  - titre: "Documentation Git – Expressions Perl"
    url: https://git-scm.com/docs/git-grep
defis:
  - affirmation: "Git utilise la syntaxe Perl par défaut."
    reponse: faux
    explication: "Il faut `-P`."
    phrase: "Supposer l'option disponible dans tous les Git."
  - affirmation: "`-E` active la syntaxe étendue."
    reponse: vrai
    explication: "`-P` change de syntaxe."
    phrase: "`-P` change de syntaxe."
---

## Définition

**`--perl-regexp`** active les **expressions de type Perl**.

## Analogie

Un dialecte plus riche pour la même recherche.

## En pratique

```bash
git grep -P "TODO(?!:)"
git log -P --grep="\\d+"
```

## Pièges courants

- Supposer l'option disponible dans tous les Git.
- Écrire un motif illisible.

## À retenir

- `-P` change de syntaxe.
- Les assertions avant deviennent possibles.
