---
mot: STANDBY
titre: Serveur standby
niveau: 1
voir_aussi: []
docs:
- titre: Documentation Serveur standby
  url: https://www.postgresql.org/docs/current/warm-standby.html
defis:
- affirmation: Un serveur standby peut être promu quand le primaire tombe.
  reponse: vrai
  explication: Il suit le primaire en continu.
  phrase: Il suit le primaire en continu.
- affirmation: Un standby protège d'un DELETE accidentel car il ne le rejoue pas.
  reponse: faux
  explication: Une suppression accidentelle y est aussi rejouée.
  phrase: 'Le prendre pour une archive : une suppression accidentelle y est aussi rejouée.'
---

## Définition

Serveur qui **rejoue en continu les changements du primaire pour le remplacer en cas de panne**. Il réduit la durée d'interruption.

## Analogie

La roue de secours, déjà gonflée et prête à monter.

## En pratique

```text
# PostgreSQL : créer un serveur de secours
pg_basebackup -h primaire -U repli \
  -D /var/lib/postgresql/data \
  -R   # -R écrit la configuration de standby
```

## Pièges courants

- Le prendre pour une archive : une suppression accidentelle y est aussi rejouée.
- Croire la bascule automatique d'office : il faut un outil ou une promotion manuelle.

## À retenir

- Il suit le primaire en continu.
- La promotion en fait le nouveau primaire.
