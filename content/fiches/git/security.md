---
mot: "SECURITY"
titre: "Sécurité du dépôt"
niveau: 2
voir_aussi: [CVE, AUDIT]
docs:
  - titre: "Documentation GitHub – Sécurité du dépôt"
    url: https://docs.github.com/en/code-security/getting-started/adding-a-security-policy-to-your-repository
defis:
  - affirmation: "Une faille se signale dans un ticket public."
    reponse: faux
    explication: "On utilise un canal privé."
    phrase: "Signaler une faille dans un ticket public."
  - affirmation: "Un dépôt peut publier un avis de sécurité."
    reponse: vrai
    explication: "`SECURITY.md` dit comment signaler."
    phrase: "`SECURITY.md` dit comment signaler."
---

## Définition

L'onglet **Security** réunit la **politique**, les avis et les alertes d'un dépôt.

## Analogie

Le tableau des consignes et des alarmes.

## En pratique

```bash
gh api repos/ada/projet/vulnerability-alerts
```

## Pièges courants

- Signaler une faille dans un ticket public.
- Laisser les alertes s'accumuler.

## À retenir

- `SECURITY.md` dit comment signaler.
- Les alertes y sont listées.
