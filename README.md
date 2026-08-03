# Épreuve du hors ligne — page de test jetable

Mesure si les données écrites localement par une application web **survivent à une longue
inactivité** sur un appareil réel. C'est le mode de panne qu'aucun outil de développement ne sait
reproduire : la page marche, puis les données disparaissent quelques jours plus tard.

**Aucune donnée métier. Aucun nom d'organisation. Un compteur et 2 Mo de remplissage aléatoire.**

## Mise en ligne

Déposer les cinq fichiers à la racine d'un dépôt GitHub, puis *Settings → Pages → Deploy from a
branch → main / (root)*. L'URL sera `https://<compte>.github.io/<depot>/`.

Tous les chemins sont **relatifs** : la page fonctionne depuis un sous-chemin, pas seulement depuis
la racine d'un domaine.

## Protocole — 5 minutes au jour 0, 30 secondes au jour 7

**Sur chaque appareil (iPhone *et* Android — Android est le témoin) :**

1. Ouvrir l'URL dans le navigateur.
2. Vérifier que la ligne *servie par le cache local* passe à **OUI** après un rechargement.
3. **Ajouter à l'écran d'accueil**, puis ouvrir **depuis l'icône**.
4. Passer en **mode avion**, rouvrir depuis l'icône. La page doit s'ouvrir et afficher
   **DONNÉES INTACTES**.
5. Appuyer sur *Journaliser cette ouverture* — l'écriture doit réussir hors ligne.
6. Ouvrir **une fois** l'URL en onglet navigateur simple, sans installer. Les deux régimes n'ont pas
   la même politique d'éviction, et c'est exactement ce qu'on compare.
7. Noter la valeur de *stockage persistant* (ACCORDÉE / REFUSÉE) — c'est le meilleur prédicteur.

**Puis ne plus y toucher pendant 7 à 10 jours.** Chaque ouverture remet le compteur d'inactivité à
zéro et détruit la mesure.

**Jour 7 à 10** : rouvrir depuis l'icône, capture d'écran. Puis rouvrir l'onglet simple, capture
d'écran.

## Lecture du résultat

| Ce qu'on voit au jour 7 | Ce que ça veut dire |
|---|---|
| **DONNÉES INTACTES** en installé **et** en onglet | Le web hors ligne tient. Une seule base de code suffit |
| Intactes en **installé**, perdues en **onglet** | Le web tient, **à condition d'être installé**. L'installation devient une exigence produit |
| **Perdues en installé** | Le web ne suffit pas au terrain : il faut une application empaquetée |
| Perdues **sur Android aussi** | ⚠ La mesure est fausse, pas l'appareil. C'est le témoin : on répare la page et on recommence |
