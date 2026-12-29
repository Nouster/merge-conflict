---
mot: HELM
titre: HELM
niveau: 2
voir_aussi: []
docs:
- titre: helm.sh
  url: https://helm.sh/docs/
defis:
- affirmation: Charts et valeurs.
  reponse: vrai
  explication: Helm installe des applications Kubernetes à partir de charts paramétrables..
  phrase: Charts et valeurs.
- affirmation: 'Bonne idée : modifier les objets avec kubectl.'
  reponse: faux
  explication: La prochaine mise à jour les écrase.
  phrase: 'Modifier les objets avec kubectl : la prochaine mise à jour les écrase.'
---

## Définition

**Helm** installe des applications Kubernetes à partir de **charts** paramétrables.

## Analogie

Un installateur avec ses réglages, pour tout un ensemble d'objets.

## En pratique

```bash
helm upgrade --install web ./chart # installe ou met à jour
```

## Pièges courants

- Modifier les objets avec kubectl : la prochaine mise à jour les écrase.
- Mettre des mots de passe en clair dans values.yaml : utiliser un coffre.

## À retenir

- Charts et valeurs.
- Retour arrière avec `rollback`.
