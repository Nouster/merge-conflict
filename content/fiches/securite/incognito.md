---
mot: INCOGNITO
titre: "Navigation privée"
niveau: 1
voir_aussi: [BROWSER, COOKIE, PRIVACY]
docs:
  - titre: Cybermalveillance – Bonnes pratiques
    url: https://www.cybermalveillance.gouv.fr/bonnes-pratiques
defis:
  - affirmation: "En navigation privée, personne ne peut savoir quels sites je visite."
    reponse: faux
    explication: "Seul l'appareil oublie."
    phrase: "La navigation privée n'efface que les traces locales."
  - affirmation: "En navigation privée, le réseau voit toujours les connexions."
    reponse: vrai
    explication: "Le mode ne chiffre ni ne cache le trafic."
    phrase: "Les sites, l'employeur et le fournisseur d'accès voient toujours le trafic."
---

## Définition

Le mode **incognito** ouvre une session de navigation **sans conserver historique ni cookies sur l'appareil** après fermeture. Il ne masque pas votre activité aux sites ni au réseau.

## Analogie

Effacer ses traces chez soi n'empêche pas les voisins de vous avoir vu sortir.

## En pratique

```bash
# Lancer une fenêtre privée en ligne de commande
firefox --private-window https://www.exemple.fr
```

## Pièges courants

- Croire qu'on devient anonyme.
- Penser que les fichiers téléchargés disparaissent à la fermeture.

## À retenir

- La navigation privée n'efface que les traces locales.
- Les sites, l'employeur et le fournisseur d'accès voient toujours le trafic.
