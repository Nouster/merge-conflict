---
mot: LEAK
titre: Fuite de connexion
niveau: 3
voir_aussi: [POOL, CONNECT, LOCK]
docs:
  - titre: Oracle – Essayer avec ressources (try-with-resources)
    url: https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html
defis:
  - affirmation: "Augmenter la taille du pool règle durablement une fuite de connexion."
    reponse: faux
    explication: "Le pool se remplit à nouveau plus tard ; il faut fermer les connexions."
    phrase: "Augmenter la taille du pool pour cacher la fuite : elle reprend, plus tard."
  - affirmation: "Le pool réutilise les connexions, mais ne les libère pas seul : c'est au code de les fermer."
    reponse: vrai
    explication: "Une connexion non rendue reste occupée et n'est plus disponible pour les autres."
    phrase: "Le pool réutilise les connexions, il ne les libère pas seul."
---

## Définition

Une **fuite de connexion** survient quand une connexion prise dans un pool n'est jamais rendue. Le pool se vide peu à peu, et l'application attend une connexion libre qui ne revient pas.

## Analogie

Une bibliothèque qui prête des livres : un emprunteur qui ne rend jamais son livre finit par vider les rayons.

## En pratique

```text
HikariPool-1 - Connection leak detection triggered for connection ..., stack trace follows
```

Le détecteur signale la connexion et trace la pile d'appel : il suffit de chercher l'endroit où elle n'est pas fermée.

## Pièges courants

- Oublier de fermer une connexion dans une branche d'erreur : l'exception saute le close et le pool se vide.
- Augmenter la taille du pool pour cacher la fuite : elle reprend, plus tard.

## À retenir

- Fermer la connexion, par exemple avec try-with-resources.
- Le pool réutilise les connexions, il ne les libère pas seul.
- Le détecteur de fuite indique où chercher.
