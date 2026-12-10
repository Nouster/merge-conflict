---
mot: WIRESHARK
titre: Wireshark
niveau: 3
voir_aussi: [CAPTURE, PAQUET, DIAGNOSTIC]
docs:
  - titre: Wireshark – Guide de l'utilisateur
    url: https://www.wireshark.org/docs/wsug_html_chunked/
defis:
  - affirmation: "Wireshark lit le contenu des échanges HTTPS sans rien configurer."
    reponse: faux
    explication: "Le contenu est chiffré."
    phrase: "Sans les clés, le contenu HTTPS reste chiffré dans Wireshark."
  - affirmation: "Wireshark décode des centaines de protocoles."
    reponse: vrai
    explication: "DNS, TCP, TLS, HTTP…"
    phrase: "Wireshark décode des centaines de protocoles."
---

## Définition

**Wireshark** est un outil graphique qui **capture** et **décode** tout le trafic d'une interface réseau, paquet par paquet. Il reconnaît des centaines de protocoles. Le contenu HTTPS reste **chiffré** sans les clés de session.

## Analogie

Un sismographe : il enregistre chaque secousse et permet de les étudier ensuite.

## En pratique

```bash
# Capturer en ligne de commande, puis ouvrir le fichier dans Wireshark
tshark -i eth0 -f "tcp port 443" -w trafic.pcap
```

## Pièges courants

- Capturer sur un réseau qu'on n'administre pas : c'est souvent interdit.
- Chercher le corps d'une requête HTTPS en clair dans la capture.

## À retenir

- Sans les clés, le contenu HTTPS reste chiffré dans Wireshark.
- Wireshark décode des centaines de protocoles.
