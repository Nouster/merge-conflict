---
mot: CONTAIN
titre: "Contain (confinement)"
niveau: 3
voir_aussi: [ISOLATE, TRIAGE, RECOVER, PLAYBOOK]
docs:
  - titre: "NIST SP 800-61 – Incident Response"
    url: https://csrc.nist.gov/pubs/sp/800/61/r3/final
defis:
  - affirmation: "Le confinement consiste à tout réinstaller immédiatement."
    reponse: faux
    explication: "On limite d'abord la propagation."
    phrase: "Confiner, c'est empêcher l'extension."
  - affirmation: "Couper un accès compromis relève du confinement."
    reponse: vrai
    explication: "Cela limite les dégâts."
    phrase: "Le confinement limite les dégâts."
---

## Définition

**Contain** est la phase qui **empêche l'incident de s'étendre** : isoler une machine, couper un compte, bloquer un flux, en **préservant les traces**.

## Analogie

Fermer les portes coupe-feu avant de chercher l'origine de l'incendie.

## En pratique

```bash
kubectl cordon node-3                     # plus de nouveaux pods
kubectl label pod web-7 quarantaine=true  # visé par une NetworkPolicy bloquante
usermod --lock --expiredate 1 jean        # compte suspendu
```

## Pièges courants

- Éteindre trop vite et perdre la mémoire vive.
- Prévenir l'attaquant avec une action partielle.

## À retenir

- Confiner, c'est empêcher l'extension.
- Le confinement limite les dégâts.
- Stopper la propagation.
