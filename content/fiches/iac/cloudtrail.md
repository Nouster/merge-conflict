---
mot: CLOUDTRAIL
titre: CloudTrail
niveau: 3
voir_aussi: [IAM, CONFORMITE, TRACABLE]
docs:
  - titre: Documentation d'AWS – CloudTrail
    url: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html
defis:
  - affirmation: "CloudTrail enregistre le contenu des fichiers stockés."
    reponse: faux
    explication: "Il enregistre les appels d'API."
    phrase: "Garder les journaux dans le compte surveillé : un attaquant peut les effacer."
  - affirmation: "CloudTrail permet de savoir qui a supprimé une ressource, et quand."
    reponse: vrai
    explication: "Même hors Terraform."
    phrase: "On centralise ses journaux hors d'atteinte."
---

## Définition

**CloudTrail** est le service AWS qui **enregistre chaque appel d'API** : qui, quoi, quand, depuis où. On centralise ses journaux dans un compte d'archive que personne ne peut effacer, pour enquêter après un incident.

## Analogie

La caméra de surveillance du hall : elle n'empêche rien, mais montre qui est passé.

## En pratique

```bash
aws cloudtrail lookup-events \
  --lookup-attributes AttributeKey=EventName,AttributeValue=DeleteBucket \
  --max-results 5
```

## Pièges courants

- Garder les journaux dans le compte surveillé : un attaquant peut les effacer.
- Ne jamais les consulter : ils ne servent qu'au jour de l'incident.

## À retenir

- CloudTrail enregistre qui fait quoi, via chaque appel d'API.
- On centralise ses journaux hors d'atteinte.
