---
mot: CONFINER
titre: Confinement d'un incident
niveau: 3
voir_aussi: [ISOLER, REVOQUER, LATERAL]
docs:
  - titre: NIST – SP 800-61 Incident Handling Guide
    url: https://csrc.nist.gov/pubs/sp/800/61/r3/final
defis:
  - affirmation: "La première chose à faire est de tout réinstaller."
    reponse: faux
    explication: "On confine d'abord."
    phrase: "On confine avant de nettoyer."
  - affirmation: "Confiner, c'est empêcher l'attaque de s'étendre sans détruire les traces."
    reponse: vrai
    explication: "L'enquête vient ensuite."
    phrase: "Confiner empêche la propagation sans détruire les traces."
---

## Définition

**Confiner** un incident, c'est **arrêter sa propagation** : isoler les machines touchées, bloquer les adresses de l'attaquant, désactiver les comptes compromis. On le fait **avant** de nettoyer, et sans effacer les traces utiles à l'enquête.

## Analogie

Fermer les portes coupe-feu avant d'éteindre l'incendie pièce par pièce.

## En pratique

```bash
# Bloquer le serveur de commande de l'attaquant sur le pare-feu
sudo nft add rule inet filter output ip daddr 203.0.113.66 drop
```

## Pièges courants

- Tout réinstaller avant de comprendre par où l'attaquant est entré.
- Prévenir l'attaquant en agissant de façon visible trop tôt.

## À retenir

- On confine avant de nettoyer.
- Confiner empêche la propagation sans détruire les traces.
