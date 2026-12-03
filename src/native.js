// Bundled by esbuild into www/native.js during the GitHub build.
import { Capacitor } from '@capacitor/core';
import { Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { BiometricAuth } from '@aparajita/capacitor-biometric-auth';

window.Native = { Capacitor, Filesystem, Share, BiometricAuth };
