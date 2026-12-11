---
mot: STDOUT
titre: Sortie standard (stdout)
niveau: 2
voir_aussi: [LOG, CONTENEUR, DOCKER]
docs:
  - titre: The Twelve-Factor App – XI. Logs
    url: https://12factor.net/fr/logs
defis:
  - affirmation: "En conteneur, l'appli doit écrire ses logs dans `/var/log/app.log`."
    reponse: faux
    explication: "Elle écrit sur stdout ; la plateforme collecte."
    phrase: "L'appli écrit ses logs sur stdout ; la plateforme les collecte."
  - affirmation: "`docker logs` affiche ce que l'appli écrit sur stdout et stderr."
    reponse: vrai
    explication: "Rien d'autre."
    phrase: "`docker logs` affiche ce que l'appli écrit sur stdout et stderr."
---

## Définition

**stdout**, la **sortie standard**, est le flux où un programme écrit son texte (`System.out` en Java). Les douze facteurs demandent d'y écrire les logs : c'est la plateforme qui les collecte et les range.

## Analogie

Parler à voix haute dans une salle équipée de micros : on n'a pas besoin de prendre des notes.

## En pratique

```bash
java -jar boutique.jar > sortie.txt 2> erreurs.txt   # 1 = stdout, 2 = stderr
docker logs -f boutique
```

## Pièges courants

- Écrire les logs dans un fichier à l'intérieur du conteneur : personne ne les voit.
- Mélanger messages utiles et bruit de débogage.

## À retenir

- L'appli écrit ses logs sur stdout ; la plateforme les collecte.
- `docker logs` affiche ce que l'appli écrit sur stdout et stderr.
