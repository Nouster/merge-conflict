---
mot: PREUVE
titre: Preuve numérique
niveau: 3
voir_aussi: [SCELLER, FORENSIQUE, CNIL]
docs:
  - titre: ANSSI – Recommandations pour la réponse à incident
    url: https://cyber.gouv.fr/publications
defis:
  - affirmation: "Une preuve numérique modifiée par erreur reste recevable."
    reponse: faux
    explication: "Elle peut être écartée."
    phrase: "Une preuve modifiée peut être écartée."
  - affirmation: "On conserve les journaux avant de les faire tourner."
    reponse: vrai
    explication: "Sinon ils sont écrasés."
    phrase: "On conserve les journaux avant leur rotation."
---

## Définition

Une **preuve numérique** établit les faits : journaux, copies de disque, captures réseau, courriels. Pour rester **recevable** (plainte, assurance), elle doit être collectée **sans modification**, scellée et tracée. On **conserve** les journaux avant qu'ils soient écrasés par la rotation.

## Analogie

Une pièce à conviction dans un sachet scellé, étiquetée et signée.

## En pratique

```bash
# Mettre de côté les journaux avant leur rotation
sudo tar czf /mnt/preuves/journaux-$(date +%F).tgz /var/log/auth.log* /var/log/nginx/
```

## Pièges courants

- Laisser la rotation des journaux effacer les traces de l'attaque.
- Modifier une preuve en l'ouvrant dans un éditeur.

## À retenir

- Une preuve modifiée peut être écartée.
- On conserve les journaux avant leur rotation.
