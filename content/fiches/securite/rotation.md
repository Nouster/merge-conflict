---
mot: ROTATION
titre: Rotation des secrets
niveau: 3
voir_aussi: [REFRESH, SAST, PENTEST]
docs:
  - titre: OWASP – Secrets Management Cheat Sheet
    url: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
defis:
  - affirmation: "Supprimer le commit qui contenait une clé d'API suffit à la sécuriser."
    reponse: faux
    explication: "Elle a pu être copiée entre-temps : il faut la révoquer et en créer une nouvelle."
    phrase: "Supprimer le commit fautif et s'arrêter là : la clé a pu être copiée, il faut la révoquer."
  - affirmation: "Des robots cherchent en permanence des secrets dans les dépôts publics."
    reponse: vrai
    explication: "Une clé publiée peut être testée en quelques minutes."
    phrase: "Croire qu'un dépôt public passe inaperçu : des robots y cherchent des secrets en continu."
---

## Définition

La **rotation** consiste à **remplacer régulièrement** clés, mots de passe et certificats, et **immédiatement** quand l'un d'eux a fuité. Un secret volé ne sert ainsi que peu de temps ; l'automatiser évite d'avoir peur de le faire.

## Analogie

Changer la serrure après avoir perdu ses clés, plutôt que d'espérer que personne ne les trouve.

## En pratique

```bash
# Une clé a fuité : la révoquer, puis en créer une nouvelle
gh secret set API_KEY --body "$(openssl rand -hex 32)"
git log -p -S "sk_live_" --all | head -n 5 # où est-elle apparue ?
```

## Pièges courants

- Supprimer le commit fautif et s'arrêter là : la clé a pu être copiée, il faut la révoquer.
- Croire qu'un dépôt public passe inaperçu : des robots y cherchent des secrets en continu.

## À retenir

- Remplacer régulièrement, et tout de suite après une fuite.
- Révoquer d'abord, nettoyer l'historique ensuite.
- Automatiser pour ne plus avoir peur de le faire.
