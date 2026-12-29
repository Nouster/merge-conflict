---
mot: KEY
titre: KEY
niveau: 1
voir_aussi: []
docs:
- titre: docs.github.com
  url: https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching
defis:
- affirmation: Elle identifie le cache.
  reponse: vrai
  explication: Une clé de cache identifie un contenu sauvegardé par le pipeline.
  phrase: Elle identifie le cache.
- affirmation: 'Bonne idée : mettre une clé fixe.'
  reponse: faux
  explication: Le cache ne se met jamais à jour.
  phrase: 'Mettre une clé fixe : le cache ne se met jamais à jour.'
---

## Définition

Une **clé** de cache identifie un contenu sauvegardé par le pipeline. Si elle change, le cache est reconstruit.

## Analogie

L'étiquette d'un bocal : même étiquette, même contenu.

## En pratique

```yaml
key: npm-${{ hashFiles('package-lock.json') }} # change avec les dépendances
```

## Pièges courants

- Mettre une clé fixe : le cache ne se met jamais à jour.
- Mettre le numéro de commit : le cache n'est jamais réutilisé.

## À retenir

- Elle identifie le cache.
- Inclure l'empreinte du lockfile.
