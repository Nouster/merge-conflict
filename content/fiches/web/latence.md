---
mot: LATENCE
titre: Latence
niveau: 3
voir_aussi: [CDN, TIMEOUT, WEBSOCKET]
docs:
  - titre: MDN – Latence (glossaire)
    url: https://developer.mozilla.org/fr/docs/Glossary/Latency
defis:
  - affirmation: "Une connexion avec plus de débit réduit toujours la latence."
    reponse: faux
    explication: "Le débit augmente la quantité transportée, pas le temps du trajet."
    phrase: "Croire qu'une connexion plus rapide réduit la latence : le débit augmente, pas le temps de trajet."
  - affirmation: "Dix appels enchaînés un par un paient dix fois la latence."
    reponse: vrai
    explication: "Chaque aller-retour la paie."
    phrase: "Chaque aller-retour la paie."
---

## Définition

La **latence** est le **temps de trajet** d'un message, quelle que soit sa taille : établir la connexion, aller jusqu'au serveur, revenir. Elle s'additionne à chaque **aller-retour** : dix appels enchaînés l'un après l'autre coûtent dix fois la latence.

## Analogie

Le trajet jusqu'à la boulangerie : que tu achètes une baguette ou dix, l'aller-retour dure pareil.

## En pratique

```bash
# Temps de connexion et temps jusqu'au premier octet de la réponse
curl -o /dev/null -s -w "connexion %{time_connect}s, premier octet %{time_starttransfer}s\n" https://api.exemple.fr/livres
```

## Pièges courants

- Croire qu'une connexion plus rapide réduit la latence : le débit augmente, pas le temps de trajet.
- Enchaîner les appels un par un (un par élément d'une liste) : la latence se multiplie.
- Ne regarder que la moyenne : ce sont les réponses les plus lentes (p99) que les utilisateurs remarquent.

## À retenir

- Le temps du trajet, pas la quantité transportée.
- Chaque aller-retour la paie.
- Surveiller les percentiles (p95, p99), pas la moyenne.
