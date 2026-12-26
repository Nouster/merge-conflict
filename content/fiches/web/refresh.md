---
mot: REFRESH
titre: Rafraîchir (refresh)
niveau: 1
voir_aussi: [UPGRADE, LOGIN]
docs:
  - titre: MDN – Refresh (en-tête)
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Refresh
defis:
  - affirmation: "Un refresh token renouvelle un accès sans se reconnecter."
    reponse: vrai
    explication: "Le jeton de rafraîchissement obtient un nouvel accès sans demander le mot de passe."
    phrase: "Un refresh token renouvelle un accès sans se reconnecter."
  - affirmation: "L'en-tête Refresh fait partie des normes HTTP officielles."
    reponse: faux
    explication: "Il est non standard ; une redirection reste la solution standard."
    phrase: "Croire que Refresh est une norme : il n'est pas standard, mieux vaut une redirection."
---

## Définition

**Refresh** désigne l'action de recharger un contenu. L'en-tête `Refresh` est non standard et demande un rechargement après un délai ; plus couramment, un **refresh token** (jeton de rafraîchissement) renouvelle un accès sans nouvelle connexion.

## Analogie

Renouveler un abonnement sans repasser par la caisse.

## En pratique

```http
HTTP/1.1 200 OK
Refresh: 5; url=/accueil
```

## Pièges courants

- Croire que Refresh est une norme : il n'est pas standard, mieux vaut une redirection.
- Recharger en boucle une page avec Refresh : elle ne cesse plus de se recharger.

## À retenir

- Refresh recharge une page après un délai.
- Un refresh token renouvelle un accès sans se reconnecter.
