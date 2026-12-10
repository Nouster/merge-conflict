---
mot: POIDS
titre: Poids d'une page
niveau: 3
voir_aussi: [PERFORMANCE, WEBP, MINIFIER]
docs:
  - titre: MDN – Performance web
    url: https://developer.mozilla.org/fr/docs/Learn_web_development/Extensions/Performance/why_web_performance
defis:
  - affirmation: "Le poids d'une page, c'est la taille du fichier HTML."
    reponse: faux
    explication: "C'est la somme de tout ce qu'elle charge."
    phrase: "Le poids d'une page est la somme de tout ce qu'elle charge."
  - affirmation: "Les images font souvent la plus grosse part du poids."
    reponse: vrai
    explication: "Bien avant le HTML."
    phrase: "Les images en sont souvent la plus grosse part."
---

## Définition

Le **poids** d'une page est le **total** en octets de tout ce qu'elle télécharge : HTML, CSS, scripts, polices, images, vidéos. Les **images** en sont souvent la plus grosse part. L'onglet Réseau des DevTools en donne le détail.

## Analogie

Le poids d'un sac de randonnée : ce n'est pas le sac, c'est tout ce qu'on y met.

## En pratique

```bash
# Taille d'une ressource, en octets
curl -so /dev/null -w '%{size_download}\n' https://exemple.fr/photo.jpg
```

## Pièges courants

- Regarder seulement le HTML et oublier les images et les polices.
- Ajouter une bibliothèque de 300 Ko pour une seule petite fonction.

## À retenir

- Le poids d'une page est la somme de tout ce qu'elle charge.
- Les images en sont souvent la plus grosse part.
