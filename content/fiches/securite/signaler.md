---
mot: SIGNALER
titre: Signaler une arnaque
niveau: 1
voir_aussi: [HAMECONNAGE, SMISHING, URGENCE]
docs:
  - titre: Cybermalveillance.gouv.fr – Signaler
    url: https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/hameconnage-phishing
defis:
  - affirmation: "Supprimer un faux message suffit."
    reponse: faux
    explication: "Le signaler protège aussi les autres."
    phrase: "Signaler un faux message protège aussi les autres."
  - affirmation: "En France, on transfère un SMS frauduleux au 33700."
    reponse: vrai
    explication: "C'est gratuit."
    phrase: "En France, on transfère un SMS frauduleux au 33700."
---

## Définition

**Signaler** un faux message aide à le bloquer pour tout le monde. En France : **33700** pour les SMS et appels, **signal-spam.fr** pour les courriels, **Pharos** pour les contenus illicites. En entreprise, on prévient l'équipe sécurité, qui peut retirer le message de toutes les boîtes.

## Analogie

Prévenir les voisins qu'un faux agent du gaz fait du porte-à-porte.

## En pratique

```bash
# En entreprise : transférer le message en pièce jointe, avec ses en-têtes
cp ~/Mail/suspect.eml ~/a-signaler/
```

## Pièges courants

- Supprimer le message sans prévenir personne.
- Avoir honte d'avoir cliqué et ne rien dire : chaque minute compte.

## À retenir

- Signaler un faux message protège aussi les autres.
- En France, on transfère un SMS frauduleux au 33700.
