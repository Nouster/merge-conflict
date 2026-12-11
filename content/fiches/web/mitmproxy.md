---
mot: MITMPROXY
titre: mitmproxy
niveau: 3
voir_aussi: [CAPTURE, REVERSEPROXY, DIAGNOSTIC]
docs:
  - titre: mitmproxy – Documentation
    url: https://docs.mitmproxy.org/stable/
defis:
  - affirmation: "mitmproxy déchiffre le HTTPS de n'importe qui."
    reponse: faux
    explication: "Le client doit faire confiance à son certificat."
    phrase: "mitmproxy ne déchiffre le HTTPS que si le client fait confiance à son certificat."
  - affirmation: "mitmproxy peut modifier une requête avant qu'elle parte."
    reponse: vrai
    explication: "Pour tester un cas d'erreur."
    phrase: "Il peut modifier une requête pour tester un cas d'erreur."
---

## Définition

**mitmproxy** est un proxy de débogage qui se place **entre** le client et le serveur. Il montre et peut **modifier** le trafic, même en HTTPS, à condition que le client **fasse confiance** à son certificat. Utile pour déboguer une appli mobile.

## Analogie

Un traducteur assis entre deux personnes : il lit tout et peut changer un mot, si les deux l'acceptent.

## En pratique

```bash
mitmproxy --listen-port 8080
curl -x http://localhost:8080 --cacert ~/.mitmproxy/mitmproxy-ca-cert.pem https://exemple.fr
```

## Pièges courants

- Installer son certificat sur un appareil personnel et l'y oublier.
- Intercepter le trafic d'autres personnes sans autorisation.

## À retenir

- mitmproxy ne déchiffre le HTTPS que si le client fait confiance à son certificat.
- Il peut modifier une requête pour tester un cas d'erreur.
