---
mot: SNOWFLAKE
titre: Serveur flocon de neige
niveau: 1
voir_aussi: [BETAIL, ARTISANAL, DERIVE]
docs:
  - titre: Martin Fowler – SnowflakeServer
    url: https://martinfowler.com/bliki/SnowflakeServer.html
defis:
  - affirmation: "Un serveur snowflake est un serveur très performant."
    reponse: faux
    explication: "C'est un serveur unique, retouché à la main."
    phrase: "Garder un serveur « qui marche » sans savoir pourquoi, et ne jamais oser le redémarrer."
  - affirmation: "Plus un serveur est retouché à la main, plus il devient difficile à reproduire."
    reponse: vrai
    explication: "Chaque retouche le rend unique."
    phrase: "Chaque retouche manuelle en crée un peu plus."
---

## Définition

Un **serveur flocon de neige** est **unique** : retouché à la main au fil des années, personne ne sait plus exactement comment il est configuré. On a peur d'y toucher, et on ne sait pas le reconstruire.

## Analogie

Un vieux vélo bricolé par dix propriétaires : il roule, mais personne ne sait réparer.

## En pratique

```bash
# Comparer deux serveurs censés être identiques
diff <(ssh web1 'dpkg -l') <(ssh web2 'dpkg -l')
```

## Pièges courants

- Garder un serveur « qui marche » sans savoir pourquoi, et ne jamais oser le redémarrer.
- Corriger un serveur en SSH au lieu de corriger le code.

## À retenir

- Un flocon de neige est unique et impossible à reproduire.
- Chaque retouche manuelle en crée un peu plus.
