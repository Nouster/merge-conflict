---
mot: REFUSED
titre: "Connexion refusée"
niveau: 3
voir_aussi: [CLOSE]
docs:
  - titre: "Node.js – Erreurs système"
    url: https://nodejs.org/api/errors.html
defis:
  - affirmation: "Un refus de connexion indique qu'aucun service n'écoute sur ce port."
    reponse: vrai
    explication: "Le texte de la fiche le dit : Un refus de connexion indique qu'aucun service n'écoute sur ce port."
    phrase: "Un refus de connexion indique qu'aucun service n'écoute sur ce port."
  - affirmation: "ECONNREFUSED signifie qu'un pare-feu a bloqué la connexion sans répondre."
    reponse: faux
    explication: "Le refus est une réponse immédiate d'un port fermé ; un pare-feu silencieux donne plutôt un délai dépassé."
    phrase: "Confondre ECONNREFUSED et un timeout : un timeout traduit un hôte injoignable ou filtré, un refus un port fermé."
---

## Définition

Une connexion **refusée** (`ECONNREFUSED`) signifie qu'à l'adresse visée aucun service n'écoute sur ce port : la machine répond immédiatement par un rejet. Ce n'est pas un délai dépassé, qui signale plutôt un hôte silencieux ou injoignable.

## Analogie

Sonner à une porte où personne n'habite : on le sait tout de suite, au lieu d'attendre longtemps.

## En pratique

```text
Error: connect ECONNREFUSED 127.0.0.1:3000
    at TCPConnectWrap.afterConnect [as oncomplete]
```

## Pièges courants

- Confondre ECONNREFUSED et un timeout : un timeout traduit un hôte injoignable ou filtré, un refus un port fermé.
- Chercher la panne dans le code : vérifier d'abord que le serveur est démarré et écoute le bon port.

## À retenir

- Un refus de connexion indique qu'aucun service n'écoute sur ce port.
- Un refus vient vite, alors qu'un délai dépassé traduit souvent un pare-feu silencieux.
