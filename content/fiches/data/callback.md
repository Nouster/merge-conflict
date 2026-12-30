---
mot: CALLBACK
titre: "Callback"
niveau: 3
voir_aussi: [PATIENCE, MONITOR, STOPPING]
docs:
  - titre: "Transformers – Callbacks"
    url: https://huggingface.co/docs/transformers/main_classes/callback
defis:
  - affirmation: "Un callback lent ralentit la boucle qui l'appelle."
    reponse: vrai
    explication: "L'appel est synchrone."
    phrase: "Mettre un traitement lent dans un callback appelé à chaque pas : l'espacer, car la boucle attend qu'il finisse."
  - affirmation: "C'est au code du callback de décider à quel moment la boucle l'appelle."
    reponse: faux
    explication: "La boucle fixe les moments d'appel."
    phrase: "La boucle décide quand appeler, vous décidez quoi faire."
---

## Définition

Un **callback** est **du code que l'on confie à une boucle pour qu'elle l'appelle à des moments précis** : fin d'époque, évaluation, sauvegarde. Il sert à journaliser, alerter ou arrêter sans réécrire la boucle.

## Analogie

Laisser son numéro au garagiste : c'est lui qui appelle quand la voiture atteint l'étape prévue.

## En pratique

```python
class ArretSurSeuil:
    def on_epoch_end(self, epoch, loss):
        return loss < 0.3          # True : demander l'arrêt

def entrainer(pertes, callbacks):
    for epoch, loss in enumerate(pertes):
        stop = [cb.on_epoch_end(epoch, loss) for cb in callbacks]
        if any(stop):
            return epoch
    return len(pertes) - 1

print(entrainer([0.9, 0.5, 0.2, 0.1], [ArretSurSeuil()]))  # 2
```

## Pièges courants

- Mettre un traitement lent dans un callback appelé à chaque pas : l'espacer, car la boucle attend qu'il finisse.
- Arrêter tôt en surveillant la perte d'entraînement : surveiller une métrique de validation.

## À retenir

- La boucle décide quand appeler, vous décidez quoi faire.
- Un callback s'exécute de façon synchrone, sauf mention contraire.
- L'arrêt anticipé est un callback classique.
