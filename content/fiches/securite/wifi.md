---
mot: WIFI
titre: "Wi-Fi"
niveau: 1
voir_aussi: [HOTSPOT, NETWORK, VPN]
docs:
  - titre: ANSSI – Guide d'hygiène informatique
    url: https://cyber.gouv.fr/publications/guide-dhygiene-informatique
defis:
  - affirmation: "WEP est une protection Wi-Fi recommandée."
    reponse: faux
    explication: "Elle est cassée depuis longtemps."
    phrase: "Le Wi-Fi se protège avec WPA2 ou WPA3."
  - affirmation: "Un réseau Wi-Fi ouvert ne chiffre pas les échanges radio."
    reponse: vrai
    explication: "Il faut alors compter sur HTTPS ou un VPN."
    phrase: "WEP est obsolète et se casse vite."
---

## Définition

Le **Wi-Fi** est un **réseau sans fil** : les ondes traversent les murs, d'où la nécessité d'un chiffrement WPA2 ou WPA3 et d'un mot de passe solide.

## Analogie

Une conversation à voix haute : sans code, les voisins écoutent.

## En pratique

```bash
# Voir la protection des réseaux à portée
nmcli -f SSID,SECURITY device wifi list
```

## Pièges courants

- Garder le mot de passe inscrit sur la box sans le changer.
- Utiliser encore WEP.

## À retenir

- Le Wi-Fi se protège avec WPA2 ou WPA3.
- WEP est obsolète et se casse vite.
