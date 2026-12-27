---
mot: NOCLOUD
titre: Datasource NoCloud
niveau: 3
voir_aussi: [PYTHON, ENI]
docs:
  - titre: "cloud-init – NoCloud"
    url: https://cloudinit.readthedocs.io/en/latest/reference/datasources/nocloud.html
defis:
  - affirmation: "NoCloud exige un fournisseur cloud."
    reponse: faux
    explication: "La configuration vient d'un support local ou d'une adresse indiquée."
    phrase: "NoCloud marche sur une machine locale."
  - affirmation: "Un disque étiqueté `cidata` peut fournir `user-data` et `meta-data`."
    reponse: vrai
    explication: "cloud-init le détecte au démarrage."
    phrase: "`cidata` est l'étiquette attendue."
---

## Définition

**NoCloud** est la source de données de cloud-init qui fournit la configuration **sans fournisseur cloud**, par exemple depuis un petit disque.

## Analogie

Glisser ses consignes sur une clé USB quand il n'y a pas de standard à appeler.

## En pratique

```bash
genisoimage -output seed.iso -volid cidata \
  -joliet -rock user-data meta-data   # disque NoCloud
```

## Pièges courants

- Oublier `meta-data`.
- Se tromper d'étiquette de volume.

## À retenir

- NoCloud marche sur une machine locale.
- `cidata` est l'étiquette attendue.
