---
mot: MASKED
titre: "Secret masqué"
niveau: 2
voir_aussi: [STATEFUL, INJECT, ADMIN]
docs:
  - titre: "GitHub Docs – Secret masqué"
    url: https://docs.github.com/en/actions/concepts/security/secrets
defis:
  - affirmation: "Un secret transformé peut échapper au masquage."
    reponse: vrai
    explication: "Un secret **masqué** est remplacé par des astérisques dans les logs."
    phrase: "Caché à l'affichage."
  - affirmation: "Un secret masqué ne peut jamais fuiter."
    reponse: faux
    explication: "Écrire un secret dans un fichier publié le révèle."
    phrase: "Le masquage n'est pas une protection absolue : une valeur transformée s'affiche."
---

## Définition

Un secret **masqué** est remplacé par des astérisques dans les logs.

## Analogie

Un code bancaire caché sur le ticket.

## En pratique

```bash
echo "::add-mask::$TOKEN"   # masque cette valeur
```

## Pièges courants

- Le masquage n'est pas une protection absolue : une valeur transformée s'affiche.
- Écrire un secret dans un fichier publié le révèle.

## À retenir

- Caché à l'affichage.
- Ne pas transformer.
