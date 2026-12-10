---
mot: ISOLER
titre: Isoler une machine
niveau: 3
voir_aussi: [CONFINER, EDR, FORENSIQUE]
docs:
  - titre: NIST – SP 800-61 Incident Handling Guide
    url: https://csrc.nist.gov/pubs/sp/800/61/r3/final
defis:
  - affirmation: "Pour isoler un poste infecté, on l'éteint."
    reponse: faux
    explication: "On le débranche du réseau, allumé."
    phrase: "On isole en coupant le réseau, sans éteindre."
  - affirmation: "Un EDR peut isoler un poste à distance en un clic."
    reponse: vrai
    explication: "Il ne garde que le lien avec la console."
    phrase: "Un EDR peut isoler un poste à distance."
---

## Définition

**Isoler** une machine, c'est la **couper du réseau** pour qu'elle ne contamine rien et ne communique plus avec l'attaquant, **sans l'éteindre** : la mémoire vive garde des indices. Un EDR le fait à distance en ne gardant que le lien avec sa console.

## Analogie

Mettre un malade en chambre isolée, sans le renvoyer chez lui : on veut encore l'examiner.

## En pratique

```bash
# Couper toutes les interfaces réseau d'un poste Linux, sans l'éteindre
sudo nmcli networking off
```

## Pièges courants

- Éteindre la machine et perdre la mémoire vive.
- La laisser branchée « le temps de regarder ».

## À retenir

- On isole en coupant le réseau, sans éteindre.
- Un EDR peut isoler un poste à distance.
