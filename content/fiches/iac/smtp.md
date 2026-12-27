---
mot: SMTP
titre: "SMTP"
niveau: 2
voir_aussi: [IAM, PROVIDER]
docs:
  - titre: "RFC 5321 – Simple Mail Transfer Protocol"
    url: https://www.rfc-editor.org/rfc/rfc5321
defis:
  - affirmation: "SMTP sert à consulter sa boîte aux lettres."
    reponse: faux
    explication: "La lecture passe par IMAP ou POP ; SMTP envoie."
    phrase: "Utiliser la clé secrète IAM telle quelle comme mot de passe SMTP."
  - affirmation: "SMTP transporte le courrier d'un serveur à un autre."
    reponse: vrai
    explication: "C'est son rôle d'origine."
    phrase: "ton application le remet à un serveur, qui le fait suivre."
---

## Définition

**SMTP** est le protocole d'**envoi** du courrier électronique : ton application le remet à un serveur, qui le fait suivre.

## Analogie

La boîte jaune de la poste : on y dépose une lettre, on n'y lit pas son courrier.

## En pratique

```hcl
# mot de passe SMTP d'Amazon SES, dérivé d'une clé IAM
output "mot_de_passe_smtp" {
  value     = aws_iam_access_key.mail.ses_smtp_password_v4
  sensitive = true
}
```

## Pièges courants

- Utiliser la clé secrète IAM telle quelle comme mot de passe SMTP.
- S'étonner que le port 25 ne sorte pas d'EC2 : il est restreint par défaut.

## À retenir

- SMTP envoie.
- IMAP et POP lisent.
