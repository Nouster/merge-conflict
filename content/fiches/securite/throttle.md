---
mot: THROTTLE
titre: Throttling (bridage)
niveau: 2
voir_aussi: [RATELIMIT, LOCKOUT, DDOS]
docs:
  - titre: OWASP – Denial of Service
    url: https://cheatsheetseries.owasp.org/cheatsheets/Denial_of_Service_Cheat_Sheet.html
defis:
  - affirmation: "Le throttling bannit définitivement le client."
    reponse: faux
    explication: "Il ralentit ou diffère ses appels."
    phrase: "Brider n'est pas bloquer à vie."
  - affirmation: "Un code 429 peut signaler au client qu'il va trop vite."
    reponse: vrai
    explication: "C'est le statut Too Many Requests."
    phrase: "429 invite à ralentir."
---

## Définition

Le **throttling** **ralentit un client qui dépasse un rythme** au lieu de le rejeter définitivement. Il protège le service et freine les essais automatisés.

## Analogie

Le portillon qui laisse passer une personne à la fois : la foule avance, mais sans enfoncer la porte.

## En pratique

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 30
Content-Type: application/json

{"erreur": "rythme dépassé"}
```

## Pièges courants

- Limiter seulement par adresse IP.
- Oublier les points coûteux : connexion, envoi de SMS, recherche.

## À retenir

- Brider n'est pas bloquer à vie.
- 429 invite à ralentir.
- Ralentir plutôt que couper.
- Indiquer quand réessayer.
