---
mot: CAPTURE
titre: Capture réseau
niveau: 3
voir_aussi: [WIRESHARK, PAQUET, HAR]
docs:
  - titre: tcpdump – Manuel
    url: https://www.tcpdump.org/manpages/tcpdump.1.html
defis:
  - affirmation: "Une capture réseau enregistre seulement le trafic HTTP."
    reponse: faux
    explication: "Elle prend tous les paquets filtrés."
    phrase: "Une capture prend tous les paquets qui passent le filtre, pas seulement HTTP."
  - affirmation: "On filtre à la capture pour ne pas noyer l'enquête."
    reponse: vrai
    explication: "Un port, un hôte."
    phrase: "On filtre dès la capture pour garder un fichier lisible."
---

## Définition

Une **capture** enregistre le **trafic** d'une interface réseau dans un fichier (souvent `.pcap`) pour l'analyser **ensuite**, avec Wireshark par exemple. On **filtre** dès la capture (hôte, port) pour garder un fichier lisible.

## Analogie

Une caméra de surveillance : on enregistre, puis on revoit la scène au ralenti.

## En pratique

```bash
tcpdump -i eth0 host api.exemple.fr and port 443 -w appel.pcap
```

## Pièges courants

- Capturer sans filtre sur un serveur chargé et remplir le disque.
- Garder des captures avec des données personnelles plus longtemps que nécessaire.

## À retenir

- Une capture prend tous les paquets qui passent le filtre, pas seulement HTTP.
- On filtre dès la capture pour garder un fichier lisible.
