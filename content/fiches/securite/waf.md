---
mot: WAF
titre: Pare-feu applicatif (WAF)
niveau: 2
voir_aussi: [OWASP, DENYLIST, FIREWALL]
docs:
  - titre: OWASP – ModSecurity Core Rule Set
    url: https://coreruleset.org/
defis:
  - affirmation: "Un WAF dispense de corriger le code."
    reponse: faux
    explication: "Il ne fait que gagner du temps."
    phrase: "Un WAF gagne du temps, il ne remplace pas un correctif."
  - affirmation: "Un WAF lit le contenu des requêtes HTTP."
    reponse: vrai
    explication: "Pas seulement les ports."
    phrase: "Il lit le contenu des requêtes HTTP."
---

## Définition

Un **WAF** (Web Application Firewall) se place **devant** une application et **filtre** les requêtes HTTP qui ressemblent à des attaques connues : injections, XSS, scans. Contrairement à un pare-feu réseau, il lit le contenu. Il **gagne du temps** face à une faille, mais ne remplace pas un code corrigé.

## Analogie

Un filtre anti-spam devant la boîte aux lettres : utile, mais il laisse passer des lettres piégées bien écrites.

## En pratique

```bash
# Requête bloquée par le WAF : il reconnaît une injection connue
curl -s -o /dev/null -w "%{http_code}\n" "https://exemple.fr/?id=1%20UNION%20SELECT%20motdepasse"
# 403
```

## Pièges courants

- Laisser une faille connue ouverte « parce que le WAF la bloque ».
- Le mettre en mode blocage sans phase d'observation : il bloque aussi de vrais clients.

## À retenir

- Un WAF gagne du temps, il ne remplace pas un correctif.
- Il lit le contenu des requêtes HTTP.
