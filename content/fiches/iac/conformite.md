---
mot: CONFORMITE
titre: Conformité
niveau: 3
voir_aussi: [POLICY, CHECKOV, CLOUDTRAIL]
docs:
  - titre: CIS – Benchmarks
    url: https://www.cisecurity.org/cis-benchmarks
defis:
  - affirmation: "La conformité se vérifie une fois par an."
    reponse: faux
    explication: "En continu, avec des règles en code."
    phrase: "Préparer l'audit en urgence au lieu de vérifier en continu."
  - affirmation: "Un référentiel comme CIS liste des points de contrôle vérifiables automatiquement."
    reponse: vrai
    explication: "Par des outils."
    phrase: "Les référentiels fournissent des points de contrôle automatisables."
---

## Définition

La **conformité**, c'est respecter des **normes** (RGPD, ISO 27001, référentiel CIS) et des règles internes. Avec l'IaC, une grande partie se vérifie **automatiquement et en continu** : chiffrement activé, journaux conservés, accès publics fermés.

## Analogie

Le contrôle sanitaire d'un restaurant, mais fait chaque jour par une sonde automatique.

## En pratique

```bash
checkov -d . --framework terraform --check CKV_AWS_18,CKV_AWS_21
```

## Pièges courants

- Préparer l'audit en urgence au lieu de vérifier en continu.
- Croire qu'un score de 100 % suffit : les règles ne couvrent pas tout.

## À retenir

- La conformité se vérifie en continu, par du code.
- Les référentiels fournissent des points de contrôle automatisables.
