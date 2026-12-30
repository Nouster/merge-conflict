---
mot: IOC
titre: "IoC (indicateur de compromission)"
niveau: 3
voir_aussi: [SIEM, YARA, LOGS, CANARY]
docs:
  - titre: "NIST SP 800-61 – Incident Response"
    url: https://csrc.nist.gov/pubs/sp/800/61/r3/final
defis:
  - affirmation: "Un IoC reste valable pour toujours."
    reponse: faux
    explication: "Les attaquants changent d'adresses et de fichiers."
    phrase: "Un IoC peut vite se périmer."
  - affirmation: "Une empreinte de fichier malveillant est un IoC."
    reponse: vrai
    explication: "Elle permet de le retrouver ailleurs."
    phrase: "Un IoC est une trace de compromission."
---

## Définition

Un **IoC** (*Indicator of Compromise*) est une **trace qui révèle une intrusion** : adresse IP, nom de domaine, empreinte de fichier. On les **recherche dans les journaux et les machines**.

## Analogie

Les empreintes relevées sur une scène : elles servent à vérifier si le même visiteur est passé ailleurs.

## En pratique

```bash
grep -F -f ioc-ip.txt /var/log/nginx/access.log   # adresses connues
sha256sum /tmp/* | grep -F -f ioc-hash.txt        # fichiers connus
```

## Pièges courants

- Se limiter aux IoC connus et ignorer les comportements anormaux.
- Bloquer une adresse partagée sans vérifier.

## À retenir

- Un IoC peut vite se périmer.
- Un IoC est une trace de compromission.
- Trace observable d'une intrusion.
