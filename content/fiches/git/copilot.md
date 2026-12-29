---
mot: COPILOT
titre: GitHub Copilot
niveau: 1
voir_aussi: []
docs:
- titre: Documentation GitHub Copilot
  url: https://docs.github.com/en/copilot
defis:
- affirmation: Le code suggéré par Copilot doit être relu avant d'être intégré.
  reponse: vrai
  explication: Toujours relire ce qu'il propose.
  phrase: Toujours relire ce qu'il propose
- affirmation: Le code suggéré par Copilot peut être intégré sans le lire.
  reponse: faux
  explication: Le code proposé peut être faux ou vulnérable.
  phrase: 'Accepter une suggestion sans la lire : le code proposé peut être faux ou vulnérable.'
---

## Définition

Copilot est **l'assistant d'IA de GitHub** qui suggère du code et peut relire des pull requests. Il accélère le travail, mais ses propositions se vérifient comme celles d'un collègue.

## Analogie

Un passager qui propose l'itinéraire, pendant que le conducteur reste responsable.

## En pratique

```text
Pull request > Reviewers > Copilot
Copilot laisse des commentaires   <- aucune approbation
Suggestion : Commit suggestion
Relire le diff avant d'accepter
L'équipe garde la décision de merger
```

## Pièges courants

- Accepter une suggestion sans la lire : le code proposé peut être faux ou vulnérable.
- Compter sa revue comme une approbation : elle ne satisfait pas la règle de relecture obligatoire.

## À retenir

- Toujours relire ce qu'il propose
- Sa revue ne remplace pas celle d'un humain
