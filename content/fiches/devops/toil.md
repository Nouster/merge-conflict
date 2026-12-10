---
mot: TOIL
titre: Toil (labeur répétitif)
niveau: 1
voir_aussi: [OPS, CULTURE, CRON]
docs:
  - titre: Google SRE Book – Eliminating Toil
    url: https://sre.google/sre-book/eliminating-toil/
defis:
  - affirmation: "Tout travail manuel est du toil."
    reponse: faux
    explication: "Seulement le travail répétitif, automatisable et sans valeur durable."
    phrase: "Le toil est répétitif, automatisable et sans valeur durable."
  - affirmation: "Les SRE de Google visent moins de 50 % de leur temps en toil."
    reponse: vrai
    explication: "Le reste va à l'amélioration."
    phrase: "Les SRE de Google visent moins de 50 % de leur temps en toil."
---

## Définition

Le **toil** est le travail **manuel, répétitif et automatisable**, qui n'apporte rien de durable : relancer un service à la main, copier des fichiers chaque semaine. On cherche à l'automatiser.

## Analogie

Vider l'eau d'une barque qui fuit au lieu de boucher le trou.

## En pratique

```bash
# avant : relancer à la main chaque matin. Après : une tâche planifiée
echo "0 6 * * * systemctl restart boutique" | crontab -
```

## Pièges courants

- Compter le toil comme du travail utile parce qu'il occupe.
- Automatiser sans comprendre pourquoi la tâche revient.

## À retenir

- Le toil est répétitif, automatisable et sans valeur durable.
- Les SRE de Google visent moins de 50 % de leur temps en toil.
