# Mon Premier APK

Prototype Android React Native / Expo : écran d'accueil en français, compteur interactif et panneau À propos.

## Générer l'APK avec GitHub Actions
1. Importer tous les fichiers de cette archive à la racine du dépôt `mon-premier-apk`.
2. Ouvrir l'onglet **Actions** du dépôt.
3. Choisir **Build Android APK**, puis **Run workflow** (ou pousser un commit).
4. Après réussite, télécharger l'artefact **mon-premier-apk-debug**.
5. Extraire `app-debug.apk` et l'installer sur Android.

L'APK debug est signé avec la clé de débogage créée par Gradle : il convient aux essais, pas à une publication sur un magasin.

## Gratuité et limites
Aucun abonnement Expo EAS ni service payant n'est utilisé. Les quotas GitHub Actions dépendent du type de dépôt et du compte. Pour un dépôt public, les runners GitHub standard sont généralement gratuits selon les conditions GitHub en vigueur.

Cette archive contient le code et le workflow, pas encore un APK compilé. L'APK ne sera disponible qu'après exécution réussie de GitHub Actions.

Identifiant Android : `com.yayaoye.monpremierapk`.
