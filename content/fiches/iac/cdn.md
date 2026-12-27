---
mot: CDN
titre: CDN
niveau: 1
voir_aussi: [CLOUD, STORAGE]
docs:
  - titre: Documentation d'Amazon CloudFront
    url: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html
defis:
  - affirmation: "Un CDN remplace forcément le serveur d'origine."
    reponse: faux
    explication: "Il met en cache le contenu et interroge l'origine au besoin."
    phrase: "Supprimer l'origine en croyant que le CDN garde tout."
  - affirmation: "Un CDN rapproche le contenu des visiteurs."
    reponse: vrai
    explication: "Des points de présence répartis réduisent la latence."
    phrase: "Plus près, donc plus rapide."
---

## Définition

Un **CDN** (*Content Delivery Network*) est un réseau de serveurs qui **met en cache** le contenu et le sert **près des visiteurs**.

## Analogie

Des dépôts de quartier au lieu d'un seul entrepôt lointain.

## En pratique

```bash
aws cloudfront create-invalidation \
  --distribution-id E123EXAMPLE --paths "/*"
```

## Pièges courants

- Supprimer l'origine en croyant que le CDN garde tout.
- Mettre en cache des pages personnelles.

## À retenir

- Plus près, donc plus rapide.
- L'origine reste la source.
