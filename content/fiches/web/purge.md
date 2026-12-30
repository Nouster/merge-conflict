---
mot: PURGE
titre: "Purge de cache"
niveau: 3
voir_aussi: [CDN, STALE]
docs:
  - titre: "MDN – Mise en cache HTTP"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching
defis:
  - affirmation: "Un nom de fichier versionné réduit le besoin de purger après un déploiement."
    reponse: vrai
    explication: "Une nouvelle URL n'est pas encore en cache, elle est donc récupérée à jour."
    phrase: "Un nom versionné (app.3f2a.js) évite souvent de purger."
  - affirmation: "Une purge CDN efface aussi la copie gardée par le navigateur de chaque visiteur."
    reponse: faux
    explication: "Le navigateur garde sa propre copie ; seul le cache du fournisseur est vidé."
    phrase: "Croire qu'une purge efface tous les caches : elle ne vide que ceux du fournisseur ciblé, le navigateur garde sa propre copie."
---

## Définition

Une **purge** supprime une entrée d'un cache (CDN ou proxy) avant sa date d'expiration. La requête suivante va alors chercher la version actuelle à l'origine.

## Analogie

Retirer une affiche périmée de la vitrine avant la date prévue, pour que le passant voie la nouvelle.

## En pratique

```bash
# Demander au CDN de supprimer cette URL (la méthode dépend du fournisseur)
curl -X PURGE https://cdn.example.com/static/app.js
```

## Pièges courants

- Croire qu'une purge efface tous les caches : elle ne vide que ceux du fournisseur ciblé, le navigateur garde sa propre copie.
- Purger à chaque déploiement au lieu de versionner : un app.js inchangé reste lié à l'ancienne version.

## À retenir

- Une purge supprime une copie avant son expiration.
- Un nom versionné (app.3f2a.js) évite souvent de purger.
