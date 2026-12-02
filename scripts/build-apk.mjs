// Builds the Android app (APK) from the web app: npm run apk
// Steps: web build (incl. content check) → copy into android/ (Capacitor) → Gradle assembleDebug.
// Result: android/app/build/outputs/apk/debug/app-debug.apk, copied to deutsch-start.apk in the project root.
// Needs: Android SDK and a JDK 21+ (Android Studio brings both). Paths are found automatically where possible.
import { execSync } from 'node:child_process';
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const android = join(root, 'android');
const env = { ...process.env };

function firstExisting(paths) {
  return paths.filter(Boolean).find((p) => existsSync(p));
}

// JDK: JAVA_HOME if set, otherwise the one bundled with Android Studio.
const jdk = firstExisting([
  env.JAVA_HOME && existsSync(join(env.JAVA_HOME, 'bin', 'javac.exe')) ? env.JAVA_HOME : null,
  env.JAVA_HOME && existsSync(join(env.JAVA_HOME, 'bin', 'javac')) ? env.JAVA_HOME : null,
  'D:\\AndroidStudio\\jbr',
  'C:\\Program Files\\Android\\Android Studio\\jbr',
  env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Programs', 'Android Studio', 'jbr'),
  '/Applications/Android Studio.app/Contents/jbr/Contents/Home',
  '/opt/android-studio/jbr',
]);
if (!jdk) throw new Error('No JDK found. Install Android Studio or set JAVA_HOME to a JDK 21+.');
env.JAVA_HOME = jdk;

// Android SDK: written to android/local.properties (not in git, machine-specific).
const sdk = firstExisting([
  env.ANDROID_HOME,
  env.ANDROID_SDK_ROOT,
  env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Android', 'Sdk'),
  env.HOME && join(env.HOME, 'Library', 'Android', 'sdk'),
  env.HOME && join(env.HOME, 'Android', 'Sdk'),
]);
if (!sdk) throw new Error('No Android SDK found. Install Android Studio or set ANDROID_HOME.');
writeFileSync(join(android, 'local.properties'), `sdk.dir=${sdk.replace(/\\/g, '\\\\').replace(/:/g, '\\:')}\n`);

const run = (cmd, cwd = root) => execSync(cmd, { cwd, env, stdio: 'inherit' });
run('npm run build');
run('npx cap sync android');
run(process.platform === 'win32' ? `"${join(android, 'gradlew.bat')}" assembleDebug` : './gradlew assembleDebug', android);

const apk = join(android, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
copyFileSync(apk, join(root, 'deutsch-start.apk'));
console.log(`\nAPK ready: ${join(root, 'deutsch-start.apk')}`);
