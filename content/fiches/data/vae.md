---
mot: VAE
titre: "Auto-encodeur variationnel"
niveau: 3
voir_aussi: [AUTOGRAD, BETA, POSTERIOR]
docs:
  - titre: "Kingma & Welling – Auto-Encoding Variational Bayes"
    url: https://arxiv.org/abs/1312.6114
defis:
  - affirmation: "Un VAE encode chaque entrée en une distribution, pas en un point fixe."
    reponse: vrai
    explication: "L'encodeur prédit une moyenne et une variance."
    phrase: "L'encodeur produit une moyenne et une variance, puis on tire un code dans cette distribution."
  - affirmation: "La perte d'un VAE se limite à l'erreur de reconstruction."
    reponse: faux
    explication: "Elle ajoute un terme de divergence KL."
    phrase: "Ne garder que la reconstruction : l'espace latent devient inutilisable pour générer, conservez le terme KL."
---

## Définition

Un **VAE** (auto-encodeur variationnel) apprend **un espace latent continu dont on peut tirer de nouveaux exemples**. L'encodeur produit une moyenne et une variance, puis on tire un code dans cette distribution.

## Analogie

Un portraitiste qui note une zone plausible pour chaque trait, pas une mesure unique.

## En pratique

```python
import torch

def reparametrer(mu, logvar):
    std = torch.exp(0.5 * logvar)
    eps = torch.randn_like(std)  # le hasard est isolé ici
    return mu + eps * std
```

## Pièges courants

- Ne garder que la reconstruction : l'espace latent devient inutilisable pour générer, conservez le terme KL.
- Ignorer l'effondrement du postérieur : surveillez le KL, s'il tombe à zéro le code n'est plus utilisé.

## À retenir

- Latent probabiliste.
- Reconstruction + KL.
