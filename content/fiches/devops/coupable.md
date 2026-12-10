---
mot: COUPABLE
titre: Sans coupable (blameless)
niveau: 3
voir_aussi: [POSTMORTEM, CULTURE, EMPATHIE]
docs:
  - titre: "Google SRE Book – Postmortem Culture: Learning from Failure"
    url: https://sre.google/sre-book/postmortem-culture/
defis:
  - affirmation: "Une revue sans coupable veut dire que personne n'est responsable de rien."
    reponse: faux
    explication: "On cherche ce qui a permis l'erreur."
    phrase: "On cherche ce qui a permis l'erreur, pas qui l'a faite."
  - affirmation: "Chercher un coupable pousse les gens à cacher leurs erreurs."
    reponse: vrai
    explication: "On apprend moins."
    phrase: "Chercher un coupable pousse les gens à cacher leurs erreurs."
---

## Définition

Une revue d'incident **sans coupable** (blameless) cherche **ce qui a permis** l'erreur (process, outils, contexte) plutôt que **qui** l'a faite. Les gens racontent alors honnêtement ce qui s'est passé.

## Analogie

Une boîte noire d'avion : on l'analyse pour que l'accident ne se reproduise pas, pas pour punir.

## En pratique

```bash
# dans le postmortem : des faits et des actions, pas de noms à blâmer
echo "Cause : la commande de migration n'avait pas de garde-fou en prod" >> postmortem.md
```

## Pièges courants

- Nommer la personne « fautive » dans le compte rendu.
- Conclure par « faire plus attention » au lieu de changer le système.

## À retenir

- On cherche ce qui a permis l'erreur, pas qui l'a faite.
- Chercher un coupable pousse les gens à cacher leurs erreurs.
