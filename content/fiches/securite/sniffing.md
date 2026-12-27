---
mot: SNIFFING
titre: Sniffing (écoute réseau)
niveau: 2
voir_aussi: [MITM, TLS, HTTPS]
docs:
  - titre: OWASP – Transport Layer Security
    url: https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html
defis:
  - affirmation: "TLS empêche la capture des paquets."
    reponse: faux
    explication: "Ils sont capturés mais illisibles."
    phrase: "TLS rend le contenu capturé illisible."
  - affirmation: "Sur HTTP, un mot de passe peut être lu par sniffing."
    reponse: vrai
    explication: "Il circule en clair."
    phrase: "Sans TLS, l'écoute révèle le contenu."
---

## Définition

Le **sniffing** est **l'écoute du trafic réseau** pour lire les paquets qui passent. Passif, il ne modifie rien et se remarque difficilement.

## Analogie

Écouter la conversation de la table voisine sans y participer.

## En pratique

```bash
# Sur TON réseau de test uniquement
sudo tcpdump -i lo -A 'tcp port 8080'
```

## Pièges courants

- Croire un réseau local forcément sûr.
- Oublier les protocoles en clair : FTP, Telnet, HTTP.

## À retenir

- TLS rend le contenu capturé illisible.
- Sans TLS, l'écoute révèle le contenu.
- Écoute passive.
- Parade : chiffrer le transport.
