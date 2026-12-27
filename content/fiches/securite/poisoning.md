---
mot: POISONING
titre: Empoisonnement de cache
niveau: 2
voir_aussi: [DNS, PHARMING, SMUGGLING]
docs:
  - titre: OWASP – Web Cache Poisoning
    url: https://owasp.org/www-community/attacks/Cache_Poisoning
defis:
  - affirmation: "L'empoisonnement de cache ne touche que l'attaquant."
    reponse: faux
    explication: "La réponse piégée est servie à d'autres."
    phrase: "Un cache empoisonné affecte tous ses clients."
  - affirmation: "Une entrée absente de la clé de cache peut servir à l'empoisonner."
    reponse: vrai
    explication: "Elle change la réponse sans changer la clé."
    phrase: "Tout ce qui influence la réponse doit entrer dans la clé."
---

## Définition

L'**empoisonnement** consiste à **faire enregistrer une fausse réponse dans un cache** (DNS, CDN, proxy), qui la redistribue ensuite à des utilisateurs de bonne foi.

## Analogie

Glisser une fausse annonce sur le panneau d'affichage : tous ceux qui passent la lisent.

## En pratique

```http
HTTP/1.1 200 OK
Cache-Control: private, no-store
Vary: Accept-Encoding
```

## Pièges courants

- Mettre en cache partagé des pages personnalisées.
- Utiliser un en-tête non fiable pour construire des liens dans la réponse.

## À retenir

- Un cache empoisonné affecte tous ses clients.
- Tout ce qui influence la réponse doit entrer dans la clé.
- Un poison dans le cache touche beaucoup de monde.
- Maîtriser la clé de cache et ce qui est mis en cache.
