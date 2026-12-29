---
mot: RECEIVE
titre: Réception d'un push
niveau: 2
voir_aussi: []
docs:
- titre: Documentation Réception d'un push
  url: https://git-scm.com/docs/githooks
defis:
- affirmation: Un hook pre-receive qui échoue fait rejeter le push.
  reponse: vrai
  explication: pre-receive peut rejeter un push.
  phrase: pre-receive peut rejeter un push
- affirmation: Un hook pre-receive installé dans son propre clone bloque ses push.
  reponse: faux
  explication: Il s'exécute sur le serveur qui reçoit le push.
  phrase: 'Placer pre-receive dans son clone : il s''exécute sur le serveur qui reçoit le push.'
---

## Définition

La réception est **le traitement d'un push côté serveur**, assuré par git-receive-pack. Des hooks peuvent alors refuser des commits avant qu'ils soient acceptés.

## Analogie

Le contrôle à la réception d'un entrepôt, qui peut renvoyer une livraison.

## En pratique

```bash
#!/bin/sh
# hooks/pre-receive sur le serveur
while read old new ref; do
  [ "$ref" = "refs/heads/main" ] && exit 1
done
exit 0
```

## Pièges courants

- Placer pre-receive dans son clone : il s'exécute sur le serveur qui reçoit le push.
- Attendre de post-receive un refus : il s'exécute après la mise à jour des références.

## À retenir

- pre-receive peut rejeter un push
- post-receive sert à notifier ou déployer
