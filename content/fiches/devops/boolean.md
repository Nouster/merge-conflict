---
mot: BOOLEAN
titre: "Booléen"
niveau: 1
voir_aussi: [SETUP, WINDOWS, DOWNLOAD]
docs:
  - titre: "yaml.org – Booléen"
    url: https://yaml.org/spec/1.2.2/
defis:
  - affirmation: "Entre guillemets, `false` devient un texte."
    reponse: vrai
    explication: "Il sert d'interrupteur dans une configuration."
    phrase: "Deux valeurs : true ou false."
  - affirmation: "`\"false\"` et `false` sont toujours lus pareil."
    reponse: faux
    explication: "Certains outils lisent `no` comme faux, d'autres non."
    phrase: "Entre guillemets, `\"false\"` est un texte, pas un booléen."
---

## Définition

Un **booléen** vaut vrai ou faux. Il sert d'interrupteur dans une configuration.

## Analogie

Un interrupteur : allumé ou éteint.

## En pratique

```yaml
dry-run: false      # booléen
channel: "false"    # texte
```

## Pièges courants

- Entre guillemets, `"false"` est un texte, pas un booléen.
- Certains outils lisent `no` comme faux, d'autres non.

## À retenir

- Deux valeurs : true ou false.
- Les guillemets en font un texte.
