---
mot: "APACHE"
titre: "Licence Apache 2.0"
niveau: 2
voir_aussi: [MIT, BREAKING]
docs:
  - titre: "Documentation référence – Licence Apache 2.0"
    url: https://www.apache.org/licenses/LICENSE-2.0
defis:
  - affirmation: "La licence Apache oblige à publier son code dérivé."
    reponse: faux
    explication: "Elle est permissive."
    phrase: "Retirer le fichier NOTICE d'un projet repris."
  - affirmation: "Elle permet l'usage commercial."
    reponse: vrai
    explication: "Elle traite des brevets."
    phrase: "Elle traite des brevets."
---

## Définition

La licence **Apache 2.0** est permissive et **accorde aussi des droits sur les brevets**.

## Analogie

Une autorisation détaillée, clause par clause.

## En pratique

```bash
gh repo create mon-projet --public --license apache-2.0
```

## Pièges courants

- Retirer le fichier NOTICE d'un projet repris.
- La confondre avec une licence à copyleft.

## À retenir

- Elle traite des brevets.
- Les modifications doivent être signalées.
