---
mot: "ISR"
titre: "Régénération incrémentale"
niveau: 3
voir_aussi: [SSG, CSR]
docs:
  - titre: Documentation officielle
    url: https://nextjs.org/docs
defis:
  - reponse: vrai
    affirmation: "Une page ISR reste servie depuis le cache pendant la régénération."
    explication: "Les visiteurs n'attendent pas la régénération."
    phrase: "Une page ISR reste servie depuis le cache pendant la régénération."
  - reponse: faux
    affirmation: "Une page ISR est reconstruite à chaque visite."
    explication: "La durée `revalidate` fixe la fraîcheur maximale de la page statique."
    phrase: "La durée `revalidate` fixe la fraîcheur maximale de la page statique."
---

## Définition

L'**ISR** (régénération statique incrémentale) de Next.js reconstruit une page statique après une durée donnée, sans rebuild complet du site. La version précédente reste servie pendant la régénération.

## Analogie

Comme un journal qui réimprime une seule édition à intervalle régulier, sans refaire tout le stock.

## En pratique

```javascript
export const revalidate = 60;

export default function Page() {
  return null;
}
```

## Pièges courants

- `revalidate` est une durée en secondes, pas un nombre de visites.
- L'ISR n'est pas du temps réel : la page peut rester ancienne pendant la durée choisie.

## À retenir

- Une page ISR reste servie depuis le cache pendant la régénération.
- La durée `revalidate` fixe la fraîcheur maximale de la page statique.
