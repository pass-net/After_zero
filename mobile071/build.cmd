@echo off
setlocal
cd /d "%~dp0"
if not exist assets mkdir assets
if not exist classes mkdir classes
if not exist res\drawable-nodpi mkdir res\drawable-nodpi
node mobile.cjs || exit /b 1
javac -encoding UTF-8 --release 8 -cp android.jar -d classes GameActivity.java || exit /b 1
java -cp r8.jar com.android.tools.r8.D8 --min-api 26 --lib android.jar --output . classes\cn\afterzero\story071\GameActivity.class classes\cn\afterzero\story071\GameActivity$1.class || exit /b 1
java -Djava.awt.headless=true Icon.java || exit /b 1
jar xf aapt.jar aapt2.exe || exit /b 1
aapt2.exe compile --dir res -o compiled.zip || exit /b 1
aapt2.exe link -o base.apk -I android.jar --manifest AndroidManifest.xml -A assets compiled.zip || exit /b 1
node pack.cjs || exit /b 1
if not defined AZ_STOREPASS (
 echo Set AZ_STOREPASS in the local environment to your own private keystore password before signing.
 exit /b 1
)
if not exist local-preview.p12 (
 keytool -genkeypair -keystore local-preview.p12 -storetype PKCS12 -storepass:env AZ_STOREPASS -alias afterzero -keyalg RSA -keysize 3072 -validity 10000 -dname "CN=After Zero Local Preview" -noprompt || exit /b 1
)
javac -cp apksig.jar Sign.java || exit /b 1
java -cp ".;apksig.jar" Sign || exit /b 1
