---
mot: LOG
titre: Logs
niveau: 1
voir_aussi: [MONITORING, OBSERVABILITE, ALERTE]
docs:
  - titre: SLF4J – User manual
    url: https://www.slf4j.org/manual.html
defis:
  - affirmation: "On n'écrit jamais de secrets dans les logs."
    reponse: vrai
    explication: "Ni mots de passe, ni données personnelles."
    phrase: "Jamais de secrets dedans."
  - affirmation: "Tout loguer en `DEBUG` en production ne coûte rien."
    reponse: faux
    explication: "Le coût et le bruit sont énormes."
    phrase: "Tout loguer en `DEBUG` en production : coût et bruit énormes."
---

## Définition

Les **logs** sont les messages qu'écrit l'application pour raconter ce qu'elle fait : démarrage, requêtes, erreurs. Chaque message a un **niveau** (`ERROR`, `WARN`, `INFO`, `DEBUG`). En production, on les collecte au même endroit et on les écrit de préférence en **JSON** pour pouvoir les filtrer.

## Analogie

La boîte noire d'un avion : en temps normal personne ne la lit, mais après un incident, c'est elle qui permet de comprendre.

## En pratique

```bash
docker logs --since 10m mon-app | grep ERROR
kubectl logs deployment/api --tail=100 -f
journalctl -u mon-app --since "1 hour ago"
```

## Pièges courants

- Écrire des mots de passe ou des données personnelles dans les logs.
- Tout loguer en `DEBUG` en production : coût et bruit énormes.
- Utiliser `System.out.println` au lieu d'une bibliothèque de logs.

## À retenir

- Un niveau par message : ERROR, WARN, INFO, DEBUG.
- Centralisés et structurés (JSON).
- Jamais de secrets dedans.
