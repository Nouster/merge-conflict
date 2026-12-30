---
mot: PATIENCE
titre: "Patience"
niveau: 3
voir_aussi: [STOPPING, CALLBACK]
docs:
  - titre: "PyTorch – ReduceLROnPlateau"
    url: https://pytorch.org/docs/stable/generated/torch.optim.lr_scheduler.ReduceLROnPlateau.html
  - titre: "Transformers – Callbacks"
    url: https://huggingface.co/docs/transformers/main_classes/callback
defis:
  - affirmation: "La patience compte les évaluations sans progrès tolérées avant d'agir."
    reponse: vrai
    explication: "C'est un délai."
    phrase: "La patience est **le nombre d'évaluations sans amélioration que l'on tolère avant d'agir** : arrêter ou baisser le taux d'apprentissage."
  - affirmation: "Une patience de zéro est le réglage le plus sûr face à une métrique bruitée."
    reponse: faux
    explication: "Le bruit déclencherait aussitôt."
    phrase: "Réagir au premier faux pas : une métrique bruitée déclenche trop tôt, laissez quelques évaluations de marge."
---

## Définition

La patience est **le nombre d'évaluations sans amélioration que l'on tolère avant d'agir** : arrêter ou baisser le taux d'apprentissage. Elle évite de prendre un palier passager pour la fin des progrès.

## Analogie

Attendre quelques bus avant de décider de rentrer à pied.

## En pratique

```python
meilleur, attente, patience = float("inf"), 0, 2

for epoque, perte in enumerate([0.9, 0.7, 0.72, 0.71, 0.73, 0.6]):
    if perte < meilleur:
        meilleur, attente = perte, 0  # progrès : on repart à zéro
    else:
        attente += 1
    if attente >= patience:
        print("arrêt à l'époque", epoque)
        break
```

## Pièges courants

- Réagir au premier faux pas : une métrique bruitée déclenche trop tôt, laissez quelques évaluations de marge.
- Garder les poids de la dernière époque : restaurez ceux de la meilleure.

## À retenir

- Tolérance avant d'arrêter.
- À régler selon le bruit de la métrique.
