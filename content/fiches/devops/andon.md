---
mot: ANDON
titre: Andon
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Andon
  url: https://www.lean.org/lexicon-terms/andon/
defis:
- affirmation: Le signal andon alerte l'équipe dès qu'un défaut apparaît.
  reponse: vrai
  explication: Rendre le problème visible tout de suite.
  phrase: Rendre le problème visible tout de suite
- affirmation: Le signal andon peut rester allumé des jours sans conséquence.
  reponse: faux
  explication: La réparer devient la priorité de l'équipe.
  phrase: 'Laisser la CI rouge des jours : la réparer devient la priorité de l''équipe.'
---

## Définition

L'andon est un **signal qui rend un problème visible de tous**, au moment où il apparaît. L'équipe s'arrête pour le traiter avant qu'il ne se propage.

## Analogie

L'alarme d'une cuisine, qui fait lever tout le monde avant que le plat brûle.

## En pratique

```yaml
# job qui signale un pipeline rouge
andon:
  stage: .post
  when: on_failure   # ne part qu'en cas d'échec
  script:
    - ./prevenir-equipe.sh
```

## Pièges courants

- Laisser la CI rouge des jours : la réparer devient la priorité de l'équipe.
- Blâmer celui qui donne l'alerte : il faut l'encourager pour que les défauts remontent.

## À retenir

- Rendre le problème visible tout de suite
- Arrêter pour corriger à la source
