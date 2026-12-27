---
mot: RECOVER
titre: "Recover (rétablissement)"
niveau: 3
voir_aussi: [BACKUP, CONTAIN, PLAYBOOK]
docs:
  - titre: "NIST – Cybersecurity Framework"
    url: https://www.nist.gov/cyberframework
defis:
  - affirmation: "Dès que les services redémarrent, la cause n'a plus d'importance."
    reponse: faux
    explication: "Sans correction, l'attaque peut revenir."
    phrase: "On corrige la cause avant de rétablir."
  - affirmation: "Le rétablissement s'appuie sur des sauvegardes testées."
    reponse: vrai
    explication: "Une sauvegarde non testée peut être inutilisable."
    phrase: "Rétablir demande des sauvegardes vérifiées."
---

## Définition

**Recover** est la phase qui **remet les services en état** après un incident : restaurer des données saines, vérifier, surveiller, puis tirer les leçons.

## Analogie

Après un dégât des eaux : on répare la fuite, puis on remet les meubles.

## En pratique

```bash
sha256sum -c sauvegarde.sql.sha256    # vérifier la copie
psql app < sauvegarde.sql             # restaurer sur un système assaini
```

## Pièges courants

- Restaurer une sauvegarde déjà compromise.
- Oublier de renouveler les secrets avant de rouvrir.

## À retenir

- On corrige la cause avant de rétablir.
- Rétablir demande des sauvegardes vérifiées.
- Assainir, restaurer, surveiller.
