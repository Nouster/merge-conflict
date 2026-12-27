---
mot: TRACE
titre: "TF_LOG=TRACE"
niveau: 3
voir_aussi: [DETAILED, DIFFMODE]
docs:
  - titre: "Terraform – Débogage"
    url: https://developer.hashicorp.com/terraform/internals/debugging
defis:
  - affirmation: "`DEBUG` est le niveau le plus détaillé de `TF_LOG`."
    reponse: faux
    explication: "`TRACE` est encore plus bavard."
    phrase: "S'arrêter à `DEBUG` quand il manque des détails."
  - affirmation: "`TF_LOG_PATH` permet d'écrire les journaux dans un fichier."
    reponse: vrai
    explication: "La variable indique le fichier qui les reçoit."
    phrase: "On peut garder la trace dans un fichier."
---

## Définition

**`TRACE`** est le niveau le **plus détaillé** de la variable `TF_LOG`. Il aide à comprendre ce que Terraform et ses providers font.

## Analogie

La boîte noire d'un avion : tout est noté, même ce qui paraît sans intérêt.

## En pratique

```bash
# journal complet dans un fichier
TF_LOG=TRACE TF_LOG_PATH=tf.log terraform plan
```

## Pièges courants

- S'arrêter à `DEBUG` quand il manque des détails.
- Partager un journal sans le relire : il peut contenir des secrets.

## À retenir

- On peut garder la trace dans un fichier.
- `TF_LOG=TRACE` dit tout.
